const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
let JSDOM,VirtualConsole;
try{({JSDOM,VirtualConsole}=require(process.env.CLEVR_QA_JSDOM||'jsdom'));}catch{}
const root=path.resolve(__dirname,'..');
const data=fs.readFileSync(path.join(root,'universo-data.js'),'utf8');
const context={window:{}};vm.runInNewContext(data,context);const areas=context.window.CLEVR_UNIVERSE_DATA;
test('documented process catalog covers nine areas and puts quality first',()=>{
 assert.equal(areas.length,9);assert.equal(areas.reduce((n,a)=>n+a.mods.length,0),53);
 assert.equal(areas[0].id,'calidad');assert.match(areas[0].mods[0][0],/informes de calidad/);
 assert.ok(areas.every(a=>a.mods.every(m=>m.length===3&&m[0]&&m[1]&&m[2])));
});
test('title overrides inherited last-line justification and original blue is restored',{skip:!JSDOM},()=>{
 let html=fs.readFileSync(path.join(root,'index.html'),'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
 for(const file of ['universo.css','process-refresh.css']){
  const css=fs.readFileSync(path.join(root,file),'utf8');
  html=html.replace(new RegExp('<link[^>]+href="/'+file.replace('.','\\.')+'"[^>]*>'),'<style>'+css+'</style>');
 }
 const dom=new JSDOM(html,{virtualConsole:new VirtualConsole()});
 try{
  const title=dom.window.document.getElementById('uni-title'),style=dom.window.getComputedStyle(title);
  assert.equal(style.textAlign,'left');assert.equal(style.textAlignLast,'left');
  assert.equal(title.textContent,'Expertos enprocesos.');
  const css=fs.readFileSync(path.join(root,'universo.css'),'utf8');assert.match(css,/--space:#121822/);assert.match(css,/--navy:#3f4e65/);
 }finally{dom.window.close();}
});
test('all planet processes are selectable and search opens the matching detail',{skip:!JSDOM},()=>{
 const source=fs.readFileSync(path.join(root,'index.html'),'utf8'),section=source.match(/<section id="universo-clevr"[\s\S]*?<\/section>/)[0];
 const dom=new JSDOM(section,{runScripts:'outside-only',pretendToBeVisual:true});
 try{
  const w=dom.window;
  w.matchMedia=q=>({matches:q.includes('prefers-reduced-motion')});w.ResizeObserver=class{observe(){}};w.IntersectionObserver=class{observe(){}};
  w.HTMLCanvasElement.prototype.getContext=()=>new Proxy({},{get:()=>()=>{}});
  w.eval(data);w.eval(fs.readFileSync(path.join(root,'universo.js'),'utf8'));
  const d=w.document;assert.equal(d.querySelectorAll('.uni-planet').length,9);assert.equal(d.querySelectorAll('.uni-mod').length,53);
  d.querySelector('.uni-planet').click();d.querySelector('[data-m="0"]').click();
  assert.match(d.querySelector('.uni-detail').textContent,/Revisión de informes de calidad/);
  d.querySelector('.uni-core').click();
  const input=d.getElementById('uni-process-search');input.value='calidad';input.dispatchEvent(new w.Event('input',{bubbles:true}));
  assert.ok(d.querySelectorAll('.uni-search-matches button').length>0);d.querySelector('.uni-search-matches button').click();
  assert.ok(d.querySelector('.uni-detail'));assert.match(d.querySelector('.uni-detail').textContent,/calidad/i);
 }finally{dom.window.close();}
});
