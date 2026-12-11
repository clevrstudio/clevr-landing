const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
global.window={};
const configs=require('../demos/catalog.js');
delete global.window;
const core=require('../demos/demo.js');
test('filters keep accents, status, and escaped user content correct',()=>{
 const records=core.createRecords(configs[0]);
 assert.equal(core.filterRecords(records,'cotización','all').length,0);
 assert.equal(core.filterRecords(records,'valdivia','Programada').length,1);
 assert.equal(core.filterRecords(records,'valdivia','Facturada').length,0);
 assert.equal(core.normalize('Operación Ágil'),'operacion agil');
 assert.equal(core.esc('<img onerror="x">'),'&lt;img onerror=&quot;x&quot;&gt;');
});
test('stage progression is immutable and stops at the final stage',()=>{
 const r={id:'demo',status:'Primera'};const statuses=['Primera','Segunda','Final'];
 const next=core.advance(r,statuses);
 assert.equal(r.status,'Primera');assert.equal(next.status,'Segunda');
 assert.equal(core.advance(core.advance(next,statuses),statuses).status,'Final');
});
test('CSV handles quoting, accented text and spreadsheet formulas',()=>{
 const csv=core.csv([['Código','Nombre'],['=1+1','dato; "texto"']]);
 assert.ok(csv.startsWith('\uFEFF'));assert.ok(csv.includes('"\'=1+1"'));assert.ok(csv.includes('"dato; ""texto"""'));
});
let JSDOM,VirtualConsole;
try{({JSDOM,VirtualConsole}=require(process.env.CLEVR_QA_JSDOM||'jsdom'));}catch{}
const delay=ms=>new Promise(r=>setTimeout(r,ms));
for(const cfg of configs)test('full portal '+cfg.id+': navigation, charts and suggested answers',{skip:!JSDOM&&'Install jsdom or set CLEVR_QA_JSDOM',timeout:15000},async()=>{
 const source=fs.readFileSync(path.join(__dirname,'../demos',cfg.id,'index.html'),'utf8');
 const errors=[],vc=new VirtualConsole();
 vc.on('jsdomError',e=>{if(!/Not implemented|Could not load/.test(e.message))errors.push(e.message);});
 vc.on('error',(...a)=>errors.push(a.map(String).join(' ')));
 const dom=new JSDOM(source,{url:'http://127.0.0.1/demos/'+cfg.id+'/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
  w.matchMedia=()=>({matches:true,addEventListener(){},addListener(){}});w.scrollTo=()=>{};w.scrollBy=()=>{};
  w.HTMLElement.prototype.scrollIntoView=()=>{};w.HTMLElement.prototype.scrollTo=()=>{};
  w.ResizeObserver=class{observe(){}disconnect(){}};w.IntersectionObserver=class{observe(){}disconnect(){}};
  w.HTMLCanvasElement.prototype.getContext=()=>new Proxy({measureText:t=>({width:String(t).length*7}),getImageData:()=>({data:new Uint8ClampedArray(4)})},{get:(o,k)=>k in o?o[k]:()=>{}});
 }});
 try{
  await delay(30);const w=dom.window,d=w.document;
  assert.equal(d.body.dataset.syntheticDemo,'v3');
  const state=JSON.parse(w.eval(cfg.id==='licitaciones'?'JSON.stringify({LICS,USERS,PROVEEDORES,R,HISTORICO})':'JSON.stringify(D)'));
  const inspect=(value,key='')=>{
   if(typeof value==='string'){
    for(const email of value.match(/[\w.+%-]+@[\w.-]+\.[a-z]{2,}/gi)||[])assert.match(email,/@(?:[\w-]+\.)*example\.com$/i,'reserved demo email domain');
    if(/^(phone|telefono|fono|mobile)$/.test(key)&&value)assert.equal(value.replace(/\D/g,''),'56900000000','non-dialable demo phone');
    if(/^(rut|rutBody|taxId)$/.test(key))assert.match(value,/^0[0.\-]*$/,'placeholder tax identifier');
    if(/^(address|direccion|dir)$/.test(key)&&value)assert.match(value,/Demo|Ejemplo/,'fictional address');
   }else if(Array.isArray(value))value.forEach(v=>inspect(v));
   else if(value&&typeof value==='object')Object.entries(value).forEach(([k,v])=>inspect(v,k));
  };
  inspect(state);
  assert.ok(d.querySelector('#root').textContent.length>500,'dashboard content');
  assert.ok(d.querySelectorAll('#root svg').length>5,'SVG interface and charts');
  assert.ok(d.querySelector('.clevr-mobile-view'),'mobile navigation');
  const routes=[...new Set([...d.querySelectorAll('.sb a[href^="#/"],.sidebar a[href^="#/"],.side a[href^="#/"]')].map(a=>a.getAttribute('href')))];
  assert.ok(routes.length>=8);
  for(const href of routes){w.location.hash=href.slice(1);await delay(8);assert.ok(d.querySelector('#root').textContent.length>300,href);}
  const agent=cfg.id==='inversionistas'?'assistant':cfg.id==='licitaciones'?'asesor':'asistente';
  w.location.hash='/'+agent;await delay(15);
  const questions=w.eval('typeof SUGGESTED!=="undefined"?SUGGESTED:typeof SUGGEST!=="undefined"?SUGGEST:typeof CHAT_SUG!=="undefined"?CHAT_SUG:SUGERENCIAS');
  assert.ok(questions.length>=6);
  for(const question of questions){
   const answer=w.eval((cfg.id==='licitaciones'?'responder':'answer')+'('+JSON.stringify(question)+')');
   const text=typeof answer==='string'?answer:JSON.stringify(answer);
   assert.ok(text.length>40,question);assert.doesNotMatch(text,/NaN|undefined|Invalid Date/,question);
  }
  assert.deepEqual(errors,[]);
 }finally{dom.window.close();}
});
test('published portal sources omit original client names and contacts',()=>{
 for(const cfg of configs){
  const source=fs.readFileSync(path.join(__dirname,'../demos',cfg.id,'index.html'),'utf8');
  assert.doesNotMatch(source,/Meridium|Tripfy|Litoral Austral|Linnaeus|ABL Energía|@litoralaustral|@meridium|@dlm\.|Natalia Claveria|Francisco Contreras/i);
  assert.ok(source.includes(cfg.name));
  assert.doesNotMatch(source,/data:image\/(png|jpeg|webp);base64/i,'no embedded original photos');
  for(const match of source.matchAll(/data:image\/svg\+xml;base64,([A-Za-z0-9+/=]+)/g))assert.match(Buffer.from(match[1],'base64').toString(),/Clev|Vehículo ilustrativo/,'Clevr illustrations only');
  assert.doesNotMatch(source,/fetch\s*\(|XMLHttpRequest|supabase\.co|firebaseio\.com/,'portals have no live data backend');
 }
});
