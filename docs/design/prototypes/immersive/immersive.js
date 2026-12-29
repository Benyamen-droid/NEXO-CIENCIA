/* One immersive interface, reusing the same deck.gl renderer and synthetic data from 002-B. */
const data=NEXO_FIXTURE;
const docs=new Map(data.documents.map(d=>[d.id,d]));
const themes=new Map(data.themes.map(t=>[t.id,t]));
const $=id=>document.getElementById(id);
const state={mode:"explore",panel:"none",query:"",theme:"",year:"",edges:false,selected:null,
  origin:null,destination:null,endpoint:"origin",path:null,reached:0,routeKnown:false,saved:new Set()};
let deckgl,ready=false,viewState={target:[0,0,0],zoom:6},routeTimer=null;
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)");
const colors={datos:"#59abc7",redes:"#a89bdc",analisis:"#6ac39d",vis:"#dfb275"};
const rgba=(hex,a=255)=>[parseInt(hex.slice(1,3),16),parseInt(hex.slice(3,5),16),parseInt(hex.slice(5,7),16),a];
const fold=s=>String(s).normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase();
const activePanel={search:"search-sheet",filter:"filter-sheet",detail:"detail-sheet",route:"route-sheet",library:"library-sheet"};
function element(tag,cls,text){const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x;}
function button(cls,text,action){const b=element("button",cls,text);b.type="button";b.addEventListener("click",action);return b;}
function filtered(){
  return data.documents.filter(d=>(!state.theme||d.theme===state.theme)&&(!state.year||String(d.year)===state.year));
}
function searchMatches(){
  const q=fold(state.query.trim());
  const base=state.mode==="connect"?data.documents:filtered();
  return base.filter(d=>!q||fold([d.id,d.title,themes.get(d.theme).label,...d.keywords].join(" ")).includes(q));
}
function displayDocs(){return state.mode==="connect"?data.documents:filtered();}
function notify(text){const t=$("toast");t.textContent=text;t.style.display="block";clearTimeout(notify.timer);notify.timer=setTimeout(()=>t.style.display="none",2300);}
function setMode(mode){
  clearTimeout(notify.timer);$("toast").style.display="none";
  if(mode!=="connect"&&routeTimer){clearTimeout(routeTimer);routeTimer=null;if(state.path)state.reached=state.path.nodes.length;}
  state.mode=mode;
  $("filters-open").hidden=mode==="connect";
  $("search-filter").hidden=mode==="connect";
  for(const b of document.querySelectorAll("[data-mode]"))b.setAttribute("aria-pressed",String(b.dataset.mode===mode));
  if(mode==="explore"){state.selected=null;showPanel("none");fit();}
  if(mode==="connect"){state.selected=null;showPanel("route");fit();}
  if(mode==="library"){state.selected=null;showPanel("library");renderLibrary();}
  updateMap();
}
function showPanel(panel,focus=true){
  state.panel=panel;document.body.dataset.panel=panel;
  for(const [name,id] of Object.entries(activePanel))$(id).hidden=name!==panel;
  $("search-open").setAttribute("aria-expanded",String(panel==="search"));
  $("filters-open").setAttribute("aria-expanded",String(panel==="filter"));
  if(panel==="search"){renderSearch();if(focus)setTimeout(()=>$("query").focus({preventScroll:true}),70);}
  else if(panel==="filter")renderFilters();
  else if(panel==="detail")renderDetail();
  else if(panel==="route")renderRoute();
  else if(panel==="library")renderLibrary();
  if(focus&&panel!=="none"&&panel!=="search")$(activePanel[panel]).focus({preventScroll:true});
  if(panel==="none"){$("hint").hidden=state.mode!=="explore";}
}
function closePanel(){
  const previous=state.panel;
  if(previous==="search"&&state.mode==="connect"){state.query="";$("query").value="";showPanel("route");return;}
  if(previous==="detail")state.selected=null;
  showPanel("none");
  if(previous==="detail"){fit();updateMap();}
  if(previous==="search")$("search-open").focus();
  if(previous==="filter")$("filters-open").focus();
}
function select(id){
  if(!docs.has(id))return;
  if(state.mode==="connect"){
    setEndpoint(id,state.endpoint);return;
  }
  state.selected=id;
  showPanel("detail");
  fit();
  updateMap();
}
function setEndpoint(id,which){
  if(!docs.has(id))return;
  if(which==="origin"&&id===state.destination||which==="destination"&&id===state.origin){
    notify("Elige dos documentos distintos.");return;
  }
  clearRoute(false);
  state[which]=id;state.endpoint=which==="origin"?"destination":"origin";
  state.query="";$("query").value="";
  showPanel("route");updateMap();
}
function clearRoute(endpoints){
  clearTimeout(routeTimer);routeTimer=null;
  state.path=null;state.reached=0;state.routeKnown=false;
  if(endpoints){state.origin=null;state.destination=null;state.endpoint="origin";}
}
function runRoute(){
  if(!state.origin||!state.destination||state.origin===state.destination)return;
  clearRoute(false);
  state.path=NexoRoutes.shortestPath(data.documents,data.edges,state.origin,state.destination);
  state.routeKnown=true;
  if(!state.path){renderRoute();updateMap();return;}
  state.reached=reduceMotion.matches?state.path.nodes.length:1;
  fit();
  renderRoute();updateMap();
  function step(){
    if(!state.path||state.reached>=state.path.nodes.length){routeTimer=null;return;}
    state.reached++;renderRoute();updateMap();
    routeTimer=setTimeout(step,340);
  }
  if(state.reached<state.path.nodes.length)routeTimer=setTimeout(step,340);
}
function setView(next){
  viewState={...next,target:[...next.target]};
  if(ready){deckgl.setProps({viewState});positionLabels();}
}
function fit(){
  if(!ready)return;
  const list=displayDocs();if(!list.length)return;
  const xs=list.map(d=>d.x),ys=list.map(d=>d.y);
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const w=$("map").clientWidth,h=$("map").clientHeight,mobile=w<=760;
  if(mobile&&state.panel==="detail"&&docs.has(state.selected)){
    const d=docs.get(state.selected),zoomScale=Math.min(74,w/4.5);
    const panelTop=$("detail-sheet").getBoundingClientRect().top;
    const focusY=Math.max(174,(141+panelTop)/2);
    setView({target:[d.x,d.y+(h/2-focusY)/zoomScale,0],zoom:Math.log2(zoomScale)});
    return;
  }
  const side=!mobile&&["detail","route"].includes(state.panel)?425:0;
  const bottom=mobile&&["detail","route"].includes(state.panel)?Math.min(h*.51,390):0;
  const scale=Math.max(1,Math.min((w-side-(mobile?25:100))/Math.max(2.3,x1-x0+1.9),
    (h-bottom-(mobile?145:200))/Math.max(2.3,y1-y0+2)));
  setView({target:[(x0+x1)/2+side/(2*scale),(y0+y1)/2+bottom/(2*scale),0],zoom:Math.log2(scale)});
}
function projectTag(viewport,tag,x,y){
  const [sx,sy]=viewport.project([x,y,0]);const label=$("labels");
  if(sx < -70 || sy < (label.clientWidth<=760?146:80) || sx > label.clientWidth+70 || sy > label.clientHeight-75)return;
  tag.style.left=sx+"px";tag.style.top=sy+"px";
  label.append(tag);
}
function positionLabels(){
  if(!ready||!deckgl||!deckgl.getViewports().length)return;
  const viewport=deckgl.getViewports()[0],list=displayDocs(),layer=$("labels");layer.replaceChildren();
  for(const t of data.themes){
    const count=list.filter(d=>d.theme===t.id).length;if(!count)continue;
    const label=element("div","cluster-label",t.label);
    label.style.color=colors[t.id];label.append(element("small",null,count+" ejemplos"));
    projectTag(viewport,label,t.x,t.y-1.04);
  }
  const reached=state.path?.nodes.slice(0,state.reached)||[];
  const ids=state.mode==="connect"?[state.origin,state.destination,...reached].filter(Boolean):[state.selected].filter(Boolean);
  for(const id of new Set(ids)){
    const d=docs.get(id);if(!d)continue;
    const label=element("div","node-label"+(state.mode==="connect"?" route-point":""),id===state.origin?"A · "+id:id===state.destination?"B · "+id:id);
    projectTag(viewport,label,d.x,d.y-.09);
  }
}
function updateMap(){
  const list=displayDocs(),ids=new Set(list.map(d=>d.id));
  $("mode-note").querySelector("strong").textContent=list.length+" ejemplos";
  $("filter-dot").hidden=!(state.theme||state.year||state.edges);
  if(!ready)return;
  const {ScatterplotLayer,LineLayer}=deck;
  const layers=[],groups=data.themes.filter(t=>list.some(d=>d.theme===t.id));
  const routeMode=state.mode==="connect",route=routeMode&&state.path,
    reached=route?new Set(route.nodes.slice(0,state.reached)):new Set();
  const active=new Set((routeMode?[state.origin,state.destination,...reached]:[state.selected]).filter(Boolean));
  layers.push(new ScatterplotLayer({id:"regions",data:groups,getPosition:t=>[t.x,t.y,0],radiusUnits:"common",
    getRadius:1.05,getFillColor:t=>rgba(colors[t.id],route?12:24),getLineColor:t=>rgba(colors[t.id],route?27:90),
    stroked:true,lineWidthUnits:"pixels",getLineWidth:1.25,pickable:false}));
  const edges=data.edges.filter(e=>ids.has(e.source)&&ids.has(e.target));
  if(state.edges||routeMode||state.selected){
    const shown=state.edges||routeMode?edges:edges.filter(e=>e.source===state.selected||e.target===state.selected);
    layers.push(new LineLayer({id:"similarity-links",data:shown,getSourcePosition:e=>[docs.get(e.source).x,docs.get(e.source).y,0],
      getTargetPosition:e=>[docs.get(e.target).x,docs.get(e.target).y,0],
      getColor:e=>route?[111,151,148,24]:(e.source===state.selected||e.target===state.selected?[141,210,184,130]:[120,163,164,54]),
      widthUnits:"pixels",getWidth:1,updateTriggers:{getColor:[state.selected,!!route]},pickable:false}));
  }
  if(route){
    const traversed=route.edges.slice(0,Math.max(0,state.reached-1));
    layers.push(new LineLayer({id:"route-links",data:traversed,getSourcePosition:e=>[docs.get(e.source).x,docs.get(e.source).y,0],
      getTargetPosition:e=>[docs.get(e.target).x,docs.get(e.target).y,0],getColor:[237,207,134,255],widthUnits:"pixels",getWidth:3,pickable:false}));
  }
  layers.push(new ScatterplotLayer({id:"documents",data:list,pickable:true,autoHighlight:true,highlightColor:[235,255,243,55],getPosition:d=>[d.x,d.y,0],
    radiusUnits:"pixels",getRadius:d=>active.has(d.id)?11:7,
    getFillColor:d=>reached.has(d.id)?[237,207,134,255]:rgba(colors[d.theme],route&&!active.has(d.id)?115:245),
    stroked:true,lineWidthUnits:"pixels",getLineWidth:d=>active.has(d.id)?2.5:1,
    getLineColor:d=>active.has(d.id)?routeMode?[237,207,134,255]:[191,251,226,255]:[18,44,48,255],
    updateTriggers:{getRadius:[state.selected,state.origin,state.destination,state.reached],getFillColor:[state.reached,!!route],getLineWidth:[state.selected,state.origin,state.destination,state.reached],getLineColor:[state.selected,state.origin,state.destination,state.reached,state.mode]},
    onClick:({object})=>{if(object)select(object.id);}}));
  deckgl.setProps({layers,viewState});positionLabels();
}
function resultButton(d,action){
  const b=button("result","",action);
  const swatch=element("span","swatch");swatch.style.backgroundColor=colors[d.theme];
  const label=element("span");label.append(element("strong",null,d.title),element("small",null,themes.get(d.theme).label+" · "+d.id));
  b.dataset.id=d.id;b.append(swatch,label,element("span","arrow","›"));return b;
}
function renderSearch(){
  const list=searchMatches();$("search-count").textContent=list.length+" ejemplos encontrados";
  const out=$("search-results");out.replaceChildren();
  for(const d of list)out.append(resultButton(d,()=>select(d.id)));
  if(!list.length)out.append(element("p","empty","No se encontraron ejemplos. Cambia tu búsqueda."));
}
function renderLibrary(){
  const out=$("saved-results");out.replaceChildren();
  for(const id of state.saved){const d=docs.get(id);out.append(resultButton(d,()=>select(id)));}
  if(!state.saved.size)out.append(element("p","empty","Tu biblioteca está vacía. Abre una investigación y pulsa Guardar."));
  $("saved-dot").hidden=!state.saved.size;
}
function renderFilters(){
  const out=$("theme-options");out.replaceChildren();
  for(const t of [{id:"",label:"Todos"},...data.themes]){
    const b=button("",t.label,()=>{state.theme=t.id;renderFilters();updateMap();});
    b.setAttribute("aria-pressed",String(state.theme===t.id));out.append(b);
  }
  $("year-select").value=state.year;$("show-edges").checked=state.edges;
}
function renderDetail(){
  const d=docs.get(state.selected);if(!d)return;
  $("detail-theme").textContent=themes.get(d.theme).label+" · FICHA SINTÉTICA";
  $("detail-title").textContent=d.title;$("detail-id").textContent=d.id+" · Año ilustrativo "+d.year;
  $("detail-note").textContent=d.note;$("save").textContent=state.saved.has(d.id)?"Guardado ✓":"Guardar";
  const terms=$("detail-terms");terms.replaceChildren(...d.keywords.map(k=>element("span","term",k)));
  const visibleIds=new Set(displayDocs().map(x=>x.id));
  const neighbors=data.edges.filter(e=>(e.source===d.id&&visibleIds.has(e.target))||(e.target===d.id&&visibleIds.has(e.source))).sort((a,b)=>b.weight-a.weight);
  $("detail-neighbor-count").textContent=String(neighbors.length);
  const out=$("detail-neighbors");out.replaceChildren();
  for(const e of neighbors.slice(0,4)){
    const other=docs.get(e.source===d.id?e.target:e.source),b=button("neighbor","",()=>select(other.id));
    const label=element("span");label.append(element("strong",null,other.title),element("small",null,e.shared.join(" · ")));
    b.append(label,element("span",null,e.weight.toFixed(2)));out.append(b);
  }
}
function renderRoute(){
  $("origin-title").textContent=docs.get(state.origin)?.title||"Selecciona una investigación";
  $("destination-title").textContent=docs.get(state.destination)?.title||"Selecciona otra investigación";
  $("route-instruction").textContent=state.origin&&state.destination?"Trazar mostrará la cadena con menos saltos temáticos.":state.endpoint==="origin"?"Selecciona el origen en el universo o mediante la búsqueda.":"Ahora selecciona un destino distinto.";
  $("route-run").disabled=!(state.origin&&state.destination&&state.origin!==state.destination);
  $("route-result").hidden=!state.routeKnown;
  $("route-replay").hidden=!state.path;
  const out=$("route-steps");out.replaceChildren();
  if(!state.routeKnown)return;
  if(!state.path){$("route-badge").textContent="Ruta no encontrada";$("route-explanation").textContent="Estos ejemplos no están conectados por las relaciones disponibles. Elige otro destino.";return;}
  $("route-badge").textContent="BFS · "+state.path.hops+" saltos";
  $("route-explanation").textContent=(state.reached<state.path.nodes.length?"Recorriendo la cadena… ":"Ruta encontrada. ")+"Es una de las cadenas más cortas en número de saltos temáticos. No son citas científicas.";
  state.path.nodes.forEach((id,i)=>{
    const step=element("li","route-step"+(i<state.reached?" reached":"")),label=element("span");
    label.append(element("strong",null,docs.get(id).title));
    if(i>0){const e=state.path.edges[i-1];label.append(element("small",null,"Coseno "+e.weight.toFixed(2)+" · "+e.shared.join(", ")));}
    step.append(element("span","number",String(i+1)),label);out.append(step);
  });
}
function openEndpoint(which){state.endpoint=which;state.query="";$("query").value="";showPanel("search");}
function loadScript(src){return new Promise((resolve,reject)=>{const s=element("script");s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s);});}
async function start(){
  document.body.dataset.panel="none";
  for(const y of [...new Set(data.documents.map(d=>d.year))]){const o=element("option",null,String(y));o.value=String(y);$("year-select").append(o);}
  const base=location.protocol==="file:"?"../../../../experiments/runtime/vendor/":"/vendor/";
  try{
    await loadScript(base+"deck-core-8.9.36.js");await loadScript(base+"deck-layers-8.9.36.js");
    const {Deck,OrthographicView}=deck;
    await new Promise((resolve,reject)=>{
      deckgl=new Deck({parent:$("map"),views:[new OrthographicView({id:"universe"})],controller:{scrollZoom:true,dragPan:true,doubleClickZoom:true},
        initialViewState:viewState,onLoad:resolve,onError:reject,onViewStateChange:({viewState:v})=>setView(v),
        onAfterRender:positionLabels,getCursor:({isDragging,isHovering})=>isDragging?"grabbing":isHovering?"pointer":"grab",
        getTooltip:({object})=>object?.id?{text:object.title+" · ejemplo sintético"}:null,layers:[]});
    });
    ready=true;fit();updateMap();window.NEXO_RENDERER_READY=true;
  }catch(e){console.error(e);$("map-fallback").hidden=false;window.NEXO_RENDERER_READY=false;showPanel("search",false);}
  window.NEXO_READY=true;
}
$("home").onclick=()=>{clearRoute(true);state.theme=state.year="";setMode("explore");};
$("search-open").onclick=()=>{state.query="";$("query").value="";showPanel("search");};
$("filters-open").onclick=()=>{if(state.mode==="connect"){notify("La ruta usa el conjunto sintético completo.");return;}showPanel("filter");};
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=closePanel);
document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
$("query").oninput=e=>{state.query=e.target.value;renderSearch();};
$("query-clear").onclick=()=>{state.query="";$("query").value="";renderSearch();$("query").focus();};
$("search-filter").onclick=()=>{if(state.mode==="connect"){notify("La ruta usa todos los ejemplos.");return;}showPanel("filter");};
$("year-select").onchange=e=>{state.year=e.target.value;updateMap();};
$("show-edges").onchange=e=>{state.edges=e.target.checked;updateMap();};
$("filter-reset").onclick=()=>{state.theme=state.year="";state.edges=false;renderFilters();updateMap();};
$("filter-apply").onclick=()=>{if(!displayDocs().some(d=>d.id===state.selected))state.selected=null;showPanel("none");fit();updateMap();};
$("zoom-in").onclick=()=>setView({...viewState,zoom:Math.min(12,viewState.zoom+.5)});
$("zoom-out").onclick=()=>setView({...viewState,zoom:Math.max(0,viewState.zoom-.5)});$("fit").onclick=fit;
$("use-origin").onclick=()=>{const id=state.selected;clearRoute(true);state.origin=id;state.endpoint="destination";setMode("connect");};
$("save").onclick=()=>{const id=state.selected;if(!id)return;if(state.saved.has(id)){state.saved.delete(id);notify("Retirado de la biblioteca");}else{state.saved.add(id);notify("Guardado en tu biblioteca");}renderDetail();renderLibrary();};
$("choose-origin").onclick=()=>openEndpoint("origin");$("choose-destination").onclick=()=>openEndpoint("destination");
$("route-run").onclick=runRoute;$("route-reset").onclick=()=>{clearRoute(true);renderRoute();updateMap();};$("route-replay").onclick=runRoute;
$("method-open").onclick=()=>$("method-dialog").showModal();$("method-close").onclick=()=>$("method-dialog").close();
window.addEventListener("keydown",e=>{if(e.key==="Escape"&&state.panel!=="none"){e.preventDefault();closePanel();}else if(e.key==="/"&&!["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)){e.preventDefault();$("search-open").click();}});
window.addEventListener("resize",()=>{if(ready){fit();updateMap();}});
start();
