// Capture the isolated prototypes with Microsoft Edge, using its local DevTools protocol.
// Node 22+; no package installation. Optional EDGE_PATH points to another Edge binary.
import { spawn } from 'node:child_process';
import { mkdtemp, readFile, writeFile, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const root = dirname(fileURLToPath(import.meta.url));
const dest = join(root,'capturas');
await mkdir(dest,{recursive:true});
const profile = await mkdtemp(join(tmpdir(),'nexo-prototype-'));
const executable = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const browser = spawn(executable, ['--headless=new','--disable-gpu','--no-first-run','--disable-extensions',
  '--hide-scrollbars','--remote-debugging-address=127.0.0.1','--remote-debugging-port=0',
  '--user-data-dir='+profile,'about:blank'], {windowsHide:true,stdio:'ignore'});
const delay = ms => new Promise(r=>setTimeout(r,ms));
let socket;
try {
  let port;
  for(let i=0;i<100;i++){
    try {port=(await readFile(join(profile,'DevToolsActivePort'),'utf8')).split(/\r?\n/)[0];break;} catch{}
    await delay(100);
  }
  assert(port,'Edge DevTools did not start');
  const list=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
  const page=list.find(t=>t.type==='page');
  assert(page);
  socket=new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{socket.addEventListener('open',resolve,{once:true});socket.addEventListener('error',reject,{once:true})});
  const pending=new Map();let id=0;
  socket.addEventListener('message', e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result);}});
  function call(method,params={}){return new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});socket.send(JSON.stringify({id:n,method,params}));setTimeout(()=>{if(pending.delete(n))reject(new Error(method+' timeout'));},10000).unref();});}
  const js=async expression=>{const result=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(result.exceptionDetails)throw new Error(JSON.stringify(result.exceptionDetails));return result.result.value;};
  await call('Page.enable');await call('Runtime.enable');
  const base=pathToFileURL(join(root,'index.html')).href;
  async function navigate(direction,page,mode='2d',mobile=false,theme=''){
    await call('Emulation.setDeviceMetricsOverride',{width:mobile?390:1440,height:mobile?844:1000,deviceScaleFactor:1,mobile});
    await call('Page.navigate',{url:base+'?direction='+direction+'&mode='+mode+'&theme='+theme+'#'+page});
    for(let i=0;i<60;i++){await delay(80);if(await js('document.readyState==="complete" && !!document.querySelector("#main h1")'))break;}
    await delay(140);
    const info=await js('({title:document.querySelector("#main h1")?.textContent,width:document.documentElement.scrollWidth,viewport:innerWidth,canvas:document.querySelector("canvas")?.width||0})');
    assert(info.title,'Missing rendered heading');
    assert(info.width<=info.viewport+1,'Horizontal overflow '+JSON.stringify(info));
    return info;
  }
  async function capture(name,mobile){
    const metrics=await call('Page.getLayoutMetrics');
    const result=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width:mobile?390:1440,height:mobile?Math.ceil(metrics.cssContentSize.height):1000,scale:1}});
    await writeFile(join(dest,name+'.png'),Buffer.from(result.data,'base64'));
    console.log('Captured',name);
  }
  const screens=['inicio','buscar','resultados','universo','atlas','ficha','autores','tiempo','guardados'];
  for (const direction of process.argv.includes('--checks-only') ? [] : ['cartografica','editorial']){
    for(const page of screens){await navigate(direction,page);await capture(direction+'-'+page,false);}
    await navigate(direction,'universo','3d');await capture(direction+'-universo-3d',false);
    for(const page of ['inicio','universo','resultados']){await navigate(direction,page,'2d',true);await capture(direction+'-movil-'+page,true);}
    const reverse=direction==='cartografica'?'light':'dark';
    await navigate(direction,'universo','2d',false,reverse);await capture(direction+'-tema-alternativo',false);
  }
  // Interactive browser checks against the synthetic demo.
  await navigate('cartografica','buscar');
  await js('document.querySelector("input[name=q]").value="redes";document.querySelector("form[data-search]").requestSubmit();true');
  await delay(150);assert.equal(await js('location.hash'),'#resultados');assert.equal(await js('document.querySelectorAll(".result").length'),2);
  await js('document.querySelector("#year").value="2023";document.querySelector("#year").dispatchEvent(new Event("change",{bubbles:true}));true');
  assert.equal(await js('document.querySelectorAll(".result").length'),1);
  await js('document.querySelector(".result h3 button").click();true');await delay(150);assert.equal(await js('location.hash'),'#ficha');
  await js('document.querySelector("[data-page=universo]").click();true');await delay(150);
  await js('document.querySelectorAll("[data-mode]")[1].click();true');assert.equal(await js('document.querySelector(".graph-over").innerText.includes("3D")'),true);
  await js('document.querySelector("[data-action=rotate]").click();document.querySelectorAll("[data-depth]")[1].click();true');assert.equal(await js('document.querySelectorAll("[data-depth]")[1].classList.contains("active")'),true);
  await js('document.querySelector("[data-action=expand]").click();true');
  await js('document.querySelector("#theme").click();true');assert.equal(await js('document.body.dataset.theme'),'light');
  await navigate('editorial','guardados','2d',true);assert.equal(await js('document.querySelectorAll(".result").length'),1);
  await js('document.querySelector(".result [data-action=save]").click();true');assert.equal(await js('document.querySelectorAll(".result").length'),0);
  await js('document.querySelector("#menu").click();true');assert.equal(await js('document.querySelector("#menu").getAttribute("aria-expanded")'),'true');
  console.log('Interactive checks passed: search, filter, detail, graph 3D, rotation, depth, expansion, theme, saved and mobile menu.');
} finally {
  if(socket)socket.close();
  browser.kill();
}
