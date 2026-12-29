{
/* Document request form */
const $=i=>document.getElementById(i);
const copy=async(t,say)=>{try{await navigator.clipboard.writeText(t);say('Copied.')}catch{say('Copying is not possible here. Please select the text and copy it.')}};

/* ---- visitor: request ---- */
const ticks=()=>[...document.querySelectorAll('#ask input[type=checkbox]:checked')].map(i=>i.value);
function msg(){const n=$('rn').value.trim(),c=$('rc').value.trim(),m=$('rm').value.trim(),t=ticks();
 const s='Hello Arnab,\n\n'+(t.length?'I would like to see these documents:\n'+t.map(x=>'- '+x).join('\n')+'\n\n':'I have a question about your documents.\n\n')+(m?m+'\n\n':'')+'Kind regards'+(n?'\n'+n:'')+(c?'\n'+c:'');
 $('rp').textContent=s;$('rmail').href='mailto:arnab.sau.de@gmail.com?subject='+encodeURIComponent('Document request'+(c?', '+c:n?', '+n:''))+'&body='+encodeURIComponent(s.replace(/\n/g,'\r\n'));$('rwa').href='https://wa.me/4915565861394?text='+encodeURIComponent(s);
 $('rcount').textContent=t.length?t.length+(t.length==1?' document':' documents')+' selected':'No document selected yet'}
$('ask').addEventListener('input',msg);$('ask').onsubmit=e=>e.preventDefault();$('rcopy').onclick=()=>copy($('rp').textContent,t=>$('rmsg').textContent=t);msg();

}
