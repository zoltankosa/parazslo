// Tile stove engine. Lengths in cm unless named otherwise, pressures Pa, temperatures °C.
(function(root){
const G=9.81, HU=4.16; // wood net heating value kWh/kg (EN 15544 basis)
const ft=t=>(273+t)/273, fs=z=>Math.exp(G*z/78624);
const rhoAir=(t,z)=>1.293/(ft(t)*fs(z)), rhoGas=(t,z)=>1.282/(ft(t)*fs(z));
const lamF=(Dh,kf)=>1/(1.14+2*Math.log10(Dh/kf))**2; // m
const eta=t=>101.09-0.0941*t-6.275e-6*t*t;
const Lmin=m=>1.3*Math.sqrt(m);
const tGas=(L,m)=>550*Math.exp(-0.83*L/Lmin(m));
const isInt=x=>Math.abs(x-Math.round(x))<1e-6;

// ---- shell: 1+1/2 corners in alternating courses -------------------------
// o = [FL,FR,BL,BR]; 1 = long leg on the front/back face, 0 = long leg on the side
function flats(W,D,o){const f=b=>b?1:.5,s=b=>b?.5:1;
  return {front:W-f(o[0])-f(o[1]),back:W-f(o[2])-f(o[3]),left:D-s(o[0])-s(o[2]),right:D-s(o[1])-s(o[3])}}
const okF=q=>Object.values(q).every(v=>v>-1e-6&&isInt(v));
// hand seen from outside: R = long leg runs to the right of the edge
const hands=o=>{const h=[o[0]?'R':'L',o[1]?'L':'R',o[2]?'L':'R',o[3]?'R':'L'];return {L:h.filter(x=>x=='L').length,R:h.filter(x=>x=='R').length}};
function course(W,D){let best=null;
  for(let b=0;b<16;b++){const o=[b&1,b>>1&1,b>>2&1,b>>3&1],c=o.map(x=>1-x),a=flats(W,D,o),z=flats(W,D,c);
    if(!okF(a)||!okF(z))continue;const h=hands(o),sc=Math.abs(h.L-h.R);if(!best||sc<best.sc)best={o,sc}}
  return best&&best.o}
function faceRow(n,legA,legB,p){let x=0,r=[];const add=(w,k)=>{r.push({x0:x,x1:x+w,k});x+=w+p.joint};
  add(legA?p.cL:p.cS,'c');for(let i=0;i<Math.round(n);i++)add(p.tW,'f');add(legB?p.cL:p.cS,'c');return {r,len:x-p.joint}}
function shell(p){const {W,D,H}=p,base=course(W,D);if(!base)return null;
  const mk=o=>{const q=flats(W,D,o);return {o,q,n:q.front+q.back+q.left+q.right,hands:hands(o),
    front:faceRow(q.front,o[0],o[1],p),back:faceRow(q.back,o[2],o[3],p),
    left:faceRow(q.left,!o[0],!o[2],p),right:faceRow(q.right,!o[1],!o[3],p)}};
  const A=mk(base),B=mk(base.map(x=>1-x));
  // doors: ash door straddles a flat/flat joint in course 1, fire door replaces the flat centred above it
  const find=(c1,c2)=>{let best=null;const w=c2.front.len/2;
    c2.front.r.forEach((t,i)=>{if(t.k!='f')return;const c=(t.x0+t.x1)/2;
      const j=c1.front.r.findIndex((u,k)=>k+1<c1.front.r.length&&Math.abs((u.x1+c1.front.r[k+1].x0)/2-c)<2);
      const cc=j<0?2:(c1.front.r[j].k=='c')+(c1.front.r[j+1].k=='c');const s=Math.abs(c-w)+(j<0?1e4:0)+cc*1000;if(!best||s<best.s)best={s,c,i,j,cc}});return best};
  const a=find(A,B),b=find(B,A);let first=A,second=B,door=a;
  if(b&&(!a||b.s<a.s)){first=B;second=A;door=b}
  const rows=[];for(let i=0;i<H;i++)rows.push(i%2?second:first);
  const clean=door&&door.j>=0&&!door.cc,cut=door?2-door.cc:0,cutC=door?door.cc:0,mas=!!p.rear;
  const N=rows.reduce((s,r)=>s+r.n-(mas?r.q.back:0),0),C={L:0,R:0},slots=[],rear=rows.map(()=>({BL:'c',BR:'c'}));
  rows.forEach((r,i)=>{const h=[r.o[0]?'R':'L',r.o[1]?'L':'R',r.o[2]?'L':'R',r.o[3]?'R':'L'];C[h[0]]++;C[h[1]]++;
    if(!mas){C[h[2]]++;C[h[3]]++}else{slots.push({i,k:'BL',h:h[2],long:!r.o[2]},{i,k:'BR',h:h[3],long:!r.o[3]})}});
  // masonry back: rear corners use what is left in stock, the rest become flat tiles cut to the leg length
  let subFull=0,subHalf=0;if(mas){const av={L:Math.max(0,p.iL-C.L),R:Math.max(0,p.iR-C.R)};
    slots.sort((a,b)=>b.long-a.long||a.i-b.i).forEach(t=>{if(av[t.h]>0){av[t.h]--;C[t.h]++}else{rear[t.i][t.k]='f';t.long?subFull++:subHalf++}})}
  const pipe=mas?0:1; // with a tiled back the flue pipe takes the place of one flat tile
  const need={cornerL:C.L,cornerR:C.R,corner:C.L+C.R,full:Math.max(0,N-(door?1:0)-cut-p.nClean-pipe)+subFull+Math.ceil(subHalf/2),subFull,subHalf,pipe,cut,cutC,clean:p.nClean,total:N};
  need.pieces=need.corner+need.full+need.cut+need.clean;
  const w=Math.max(A.front.len,B.front.len),d=Math.max(A.left.len,B.left.len),h=H*(p.tH+p.joint)-p.joint;
  const bond=Math.max(Math.abs(A.front.len-B.front.len),Math.abs(A.back.len-B.back.len),Math.abs(A.left.len-B.left.len),Math.abs(A.right.len-B.right.len),Math.abs(A.front.len-A.back.len),Math.abs(A.left.len-A.right.len));
  return {rows,rear,need,w,d,h,bond,door,doorOK:clean,cutCorner:!!door&&!clean}}
const short=(n,v)=>({cornerL:Math.max(0,n.cornerL-v.cornerL),cornerR:Math.max(0,n.cornerR-v.cornerR),full:Math.max(0,n.full-v.full),cut:Math.max(0,n.cut-v.cut),clean:Math.max(0,n.clean-v.clean)});
const nShort=o=>o.cornerL+o.cornerR+o.full+o.cut+o.clean;
const fits=(p,inv)=>{const s=shell(p);return !!s&&nShort(short(s.need,inv))==0};
// largest size in one direction while the other two stay put
function maxDim(p,inv,k){const st=k=='H'?1:.5;let v=p[k];if(!fits(p,inv))return {max:v,next:null};while(v<40&&fits({...p,[k]:v+st},inv))v+=st;
  const s=shell({...p,[k]:v+st});return {max:v,next:s&&short(s.need,inv)}}
// bring a design inside the stock: lower it first, then narrow, then make it shallower
function fit(p,inv){const q={...p};while(!fits(q,inv)){if(q.H>3)q.H--;else if(q.W>2&&q.W>=q.D)q.W-=.5;else if(q.D>2)q.D-=.5;else if(q.W>2)q.W-=.5;else break}return {W:q.W,D:q.D,H:q.H}}
function buildable(p,inv){const out=[];
  for(let W=2;W<=9;W+=.5)for(let D=2;D<=Math.min(W,6);D+=.5){if(!course(W,D))continue;
    for(let H=9;H>=4;H--){const s=shell({...p,W,D,H});if(!s.doorOK)continue;const n=s.need;
      const miss=nShort(short(n,inv));
      if(miss<=4)out.push({W,D,H,miss,area:(2*(s.w+s.d)*s.h+s.w*s.d)/1e4,w:s.w,d:s.d,h:s.h});
      if(!miss)break}}
  return out.sort((a,b)=>(a.miss>0)-(b.miss>0)||a.miss-b.miss||b.area-a.area)}

// ---- core ---------------------------------------------------------------
function core(p,sh){
  const Iw=sh.w-2*p.sShell,Id=sh.d-2*p.sShell,Htot=p.plinth+sh.h,zt=Htot-p.sCover;
  const doors=(p.dfW*p.dfH+p.daW*p.daH)/1e4,Aside=2*(sh.w+sh.d)*sh.h/1e4,Atop=sh.w*sh.d/1e4;
  const area=Aside-doors-(1-p.back/100)*sh.w*sh.h/1e4+(p.top?Atop:0);
  const P=area*p.q/1000,mB=P*p.hours/3.25;
  const Bdm=Math.max(1,Id-2*p.sFire),Bw=p.Bw,Bd=Math.min(p.Bd,Bdm),U=2*(Bw+Bd),base=Bw*Bd,Obr=900*mB;
  const Hen=(Obr-2*base)/U,Hmin=25+mB,Bmin=100*mB,Bmax=(Obr-Hmin*U)/2;
  const Hf=p.HfAuto?Math.max(Hen,1):p.Hf;
  const zf=p.plinth+p.floorUp,zc=zf+Hf+p.sCeil,zs=p.plinth+p.sFloor;
  const side=!!p.side,n=Math.round(p.cols),R=Math.round(p.rows);
  // firebox sits as far left as the lining allows while still covering the whole fire door opening
  const dc=(sh.door?sh.door.c:sh.w/2)-p.sShell,fx=Math.max(p.sFire,dc+p.dfW/2-Bw),doorIn=fx<=dc-p.dfW/2+.01&&fx+Bw>=dc+p.dfW/2-.01&&fx+Bw+p.sFire<=Iw+.01;
  const Wf=side?fx+Bw+p.sFire:Iw;
  const cd=R==1?Id-2*p.sChan:(Id-2*p.sChan-p.sPart)/2;
  const cwA=side?(Wf-p.sChan-n*p.sPart)/n:(Iw-2*p.sChan-(n-1)*p.sPart)/n,cwS=Iw-Wf-p.sChan;
  const colX=[];let x=p.sChan;for(let i=0;i<n;i++){colX.push({x0:x,x1:x+cwA,z0:zc,z1:zt,side:0});x+=cwA+p.sPart}
  if(side)colX.push({x0:Wf,x1:Wf+cwS,z0:zs,z1:zt,side:1});
  let path=colX.map(c=>({...c,row:0}));if(R==2)path=path.concat(colX.slice().reverse().map(c=>({...c,row:1})));
  path.forEach((c,i)=>c.up=i%2==0);
  const thW=Math.max(0,Math.min(fx+Bw,colX[0].x1)-Math.max(fx,colX[0].x0)),throat=thW*Math.max(0,Math.min(cd,Bd+p.sFire-p.sChan));
  const parity=!(side&&n%2==0);
  const geomOK=cwA>=8&&cd>=8&&(!side||cwS>=8)&&zt-zc>=15&&parity&&Bd>0;
  // segments along the centre line
  const segs=[];const cx=c=>(c.x0+c.x1)/2,w=c=>c.x1-c.x0;
  path.forEach((c,i)=>{const prev=path[i-1],nx=path[i+1];
    const op=(a,b)=>a.row!=b.row?cd:(w(a)+w(b))/2;
    const o1=prev?op(prev,c):0,o2=nx?op(c,nx):Math.min(w(c),p.chD);
    const L=Math.max(1,c.z1-c.z0-o1/2-o2/2)+(i?0:p.sCeil);
    segs.push({t:'v',i,up:c.up,L:L/100,h:(c.up?1:-1)*L/100,a:w(c)/100,b:cd/100,z:i?1.2:0,name:(c.side?'side ':'')+(c.up?'up':'down')});
    if(nx){const rowT=c.row!=nx.row,wd=rowT?w(c):cd,ho=op(c,nx),len=rowT?cd+p.sPart:Math.abs(cx(nx)-cx(c));
      segs.push({t:'h',i,L:len/100,h:0,a:wd/100,b:ho/100,z:1.2,name:c.up?'turn over':'turn under'})}});
  const alt=p.alt,rL=rhoAir(p.tOut,alt),VL=.00256*mB*ft(p.tRoom)*fs(alt),mG=.0035*mB;
  let cum=0,pr=0,pu=0,ph=0;
  segs.forEach(s=>{s.T=tGas(cum+s.L/2,mB);cum+=s.L;s.A=s.a*s.b;s.V=.00273*mB*ft(s.T)*fs(alt);s.v=s.V/s.A;
    s.Dh=2*s.a*s.b/(s.a+s.b);s.rho=rhoGas(s.T,alt);s.pd=s.rho*s.v*s.v/2;s.lf=lamF(s.Dh,.003);
    s.pr=s.lf*s.pd*s.L/s.Dh;s.pu=s.z*s.pd;s.ph=G*s.h*(rL-s.rho);pr+=s.pr;pu+=s.pu;ph+=s.ph});
  const L=cum,tOut=tGas(L,mB),et=eta(tOut);
  const phF=G*Hf/100*(rL-rhoGas(700,alt)),vTh=.00273*mB*ft(550)*fs(alt)/Math.max(1e-4,throat/1e4),puF=1.2*rhoGas(550,alt)*vTh*vTh/2;
  const vIn=VL/(p.inA/1e4),pIn=p.inZ*rhoAir(p.tRoom,alt)*vIn*vIn/2;
  // chimney: exponential cooling
  const Dc=p.chD/100,Hc=p.chH,K=p.chU*Math.PI*Dc*Hc/(mG*1080),tTop=p.tOut+(tOut-p.tOut)*Math.exp(-K),tm=p.tOut+(tOut-p.tOut)*(1-Math.exp(-K))/K;
  const rc=rhoGas(tm,alt),vc=.00273*mB*ft(tm)*fs(alt)/(Math.PI*Dc*Dc/4),pdc=rc*vc*vc/2;
  const phC=G*Hc*(rL-rc),prC=lamF(Dc,p.chK/1000)*pdc*Hc/Dc,puC=1.2*pdc;
  const hi=8,tWall=tTop-(tTop-p.tOut)*p.chU/hi;
  const lift=ph+phF+phC,loss=pr+pu+puF+pIn+prC+puC;
  // masonry volumes m3
  const c3=1e6,ho=sh.h;
  const vShell=2*(sh.w+sh.d-2*p.sShell)*ho*p.sShell/c3;
  const vCover=Iw*Id*p.sCover/c3;
  const vFire=(2*(Bw+Bd+2*p.sFire)*p.sFire*Hf+(Bw+2*p.sFire)*Id*(p.sCeil+p.sFloor))/c3;
  const hU=Math.max(0,zt-zc),hS=Math.max(0,zt-zs);
  const aPart=(((side?n:n-1))*hU*(Id-2*p.sChan)+(R==2?hU*(Wf-2*p.sChan)+(side?hS*cwS:0):0))/1e4;
  const aLin=(hU*(2*Wf+(side?0:Id)+Id)+(side?hS*(2*cwS+Id):0))/1e4;
  const vPart=aPart*p.sPart/100,vLin=aLin*p.sChan/100;
  const vBase=(Iw*Id*Math.max(0,zs-p.plinth)+Bw*Bd*0)/c3+ (Wf*Id*Math.max(0,zf-zs)*.55)/c3;
  const rs=p.rhoShell,rf=p.rhoCore,mShell=vShell*rs,mCore=(vCover+vFire+vPart+vLin+vBase+Math.max(0,(side?Wf:Iw)*Id-(Bw+2*p.sFire)*(Bd+2*p.sFire))*(Hf+p.sCeil)/c3)*rf,mass=mShell+mCore;
  const vFill=Math.max(0,(side?Wf:Iw)*Id-(Bw+2*p.sFire)*(Bd+2*p.sFire))*(Hf+p.sCeil)/c3;
  const aFire=2*(Bw+Bd)*Hf/1e4;
  const sAvg=p.sShell+(aFire*p.sFire+aLin*p.sChan+Atop*Math.max(0,p.sCover-p.sShell))/(aFire+aLin+Atop);
  return {Bdm,fx,doorIn,thW,throat,vTh,vFill,Iw,Id,Htot,zt,zf,zc,zs,Wf,cwA,cwS,cd,colX,path,segs,parity,geomOK,area,P,mB,Bw,Bd,U,base,Obr,Hen,Hmin,Bmin,Bmax,Hf,Lmin:Lmin(mB),L,tOut,eta:et,Pout:mB*HU*et/100/p.hours,VL,mG,
    gasSlot:mB,vIn,pIn,pr,pu,ph,phF,puF,phC,prC,puC,vc,tTop,tm,tWall,lift,loss,mass,mShell,mCore,vFire,vPart,vLin,vCover,vBase,aPart,aLin,aFire,sAvg,Atop,foot:sh.w*sh.d/1e4,burn:1/.78,doors}}

function hOut(Ts,Ta){const d=Math.max(0,Ts-Ta);return 1.31*d**(1/3)*d+0.93*5.67e-8*((Ts+273.15)**4-(Ta+273.15)**4)} // W/m2
function surfT(q,Ta){let a=Ta,b=300;for(let i=0;i<50;i++){const m=(a+b)/2;hOut(m,Ta)>q?b=m:a=m}return (a+b)/2}
// transient conduction through the mean wall, heat put in during the burn, repeated until periodic
function sim(c,p){const N=24,s=c.sAvg/100,dx=s/N,k=p.lam,cp=900,rho=(p.rhoShell+p.rhoCore)/2,Ta=p.tRoom,A=c.area;
  const cyc=p.hours*3600,E=c.mB*HU*3.6e6*c.eta/100,tb=Math.min(c.burn*3600,cyc),mi=Math.max(20,c.mass-A*s*rho),Ai=Math.max(.3,2*c.aPart+c.Atop);
  const dt=Math.min(.4*dx*dx*rho*cp/k,60),steps=Math.ceil(cyc/dt),DT=cyc/steps,f=Ai/(Ai+A),hi=30;
  let T=Array(N).fill(60),Ti=70,out=[],last=0,n=0;
  for(n=0;n<60;n++){out=[];let e=0;
    for(let j=0;j<steps;j++){const q=j*DT<tb?E/tb:0,ex=hi*(Ti-T[0]),nt=T.slice();
      // half-cell to the outer face
      let Ts=T[N-1];for(let z=0;z<4;z++){const h=Ts>Ta+.1?hOut(Ts,Ta)/(Ts-Ta):5;Ts=(2*k/dx*T[N-1]+h*Ta)/(2*k/dx+h)}
      const qo=2*k/dx*(T[N-1]-Ts);e+=qo*DT*A;
      for(let i=0;i<N;i++){const l=i?k/dx*(T[i-1]-T[i]):q*(1-f)/A+ex*Math.min(1,Ai/A),r=i<N-1?k/dx*(T[i+1]-T[i]):-qo;nt[i]=T[i]+DT/(rho*cp*dx)*(l+r)}
      Ti+=DT/(mi*cp)*(q*f-ex*Math.min(1,Ai/A)*A);T=nt;
      if(j%Math.ceil(steps/96)==0)out.push({h:j*DT/3600,Ts,kW:qo*A/1000,Tin:T[0]})}
    if(Math.abs(e-E)/E<.002)break;last=e}
  const k1=out.map(o=>o.kW),t=out.map(o=>o.Ts);
  return {out,cycles:n+1,err:0,max:Math.max(...k1),min:Math.min(...k1),tMax:Math.max(...t),tMin:Math.min(...t),tPeak:out[k1.indexOf(Math.max(...k1))].h}}

// try firebox widths and flue layouts, keep the one that meets the rules with least resistance
function auto(p,sh){let best=null;const Iw=sh.w-2*p.sShell,dm=sh.d-2*p.sShell-2*p.sFire,depths=[dm];for(let x=Math.ceil(dm)-3;x>=23;x-=3)depths.push(x);
  for(const rows of[1,2])for(const side of[0,1])for(let cols=1;cols<=5;cols++){if(side&&cols%2==0)continue;
    for(let Bw=23;Bw<=Math.min(70,Iw-2*p.sFire);Bw+=2)for(const Bd of depths){const q={...p,rows,side,cols,Bw,Bd,HfAuto:1},c=core(q,sh);
      if(!c.geomOK||Math.min(c.cwA,c.cd)<9)continue;let s=0;const over=(a,b)=>Math.max(0,(a-b)/b);
      s+=50*over(c.Lmin*1.06,c.L)+30*over(c.Bmin,c.base)+(c.Bmax>0?30*over(c.base,c.Bmax):60)+40*over(c.Hmin,c.Hf)+20*over(c.loss,c.lift);
      if(!c.doorIn)s+=20;s+=10*over(c.vTh,6)+.04*c.vTh;if(okCore(q,c))s-=100;
      s+=10*over(Math.max(c.Bw,c.Bd)/Math.min(c.Bw,c.Bd),2);
      s+=.02*Math.max(0,c.Hmin+10-c.Hf);if(c.Bd<23)s+=5;c.segs.forEach(g=>{if(g.v<1.2)s+=.15*(1.2-g.v);if(g.v>6)s+=5});
      if(c.eta<78)s+=10;s+=.02*(c.pr+c.pu)+(c.L>c.Lmin*1.6?.4:0);if(c.tWall<45)s+=(45-c.tWall)*.15;
      if(!best||s<best.s)best={s,rows,side,cols,Bw,Bd}}}
  return best}
// true when every sizing rule checked on the page holds
const okCore=(p,c)=>c.geomOK&&c.doorIn&&p.sFire>=4&&c.Bd>=23&&c.Bw>=23&&Math.max(c.Bw,c.Bd)<=2*Math.min(c.Bw,c.Bd)&&c.base>=c.Bmin-1&&c.base<=c.Bmax+1&&c.Hf>=c.Hmin-.5&&Math.abs((2*c.base+c.U*c.Hf)/c.Obr-1)<=.05&&c.vTh<=6&&c.L>=c.Lmin&&c.lift>=c.loss&&c.eta>=78&&c.tWall>=45&&c.mass>=50*c.mB&&Math.max(...c.segs.map(s=>s.v))<=6;
const api={okCore,short,nShort,fits,maxDim,fit,ft,fs,rhoAir,rhoGas,lamF,eta,Lmin,tGas,course,shell,buildable,core,sim,auto,hOut,surfT,hands,HU};
if(typeof module!='undefined')module.exports=api;root.Stove=api})(typeof window!='undefined'?window:globalThis);
