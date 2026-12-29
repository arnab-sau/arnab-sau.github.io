{
/* Realistic view of the tracker beside one lying flat, lit by the sun of the chosen time. Uses parts.json. The simple drawing (#so) stays if this cannot run. */
const $=i=>document.getElementById(i),old=$('so'),fr=old.parentNode,cv=document.createElement('canvas'),LB=[['Tracking',-122,-60],['Lying flat',122,60]];
const go=async()=>{const gl=cv.getContext('webgl',{antialias:true,alpha:false});if(!gl)return;
const j=await(await fetch('parts.json')).json(),B=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[35633,v],[35632,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(p,o)}
 gl.bindAttribLocation(p,0,'p');gl.bindAttribLocation(p,1,'n');gl.linkProgram(p);if(!gl.getProgramParameter(p,35714))throw Error(gl.getProgramInfoLog(p));
 const u={};for(let i=gl.getProgramParameter(p,35718);i--;){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}};
const H='precision highp float;';
const NO='float h(vec2 a){return fract(sin(dot(a,vec2(41.3,289.1)))*43758.5);}float ns(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float fb(vec2 a){return ns(a)*.5+ns(a*2.1+3.)*.27+ns(a*4.3+7.)*.15+ns(a*8.7)*.08;}';
const HAZ='vec3 haze(float e){return mix(vec3(.95,.42,.17),vec3(.58,.74,.88),smoothstep(.05,.6,e));}';
const sky=prog(H+'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,.999,1.);}',H+NO+HAZ+`varying vec2 v;uniform vec2 su;uniform float e,as,hz;void main(){float y=(v.y-hz)/(1.-hz);
 vec3 top=mix(vec3(.05,.09,.24),vec3(.06,.22,.58),smoothstep(0.,.6,e)),c=mix(haze(e),top,pow(clamp(y,0.,1.),.62));vec2 d=(v-su)*vec2(as,1.);float r=length(d);
 vec3 sc=mix(vec3(1.,.5,.2),vec3(1.,.93,.78),smoothstep(0.,.55,e));float cl=smoothstep(.5,.8,fb(vec2(v.x*as*1.3+2.,y*4.2)))*smoothstep(.02,.35,y);c=mix(c,mix(sc,vec3(1.),.45)*(.62+.35*exp(-r*1.4)),cl*.6);
 c+=sc*(1.1*exp(-r*7.)+.3*exp(-r*2.));c=mix(c,sc*3.5,smoothstep(.085,.070,r));
 float t1=.10+.12*fb(vec2(v.x*as*4.,1.)),t2=.03+.11*fb(vec2(v.x*as*7.,9.));vec3 g=mix(haze(e)*.55,vec3(.05,.10,.05)*(.5+e),.62);
 c=mix(c,mix(haze(e),g,.55),smoothstep(t1+.006,t1-.006,y));c=mix(c,g*(.7+.5*fb(v*vec2(as,1.)*38.)),smoothstep(t2+.006,t2-.006,y));c=mix(c,haze(e)*.62,smoothstep(.004,-.002,y));
 gl_FragColor=vec4(pow(c/(c+.62)*1.32,vec3(.4545)),1.);}`);
const VS='attribute vec3 p,n;uniform mat3 M;uniform vec3 T;uniform float s;uniform mat3 L;';
const dep=prog(H+VS+'varying float z;void main(){vec3 w=M*(p*s)+T,q=(w-vec3(0.,90.,0.))*L;z=q.z/5000.+.5;gl_Position=vec4(q.xy/290.,z*2.-1.,1.);}',H+'varying float z;void main(){vec4 a=fract(z*vec4(1.,255.,65025.,16581375.));gl_FragColor=a-a.yzww*vec4(1./255.,1./255.,1./255.,0.);}');
const scn=prog(H+VS+'uniform mat4 V;varying vec3 w,N,o,on,q;void main(){o=p*s;on=n;w=M*o+T;N=M*n;q=(w-vec3(0.,90.,0.))*L;gl_Position=V*vec4(w,1.);}',H+NO+HAZ+`varying vec3 w,N,o,on,q;uniform vec3 S,E,C;uniform float e,k;uniform sampler2D D;
 float sh(){vec2 u=q.xy/290.*.5+.5;float z=q.z/5000.+.5-.00045,a=0.;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return 1.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){float d=dot(texture2D(D,u+vec2(i,j)*1.25/1024.),vec4(1.,1./255.,1./65025.,1./16581375.));a+=z<=d?1.:0.;}return a/9.;}
 void main(){vec3 n=normalize(N),v=normalize(E-w),c=C;float gs=18.,sp=.10;vec3 sc=mix(vec3(1.,.42,.16),vec3(1.,.92,.78),smoothstep(0.,.55,e));
 if(k>1.5){vec2 g=w.xz/118.+vec2(.1,.35);g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g),i=floor(g);float ed=min(min(f.x,1.-f.x),min(f.y,1.-f.y));c=vec3(.36,.35,.33)*(.80+.28*h(i))*(.72+.5*fb(w.xz*.035))*(.86+.28*ns(w.xz*.55));c*=mix(mix(.38,.8,smoothstep(700.,2600.,length(w-E))),1.,smoothstep(.008,.026,ed));sp=.03;
  float a1=length((w.xz-vec2(-122.,-60.))/68.),a2=length((w.xz-vec2(122.,60.))/68.);c*=1.-.45*(smoothstep(1.35,.8,a1)+smoothstep(1.35,.8,a2));}
 else if(k>.5&&on.y>.5){vec2 g=o.xz;float bd=max(abs(g.x)-52.,abs(g.y)-27.);vec2 f=vec2(fract((g.x+52.)/10.4),(g.y+27.)/54.);float ln=smoothstep(.035,.0,min(f.x,1.-f.x)),bs=smoothstep(.6,.2,abs(abs(g.y)-13.)),fi=.5+.5*sin(g.y*4.2);
  c=vec3(.008,.024,.13)*(.75+.6*ns(floor(vec2((g.x+52.)/10.4,g.y*.12))*3.1+g*.05));c=mix(c,vec3(.03,.06,.20),fi*.35);c=mix(c,vec3(.34,.37,.42),max(ln*.8,bs*.75));c=mix(c,vec3(.62,.63,.62),smoothstep(-.3,.3,bd));gs=140.;sp=1.;}
 else{c*=.94+.09*ns(o.xy*1.7+o.z);}
 float nl=max(dot(n,S),0.),s=nl>0.?sh():0.;vec3 am=mix(vec3(.30,.20,.20),vec3(.27,.34,.45),smoothstep(0.,.6,e))*(.55+.45*n.y)+vec3(.13,.12,.10)*(.5-.5*n.y);
 vec3 x=c*(am*.95+sc*1.75*nl*s);vec3 hv=normalize(S+v);x+=sc*sp*pow(max(dot(n,hv),0.),gs)*s*1.6;
 if(k>.5&&k<1.5&&on.y>.5){vec3 r=reflect(-v,n);float fz=.04+.30*pow(1.-max(dot(n,v),0.),4.);x+=mix(haze(e),vec3(.05,.16,.46),clamp(r.y*1.6,0.,1.))*fz*.7;}
 if(k>1.5)x=mix(x,haze(e)*.62,smoothstep(400.,6500.,length(w-E)-420.));
 x=max(mix(vec3(dot(x,vec3(.3,.59,.11))),x,1.28),0.);x=x/(x+.62)*1.32;gl_FragColor=vec4(pow(x,vec3(.4545)),1.);}`);
const nb=(t,d)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,35044);return b};
const mesh=(p,n,i)=>({p:nb(34962,p),n:nb(34962,n),i:nb(34963,i),c:i.byteLength/2}),P={};
for(const k of['frame','cradle','box'])P[k]=mesh(B(j[k].p),B(j[k].n),B(j[k].i));
const cube=(X,Y,Z,c=[0,0,0])=>{const v=[],m=[],ix=[];for(let a=0;a<3;a++)for(const g of[-1,1]){const k=v.length/3,b=(a+1)%3,d=(a+2)%3;for(const[p,q]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const t=[0,0,0],r=[0,0,0];t[a]=g;t[b]=p;t[d]=q;r[a]=127*g;v.push(...t.map((x,i)=>Math.round((x*[X,Y,Z][i]/2+c[i])*100)));m.push(...r)}ix.push(k,k+1,k+2,k,k+2,k+3)}return mesh(new Int16Array(v),new Int8Array(m),new Uint16Array(ix))};
P.servo=cube(22,18,11);P.servo2=cube(23,21,10.5);P.shaft=cube(6,8,6);P.panel=cube(110,3,60,[0,23.6,0]);P.gnd=mesh(new Int16Array([-32000,0,-32000,-32000,0,32000,32000,0,32000,32000,0,-32000]),new Int8Array([0,127,0,0,127,0,0,127,0,0,127,0]),new Uint16Array([0,1,2,0,2,3]));
const quad=nb(34962,new Float32Array([-1,-1,3,-1,-1,3]));
const tx=gl.createTexture();gl.bindTexture(3553,tx);gl.texImage2D(3553,0,6408,1024,1024,0,6408,5121,null);for(const[a,b]of[[10240,9728],[10241,9728],[10242,33071],[10243,33071]])gl.texParameteri(3553,a,b);
const fb=gl.createFramebuffer(),rb=gl.createRenderbuffer();gl.bindFramebuffer(36160,fb);gl.framebufferTexture2D(36160,36064,3553,tx,0);gl.bindRenderbuffer(36161,rb);gl.renderbufferStorage(36161,33189,1024,1024);gl.framebufferRenderbuffer(36160,36096,36161,rb);if(gl.checkFramebufferStatus(36160)!=36053)throw 0;
const m3=(a,b)=>{const r=[];for(let c=0;c<3;c++)for(let i=0;i<3;i++)r.push(a[i]*b[c*3]+a[i+3]*b[c*3+1]+a[i+6]*b[c*3+2]);return r},ap=(M,a)=>[0,1,2].map(i=>M[i]*a[0]+M[i+3]*a[1]+M[i+6]*a[2]);
const rx=a=>[1,0,0,0,Math.cos(a),Math.sin(a),0,-Math.sin(a),Math.cos(a)],ry=a=>[Math.cos(a),0,-Math.sin(a),0,1,0,Math.sin(a),0,Math.cos(a)],I=[1,0,0,0,1,0,0,0,1];
const sub=(a,b)=>a.map((x,i)=>x-b[i]),nrm=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const E=[-330,212,560],AT=[0,122,0],Zz=nrm(sub(E,AT)),Xx=nrm(crs([0,1,0],Zz)),Yy=crs(Zz,Xx);
const lab=LB.map(([t])=>{const s=document.createElement('span');s.textContent=t;return s});
function draw(){const t=+$('tod').value,g=(t-6)/12*Math.PI,e=Math.sin(g),S=nrm([-Math.cos(g),e,.0001]),d=Math.min(2,devicePixelRatio||1),w=cv.width=Math.round(cv.clientWidth*d),h=cv.height=Math.round(cv.clientHeight*d);if(!w||!h)return;
 const as=w/h,f=3.35*Math.max(1,1.62/as)*Math.min(1,as/1.62),n=100,r=40000,V=[f/as*Xx[0],f*Yy[0],Zz[0]*(r+n)/(n-r),-Zz[0],f/as*Xx[1],f*Yy[1],Zz[1]*(r+n)/(n-r),-Zz[1],f/as*Xx[2],f*Yy[2],Zz[2]*(r+n)/(n-r),-Zz[2],-f/as*dot(Xx,E),-f*dot(Yy,E),-dot(Zz,E)*(r+n)/(n-r)+2*r*n/(n-r),dot(Zz,E)];
 /* light axes as columns: across, up, away from the sun */
 const Lx=[0,0,1],Ly=nrm(crs(S,Lx)),L=[...Lx,...Ly,...S.map(x=>-x)];
 const list=[];LB.forEach(([,x,z],k)=>{const Y=ry(Math.PI/2+(k?.0:0)),K=m3(Y,rx(k?0:g-Math.PI/2)),O=[x,161,z],at=a=>ap(Y,a).map((v,i)=>v+O[i]),W=[.74,.72,.67],R=[.62,.035,.022],D=[.015,.07,.36];
  list.push([P.box,Y,at([-5.5,-111,0]),W,0],[P.servo,Y,at([-5.5,-61,0]),D,0],[P.shaft,Y,at([0,-51,0]),W,0],[P.frame,Y,O,W,0],[P.servo2,Y,at([41,-6,.5]),D,0],[P.cradle,K,O,R,0],[P.panel,K,O,[.10,.11,.12],1])});
 const put=(u,[o,M,T,C,k,s=.01])=>{gl.uniformMatrix3fv(u.M,false,M);gl.uniform3fv(u.T,T);gl.uniform1f(u.s,s);if(u.C){gl.uniform3fv(u.C,C);gl.uniform1f(u.k,k)}gl.bindBuffer(34962,o.p);gl.vertexAttribPointer(0,3,5122,false,0,0);if(u.V){gl.bindBuffer(34962,o.n);gl.vertexAttribPointer(1,3,5120,true,0,0)}gl.bindBuffer(34963,o.i);gl.drawElements(4,o.c,5123,0)};
 gl.enable(2929);gl.enableVertexAttribArray(0);gl.disableVertexAttribArray(1);
 gl.bindFramebuffer(36160,fb);gl.viewport(0,0,1024,1024);gl.clearColor(1,1,1,1);gl.clear(16640);gl.useProgram(dep.p);gl.uniformMatrix3fv(dep.u.L,false,L);for(const o of list)put(dep.u,o);
 gl.bindFramebuffer(36160,null);gl.viewport(0,0,w,h);gl.clear(16640);
 gl.disable(2929);gl.useProgram(sky.p);gl.bindBuffer(34962,quad);gl.vertexAttribPointer(0,2,5126,false,0,0);const hz=f*Math.tan(-Math.asin(Zz[1])+0)*-1;gl.uniform1f(sky.u.hz,Math.min(.75,hz));gl.uniform1f(sky.u.e,e);gl.uniform1f(sky.u.as,as);gl.uniform2f(sky.u.su,-Math.cos(g)*.84,Math.min(.75,hz)+.07+e*(.8-Math.min(.75,hz)));gl.drawArrays(4,0,3);gl.enable(2929);
 gl.enableVertexAttribArray(1);gl.useProgram(scn.p);const u=scn.u;gl.uniformMatrix4fv(u.V,false,V);gl.uniformMatrix3fv(u.L,false,L);gl.uniform3fv(u.S,S);gl.uniform3fv(u.E,E);gl.uniform1f(u.e,e);gl.uniform1i(u.D,0);gl.bindTexture(3553,tx);
 put(u,[P.gnd,I,[0,0,0],[0,0,0],2,.6]);for(const o of list)put(u,o);
 LB.forEach(([,x,z],k)=>{const q=sub([x,0,z+58],E),zz=-dot(Zz,q);lab[k].style.left=50+50*f/as*dot(Xx,q)/zz+'%'})}
const box=document.createElement('div');box.className='sunl';box.append(...lab);fr.append(cv,box);const st=document.createElement('style');st.textContent='.sunf{position:relative;padding:0!important;overflow:hidden}.sunf canvas{display:block;width:100%;aspect-ratio:1.62}.sunl{position:absolute;left:0;right:0;bottom:12px;height:30px}.sunl span{position:absolute;transform:translateX(-50%);background:#0d0d0fcc;color:#fff;padding:2px 12px;font-weight:600;font-size:16px;line-height:26px;white-space:nowrap}';document.head.append(st);
fr.classList.add('sunf');cv.setAttribute('role','img');cv.setAttribute('aria-label','Two solar trackers outdoors: the panel on the left turns to face the sun, the one on the right lies flat');old.style.display='none';
try{draw()}catch(x){old.style.display='';cv.remove();box.remove();fr.classList.remove('sunf');throw x}
$('tod').addEventListener('input',draw);const sro=new ResizeObserver(draw);sro.observe(cv)};
go().catch(x=>console.warn('Sun view:',x));
}
