(function(global){
 'use strict';
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const filterRecords=(rows,q,status)=>rows.filter(r=>(!status||status==='all'||r.status===status)&&normalize(Object.values(r).join(' ')).includes(normalize(q)));
 const advance=(record,statuses)=>({...record,status:statuses[Math.min(statuses.indexOf(record.status)+1,statuses.length-1)]});
 const csv=rows=>'\uFEFF'+rows.map(row=>row.map(v=>{let text=String(v??'');if(typeof v==='string'&&/^[\s]*[=+@-]/.test(text))text="'"+text;return '"'+text.replaceAll('"','""')+'"';}).join(';')).join('\r\n');
 const createRecords=cfg=>cfg.items.map((r,i)=>({id:r[0],name:r[1],person:r[2],status:r[3],value:r[4],date:'2026-12-'+String(12+i).padStart(2,'0')}));
 const core={esc,normalize,filterRecords,advance,csv,createRecords};
 if(typeof module!=='undefined')module.exports=core;
 global.ClevrDemoCore=core;
 if(typeof document==='undefined')return;
 const icons={home:'<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z"/>',layers:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',chart:'<path d="M3 3v18h18M7 15l4-5 4 2 6-7"/>',file:'<path d="M14 2H5v20h14V7zM14 2v6h5M8 12h8M8 16h6"/>',flask:'<path d="M9 3h6M10 3v7L4 20q-1 2 2 2h12q3 0 2-2l-6-10V3M8 14h8"/>',route:'<circle cx="5" cy="5" r="3"/><circle cx="19" cy="19" r="3"/><path d="M8 5h8a4 4 0 0 1 0 8H8a4 4 0 0 0 0 8h8"/>',bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-8z"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',map:'<path d="m2 5 6-3 8 3 6-3v17l-6 3-8-3-6 3zM8 2v17M16 5v17"/>',users:'<circle cx="9" cy="8" r="4"/><path d="M2 22v-3a7 7 0 0 1 14 0v3M17 4a4 4 0 0 1 0 8M18 15a6 6 0 0 1 4 6"/>',calendar:'<rect x="3" y="5" width="18" height="17" rx="2"/><path d="M7 2v6M17 2v6M3 11h18"/>',download:'<path d="M12 2v14m-5-5 5 5 5-5M3 18v4h18v-4"/>',plus:'<path d="M12 4v16M4 12h16"/>',spark:'<path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',check:'<path d="m4 12 5 5L20 6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'};
 const icon=n=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+(icons[n]||icons.layers)+'</svg>';
 function initCatalog(){
  const list=document.getElementById('catalog-grid');if(!list)return;
  const draw=tag=>{list.innerHTML=global.CLEVR_DEMOS.filter(c=>!tag||c.tag===tag).map(c=>'<article class="portal-card"><div class="portal-cover" aria-hidden="true"><div class="mini-shell"><div class="mini-side"><i></i><i></i><i></i><i></i><i></i></div><div class="mini-body"><div class="mini-head"></div><div class="mini-metrics"><i></i><i></i><i></i></div><div class="mini-chart"></div><div class="mini-lines"></div></div></div></div><div class="portal-info"><span class="eyebrow">'+esc(c.tag)+'</span><h2>'+esc(c.name)+'</h2><p>'+esc(c.description)+'</p><a href="/demos/'+c.id+'/">Explorar portal '+icon('arrow')+'</a></div></article>').join('');};
  document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});draw(b.dataset.filter);}));draw('');
 }
 initCatalog();
})(typeof window!=='undefined'?window:globalThis);
