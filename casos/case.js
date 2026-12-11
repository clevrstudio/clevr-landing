(function(){
 const form=document.getElementById('impact-calculator');if(!form)return;
 const money=n=>new Intl.NumberFormat('es-CL',{style:'currency',currency:'CLP',maximumFractionDigits:0}).format(n);
 const num=n=>new Intl.NumberFormat('es-CL',{maximumFractionDigits:1}).format(n);
 function calculate(){
  const val=id=>Math.max(0,Number(form.querySelector('[name="'+id+'"]').value)||0);
  const volume=val('volume'),before=val('before'),after=val('after'),hourly=val('hourly');
  const manual=volume*before/60,assisted=volume*after/60,hours=Math.max(0,manual-assisted),value=hours*hourly,max=Math.max(manual,assisted,1);
  document.getElementById('saved-hours').textContent=num(hours)+' h';
  document.getElementById('time-value').textContent=money(value);
  document.getElementById('annual-value').textContent=money(value*12);
  document.getElementById('before-hours').textContent=num(manual)+' h';document.getElementById('after-hours').textContent=num(assisted)+' h';
  document.getElementById('before-bar').style.width=manual/max*100+'%';document.getElementById('after-bar').style.width=assisted/max*100+'%';
 }
 form.addEventListener('input',calculate);form.addEventListener('submit',e=>e.preventDefault());calculate();
})();
