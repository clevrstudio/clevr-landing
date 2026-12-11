// Isolated Chromium QA against a local static copy; never attaches to a user browser.
const {chromium}=require(process.env.CLEVR_QA_PLAYWRIGHT||'playwright');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const root=path.resolve(__dirname,'..'),out=process.env.CLEVR_QA_OUTPUT||'/tmp/clevr-mobile-qa';
fs.mkdirSync(out,{recursive:true});
const mime={'.html':'text/html','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{
 let pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 if(['/talleres/','/cotizador/'].includes(pathname))pathname=pathname.slice(0,-1)+'.html';
 let p=path.join(root,pathname);
 if(!p.startsWith(root+path.sep)&&p!==root){res.writeHead(403).end();return;}
 try{if(fs.statSync(p).isDirectory())p=path.join(p,'index.html');res.setHeader('Content-Type',mime[path.extname(p)]||'application/octet-stream');res.end(fs.readFileSync(p));}catch{res.writeHead(404).end();}
});
(async()=>{
 await new Promise(r=>server.listen(8097,'127.0.0.1',r));
 const browser=await chromium.launch({headless:true});
 const report=[],errors=[];
 const check=async(page,label,width)=>{
  await page.waitForTimeout(90);
  const layout=await page.evaluate(()=>{
   const w=document.documentElement.clientWidth;
   const offenders=[...document.querySelectorAll('body *')].filter(e=>{
    const b=e.getBoundingClientRect(),s=getComputedStyle(e);
    if(!b.width||!b.height||s.display==='none'||s.visibility==='hidden'||b.right<=w+2)return false;
    for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement)if(/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflowX))return false;
    return true;
   }).slice(0,8).map(e=>({tag:e.tagName,cls:e.className?.baseVal||e.className,text:e.textContent.slice(0,65),right:Math.round(e.getBoundingClientRect().right)}));
   return {viewport:w,scroll:document.documentElement.scrollWidth,offenders};
  });
  report.push({page:label,width,...layout});
 };
 try{
  const context=await browser.newContext({reducedMotion:'reduce'}),page=await context.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  const cases=JSON.parse(fs.readFileSync(path.join(root,'casos/cases.json')));
  const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
  const staticPaths=[...new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname).filter(p=>!p.toLowerCase().includes('gimnas')).concat('/cotizador/'))];
  for(const width of [320,390,768,1440]){
   await page.setViewportSize({width,height:900});
   for(const p of staticPaths){
    await page.goto('http://127.0.0.1:8097'+p,{waitUntil:'networkidle'});
    if(p==='/'){
     await page.locator('#uni-stage').scrollIntoViewIfNeeded();await page.waitForTimeout(100);
     const positions=await page.locator('.uni-planet').evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return [Math.round(r.x),Math.round(r.y)];}));
     if(new Set(positions.map(JSON.stringify)).size!==9)throw Error('Planets must have distinct positions');
     await page.evaluate(()=>scrollTo(0,0));
    }
    await check(page,p,width);if(width===390)await page.screenshot({path:path.join(out,('page'+p).replace(/\//g,'_')+'.png'),fullPage:true});
   }
  }
  const ids=['ordenes-de-trabajo','inversionistas','licitaciones','gestion-ambiental','transporte','energia'];
  for(const id of ids){
   await page.setViewportSize({width:390,height:844});
   await page.goto('http://127.0.0.1:8097/demos/'+id+'/',{waitUntil:'networkidle'});
   await page.waitForSelector('.clevr-mobile-view');
   const routes=await page.locator('.clevr-mobile-view option').evaluateAll(opts=>opts.map(o=>o.value));
   if(routes.length<8)throw Error(id+' missing portal navigation');
   for(const width of [320,390,768,1440]){
    await page.setViewportSize({width,height:900});
    for(const route of routes){
     await page.evaluate(r=>{location.hash=r;},route);await check(page,id+route,width);
    }
    if(width===390){await page.evaluate(()=>{location.hash='#/';});await page.waitForTimeout(150);await page.screenshot({path:path.join(out,id+'-mobile.png'),fullPage:true});}
   }
   // Exercise touch navigation through the visible mobile section selector.
   await page.setViewportSize({width:390,height:844});
   await page.locator('.clevr-mobile-view').selectOption(routes.at(-1));
   if(!(await page.locator('#root').innerText()).trim())throw Error(id+' empty mobile view');
  }
 }finally{
  fs.writeFileSync(path.join(out,'layout.json'),JSON.stringify({report,errors},null,2));
  await browser.close();server.close();
 }
 const failures=report.filter(r=>r.scroll>r.viewport+2);
 console.log(JSON.stringify({checks:report.length,overflows:failures,errors},null,2));
 if(failures.length||errors.length)process.exitCode=1;
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
