{
/* 3D viewer for the SolidWorks parts in parts.json (positions in 1/100 mm) */
const $=i=>document.getElementById(i),cv=$('cv'),gl=cv.getContext('webgl',{antialias:true,alpha:true});
const INFO={all:['Two 9 g servos move the panel, each through 180°. The lower one sits in the base and turns everything above it. The upper one sits in the opening of the U-clamp and tilts the panel holder. Together they can point the panel anywhere in the sky.',134],frame:['U-clamp, 104 × 62 × 20 mm. The upper servo fits into the opening on the side, the lower servo turns the clamp at the hole in the middle.',68],cradle:['Panel holder, 110 × 32 × 27 mm. It fits over the U-clamp, tilts with the servo and carries the small solar panel.',68],plate:['Nameplate, 44 × 22 × 3.5 mm. I designed it for fun, with our SolarNexus logo and THM × CESI.',27],box:['Base, 116 × 116 × 100 mm with 2 mm walls. The lower servo sits in the slot at the top.',106],servo:['9 g servo motor, about 23 × 12 × 29 mm. The tracker uses two of them: one in the base for the direction, one in the U-clamp for the tilt. Each turns through 180°.',25],sun:['Small solar panel, mounted on the panel holder. In our test it gave up to 707 mW.',74],ina:['INA219 sensor board. It sits between the panel and the load, measures voltage and current, and sends both to the Arduino, which gives us the power.',21],uno:['Arduino board, the microcontroller of the tracker. It reads the INA219 sensor and moves the two servos. We wrote the program in the Arduino IDE and loaded it onto the board over USB.',43]};
let mode='all',yaw=-.75,pit=.4,P=null,ready=false;
const C=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const mul=(a,b)=>{const r=[];for(let c=0;c<3;c++)for(let i=0;i<3;i++)r.push(a[i]*b[c*3]+a[i+3]*b[c*3+1]+a[i+6]*b[c*3+2]);return r};
const rx=a=>[1,0,0,0,Math.cos(a),Math.sin(a),0,-Math.sin(a),Math.cos(a)],ry=a=>[Math.cos(a),0,-Math.sin(a),0,1,0,Math.sin(a),0,Math.cos(a)];
function text(){$('cadt').textContent=INFO[mode][0];$('tilt').hidden=mode!='all';$('tiv').textContent=$('ti').value+'°';$('rov').textContent=$('rot').value+'°';document.querySelectorAll('#cadb button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==mode))}
let pr,U,A;
function draw(){text();if(!ready)return;const d=Math.min(2,devicePixelRatio||1),w=cv.width=cv.clientWidth*d,h=cv.height=cv.clientHeight*d;gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(16640);
 const s=1/INFO[mode][1]*(w<h*1.25?w/h/1.25:1),V=mul(rx(pit),ry(yaw));gl.uniform2f(U.s,s*h/w,s);
 const one=(o,M,col,y,bare,at)=>{gl.uniformMatrix3fv(U.m,false,mul(V,M));const t=at||[0,0,0],q=[0,1,2].map(i=>V[i]*t[0]+V[i+3]*t[1]+V[i+6]*t[2]);gl.uniform3f(U.o,q[0]*s*h/w,(q[1]+y)*s,q[2]);
  gl.uniform3fv(U.c,col);gl.uniform1f(U.l,0);gl.bindBuffer(34962,o.p);gl.enableVertexAttribArray(A.p);gl.vertexAttribPointer(A.p,3,5122,false,0,0);gl.bindBuffer(34962,o.n);gl.enableVertexAttribArray(A.n);gl.vertexAttribPointer(A.n,3,5120,true,0,0);gl.bindBuffer(34963,o.i);gl.drawElements(4,o.ni,5123,0);if(bare)return;
  gl.uniform1f(U.l,1);gl.uniform3fv(U.c,o.ec||[.05,.05,.06]);gl.disableVertexAttribArray(A.n);gl.vertexAttrib3f(A.n,0,0,1);gl.bindBuffer(34962,o.e);gl.vertexAttribPointer(A.p,3,5122,false,0,0);gl.drawArrays(1,0,o.ne)};
 const many=(l,M,y,at)=>{for(const[o,c]of l)one(o,M,c,y,0,at)},I=[1,0,0,0,1,0,0,0,1],W=[.93,.92,.89],R=[.88,.17,.13];
 if(mode=='all'){const Y=ry(+$('rot').value*Math.PI/180),K=mul(Y,rx(+$('ti').value*Math.PI/180)),y=46*Math.cos(pit),T=(M,a)=>[0,1,2].map(i=>M[i]*a[0]+M[i+3]*a[1]+M[i+6]*a[2]);
  one(P.box,I,W,y,0,[-5.5,-111,0]);many(P.servoBody,I,y,[-5.5,-58.6,0]);one(P.shaft,Y,W,y,0,[0,-47.5,0]);
  one(P.frame,Y,W,y);many(P.servoBody,mul(Y,[0,1,0,1,0,0,0,0,-1]),y,T(Y,[44.6,-5.5,.3]));one(P.cradle,K,R,y);many(P.panel,K,y,T(K,[0,25.6,0]))}
 else if(mode=='frame')one(P.frame,I,W,14*Math.cos(pit));else if(mode=='cradle')one(P.cradle,I,R,-6*Math.cos(pit));else if(mode=='plate'){one(P.plate,I,R,0);one(P.logo,I,[1.1,1.08,1.04],0,1)}else if(mode=='box')one(P.box,I,W,0);else if(mode=='servo')many(P.servo,I,0,[-2.5,2.5,0]);else if(mode=='sun')many(P.sun,I,0);else if(mode=='uno')many(P.uno,I,-3,[3,0,0]);else many(P.ina,I,-1,[0,-1,0])}
async function load(){try{if(!gl)throw 0;const j=await(await fetch('parts.json')).json(),B=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 pr=gl.createProgram();gl.attachShader(pr,C(35633,'attribute vec3 p,n;uniform mat3 m;uniform vec2 s;uniform vec3 o;uniform mediump float l;varying vec3 N;void main(){vec3 q=m*(p/100.);N=m*n;gl_Position=vec4(q.x*s.x+o.x,q.y*s.y+o.y,-(q.z+o.z)/260.-l*.002,1.);}'));
 gl.attachShader(pr,C(35632,'precision mediump float;varying vec3 N;uniform vec3 c;uniform float l;void main(){vec3 n=normalize(N);float d=.34+.5*max(dot(n,normalize(vec3(-.45,.8,.6))),0.)+.2*max(n.z,0.);gl_FragColor=l>.5?vec4(c,1.):vec4(c*d,1.);}'));
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,35714))throw 0;gl.useProgram(pr);U={};for(const k of['m','s','o','l','c'])U[k]=gl.getUniformLocation(pr,k);A={p:gl.getAttribLocation(pr,'p'),n:gl.getAttribLocation(pr,'n')};gl.enable(2929);
 const nb=(k,d)=>{const b=gl.createBuffer();gl.bindBuffer(k,b);gl.bufferData(k,d,35044);return b};P={};
 for(const k in j){const o=j[k],n=B(o.n),i=B(o.i),e=B(o.e);
  P[k]={p:nb(34962,B(o.p)),n:nb(34962,n),i:nb(34963,i),e:nb(34962,e),ni:i.length/2,ne:e.length/6}}
 const box=(X,Yy,Z,c=[0,0,0],lines=[])=>{const v=[],m=[],ix=[],e=[];for(let a=0;a<3;a++)for(const g of[-1,1]){const k=v.length/3,b=(a+1)%3,d=(a+2)%3;for(const[p,q]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const t=[0,0,0],r=[0,0,0];t[a]=g;t[b]=p;t[d]=q;r[a]=127*g;v.push(...t.map((x,i)=>Math.round((x*[X,Yy,Z][i]/2+c[i])*100)));m.push(...r)}ix.push(k,k+1,k+2,k,k+2,k+3);for(let i=0;i<4;i++){const f=(k+i)*3,h=(k+(i+1)%4)*3;e.push(...v.slice(f,f+3),...v.slice(h,h+3))}}
  for(const l of lines)e.push(...l.map(x=>Math.round(x*100)));return{p:nb(34962,new Int16Array(v)),n:nb(34962,new Int8Array(m)),i:nb(34963,new Uint16Array(ix)),e:nb(34962,new Int16Array(e)),ni:ix.length,ne:e.length/3}};
 const tube=(r,H,c,ax=1,sg=28,ln=1)=>{const v=[],m=[],ix=[],e=[],A=(ax+1)%3,D=(ax+2)%3,pt=(a,h,R=r)=>{const t=[0,0,0];t[ax]=h;t[A]=R*Math.cos(a);t[D]=R*Math.sin(a);return t.map((x,i)=>Math.round((x+c[i])*100))};
  for(let k=0;k<sg;k++){const a=k/sg*2*Math.PI,b=(k+1)/sg*2*Math.PI,q=v.length/3;for(const[g,h]of[[a,-H/2],[b,-H/2],[b,H/2],[a,H/2]]){const n=[0,0,0];n[A]=127*Math.cos(g);n[D]=127*Math.sin(g);v.push(...pt(g,h));m.push(...n)}ix.push(q,q+1,q+2,q,q+2,q+3);
   for(const h of[-H/2,H/2]){const z=v.length/3,n=[0,0,0];n[ax]=127*Math.sign(h);for(const p of[pt(0,h,0),pt(a,h),pt(b,h)]){v.push(...p);m.push(...n)}ix.push(z,z+1,z+2);if(ln)e.push(...pt(a,h),...pt(b,h))}}
  return{p:nb(34962,new Int16Array(v)),n:nb(34962,new Int8Array(m)),i:nb(34963,new Uint16Array(ix)),e:nb(34962,new Int16Array(e)),ni:ix.length,ne:e.length/3}};
 const BL=[.12,.36,.86],WH=[.95,.95,.93],BK=[.13,.13,.15],GD=[.85,.66,.25],SV=[.72,.74,.76];
 /* servo: y = 0 is the top of the mounting ears, the shaft stands at x = 5.5 */
 const wires=[[-1.3,[.36,.2,.1]],[0,[.8,.1,.08]],[1.3,[.95,.5,.08]]].map(([z,c])=>[box(9,1.1,1.1,[-15.4,-15.5,z]),c]);
 P.servoBody=[[box(22,18.4,11.2,[0,-9.2,0]),BL],[box(32,2.4,11.2,[0,-1.2,0]),BL],[tube(1.05,2.7,[-13.8,-1.2,0]),BK],[tube(1.05,2.7,[13.8,-1.2,0]),BK],[box(22,4.3,11.2,[0,2.15,0]),BL],[tube(5.6,4,[5.5,6.3,0]),BL],[tube(2.6,4,[-.6,6.3,0]),BL],[box(15,9,.3,[0,-10,5.7]),[.9,.9,.88]],[tube(2.3,3,[5.5,9.6,0]),GD]];
 P.servo=[...P.servoBody,...wires,[tube(3.4,2.6,[5.5,11.4,0]),WH],[box(16,1.5,4.4,[12.5,12,0]),WH],[tube(2.2,1.5,[20.5,12,0]),WH],[tube(1.2,.6,[5.5,13,0],1,16),SV],[tube(.5,1.8,[13,12,0],1,12,0),BK],[tube(.5,1.8,[16,12,0],1,12,0),BK],[tube(.5,1.8,[19,12,0],1,12,0),BK]];
 P.shaft=box(6,4,6);
 const cells=[];for(let a=0;a<10;a++)for(const z of[-14,14])cells.push([box(9.6,.4,26.6,[-47.25+a*10.5,1.35,z]),[.09,.17,.46]]);
 P.sun=[[box(110,2.4,60,[0,0,0]),[.82,.84,.86]],[box(106.5,.3,56.5,[0,1.15,0]),[.05,.07,.14]],...cells,[box(106,.3,.7,[0,1.5,-14]),SV],[box(106,.3,.7,[0,1.5,14]),SV],[box(12,2.2,8,[-42,-2.2,0]),BK],[box(1.1,1.1,26,[-44,-2.6,16]),[.8,.1,.08]],[box(1.1,1.1,26,[-40,-2.6,16]),BK]];
 const pins=[];for(let k=0;k<6;k++){const x=-6.35+k*2.54;pins.push([box(.7,11,.7,[x,-1.6,9]),GD],[box(1.7,.2,1.7,[x,.9,9]),GD])}
 const holes=[];for(const x of[-10.6,10.6])for(const z of[-9,9])holes.push([tube(1.9,1.7,[x,0,z],1,20,0),GD],[tube(1.15,1.8,[x,0,z],1,20,0),[.05,.05,.06]]);
 const legs=[];for(let k=0;k<4;k++)for(const z of[-1,1])legs.push([box(.4,.35,1.1,[-3.5+(-.98+k*.65),.98,2.5+z*1.9]),SV]);
 P.ina=[[box(25.5,1.6,22.3),[.24,.13,.5]],...holes,...pins,[box(15.3,2.5,2.5,[0,-2.05,9]),BK],[box(10.2,9,7.8,[0,5.3,-7.4]),[.1,.42,.75]],[tube(1.9,.4,[-2.6,9.9,-7],1,20),SV],[tube(1.9,.4,[2.6,9.9,-7],1,20),SV],[box(3.2,.25,.5,[-2.6,10.15,-7]),BK],[box(3.2,.25,.5,[2.6,10.15,-7]),BK],[box(3.4,3.2,.3,[-2.6,3.6,-11.35]),BK],[box(3.4,3.2,.3,[2.6,3.6,-11.35]),BK],
  [box(3,1.1,2.9,[-3.5,1.4,2.5]),BK],...legs,[box(6.3,.7,3.2,[5,1.15,1.4]),BK],[box(1,.75,3.2,[1.95,1.15,1.4]),SV],[box(1,.75,3.2,[8.05,1.15,1.4]),SV],[box(1.6,.6,.9,[-8.4,1.1,3.2]),[.75,.6,.4]],[box(1.6,.6,.9,[-8.4,1.1,.6]),BK]];
 /* Arduino board, 68.6 x 53.4 mm, drawn as a typical example without any logo */
 const HD=[.17,.17,.19],DK=[.03,.03,.04],PC=[.03,.5,.57],un=[],head=(n,x,z)=>{un.push([box(n*2.54,8.5,2.5,[x+n*1.27,5.05,z]),HD]);for(let k=0;k<n;k++)un.push([box(1.1,.2,1.1,[x+1.27+k*2.54,9.35,z]),DK],[box(.6,2.4,.6,[x+1.27+k*2.54,-1.8,z]),SV])};
 un.push([box(68.6,1.6,53.4),PC]);head(10,-15.8,-24.2);head(8,11.2,-24.2);head(8,-7.4,24.2);head(6,15.4,24.2);
 for(const[x,z]of[[-19.6,-23.4],[-20.6,23.6],[31.8,-7.6],[31.8,20.2]])un.push([tube(2.3,1.75,[x,0,z],1,20,0),SV],[tube(1.6,1.85,[x,0,z],1,20,0),DK]);
 un.push([box(16.2,10.8,12,[-32.4,6.2,-11.5]),SV],[box(.3,7.6,8.4,[-40.55,6.2,-11.5]),DK],[box(1,3.2,5.6,[-40.3,6.4,-11.5]),WH]);
 un.push([box(3.4,10.8,9,[-37.4,6.2,18.4]),BK],[box(10.4,7.4,9,[-30.6,4.5,18.4]),BK],[tube(4.4,10.4,[-30.6,7,18.4],0,28,0),BK],[tube(3.1,.3,[-39.15,6.6,18.4],0,24),DK],[tube(1,.8,[-39.2,6.6,18.4],0,16),GD]);
 un.push([box(35.4,3.4,6.6,[13.2,4,12.6]),[.2,.2,.22]],[box(35.6,1.6,9.4,[13.2,1.6,12.6]),HD],[tube(1.1,.1,[-2.6,5.75,12.6],1,16),DK],[box(18,.06,.5,[13,5.74,11.8]),SV],[box(12,.06,.5,[10,5.74,13.4]),SV]);for(let k=0;k<14;k++)for(const z of[-1,1])un.push([box(1.1,2.2,.35,[-3.3+k*2.54,3.2,12.6+z*3.7]),SV]);
 for(const z of[13.4,20.8])un.push([tube(3.1,1,[-19.4,1.3,z-1.6]),HD],[tube(3,5.2,[-19.4,4.3,z-1.6]),SV],[box(2.2,.1,4.4,[-20.9,6.95,z-1.6]),HD]);
 un.push([box(6.4,1,6.4,[-11.4,1.3,-8.6]),BK],[box(6.6,1.7,3.6,[-25,1.7,6.6]),BK],[box(3.2,.9,1.6,[-25,1.3,3.9]),SV],[box(9.6,3.4,3.8,[-17.6,2.5,-2.6]),SV]);
 un.push([box(6.2,3.2,6.2,[-28,2.4,-22.6]),SV],[tube(1.7,1.6,[-28,4.8,-22.6]),[.8,.15,.1]]);
 for(const[X,Z]of[[28.2,1.6],[-13,-16.6]]){un.push([box(5.2,2.5,7.6,[X,2,Z]),HD]);for(const a of[-1.27,1.27])for(const b of[-2.54,0,2.54])un.push([box(.6,6,.6,[X+a,6,Z+b]),GD])}
 for(const[x,z,c]of[[22,-10,[.2,.85,.3]],[-4,-15,[.95,.75,.15]],[-4,-11.5,[.95,.75,.15]],[-4,-8,[.95,.75,.15]]])un.push([box(2,.9,1.2,[x,1.25,z]),c]);
 for(const[x,z]of[[4,-14],[4,-10.5],[8,-14],[8,-10.5],[-6,4],[-2,4],[2,4],[17,-14]])un.push([box(1.8,.6,1,[x,1.1,z]),(x+z)%2?BK:[.72,.6,.42]]);P.uno=un;
 P.panel=P.sun;ready=true;draw()}catch(e){cv.parentNode.hidden=true;$('cadb').hidden=true;$('tilt').hidden=true;$('cadt').textContent='The 3D view could not be loaded in this browser.'}}
$('cadb').onclick=e=>{const b=e.target.closest('button');if(b){mode=b.dataset.m;if(mode=='plate'){yaw=0;pit=1.05}else if(mode=='box'){yaw=-.75;pit=.5}else if(mode=='sun'){yaw=-.5;pit=.75}else if(mode=='ina'){yaw=.6;pit=.8}else if(mode=='uno'){yaw=.5;pit=.85}else if(mode=='servo'){yaw=-.6;pit=.4}else{yaw=-.75;pit=mode=='all'?.4:.55}draw()}};
$('ti').oninput=$('rot').oninput=draw;let drag=null;
cv.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!drag)return;yaw+=(e.clientX-drag[0])*.01;pit=Math.max(-1.5,Math.min(1.5,pit+(e.clientY-drag[1])*.01));drag=[e.clientX,e.clientY];draw()});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>drag=null);
cv.addEventListener('keydown',e=>{const k={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,-.15],ArrowDown:[0,.15]}[e.key];if(k){e.preventDefault();yaw+=k[0];pit=Math.max(-1.5,Math.min(1.5,pit+k[1]));draw()}});
text();const cadro=new ResizeObserver(()=>draw());cadro.observe(cv);load();
}
