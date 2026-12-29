{
/* Document request form */
const $=i=>document.getElementById(i),CH=183000,PAGE='https://claude.ai/artifact/4TgLUPVeJSX6twCfiKgGya',ORDER=['Master','Bachelor','Internships','Training and awards','Languages and admission','School'];
const el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const size=n=>n>1e6?(n/1e6).toFixed(1)+' MB':Math.max(1,Math.round(n/1e3))+' KB';
const b64=u=>{const o=[];for(let i=0;i<u.length;i+=24573)o.push(btoa(String.fromCharCode(...u.subarray(i,i+24573))));return o.join('')};
const raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const copy=async(t,say)=>{try{await navigator.clipboard.writeText(t);say('Copied.')}catch{say('Copying is not possible here. Please select the text and copy it.')}};

/* ---- visitor: request ---- */
const ticks=()=>[...document.querySelectorAll('#ask input[type=checkbox]:checked')].map(i=>i.value);
function msg(){const n=$('rn').value.trim(),c=$('rc').value.trim(),m=$('rm').value.trim(),t=ticks();
 const s='Hello Arnab,\n\n'+(t.length?'I would like to see these documents:\n'+t.map(x=>'- '+x).join('\n')+'\n\n':'I have a question about your documents.\n\n')+(m?m+'\n\n':'')+'Kind regards'+(n?'\n'+n:'')+(c?'\n'+c:'');
 $('rp').textContent=s;$('rmail').href='mailto:arnab.sau.de@gmail.com?subject='+encodeURIComponent('Document request'+(c?', '+c:n?', '+n:''))+'&body='+encodeURIComponent(s.replace(/\n/g,'\r\n'));$('rwa').href='https://wa.me/4915565861394?text='+encodeURIComponent(s);
 $('rcount').textContent=t.length?t.length+(t.length==1?' document':' documents')+' selected':'No document selected yet'}
$('ask').addEventListener('input',msg);$('ask').onsubmit=e=>e.preventDefault();$('rcopy').onclick=()=>copy($('rp').textContent,t=>$('rmsg').textContent=t);msg();
const hot=window.claude?.hot;hot?.snapshot?.(()=>({n:$('rn').value,c:$('rc').value,m:$('rm').value,t:ticks()}));hot?.ready?.(d=>{if(!d||!d.t)return;$('rn').value=d.n||'';$('rc').value=d.c||'';$('rm').value=d.m||'';document.querySelectorAll('#ask input[type=checkbox]').forEach(i=>i.checked=d.t.includes(i.value));msg()});

}
