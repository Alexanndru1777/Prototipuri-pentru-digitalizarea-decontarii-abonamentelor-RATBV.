const D=(id)=>document.getElementById(id);
const ron=(v)=>new Intl.NumberFormat('ro-RO',{style:'currency',currency:'RON'}).format(Number(v)||0);
const numeric=(id,def=0)=>{const x=Number(D(id)?.value);return Number.isFinite(x)&&x>=0?x:def;};
function finance(price,rate){const p=Math.max(0,Number(price)||0),r=Number(rate)||0;return {price:p,rate:r,reimb:Math.round(p*r)/100,own:Math.round(p*100-Math.round(p*r))/100};}
function status(id,message,type='info'){const el=D(id);if(!el)return;el.className='notice '+type;el.textContent=message;el.hidden=false;}
function initLinks(){document.querySelectorAll('[data-home]').forEach(a=>a.href='index.html');}
