{
/* Measured power in mW, from the final presentation (June 2026). Columns: direction 140° to 220° in steps of 10°. null: no value given. */
const $=i=>document.getElementById(i),T=[0,20,30,40,60],D={
 0:[451.96,464.4,466.54,469.61,468.08,476.7,493.56,491.05,494.51],
 20:[null,600.54,611.72,632.58,631.15,644.04,658.51,645.84,659.96],
 30:[569.34,614.52,651.98,665.08,682.74,689.43,703.64,679.78,696.89],
 40:[552.55,601.93,645.84,666.17,682.37,701.39,707.41,673.88,692.4],
 60:[407.59,469.3,519.73,549.23,575.11,599.85,603.33,570.36,575.79]};
let t=40;
const txt=(x,y,s,c,a='start',z=14)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${z}" font-weight="600" text-anchor="${a}">${s}</text>`;
function draw(){const W=$('sp').clientWidth,i=(+$('spd').value-140)/10,X=k=>40+k*(W-92)/8,Y=v=>300-(v-400)*.82,v=D[t][i];
 const order=[...T.filter(a=>a!=t),t];
 $('sp').innerHTML=[400,500,600,700].map(g=>`<path d="M36 ${Y(g)}H${W-46}" stroke="#3a3a3e"/>`+txt(0,Y(g)+5,g,'#a5a39d')).join('')+txt(0,16,'Power in mW','#a5a39d')
 +[0,2,4,6,8].map(k=>txt(X(k),328,140+k*10+'°','#a5a39d','middle')).join('')
 +`<path d="M${X(i)} 30V306" stroke="#eceae4" stroke-dasharray="4 5"/>`
 +order.map(a=>{const p=D[a].map((q,k)=>q==null?null:[X(k),Y(q)]).filter(Boolean),c=a==t?'#ff4034':'#7d7b76';return`<polyline fill="none" stroke="${c}" stroke-width="${a==t?4:2}" stroke-linejoin="round" points="${p.map(q=>q.map(n=>n.toFixed(1)).join()).join(' ')}"/>`}).join('')
 +T.map(a=>{const y=Y(D[a][8])+({30:-6,40:12,20:16}[a]||5);return txt(W-44,y,a+'°',a==t?'#ff4034':'#a5a39d')}).join('')
 +(v==null?'':`<circle cx="${X(i)}" cy="${Y(v)}" r="7" fill="#ff4034" stroke="#fff" stroke-width="2.500"/>`);
 $('spw').textContent=v==null?'No value':Math.round(v)+' mW';$('spt').textContent=v==null?'at this point':'measured at this position';$('spdv').textContent=$('spd').value+'°';
 for(const b of $('spb').children)b.setAttribute('aria-pressed',b.dataset.a==t)}
$('spb').innerHTML=T.map(a=>`<button data-a="${a}" aria-pressed="false">${a==0?'Flat':a+'°'}</button>`).join('');
$('spb').onclick=e=>{const b=e.target.closest('button');if(b){t=+b.dataset.a;draw()}};$('spd').oninput=draw;
const spro=new ResizeObserver(draw);spro.observe($('sp'));draw();
}
