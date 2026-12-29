/* Experiment: reuse deck.gl primitives used by Leiden Paper Map.
   MIT upstream code attribution: Juan Pablo Bascur, 2026.
   Data and NEXO interface are independent and entirely synthetic. */
const data=NEXO_FIXTURE;
const docs=new Map(data.documents.map(d=>[d.id,d]));
const themes=new Map(data.themes.map(t=>[t.id,t]));
const $=id=>document.getElementById(id);
const state={query:"",theme:"",year:"",view:"map",selected:"DEMO-01"};
let deckgl,viewState={target:[0,0,0],zoom:6},fitState,rendererReady=false;
const color=(hex,alpha=255)=>[parseInt(hex.slice(1,3),16),parseInt(hex.slice(3,5),16),parseInt(hex.slice(5,7),16),alpha];
const folded=s=>s.normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase();
function visible(){
  const q=folded(state.query.trim());
  return data.documents.filter(d=>(!q||folded([d.id,d.title,...d.keywords].join(" ")).includes(q))
    &&(!state.theme||d.theme===state.theme)&&(!state.year||String(d.year)===state.year));
}
function el(tag,cls,text){
  const item=document.createElement(tag);
  if(cls)item.className=cls;
  if(text!==undefined)item.textContent=text;
  return item;
}
function button(cls,callback){
  const b=el("button",cls);b.type="button";b.addEventListener("click",callback);return b;
}
function selectedDoc(){return docs.get(state.selected);}
function select(id,focus=false){
  if(!docs.has(id))return;
  state.selected=id;
  if(focus&&state.view==="list")changeView("map");
  update();
  if(focus)focusSelected();
}
function changeView(view){
  state.view=view;
  if(!rendererReady&&view!=="list")state.view="list";
  for(const b of document.querySelectorAll("[data-view]"))b.setAttribute("aria-pressed",String(b.dataset.view===state.view));
  $("map-region").hidden=state.view==="list";
  $("list-region").hidden=state.view!=="list";
  $("key-mode").textContent=state.view==="graph"?"Aristas: coseno TF-IDF ≥ 0,35":"Grupos temáticos de fixture";
  update();
  if(rendererReady&&state.view!=="list")requestAnimationFrame(()=>{deckgl.redraw(true);positionLabels();});
}
function chooseTheme(theme){
  state.theme=state.theme===theme?"":theme;$("theme-filter").value=state.theme;update();
}
function fit(){
  const list=visible();
  if(!list.length||!rendererReady)return;
  const xs=list.map(d=>d.x),ys=list.map(d=>d.y);
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const dim=$("map").getBoundingClientRect();
  const scale=Math.min(dim.width/Math.max(2.2,x1-x0+2.05),dim.height/Math.max(2.2,y1-y0+2.0));
  fitState={target:[(x0+x1)/2,(y0+y1)/2,0],zoom:Math.log2(Math.max(1,scale))};
  setView(fitState);
}
function setView(next){
  viewState={...next,target:[...next.target]};if(rendererReady){deckgl.setProps({viewState});positionLabels();}
}
function focusSelected(){
  if(!selectedDoc()||!rendererReady)return;
  if(state.view==="list")changeView("map");
  const d=selectedDoc();setView({target:[d.x,d.y,0],zoom:Math.min(9,Math.max(viewState.zoom,7))});
}
function positionLabels(){
  if(!rendererReady||!deckgl||state.view==="list")return;
  const viewport=deckgl.getViewports()[0];if(!viewport)return;
  const layer=$("labels");layer.replaceChildren();
  const list=visible();
  if(state.view==="map"){
    for(const t of data.themes){
      const count=list.filter(d=>d.theme===t.id).length;if(!count)continue;
      const [x,y]=viewport.project([t.x,t.y-1.0,0]);
      const label=el("div","map-label",t.label);label.style.left=x+"px";label.style.top=y+"px";label.style.borderColor=t.color;
      label.append(el("small",null,count+" ejemplos"));layer.append(label);
    }
  }
  const d=selectedDoc();
  if(d&&list.some(r=>r.id===d.id)){
    const [x,y]=viewport.project([d.x,d.y,0]);
    const label=el("div","map-label",d.id);label.style.left=x+"px";label.style.top=(y-13)+"px";label.style.color="#176657";label.style.borderColor="#176657";layer.append(label);
  }
}
function updateMap(list){
  if(!rendererReady||state.view==="list")return;
  const {ScatterplotLayer,LineLayer}=deck;
  const ids=new Set(list.map(d=>d.id)),groups=data.themes.filter(t=>list.some(d=>d.theme===t.id));
  const layers=[];
  if(state.view==="map"){
    layers.push(new ScatterplotLayer({id:"thematic-areas",data:groups,getPosition:t=>[t.x,t.y,0],
      radiusUnits:"common",getRadius:1.03,getFillColor:t=>color(t.color,21),getLineColor:t=>color(t.color,105),
      stroked:true,lineWidthUnits:"pixels",getLineWidth:1.3,pickable:false}));
  }else{
    const edges=data.edges.filter(e=>ids.has(e.source)&&ids.has(e.target));
    layers.push(new LineLayer({id:"synthetic-cosine",data:edges, getSourcePosition:e=>[docs.get(e.source).x,docs.get(e.source).y,0],
      getTargetPosition:e=>[docs.get(e.target).x,docs.get(e.target).y,0],
      getColor:e=>e.source===state.selected||e.target===state.selected?[30,99,82,230]:[105,126,127,75],
      getWidth:e=>.65+e.weight*1.6,widthUnits:"pixels",updateTriggers:{getColor:state.selected},pickable:false}));
  }
  layers.push(new ScatterplotLayer({id:"individual-documents",data:list,pickable:true,autoHighlight:true,
    getPosition:d=>[d.x,d.y,0],radiusUnits:"pixels",getRadius:d=>d.id===state.selected?10:6.5,
    getFillColor:d=>color(themes.get(d.theme).color,d.id===state.selected?255:220),stroked:true,
    lineWidthUnits:"pixels",getLineWidth:d=>d.id===state.selected?3:1,
    getLineColor:d=>d.id===state.selected?[18,74,64,255]:[255,255,255,255],
    updateTriggers:{getRadius:state.selected,getFillColor:state.selected,getLineWidth:state.selected,getLineColor:state.selected},
    onClick:({object})=>{if(object)select(object.id);}}));
  deckgl.setProps({layers,viewState});positionLabels();
}
function renderResults(list){
  const records=$("records"),results=$("result-list");records.replaceChildren();results.replaceChildren();
  for(const d of list){
    const t=themes.get(d.theme);
    const row=button("record"+(d.id===state.selected?" active":""),()=>select(d.id));
    const title=el("span");title.append(el("strong",null,d.title),el("small",null,d.id+" · Ficha sintética"));
    row.append(title,el("span",null,t.label),el("span",null,String(d.year)));records.append(row);
    const r=button("result-item"+(d.id===state.selected?" active":""),()=>select(d.id));
    r.append(el("strong",null,d.title),el("small",null,d.id+" · "+t.label));results.append(r);
  }
  if(!list.length){const none=el("p",null,"Sin resultados para la consulta.");results.append(none);}
  $("result-count").textContent=String(list.length);
}
function renderDetail(list){
  const d=selectedDoc();
  const matches=new Set(list.map(x=>x.id));
  $("detail-id").textContent=d?d.id:"Sin selección";
  $("detail-title").textContent=d?d.title:"Selecciona un documento";
  $("detail-topic").textContent=d?themes.get(d.theme).label+" · "+d.year:"";
  $("detail-note").textContent=d?d.note:"Selecciona un punto o usa la lista para inspeccionarlo.";
  $("detail-keywords").replaceChildren();$("neighbors").replaceChildren();
  if(d)for(const word of d.keywords)$("detail-keywords").append(el("span","keyword",word));
  const neighbors=d?data.edges.filter(e=>(e.source===d.id&&matches.has(e.target))||(e.target===d.id&&matches.has(e.source))).sort((a,b)=>b.weight-a.weight):[];
  $("neighbor-count").textContent=neighbors.length+" vínculos";
  for(const e of neighbors.slice(0,5)){
    const other=docs.get(e.source===d.id?e.target:e.source);
    const n=button("neighbor",()=>select(other.id));const label=el("span");
    label.append(el("strong",null,other.title),el("small",null,e.shared.slice(0,3).join(" · ")));
    n.append(label,el("span","score",e.weight.toFixed(2)));$("neighbors").append(n);
  }
  if(!neighbors.length)$("neighbors").append(el("p",null,"Sin vínculos visibles para esta selección."));
}
function update(){
  const list=visible();if(!list.some(d=>d.id===state.selected))state.selected=list[0]?.id||null;
  $("visible-count").textContent=String(list.length);
  $("empty-map").hidden=!!list.length;
  for(const b of $("themes").querySelectorAll("button"))b.classList.toggle("active",b.dataset.theme===state.theme);
  renderResults(list);renderDetail(list);updateMap(list);
}
function addOptions(){
  for(const t of data.themes){
    const opt=el("option",null,t.label);opt.value=t.id;$("theme-filter").append(opt);
    const b=button("",()=>chooseTheme(t.id));b.dataset.theme=t.id;
    const swatch=el("i","swatch");swatch.style.background=t.color;b.append(swatch,document.createTextNode(t.label));$("themes").append(b);
  }
  for(const year of [...new Set(data.documents.map(d=>d.year))]){
    const opt=el("option",null,String(year));opt.value=String(year);$("year-filter").append(opt);
  }
}
function loadScript(src){return new Promise((resolve,reject)=>{const s=el("script");s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s);});}
async function start(){
  addOptions();update();
  const path=location.protocol==="file:"?"../../../../experiments/runtime/vendor/":"/vendor/";
  try{
    await loadScript(path+"deck-core-8.9.36.js");await loadScript(path+"deck-layers-8.9.36.js");
    const {Deck,OrthographicView}=deck;
    // This is the same reusable camera/renderer pattern as the Leiden viewer.
    await new Promise((resolve,reject)=>{
      deckgl=new Deck({parent:$("map"),views:[new OrthographicView({id:"atlas"})],
        controller:{scrollZoom:true,dragPan:true,doubleClickZoom:true},initialViewState:viewState,
        getCursor:({isDragging,isHovering})=>isDragging?"grabbing":isHovering?"pointer":"grab",
        onViewStateChange:({viewState:next})=>setView(next),
        onLoad:resolve,onAfterRender:positionLabels,onError:error=>{console.error("Deck renderer",error);reject(error);},
        getTooltip:({object})=>object?.id?{text:object.id+" · "+object.title}:null,layers:[]});
    });
    rendererReady=true;fit();update();window.NEXO_RENDERER_READY=true;
  }catch(err){
    console.error("Map unavailable",err);rendererReady=false;window.NEXO_RENDERER_READY=false;changeView("list");
    const notice=el("p",null,"Mapa no disponible. Puedes continuar con la lista y la ficha.");
    $("list-region").prepend(notice);
  }
  window.NEXO_READY=true;
}
$("query").addEventListener("input",e=>{state.query=e.target.value;update();});
$("clear").onclick=()=>{state.query="";$("query").value="";update();$("query").focus();};
document.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>changeView(b.dataset.view));
$("filter-toggle").onclick=()=>{const panel=$("filter-panel");panel.hidden=!panel.hidden;$("filter-toggle").setAttribute("aria-expanded",String(!panel.hidden));};
$("theme-filter").onchange=e=>{state.theme=e.target.value;update();};
$("year-filter").onchange=e=>{state.year=e.target.value;update();};
$("reset-filter").onclick=()=>{state.theme=state.year="";$("theme-filter").value=$("year-filter").value="";update();};
$("zoom-in").onclick=()=>setView({...viewState,zoom:Math.min(12,viewState.zoom+.5)});
$("zoom-out").onclick=()=>setView({...viewState,zoom:Math.max(0,viewState.zoom-.5)});
$("fit").onclick=fit;$("focus-selected").onclick=focusSelected;$("graph-selected").onclick=()=>changeView("graph");
$("inspector-toggle").onclick=()=>{const content=$("inspector-content");content.hidden=!content.hidden;$("inspector-toggle").setAttribute("aria-expanded",String(!content.hidden));$("inspector-toggle").textContent=content.hidden?"⌄":"⌃";};
$("about").onclick=()=>{$("about-dialog").showModal();$("about").setAttribute("aria-expanded","true");};
$("about-close").onclick=()=>{$("about-dialog").close();$("about").setAttribute("aria-expanded","false");};
window.addEventListener("resize",()=>{if(rendererReady&&state.view!=="list"){fit();update();}});
start();
