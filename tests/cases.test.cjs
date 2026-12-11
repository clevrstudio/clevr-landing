const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
let JSDOM;try{({JSDOM}=require(process.env.CLEVR_QA_JSDOM||'jsdom'));}catch{}
const root=path.resolve(__dirname,'..'),cases=JSON.parse(fs.readFileSync(path.join(root,'casos/cases.json'),'utf8'));
test('all six homepage case links lead to their detailed explanation',()=>{
 const home=fs.readFileSync(path.join(root,'index.html'),'utf8'),section=home.slice(home.indexOf('<!-- CASOS -->'),home.indexOf('<section id="propuesta"'));
 assert.equal(cases.length,6);
 for(const c of cases){assert.ok(section.includes('/casos/'+c.slug+'/'));const page=fs.readFileSync(path.join(root,'casos',c.slug,'index.html'),'utf8');assert.ok(page.includes('Impacto en tiempo y costos'));assert.ok(page.includes('supuestos de simulación'));assert.ok(page.includes('href="/favicon.svg?v=20261211"'));}
});
for(const c of cases)test('impact calculator '+c.slug+': initial values and edited scenario',{skip:!JSDOM},()=>{
 const dom=new JSDOM(fs.readFileSync(path.join(root,'casos',c.slug,'index.html'),'utf8'),{runScripts:'outside-only'});
 try{
  const w=dom.window,d=w.document;w.eval(fs.readFileSync(path.join(root,'casos/case.js'),'utf8'));
  const format=n=>new Intl.NumberFormat('es-CL',{maximumFractionDigits:1}).format(n)+' h';
  assert.equal(d.getElementById('saved-hours').textContent,format(c.volume*(c.before-c.after)/60));
  for(const [name,value]of Object.entries({volume:100,before:60,after:30,hourly:10000}))d.querySelector('[name="'+name+'"]').value=value;
  d.querySelector('[name="volume"]').dispatchEvent(new w.Event('input',{bubbles:true}));
  assert.equal(d.getElementById('saved-hours').textContent,'50 h');assert.equal(d.getElementById('time-value').textContent,new Intl.NumberFormat('es-CL',{style:'currency',currency:'CLP',maximumFractionDigits:0}).format(500000));
  d.querySelector('[name="after"]').value=70;d.querySelector('[name="after"]').dispatchEvent(new w.Event('input',{bubbles:true}));assert.equal(d.getElementById('saved-hours').textContent,'0 h');
 }finally{dom.window.close();}
});
test('favicon is a C mark and ICO contains three correctly bounded PNG sizes',()=>{
 const svg=fs.readFileSync(path.join(root,'favicon.svg'),'utf8');assert.ok(svg.includes('#3F4E65'));assert.ok(svg.includes('#E8622C'));
 const ico=fs.readFileSync(path.join(root,'favicon.ico'));assert.equal(ico.readUInt16LE(2),1);assert.equal(ico.readUInt16LE(4),3);
 for(let i=0;i<3;i++){const p=6+i*16;assert.equal(ico[p],[16,32,48][i]);const size=ico.readUInt32LE(p+8),offset=ico.readUInt32LE(p+12);assert.ok(offset+size<=ico.length);assert.equal(ico.subarray(offset,offset+8).toString('hex'),'89504e470d0a1a0a');}
});
