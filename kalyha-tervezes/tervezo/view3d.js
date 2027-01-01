// Small WebGL2 viewer for the stove: solid parts, orbit, section plane, drop-in animation. World: x right, y back, z up, cm.
(function(){
const VS=`#version 300 es
in vec3 p;in vec3 n;in vec2 uv;in vec2 sz;uniform mat4 m;uniform vec3 off;out vec3 w,vn;out vec2 u,s;void main(){w=p+off;vn=n;u=uv;s=sz;gl_Position=m*vec4(w,1.);}`;
const FS=`#version 300 es
precision highp float;in vec3 w,vn;in vec2 u,s;uniform vec3 eye,col;uniform float cut,alpha,hi;uniform int mat;out vec4 o;
void main(){if(w.y<cut)discard;vec3 n=normalize(vn),v=normalize(eye-w),c=col;if(dot(n,v)<0.){float h=step(.5,fract((w.x+w.z)*.22));o=vec4(c*(.74+.1*h),alpha);return;}
float l=.74+.34*max(dot(n,normalize(vec3(-.45,-.75,.9))),0.)+.14*max(dot(n,normalize(vec3(.8,.3,.5))),0.);
vec2 d=min(u,s-u);float e=min(d.x,d.y),a=max(fwidth(e),.02);
if(mat==1){vec2 q=abs(n.z)>.5?w.xy:vec2(abs(n.y)>.5?w.x:w.y,w.z);float r=floor(q.y/6.8);q.x+=mod(r,2.)*12.5;vec2 f=vec2(mod(q.x,25.),mod(q.y,6.8));float g=min(min(f.x,25.-f.x),min(f.y,6.8-f.y));c=mix(c*1.18,c,smoothstep(.15,.35+a,g));}
c*=l;if(mat==2){vec3 h=normalize(v+normalize(vec3(-.45,-.75,.9)));c+=.22*pow(max(dot(n,h),0.),40.);}
float ew=hi>.5?.9:.22;if(hi>.5)c=mix(c,vec3(1.,.86,.35),.55);c=mix(hi>.5?vec3(.05):c*.6,c,smoothstep(ew,ew+a*1.4,e));o=vec4(c,alpha);}`;
const PV=`#version 300 es
in vec4 p;uniform mat4 m;uniform float px;out float t;void main(){t=p.w;gl_Position=m*vec4(p.xyz,1.);gl_PointSize=px;}`;
const PF=`#version 300 es
precision highp float;in float t;uniform float ga;out vec4 o;void main(){vec2 q=gl_PointCoord-.5;float r=length(q);if(r>.5)discard;o=vec4(mix(vec3(1.,.42,.05),vec3(.42,.45,.5),smoothstep(0.,1.,t)),ga*smoothstep(.5,.3,r));}`;
const M={ // geometry builders, each returns a flat array: pos3 normal3 uv2 size2
 q(o,a,b,c,d,n,w,h){const V=[[a,0,0],[b,w,0],[c,w,h],[a,0,0],[c,w,h],[d,0,h]];for(const[p,x,y]of V)o.push(...p,...n,x,y,w,h)},
 box(o,x0,x1,y0,y1,z0,z1){if(x1-x0<.05||y1-y0<.05||z1-z0<.05)return o;const X=x1-x0,Y=y1-y0,Z=z1-z0,q=M.q;
  q(o,[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0],X,Z);q(o,[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1],[0,1,0],X,Z);
  q(o,[x0,y0,z0],[x0,y1,z0],[x0,y1,z1],[x0,y0,z1],[-1,0,0],Y,Z);q(o,[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1],[1,0,0],Y,Z);
  q(o,[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[0,0,-1],X,Y);q(o,[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1],X,Y);return o},
 // plate following a path of [x,y,nx,ny]; thickness goes inward
 sweep(o,P,t,z0,z1){let L=0;const S=[0];for(let i=1;i<P.length;i++){L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);S.push(L)}const H=z1-z0,I=P.map(p=>[p[0]-p[2]*t,p[1]-p[3]*t]);
  for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],A=I[i-1],B=I[i],put=(p,n,u,v,w,h)=>o.push(...p,...n,u,v,w,h);
   const wall=(a,b,na,nb)=>{const v=[[a,z0,na,S[i-1],0],[b,z0,nb,S[i],0],[b,z1,nb,S[i],H],[a,z0,na,S[i-1],0],[b,z1,nb,S[i],H],[a,z1,na,S[i-1],H]];for(const[p,z,n,u,y]of v)put([p[0],p[1],z],n,u,y,L,H)};
   wall(a,b,[a[2],a[3],0],[b[2],b[3],0]);wall(A,B,[-a[2],-a[3],0],[-b[2],-b[3],0]);
   for(const[z,nz]of[[z0,-1],[z1,1]])M.q(o,[a[0],a[1],z],[b[0],b[1],z],[...B,z],[...A,z],[0,0,nz],9,9)}
  for(const[e,k,s]of[[0,1,1],[P.length-1,P.length-2,1]]){const a=P[e],c=P[k],l=Math.hypot(a[0]-c[0],a[1]-c[1]);M.q(o,[a[0],a[1],z0],[...I[e],z0],[...I[e],z1],[a[0],a[1],z1],[(a[0]-c[0])/l,(a[1]-c[1])/l,0],t,H)}return o},
 // round bar along y (pipe) or along any horizontal axis (plug)
 cyl(o,x,y0,y1,z,r,ax){const N=28;for(let i=0;i<N;i++){const a=i/N*6.2832,b=(i+1)/N*6.2832,f=(t,y)=>ax=='x'?[y,x+r*Math.cos(t),z+r*Math.sin(t)]:[x+r*Math.cos(t),y,z+r*Math.sin(t)],n=t=>ax=='x'?[0,Math.cos(t),Math.sin(t)]:[Math.cos(t),0,Math.sin(t)];
   const V=[[f(a,y0),n(a)],[f(b,y0),n(b)],[f(b,y1),n(b)],[f(a,y0),n(a)],[f(b,y1),n(b)],[f(a,y1),n(a)]];for(const[p,m]of V)o.push(...p,...m,9,9,18,18);
   for(const[y,s]of[[y0,-1],[y1,1]]){const c=ax=='x'?[y,x,z]:[x,y,z],m=ax=='x'?[s,0,0]:[0,s,0];for(const p of[c,f(a,y),f(b,y)])o.push(...p,...m,9,9,18,18)}}return o}};
function mul(a,b){const r=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)r[j*4+i]+=a[k*4+i]*b[j*4+k];return r}
function create(cv,onTap){const gl=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:false});if(!gl)return null;
 const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);return p};
 const P=prog(VS,FS),Q=prog(PV,PF),U=n=>gl.getUniformLocation(P,n),u={m:U('m'),off:U('off'),eye:U('eye'),col:U('col'),cut:U('cut'),alpha:U('alpha'),hi:U('hi'),mat:U('mat')},qm=gl.getUniformLocation(Q,'m'),qp=gl.getUniformLocation(Q,'px'),qa=gl.getUniformLocation(Q,'ga');
 let parts=[],gas=null,gb=gl.createBuffer(),gv=gl.createVertexArray(),raf=0,cam={yaw:-.5,pitch:.35,dist:420,tx:0,ty:0,tz:60},goal={...cam},cut=-1e3,cutG=-1e3,mvp=null,eye=[0,0,0],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 gl.bindVertexArray(gv);gl.bindBuffer(gl.ARRAY_BUFFER,gb);gl.enableVertexAttribArray(0);gl.bindAttribLocation(Q,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(Q,'p'),4,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(gl.getAttribLocation(Q,'p'));
 const mesh=a=>{const v=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);let o=0;for(const[n,s]of[['p',3],['n',3],['uv',2],['sz',2]]){const l=gl.getAttribLocation(P,n);if(l>=0){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,40,o)}o+=s*4}return {v,b,n:a.length/10}};
 function load(list){for(const p of parts)for(const g of p.gl){gl.deleteVertexArray(g.v);gl.deleteBuffer(g.b)}
  parts=list.map(p=>{let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];p.sub.forEach(s=>{for(let i=0;i<s.a.length;i+=10)for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],s.a[i+k]);hi[k]=Math.max(hi[k],s.a[i+k])}});
   return Object.assign(p,{gl:p.sub.map(s=>Object.assign(mesh(s.a),{col:s.col,mat:s.mat||0})),lo,hi,on:0,ghost:0,mark:0,t:0,ex:[0,0,0]})});kick()}
 const kick=()=>{if(!raf)raf=requestAnimationFrame(draw)};
 function draw(now){raf=0;const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1),W=Math.round(r.width*dpr),H=Math.round(r.height*dpr);if(!W||!H)return;if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}
  let busy=!!gas;const k=still?1:.14;for(const i in cam){const d=goal[i]-cam[i];if(Math.abs(d)>(i=='yaw'||i=='pitch'?.002:.1)){cam[i]+=d*k;busy=true}else cam[i]=goal[i]}
  if(Math.abs(cutG-cut)>.1){cut=cut<-500?cutG:cut+(cutG-cut)*(still?1:.2);busy=true}else cut=cutG;
  const asp=W/H,f=1/Math.tan(.27)*(asp<1?asp:1),n=10,F=4e3,cp=Math.cos(cam.pitch),z=[Math.sin(cam.yaw)*cp,-Math.cos(cam.yaw)*cp,Math.sin(cam.pitch)],x=[Math.cos(cam.yaw),Math.sin(cam.yaw),0],y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];
  eye=[cam.tx+z[0]*cam.dist,cam.ty+z[1]*cam.dist,cam.tz+z[2]*cam.dist];const dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  mvp=mul([f/asp,0,0,0,0,f,0,0,0,0,(F+n)/(n-F),-1,0,0,2*F*n/(n-F),0],[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dt(x,eye),-dt(y,eye),-dt(z,eye),1]);
  gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  gl.useProgram(P);gl.uniformMatrix4fv(u.m,false,mvp);gl.uniform3fv(u.eye,eye);
  const one=(p,a)=>{let dz=0;if(p.t){const q=Math.min(1,(now-p.t)/420);if(q<1){dz=16*(1-q)**2;busy=true}else p.t=0}gl.uniform3f(u.off,p.ex[0],p.ex[1],p.ex[2]+(still?0:dz));gl.uniform1f(u.alpha,a);gl.uniform1f(u.hi,p.mark);gl.uniform1f(u.cut,p.nocut?-1e3:cut);for(const g of p.gl){gl.uniform3fv(u.col,g.col);gl.uniform1i(u.mat,g.mat);gl.bindVertexArray(g.v);gl.drawArrays(gl.TRIANGLES,0,g.n)}};
  for(const p of parts)if(p.on&&!p.x)one(p,1);gl.depthMask(false);for(const p of parts)if(p.on&&p.x)one(p,p.x);for(const p of parts)if(!p.on&&p.ghost){gl.depthMask(true);gl.colorMask(false,false,false,false);one(p,1);gl.colorMask(true,true,true,true);gl.depthFunc(gl.LEQUAL);one(p,p.ghost);gl.depthFunc(gl.LESS);gl.colorMask(true,true,true,false);gl.disable(gl.DEPTH_TEST);one(p,.16);gl.enable(gl.DEPTH_TEST);gl.colorMask(true,true,true,true)}gl.depthMask(true);
  if(gas){const A=[],N=90,t=(now/9000)%1;for(let i=0;i<N;i++){const q=(i/N+t)%1;let s=q*gas.len,j=1;while(j<gas.p.length-1&&s>gas.s[j])j++;const a=gas.p[j-1],b=gas.p[j],k=(s-gas.s[j-1])/Math.max(.01,gas.s[j]-gas.s[j-1]);A.push(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k,q)}
   gl.useProgram(Q);gl.disable(gl.DEPTH_TEST);gl.uniformMatrix4fv(qm,false,mvp);gl.uniform1f(qp,Math.max(8,H/58));gl.bindVertexArray(gv);gl.bindBuffer(gl.ARRAY_BUFFER,gb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(A),gl.DYNAMIC_DRAW);gl.uniform1f(qa,.2);gl.drawArrays(gl.POINTS,0,N);gl.enable(gl.DEPTH_TEST);gl.uniform1f(qa,1);gl.drawArrays(gl.POINTS,0,N)}
  if(api.frame)api.frame((a,b,c)=>{const q=[0,1,3].map(i=>mvp[i]*a+mvp[4+i]*b+mvp[8+i]*c+mvp[12+i]);return[(q[0]/q[2]+1)/2*r.width,(1-q[1]/q[2])/2*r.height]})
  if(busy&&cv.offsetParent)kick()}
 // orbit, pinch, tap
 const ptr=new Map();let moved=0,pd=0;cv.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);cv.setPointerCapture(e.pointerId);moved=0;pd=0});
 cv.addEventListener('pointermove',e=>{const a=ptr.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1];ptr.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
  if(ptr.size==2){const[p,q]=[...ptr.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(pd)zoom(pd/d);pd=d}else{goal.yaw-=dx*.009;goal.pitch=Math.max(-.1,Math.min(1.5,goal.pitch+dy*.007));cam.yaw=goal.yaw;cam.pitch=goal.pitch}kick()});
 const up=e=>{if(ptr.size==1&&moved<7&&e.type=='pointerup')pick(e);ptr.delete(e.pointerId);pd=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{if(!e.ctrlKey&&!document.fullscreenElement&&e.target!==document.activeElement)return;e.preventDefault();zoom(Math.exp(e.deltaY*.0012))},{passive:false});
 const zoom=k=>{goal.dist=Math.max(70,Math.min(1200,goal.dist*k));kick()};
 function pick(e){if(!onTap||!mvp)return;const r=cv.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width*2-1,ny=1-(e.clientY-r.top)/r.height*2,asp=r.width/r.height,f=1/Math.tan(.27)*(asp<1?asp:1),cp=Math.cos(cam.pitch),z=[Math.sin(cam.yaw)*cp,-Math.cos(cam.yaw)*cp,Math.sin(cam.pitch)],x=[Math.cos(cam.yaw),Math.sin(cam.yaw),0],y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];
  const d=[0,1,2].map(i=>x[i]*nx*asp/f+y[i]*ny/f-z[i]);let best=null;for(const p of parts){if(!p.on&&!p.ghost)continue;let a=0,b=1e9;for(let i=0;i<3;i++){const l=p.lo[i]+p.ex[i],h=p.hi[i]+p.ex[i];let t0=(l-eye[i])/(d[i]||1e-9),t1=(h-eye[i])/(d[i]||1e-9);if(t0>t1)[t0,t1]=[t1,t0];if(i==1&&cut>-500){const tc=(cut-eye[1])/(d[1]||1e-9);d[1]>0?t0=Math.max(t0,tc):t1=Math.min(t1,tc)}a=Math.max(a,t0);b=Math.min(b,t1)}if(a<=b&&(!best||a<best.a))best={a,p}}onTap(best&&best.p)}
 new ResizeObserver(kick).observe(cv);
 const api={load,kick,zoom,get parts(){return parts},look(o){Object.assign(goal,o);kick()},turn(a){goal.yaw+=a;kick()},yaw:()=>goal.yaw,section(y){cutG=y==null?-1e3:y;if(y==null)cut=-1e3;kick()},gas(p){if(!p)gas=null;else{const s=[0];for(let i=1;i<p.length;i++)s.push(s[i-1]+Math.hypot(...p[i].map((v,k)=>v-p[i-1][k])));gas={p,s,len:s[s.length-1]}}kick()}};return api}
window.View3D={create,M}})();
