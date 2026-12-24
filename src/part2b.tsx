export const part2b = String
  .raw`function fireTickDmg(f){
if(!f.loc||f.age>=f.life)return;
[ME].concat(bots).forEach(function(e){
if(isDead(e)||e.absent)return;
if(!fireCovers(f,ex(e),ez(e),(e===ME?jz:(e.jy||0)),0))return;
e.fa=(e.fa||0)+2.4255;var fdi=Math.floor(e.fa);if(fdi>=1){e.fa-=fdi;applyNadeDmg(e,fdi,f,9);}
});
}
function updFX(dt){
var i,n,hit,st;
if(flashT>0)flashT=Math.max(0,flashT-dt);if(hurtGate>0)hurtGate-=dt;
for(i=nades.length-1;i>=0;i--){
n=nades[i];var ndt=dt*0.85;n.t+=ndt;n.ft=(n.ft||0)+dt;if(n.bs>0)n.bs-=ndt;
n.acc=(n.acc||0)+ndt;var gd=0;
while(n.acc>=0.008333&&gd++<12){n.acc-=0.008333;hit=nadeStep(n,0.008333);if(hit>0.9&&n.bs<=0){n.bs=0.07;nadeSnd('gbounce',n.x,n.z,60);n.bn=(n.bn||0)+1;if(n.k===1&&n.bn===3)n.b3=n.ft;}if(n.k===3&&n.gnd)break;}
n.rx+=ndt*(2+Math.hypot(n.vx,n.vz)*0.5);n.rz+=ndt*(1.5+Math.abs(n.vy)*0.2);
// smoke grenade: goes off once it has SETTLED (on the ground and practically stopped for a moment). Hysteresis (resting threshold 0.35, restart threshold 1.2)
// keeps tiny physics jitter from restarting the countdown, so no lifetime cap or bounce count is needed
if(n.k===1){var nsp=Math.hypot(n.vx,n.vz),nva=Math.abs(n.vy);if(n.gnd&&nsp<0.35&&nva<1.0)n.rst=(n.rst||0)+ndt;else if(nsp>1.2||nva>2.5)n.rst=0;}
if(n.k===1?((n.rst||0)>=0.35):((n.ft||0)>=n.fuse||(n.k===3&&n.gnd))){nades.splice(i,1);nadeBoom(n);}
}
for(i=clouds.length-1;i>=0;i--){clouds[i].age+=dt;if(clouds[i].age>=clouds[i].life)clouds.splice(i,1);}
for(i=fires.length-1;i>=0;i--){fires[i].age+=dt;if(fires[i].age>=fires[i].life)fires.splice(i,1);}
for(i=blasts.length-1;i>=0;i--){blasts[i].age+=dt;if(blasts[i].age>=blasts[i].life)blasts.splice(i,1);}
for(i=gpuf.length-1;i>=0;i--){var q=gpuf[i];q.age+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;var dk=Math.exp(-1.6*dt);q.vx*=dk;q.vz*=dk;q.vy*=Math.exp(-1.1*dt);q.rot+=q.rs*dt;if(q.age>=q.life)gpuf.splice(i,1);}
ringStep(dt);shellStep(dt);
fireDmgT-=dt;if(fireDmgT<=0){fireDmgT+=0.1;fires.slice().forEach(fireTickDmg);}
smokeFog=0;var ey=lastCam?lastCam.e[1]:1.6;
clouds.forEach(function(c){var R=cloudR(c),a=cloudA(c);if(ey<c.by-0.2||ey>c.by+3.9)return;var d=Math.hypot(vX-c.x,vZ-c.z),dep=R*0.98-d;if(dep>0)smokeFog=Math.max(smokeFog,clamp(dep/1.3,0,1)*clamp(a*1.6,0,1));});
fireBurn=0;if(pAlive)for(var fb=0;fb<fires.length;fb++){if(fires[fb].age<fires[fb].life&&fireCovers(fires[fb],px,pz,jz,-0.1)){fireBurn=1;break;}}
if(fires.length&&AC){fireSndT-=dt;if(fireSndT<=0){fireSndT=0.1+Math.random()*0.12;var fv=0;fires.forEach(function(f){fv=Math.max(fv,nadeVol(f.x,f.z,45));});if(fv>0.02)snd('fire',null,fv);}}
}
function hurtSnd(){if(fireBurn&&hurtGate>0)return;if(fireBurn)hurtGate=0.45;snd('hurt');}
function flashUI(){
if(!flEl)flEl=document.getElementById('flashov');if(!flEl)return;
var fhd=Math.min(1.25,flashDur*0.5),a=(playing&&flashT>0)?(flashT>fhd?1:flashT/fhd):0;
if(a<=0.002){if(flEl.style.display!=='none'){flEl.style.display='none';flEl.style.opacity='0';}return;}
if(flEl.style.display!=='block')flEl.style.display='block';
flEl.style.opacity=a.toFixed(3);
}
function drawFx2D(){
if(smokeFog>0.01){hx.fillStyle='rgba(168,172,178,'+(0.96*smokeFog).toFixed(3)+')';hx.fillRect(0,0,W,H);}
if(fireBurn>0&&pAlive){var g=hx.createRadialGradient(W/2,H/2,H*0.25,W/2,H/2,H*0.8);g.addColorStop(0,'rgba(255,110,20,0)');g.addColorStop(1,'rgba(255,90,10,0.38)');hx.fillStyle=g;hx.fillRect(0,0,W,H);}
}
function billM(r,u,f,x,y,z,s,rot){var cs=Math.cos(rot),sn=Math.sin(rot);return new Float32Array([(r[0]*cs+u[0]*sn)*s,(r[1]*cs+u[1]*sn)*s,(r[2]*cs+u[2]*sn)*s,0,(u[0]*cs-r[0]*sn)*s,(u[1]*cs-r[1]*sn)*s,(u[2]*cs-r[2]*sn)*s,0,-f[0],-f[1],-f[2],0,x,y,z,1]);}
var shadowMesh=(function(){var m=[],N=24,k,a0,a1;for(k=0;k<N;k++){a0=k*2*PI/N;a1=(k+1)*2*PI/N;V(m,[0,0,0],[0,1,0],[0,0,0],1);V(m,[Math.cos(a1),0,Math.sin(a1)],[0,1,0],[0,0,0],1);V(m,[Math.cos(a0),0,Math.sin(a0)],[0,1,0],[0,0,0],1);}return upload(m);})();
// Valorant-style marker: a bright white ring (with a soft glow) around the head of every flashbang-blinded player/bot, easy to spot from far away
var BLH=[];
var blindRingMesh=(function(){var m=[],N=28,k,a0,a1,c0,s0,c1,s1,ri=0.74,W3=[1,1,1];for(k=0;k<N;k++){a0=k*2*PI/N;a1=(k+1)*2*PI/N;c0=Math.cos(a0);s0=Math.sin(a0);c1=Math.cos(a1);s1=Math.sin(a1);
V(m,[c0,s0,0],[0,0,1],W3,1);V(m,[c1,s1,0],[0,0,1],W3,1);V(m,[c1*ri,s1*ri,0],[0,0,1],W3,1);V(m,[c0,s0,0],[0,0,1],W3,1);V(m,[c1*ri,s1*ri,0],[0,0,1],W3,1);V(m,[c0*ri,s0*ri,0],[0,0,1],W3,1);}return upload(m);})();
var blindDisc=(function(){var m=[],N=24,k,a0,a1,W3=[1,1,0.95];for(k=0;k<N;k++){a0=k*2*PI/N;a1=(k+1)*2*PI/N;V(m,[0,0,0],[0,0,1],W3,1);V(m,[Math.cos(a0),Math.sin(a0),0],[0,0,1],W3,1);V(m,[Math.cos(a1),Math.sin(a1),0],[0,0,1],W3,1);}return upload(m);})();
var trcMesh=(function(){var m=[],tc=[0.92,0.93,0.95],N0=[0,0,1];V(m,[0,-1,0],N0,tc,1);V(m,[1,-1,0],N0,tc,1);V(m,[1,1,0],N0,tc,1);V(m,[0,-1,0],N0,tc,1);V(m,[1,1,0],N0,tc,1);V(m,[0,1,0],N0,tc,1);return upload(m);})();
function drawTracers(){
var i,q,ag,h,tl,hx,hy,hz,ax,ay,az,vx,vy,vz,ds,s0,s1,s2,sl,w,cull;
for(i=TRC.length-1;i>=0;i--)if(TRC[i].dead||(!TRC[i].pend&&gt-TRC[i].t0>TRC[i].life))TRC.splice(i,1);
if(!TRC.length)return;
cull=gl.isEnabled(gl.CULL_FACE);if(cull)gl.disable(gl.CULL_FACE);
gl.enable(gl.BLEND);gl.depthMask(false);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);
gl.uniform3f(U1.tint,0,0,0);gl.uniform2f(U1.sh,1,1);gl.uniform1f(U1.fog,0);
for(i=0;i<TRC.length;i++){q=TRC[i];if(q.pend){if(gt-q.t0<0.04)continue;trcSet(q,q.sx,q.sy,q.sz);if(q.dead)continue;}ag=gt-q.t0;h=Math.min(q.T,ag*q.sp);tl=Math.max(0,h-q.len);if(h-tl<0.05)continue;
hx=q.sx+q.dx*h;hy=q.sy+q.dy*h;hz=q.sz+q.dz*h;ax=q.sx+q.dx*tl;ay=q.sy+q.dy*tl;az=q.sz+q.dz*tl;
vx=TRCAM[0]-(hx+ax)/2;vy=TRCAM[1]-(hy+ay)/2;vz=TRCAM[2]-(hz+az)/2;ds=Math.sqrt(vx*vx+vy*vy+vz*vz)||1;
s0=q.dy*vz-q.dz*vy;s1=q.dz*vx-q.dx*vz;s2=q.dx*vy-q.dy*vx;sl=Math.sqrt(s0*s0+s1*s1+s2*s2)||1;w=Math.max(0.007,ds*0.0014)/sl;var fd=1-0.7*ag/q.life,w3=w*3.4;
gl.uniform1f(U1.al,0.1*fd);drawMesh(trcMesh,new Float32Array([hx-ax,hy-ay,hz-az,0,s0*w3,s1*w3,s2*w3,0,0,0,1,0,ax,ay,az,1]));
gl.uniform1f(U1.al,0.3*fd);drawMesh(trcMesh,new Float32Array([hx-ax,hy-ay,hz-az,0,s0*w,s1*w,s2*w,0,0,0,1,0,ax,ay,az,1]));}
gl.uniform1f(U1.al,1);gl.depthMask(true);gl.disable(gl.BLEND);if(cull)gl.enable(gl.CULL_FACE);
}
function drawBlindHalos(r,u,f){
if(!BLH.length)return;
var i,h,cull=gl.isEnabled(gl.CULL_FACE),pulse=0.85+0.15*Math.sin(gt*14);
if(cull)gl.disable(gl.CULL_FACE);
gl.enable(gl.BLEND);gl.depthMask(false);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);
gl.uniform3f(U1.tint,0,0,0);gl.uniform2f(U1.sh,1,1);gl.uniform1f(U1.fog,0);
for(i=0;i<BLH.length;i++){h=BLH[i];
gl.uniform1f(U1.al,0.3*h[4]);drawMesh(blindDisc,billM(r,u,f,h[0],h[1],h[2],0.3,0));
gl.uniform1f(U1.al,0.95*h[4]*pulse);drawMesh(blindRingMesh,billM(r,u,f,h[0],h[1],h[2],0.33,0));}
gl.uniform1f(U1.al,1);gl.depthMask(true);gl.disable(gl.BLEND);if(cull)gl.enable(gl.CULL_FACE);
}
function drawShadows(){
var i,b,jy,gy,ht,s,al,cull=gl.isEnabled(gl.CULL_FACE);
if(cull)gl.disable(gl.CULL_FACE);
gl.enable(gl.BLEND);gl.depthMask(false);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);
gl.uniform3f(U1.tint,0,0,0);gl.uniform2f(U1.sh,1,1);
for(i=0;i<bots.length;i++){b=bots[i];if(b.dead||b.absent)continue;
jy=b.jy||0;if(!inSph(b.x,jy*0.5,b.z,1+jy*0.5))continue;gy=topAt(b.x,b.z,0.2,jy);if(gy>jy+0.05)gy=0;
ht=Math.max(0,jy-gy);s=0.6*Math.max(0.55,1-ht*0.35);al=0.5*Math.max(0.3,1-ht*0.4);
gl.uniform1f(U1.al,al);drawMesh(shadowMesh,mM(mT(b.x,gy+0.03,b.z),mS(s,1,s)));}
gl.uniform1f(U1.al,1);gl.depthMask(true);gl.disable(gl.BLEND);if(cull)gl.enable(gl.CULL_FACE);
}
function drawGFX(r,u,f,e){
var i,n,p;
gl.uniform3f(U1.tint,0,0,0);gl.uniform2f(U1.sh,1,1);
drawShadows();drawShells();
for(i=0;i<nades.length;i++){n=nades[i];if(n.k!==1&&clouds.length&&segSmoke(e[0],e[1],e[2],n.x,n.y,n.z))continue;if(inSph(n.x,n.y,n.z,0.5))drawMesh(nadeMesh[n.k],mM(mT(n.x,n.y,n.z),mM(mRY(n.rx),mRX(n.rz))));}
if(!clouds.length&&!fires.length&&!blasts.length&&!gpuf.length)return;
var cull=gl.isEnabled(gl.CULL_FACE);if(cull)gl.disable(gl.CULL_FACE);
gl.enable(gl.BLEND);gl.depthMask(false);
gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);
var L=[];
clouds.forEach(function(c){var k=cloudR(c)/c.R,ca=cloudA(c);c.pf.forEach(function(q){var x=c.x+Math.cos(q.a)*q.r*c.R*k+Math.sin(gt*0.5+q.ph)*0.12,z=c.z+Math.sin(q.a)*q.r*c.R*k+Math.cos(gt*0.45+q.ph)*0.12,y=c.by+q.y*(0.55+0.45*k);
L.push({x:x,y:y,z:z,s:q.s*(0.4+0.6*k),rot:q.rot+gt*q.rs,a:0.5*ca,d:Math.hypot(x-e[0],y-e[1],z-e[2]),m:puffG});});});
gpuf.forEach(function(q){if(q.m===1&&clouds.length&&segSmoke(e[0],e[1],e[2],q.x,q.y,q.z))return;var t=q.age/q.life,s=q.s0+(q.s1-q.s0)*(1-Math.exp(-q.age*3));L.push({x:q.x,y:q.y,z:q.z,s:s,rot:q.rot,a:q.a*Math.pow(1-t,1.4),d:Math.hypot(q.x-e[0],q.y-e[1],q.z-e[2]),m:q.m===2?puffR:(q.m===1?puffD:puffG)});});
L.sort(function(a,b){return b.d-a.d;});
for(i=0;i<L.length;i++){p=L[i];var al=p.a*clamp((p.d-0.8)/1.4,0,1);if(al<0.004)continue;
if((p.x-e[0])*f[0]+(p.y-e[1])*f[1]+(p.z-e[2])*f[2]<-p.s)continue;
gl.uniform1f(U1.al,al);drawMesh(p.m,billM(r,u,f,p.x,p.y,p.z,p.s,p.rot));}
gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ZERO,gl.ONE);gl.uniform1f(U1.fog,0);
fires.forEach(function(fi){
var R=fireR(fi),fa=Math.min(1,fi.age*4)*Math.min(1,Math.max(0,(fi.life-fi.age)/0.8)),j,pt,q;
if(fa<=0.01||Math.hypot(fi.x-e[0],fi.z-e[2])>90)return;
gl.uniform1f(U1.al,0.8*fa);
for(j=0;j<fi.pts.length;j++){pt=fi.pts[j];if(pt.d>R)continue;if(clouds.length&&segSmoke(e[0],e[1],e[2],fi.x+pt.ox,pt.y+0.4,fi.z+pt.oz))continue;drawMesh(padMesh,mM(mT(fi.x+pt.ox,pt.y+0.035,fi.z+pt.oz),mS(0.78,1,0.78)));}
for(j=0;j<fi.fl.length;j++){q=fi.fl[j];pt=fi.pts[q.pi];if(pt.d>R)continue;
var fx=fi.x+pt.ox+q.jx,fz=fi.z+pt.oz+q.jz,fh=q.h*(0.65+0.5*(0.5+0.5*Math.sin(gt*7+q.ph)))*Math.min(1,fa*1.4);
if(clouds.length&&segSmoke(e[0],e[1],e[2],fx,pt.y+0.5,fz))continue;gl.uniform1f(U1.al,clamp((0.55+0.4*Math.sin(gt*11+q.ph*2))*fa,0,1));
drawMesh(flameMesh,mM(mT(fx,pt.y+0.03,fz),mM(mRY(Math.atan2(e[0]-fx,e[2]-fz)),mS(q.w,fh*1.15,1))));}
});
blasts.forEach(function(b){var t=b.age/b.life,s=b.smax*(1-Math.exp(-b.age*16)),al=Math.pow(1-t,1.5)*0.9;if(al<0.01)return;if(clouds.length&&segSmoke(e[0],e[1],e[2],b.x,b.y,b.z))return;gl.uniform1f(U1.al,al);drawMesh(b.w?ballW:ballMesh,mM(mT(b.x,b.y,b.z),mS(s,s,s)));});
gl.uniform1f(U1.al,1);gl.depthMask(true);gl.disable(gl.BLEND);if(cull)gl.enable(gl.CULL_FACE);
}
function drawGVM(o){
var tm=ME.team===1?1:0,idx=(gAnim>=0.16)?10:(6+gType),vm=VMT[tm][idx];
var e=o.eq===undefined?1:o.eq,x1=e-1,eb=e>=1?1:1+2.4*x1*x1*x1+1.4*x1*x1,q=1-eb,ba=o.ba||0,bt=o.bt,sx=o.sx||0,sy=o.sy||0;
var ox=Math.sin(bt)*0.011*ba+Math.sin(gt*1.3)*0.0016+sx,oy=Math.abs(Math.cos(bt))*0.009*ba+Math.sin(gt*1.7)*0.0022+sy+(o.dip||0),oz=Math.cos(bt*2)*0.006*ba;
var kp=1-Math.min(1,e),ks=kp*kp*(3-2*kp);
var th=gAnim>=0?Math.min(1,gAnim/0.5):0,ty=0,tz=0,trx=0;
if(gAnim>=0){if(th<0.32){var w1=th/0.32;tz=0.1*w1;ty=0.05*w1;trx=-0.35*w1;}else{var w2=(th-0.32)/0.68;tz=0.1*(1-w2)-0.22*Math.sin(Math.min(1,w2*1.6)*PI*0.5);ty=0.05*(1-w2)-0.3*w2*w2;trx=-0.35*(1-w2)+0.5*Math.sin(Math.min(1,w2*1.4)*PI*0.5);}}
var vb=mM(mT(0.2+ox+ks*0.1,-0.19-oy+ty-ks*0.45,-0.5+oz+tz+ks*0.04),mM(mRZ(sx*1.6-(o.ln||0)*0.14+ks*0.2),mM(mRY(0.1+sx*2.4),mRX(-1.1+sy*2.2+trx+ks*0.2))));
drawMesh(vm.m,vb);
}
// ===================== RELOAD ANIMATION =====================
// RLK (in the sound code) holds the key moments of each reload as fractions of the reload time, so the animation, the sounds and the noise events all stay in step.
// Every pose is in gun space (before the viewmodel transform): hand path keys -> left-hand offset (skinned arm), magazine offsets, charging handle, barrels, right hand (AWM bolt)
var RLCLS=['rifle','rifle','pistol','pistol','','awm','smg','shot','smg','rifle','pistol'];
var RLC={
0:{pose:[-0.03,0.075,0.06,0.1,0,-0.5],H:[0,0,-0.38],G:[0,-0.13,-0.145],pd:[0,-0.15,-0.08],P:[-0.13,-0.3,-0.22],S:[-0.048,0.012,-0.07],mc:[0,-0.13,-0.14],chd:0.07},
1:{pose:[-0.03,0.075,0.06,0.1,0,-0.5],H:[0,0,-0.35],G:[0,-0.12,-0.1],pd:[0,-0.16,-0.02],P:[-0.13,-0.3,-0.2],S:[-0.048,0.0,-0.1],mc:[0,-0.12,-0.1],chd:0},
5:{eu:0.8,pose:[0.0,0.03,0.02,0.05,0,-0.3],H:[0,-0.005,-0.4],G:[0,-0.085,-0.14],pd:[0,-0.17,0],P:[-0.13,-0.3,-0.22],S:[-0.048,0.0,-0.1],mc:[0,-0.08,-0.14],R0:[0.02,-0.075,0.055],knob:[0.083,-0.006,0.013]},
6:{pose:[-0.03,0.07,0.05,0.1,0,-0.45],H:[0,0,-0.23],G:[0,-0.14,0.08],pd:[0,-0.15,0.02],P:[-0.13,-0.3,-0.05],S:[-0.048,0.005,-0.06],mc:[0,-0.09,0.05],chd:0},
8:{pose:[-0.03,0.07,0.05,0.1,0,-0.45],H:[0,0,-0.27],G:[0,-0.14,0.08],pd:[0,-0.15,0.02],P:[-0.13,-0.3,-0.05],S:[-0.048,0.005,-0.06],mc:[0,-0.09,0.05],chd:0},
9:{pose:[-0.03,0.075,0.06,0.1,0,-0.5],H:[0,0,-0.36],G:[0,-0.16,0.175],pd:[0,-0.17,0.03],P:[-0.13,-0.33,0.0],S:[-0.05,0.015,-0.31],mc:[0,-0.12,0.17],chd:0},
2:{pose:[0.03,0.055,0.02,0.15,0,-0.35],H:[-0.034,-0.095,0.055],G:[-0.012,-0.14,0.06],P:[-0.1,-0.36,0.07],S:[-0.04,0.0,-0.01],mc:[0,-0.08,0.04]},
3:{pose:[0.03,0.055,0.02,0.15,0,-0.35],H:[-0.034,-0.095,0.055],G:[-0.012,-0.14,0.06],P:[-0.1,-0.36,0.07],S:[-0.04,0.0,-0.01],mc:[0,-0.08,0.04]},
10:{pose:[0.03,0.055,0.02,0.15,0,-0.35],H:[-0.034,-0.095,0.055],G:[-0.012,-0.14,0.06],P:[-0.1,-0.36,0.07],S:[-0.04,0.0,-0.01],mc:[0,-0.08,0.04]},
7:{pose:[-0.03,0.06,0.05,0.12,0,-0.5],H:[0,-0.05,-0.47],hinge:[0,-0.045,-0.21],P:[-0.13,-0.3,-0.25],BR:[-0.035,-0.03,-0.27],ang:0.72}
};
var RP={lr:0,lx:0,ly:0,lz:0,rx:0,ry:0,rz:0,mo:null,mn:null,ch:null,br:null,sh:0,shA:null,shB:null,slap:0,gun:0},rlV=[0,0,0],rlW=[0,0,0];
function rss(t){t=t<0?0:(t>1?1:t);return t*t*(3-2*t);}
function rlPath(k,u,o){var n=k.length,i,a,b,t;
if(u<=k[0][0]){o[0]=k[0][1][0];o[1]=k[0][1][1];o[2]=k[0][1][2];return;}
for(i=1;i<n;i++){if(u<=k[i][0]){a=k[i-1];b=k[i];t=rss((u-a[0])/((b[0]-a[0])||1));o[0]=a[1][0]+(b[1][0]-a[1][0])*t;o[1]=a[1][1]+(b[1][1]-a[1][1])*t;o[2]=a[1][2]+(b[1][2]-a[1][2])*t;return;}}
b=k[n-1][1];o[0]=b[0];o[1]=b[1];o[2]=b[2];}
function rlAdd(a,b,s){return [a[0]+b[0]*(s===undefined?1:s),a[1]+b[1]*(s===undefined?1:s),a[2]+b[2]*(s===undefined?1:s)];}
// a shell drops from above to a point just behind the chamber mouth, then slides in along the barrel axis
function rlDrop(A,B,F,t,o){var t1=rss(t/0.03),t2=rss((t-0.03)/0.03),i;for(i=0;i<3;i++)o[i]=A[i]+(B[i]-A[i])*t1+(F[i]-B[i])*t2;}
function rlPiv(c,px,py,pz,rx,rz){return mM(mT(c[0]+px,c[1]+py,c[2]+pz),mM(mRX(rx),mM(mRZ(rz),mT(-c[0],-c[1],-c[2]))));}
function rlKeys(c,cls,K){var H=c.H,G=c.G,P=c.P,S=c.S,pd=c.pd||[0,0,0],Gp=rlAdd(G,pd),Wb=cls==='pistol'?rlAdd(G,[-0.01,-0.22,0.01]):rlAdd(G,pd,0.85),Sp=S?rlAdd(S,[0.012,0,0]):S;
if(cls==='pistol')return [[0,H],[K.rel,H],[K.drop+0.04,P],[K.grab+0.02,P],[K.ins-0.1,Wb],[K.ins,G],[K.seat,G],[K.seat+0.08,H],[K.rel2-0.06,H],[K.rel2-0.03,S],[K.rel2,Sp],[K.rel2+0.03,S],[0.96,H],[1,H]];
if(cls==='awm')return [[0,H],[K.rel-0.04,G],[K.out-0.05,G],[K.drop-0.04,Gp],[K.drop,Gp],[K.grab-0.03,P],[K.grab+0.02,P],[K.ins-0.07,Wb],[K.ins,G],[K.seat,G],[K.seat+0.08,H],[1,H]];
return [[0,H],[K.rel-0.04,G],[K.out-0.05,G],[K.drop-0.04,Gp],[K.drop,Gp],[K.grab-0.03,P],[K.grab+0.02,P],[K.ins-0.06,Wb],[K.ins,G],[K.seat,G],[K.rack0-0.04,S],[K.rack0,S],[K.rack0+0.03,Sp],[K.rack1,S],[0.96,H],[1,H]];}
function rlPose(idx,u){
var c=RLC[idx],cls=RLCLS[idx],K=RLK[cls],P=RP,Ph=rlV,i,t,mo=null,mn=null,pull,dt;
P.mo=null;P.mn=null;P.ch=null;P.bb=null;P.br=null;P.sh=0;P.slap=0;P.rx=0;P.ry=0;P.rz=0;P.lr=0;
if(!c||!K){P.lx=0;P.ly=0;P.lz=0;return P;}
if(cls==='shot'){
var th=c.ang*(rss((u-K.open+0.06)/0.1)-rss((u-K.close+0.04)/0.1)),hg=c.hinge,hp=[0,0,0],A=c.ang,o1=[0.007,0.004,0],o2=[-0.007,0.004,0],pt,Hr;
function rotp(p,a){var y=p[1]-hg[1],z=p[2]-hg[2],cs=Math.cos(-a),sn=Math.sin(-a);return [p[0],hg[1]+y*cs-z*sn,hg[2]+y*sn+z*cs];}
Hr=rotp(c.H,A);
if(!c.pt){var m1=rotp([0,-0.012,-0.2],A),m2=rotp([0,0.022,-0.2],A),q=rotp([0,hg[1],hg[2]-1],A),fw=[0,q[1]-hg[1],q[2]-hg[2]];
// shells go in from above, behind the chamber mouths: first the lower barrel, then the upper one, following the barrel axis at the end
c.pt={A1:[m1[0],m1[1]+0.085,m1[2]+0.015],B1:[m1[0]-fw[0]*0.02,m1[1]-fw[1]*0.02,m1[2]-fw[2]*0.02],F1:[m1[0]+fw[0]*0.046,m1[1]+fw[1]*0.046,m1[2]+fw[2]*0.046],A2:[m2[0],m2[1]+0.085,m2[2]+0.015],B2:[m2[0]-fw[0]*0.02,m2[1]-fw[1]*0.02,m2[2]-fw[2]*0.02],F2:[m2[0]+fw[0]*0.046,m2[1]+fw[1]*0.046,m2[2]+fw[2]*0.046]};
c.kl=[[0,c.H],[K.eject+0.02,Hr],[K.grab-0.05,Hr],[K.grab,c.P],[K.grab+0.04,c.P],[K.ins1-0.06,rlAdd(c.pt.A1,o1,-1)],[K.ins1+0.03,rlAdd(c.pt.A1,o1,-1)],[K.ins2-0.04,rlAdd(c.pt.A2,o2,-1)],[K.ins2+0.03,rlAdd(c.pt.A2,o2,-1)],[K.close-0.06,Hr],[K.close-0.04,Hr]];}
pt=c.pt;
if(u<K.eject+0.02||u>K.close-0.04)hp=rotp(c.H,th);else rlPath(c.kl,u,hp);
P.lx=hp[0]-c.H[0];P.ly=hp[1]-c.H[1];P.lz=hp[2]-c.H[2];
P.br=th>0.0005?rlPiv(hg,0,0,0,-th,0):null;
if(!P.shA)P.shA=[0,0,0,0];if(!P.shB)P.shB=[0,0,0,0];
P.sh=0;
if(u>=K.grab+0.02&&u<K.ins1+0.035){P.sh|=1;t=0;
 if(u<K.ins1-0.03){P.shA[0]=hp[0]+o1[0];P.shA[1]=hp[1]+o1[1];P.shA[2]=hp[2]+o1[2];}else rlDrop(pt.A1,pt.B1,pt.F1,u-(K.ins1-0.03),P.shA);
 P.shA[3]=rss((u-K.ins1+0.08)/0.05);}
if(u>=K.grab+0.02&&u<K.ins2+0.035){P.sh|=2;t=0;
 if(u<K.ins2-0.03){P.shB[0]=hp[0]+o2[0];P.shB[1]=hp[1]+o2[1];P.shB[2]=hp[2]+o2[2];}else rlDrop(pt.A2,pt.B2,pt.F2,u-(K.ins2-0.03),P.shB);
 P.shB[3]=rss((u-K.ins2+0.08)/0.05);}
return P;}
if(!c.kl)c.kl=rlKeys(c,cls,K);
rlPath(c.kl,u,Ph);P.lx=Ph[0]-c.H[0];P.ly=Ph[1]-c.H[1];P.lz=Ph[2]-c.H[2];
if(cls!=='pistol')P.lr=-1.5708*rss((u-K.rel+0.08)/0.05)*(1-rss((u-K.seat)/0.05));
var G=c.G,pd=c.pd||[0,0,0],mcc=c.mc;
// ---- the old magazine
if(cls==='pistol'){dt=(u-K.rel)/0.14;if(u>=K.rel&&dt<1){mo=rlPiv(mcc,0.012*dt,-0.02*dt-0.55*dt*dt*0.5,0,-0.6*dt,0.4*dt);}else if(u<K.rel)mo=mT(0,0,0);}
else{
 if(u<K.drop){var pl=((Ph[0]-G[0])*pd[0]+(Ph[1]-G[1])*pd[1]+(Ph[2]-G[2])*pd[2])/(pd[0]*pd[0]+pd[1]*pd[1]+pd[2]*pd[2]);pl=pl<0?0:(pl>1?1:pl);mo=mT(pd[0]*pl,pd[1]*pl,pd[2]*pl);}
 else{dt=(u-K.drop)/0.13;if(dt<1)mo=rlPiv(mcc,pd[0]-0.07*dt,pd[1]-0.55*dt*dt*0.5,pd[2]+0.03*dt,-0.5*dt,0.9*dt);}
}
P.mo=mo;
// ---- the new magazine: carried by the hand to the well, then seated
if(u>=K.grab){if(u<K.ins)mn=mT(Ph[0]-G[0],Ph[1]-G[1],Ph[2]-G[2]);else{mn=mT(0,0,0);}
 if(u>=K.ins&&u<K.seat){t=Math.sin((u-K.ins)/(K.seat-K.ins)*Math.PI);mn=mT(0,-0.006*t,0);}}
P.mn=mn;
P.slap=Math.max(0,1-Math.abs(u-K.ins)/0.035);
// ---- charging handle / bolt
if(cls==='awm'){
 var b1=K.bolt1,b2=K.bolt2,b3=K.bolt3,b4=K.bolt4,lift=rss((u-b1)/0.04)-rss((u-b4+0.03)/0.04),back=rss((u-b1-0.04)/0.05)-rss((u-b3+0.03)/0.04),ang=0,kn=c.knob,cs=Math.cos(ang),sn=Math.sin(ang),kx=kn[0]*cs-(kn[1]-0.02)*sn,ky=kn[0]*sn+(kn[1]-0.02)*cs+0.02;
 if(back<0)back=0;
 P.ch=(back>0.001)?mM(mT(0,0,0.11*back),mM(mT(0,0.02,0),mM(mRZ(ang),mT(0,-0.02,0)))):null;P.bb=back>0.001?mT(0,0,0.11*back):null;
 var Rk=[[0,[0,0,0]],[b1-0.05,[0,0,0]],[b1-0.01,[kn[0]-c.R0[0],kn[1]-c.R0[1],kn[2]-c.R0[2]]],[b4+0.01,[kn[0]-c.R0[0],kn[1]-c.R0[1],kn[2]-c.R0[2]]],[b4+0.05,[0,0,0]],[1,[0,0,0]]];
 rlPath(Rk,u,rlW);P.rx=rlW[0]+(kx-kn[0])*(lift>0?1:0);P.ry=rlW[1]+(ky-kn[1])*(lift>0?1:0);P.rz=rlW[2]+0.11*back;
}else if(cls==='rifle'&&c.chd){
 t=rss((u-K.rack0+0.01)/0.025)-rss((u-K.rack1-0.01)/0.03);P.ch=t>0.001?mT(0,0,c.chd*t):null;}
return P;}
function rlBolt(idx,u){var c=RLC[idx],P=RP,kn=c.knob,Dk=[kn[0]-c.R0[0],kn[1]-c.R0[1],kn[2]-c.R0[2]],back=rss((u-0.28)/0.1)-rss((u-0.56)/0.1),Rk=[[0,[0,0,0]],[0.1,[0,0,0]],[0.24,Dk],[0.68,Dk],[0.8,[0,0,0]],[1,[0,0,0]]];
P.mo=mT(0,0,0);P.mn=null;P.br=null;P.sh=0;P.slap=0;P.lx=0;P.ly=0;P.lz=0;P.lr=0;if(back<0)back=0;
rlPath(Rk,u,rlW);P.rx=rlW[0];P.ry=rlW[1];P.rz=rlW[2]+0.11*back;P.ch=back>0.001?mT(0,0,0.11*back):null;P.bb=P.ch;return P;}
// bolt-action rifles cycle the bolt after every shot: the cycle lasts exactly as long as the fire delay / scope lock
function drawVMParts(vm,vb,idx,u,bl){
var P=u>=0?rlPose(idx,u):((idx===5&&bl>=0)?rlBolt(idx,bl):null),M;
if(vm.lh){if(P)skinSet(vm.lh,vm.lhS,P.lx,P.ly,P.lz,P.lr);else skinSet(vm.lh,vm.lhS,0,0,0,0);drawMesh(vm.lh,vb);}
if(vm.rh){if(P)skinSet(vm.rh,vm.rhS,P.rx,P.ry,P.rz);else skinSet(vm.rh,vm.rhS,0,0,0);drawMesh(vm.rh,vb);}
if(vm.ch)drawMesh(vm.ch,(P&&P.ch)?mM(vb,P.ch):vb);
if(vm.bb)drawMesh(vm.bb,(P&&P.bb)?mM(vb,P.bb):vb);
if(vm.br)drawMesh(vm.br,(P&&P.br)?mM(vb,P.br):vb);
if(vm.mg){
 if(!P)drawMesh(vm.mg,vb);
 else{if(P.mo)drawMesh(vm.mg,mM(vb,P.mo));if(P.mn)drawMesh(vm.mg,mM(vb,P.mn));}}
if(P&&P.sh&&VMT[ME.team===1?1:0].shell){var sh=VMT[ME.team===1?1:0].shell,sa=RLC[7].ang;if(P.sh&1)drawMesh(sh,mM(vb,mM(mT(P.shA[0],P.shA[1],P.shA[2]),mRX(-sa*P.shA[3]))));if(P.sh&2)drawMesh(sh,mM(vb,mM(mT(P.shB[0],P.shB[1],P.shB[2]),mRX(-sa*P.shB[3]))));}
}
// ===== character animation (other players and bots): speed-based walk/run cycle with bending knees, legs that turn toward the movement direction, torso bounce / sway / lean,
// crouch with bent knees, jump tuck, shot recoil and aim pitch, hit flinch, breathing, a floppier death
function wrapA(a){while(a>3.14159)a-=6.28318;while(a<-3.14159)a+=6.28318;return a;}
function pivRX(px,py,pz,a){return mM(mT(px,py,pz),mM(mRX(a),mT(-px,-py,-pz)));}
function botAnim(b){
var A=b.an||(b.an={}),dt,vx,vz,spd,k,mv,rho,dir,r,amp,K,ph,crA,airA,fall=b.dead?(b.fall||0):0,hy=0,sw,flL,flR,thL,thR,rec,pit,hf,by,sx,rr,lean,hipY,base,ub,tl,tr,i;
if(b.pgt===undefined||gt-b.pgt>0.3||gt<b.pgt){b.pgt=gt;b.px=b.x;b.pz=b.z;b.svx=0;b.svz=0;b.ph=b.ph||0;b.lgY=0;b.dirA=1;b.crA=b.cr?1:0;b.airA=0;b.hfA=0;}
dt=gt-b.pgt;
if(dt>0.0005){
 vx=(b.x-b.px)/dt;vz=(b.z-b.pz)/dt;if(vx*vx+vz*vz>225){vx=b.svx;vz=b.svz;}
 k=Math.min(1,dt*8);b.svx+=(vx-b.svx)*k;b.svz+=(vz-b.svz)*k;b.px=b.x;b.pz=b.z;b.pgt=gt;
 spd=Math.hypot(b.svx,b.svz);if(b.dead)spd=0;
 if(spd>0.5){rho=wrapA(Math.atan2(b.svx,-b.svz)-b.yaw);dir=1;if(Math.abs(rho)>1.7){rho=wrapA(rho+(rho>0?-3.14159:3.14159));dir=-1;}rho=rho<-0.95?-0.95:(rho>0.95?0.95:rho);}else{rho=0;dir=b.dirA;}
 b.lgY+=(rho-b.lgY)*Math.min(1,dt*10);b.dirA=dir;b.asp=spd;
 b.ph+=dt*Math.min(spd,6)*2.2*dir;
 b.crA+=((b.cr&&!b.dead?1:0)-b.crA)*Math.min(1,dt*10);
 b.airA+=(((b.jy||0)>0.08&&!b.dead?1:0)-b.airA)*Math.min(1,dt*12);
 b.hfA+=((b.hurt>0?1:0)-b.hfA)*Math.min(1,dt*(b.hurt>0?30:9));
}
spd=b.asp||0;ph=b.ph;crA=b.crA;airA=b.airA;hf=b.hfA;
mv=Math.max(0,Math.min(1,(spd-0.2)/0.7));r=Math.min(1.3,spd/3.8)*mv;
amp=(0.16+0.5*r)*mv*(1-0.6*crA)*(1-0.7*airA);K=(0.12+0.8*r)*mv;
thL=amp*Math.sin(ph);thR=-thL;
flL=0.05+K*Math.max(0,Math.cos(ph)*b.dirA);flR=0.05+K*Math.max(0,-Math.cos(ph)*b.dirA);
thL+=1.05*crA+0.55*airA+fall*0.35;thR+=1.05*crA-0.15*airA-fall*0.2;
flL+=1.2*crA+0.9*airA+fall*0.5;flR+=1.2*crA+0.5*airA+fall*0.3;
hipY=0.92-0.25*crA;
by=-0.25*crA+(0.012+0.032*r)*(1-Math.abs(Math.sin(ph)))*mv+0.004*Math.sin(gt*1.7+b.id)*(1-mv);
sx=0.013*r*Math.sin(ph);rr=-0.028*r*Math.sin(ph)+0.008*Math.sin(gt*0.9+b.id*2)*(1-mv)+0.05*hf*((b.id&1)?1:-1);
lean=0.07*r+0.13*crA-0.13*hf;
rec=Math.max(0,b.kick||0);pit=Math.max(-0.7,Math.min(0.7,b.pit||0));
base=mM(mT(b.x,(b.jy||0),b.z),mM(mRY(-b.yaw),mM(mT((b.ln||0)*0.1,0,0),mM(mRZ(-(b.ln||0)*0.22),mRX(fall*1.5)))));
ub=mM(base,mM(mT(sx,by,0),mM(mT(0,hipY,0),mM(mRZ(rr),mM(mRX(lean-rec*0.03),mT(0,-hipY,0))))));
A.base=base;A.ub=ub;
A.gb=mM(ub,pivRX(0,1.42,0.02,rec*0.085+pit*0.9+0.012*Math.sin(ph*2+1)*r+0.004*Math.sin(gt*1.3+b.id)*(1-mv)));
hy=b.dead?0:(b.vis?0:Math.sin(gt*0.8+b.id*1.7)*0.4);
A.hm=mM(ub,mM(mT(0,1.56,0),mM(mRZ(-rr*0.6),mM(mRY(hy),mRX(pit*0.5+rec*0.02+0.1*hf)))));
for(i=0;i<2;i++){
 var sd=i?-1:1,th=i?thR:thL,fl=i?flR:flL,hm=mM(base,mM(mT(0.1*sd,hipY,0),mM(mRY(-b.lgY),mM(mRZ(fall*0.18*sd),mRX(th)))));
 if(i)tr=hm;else tl=hm;
 var sm=mM(hm,mM(mT(0,-0.47,-0.03),mM(mRX(-fl),mT(0,0.47,0.03))));
 if(i)A.sr=sm;else A.sl=sm;
}
A.tl=tl;A.tr=tr;
return A;}
// ===== very simple reload for other players (bots and remote players): only the left arm (swinging about its shoulder), the magazine and the dropped old magazine move, the gun stays put so no arm ever detaches
var BSH=[-0.29,1.42,0.02];
function bsRot(a){return mM(mT(BSH[0],BSH[1],BSH[2]),mM(mRX(a),mT(-BSH[0],-BSH[1],-BSH[2])));}
function bArmKeys(cls,K){var a1=-0.9;
if(cls==='pistol')return {a0:-0.25,k:[[0,0],[K.rel,0],[K.drop+0.02,a1],[K.grab+0.04,a1],[K.ins-0.02,-0.25],[K.seat,-0.25],[K.seat+0.12,0],[1,0]]};
if(cls==='shot')return {a0:-0.3,k:[[0,0],[K.eject-0.04,0],[K.eject,-0.15],[K.grab-0.03,a1],[K.grab+0.04,a1],[K.ins1,-0.3],[K.ins2+0.02,-0.3],[K.close,0],[1,0]]};
return {a0:-0.3,k:[[0,0],[K.rel-0.03,-0.3],[K.drop-0.04,-0.3],[K.drop+0.04,a1],[K.grab+0.04,a1],[K.ins-0.04,-0.3],[K.seat,-0.3],[K.seat+0.14,0],[1,0]]};}
function bAng(k,u){var i,a,b;if(u<=k[0][0])return k[0][1];for(i=1;i<k.length;i++)if(u<=k[i][0]){a=k[i-1];b=k[i];return a[1]+(b[1]-a[1])*rss((u-a[0])/((b[0]-a[0])||1));}return k[k.length-1][1];}
function drawBotGun(bm,b,wk,base){
var g=getBotGun(bm,wk),u=-1,cls,K,ak,a,ad,dt,M;
if(b.rldK!==undefined&&b.rld>0&&!b.dead&&(b.rldK|0)===wk){u=1-b.rld/(WP[wk].rl||2);u=u<0?0:(u>1?1:u);}
drawMesh(g,base);
cls=RLCLS[wk];K=RLK[cls];
if(u<0||!K){if(g.la)drawMesh(g.la,base);if(g.mg)drawMesh(g.mg,base);return;}
ak=bArmKeys(cls,K);a=bAng(ak.k,u);
if(g.la)drawMesh(g.la,mM(base,bsRot(a)));
if(g.mg){
 if(cls==='pistol'){dt=(u-K.rel)/0.14;if(dt<0)drawMesh(g.mg,base);else if(dt<1)drawMesh(g.mg,mM(base,mT(0.01*dt,-0.02*dt-0.35*dt*dt,0)));}
 else if(u<K.drop){var pl=rss((u-K.out+0.05)/0.1);drawMesh(g.mg,mM(base,mM(bsRot(a-ak.a0),mT(0,-0.12*pl,-0.03*pl))));}
 else{dt=(u-K.drop)/0.14;if(dt<1){ad=bAng(ak.k,K.drop);drawMesh(g.mg,mM(base,mM(mT(-0.06*dt,-0.9*dt*dt,0.02*dt),mM(bsRot(ad-ak.a0),mT(0,-0.12,-0.03)))));}}
 if(u>=K.grab)drawMesh(g.mg,u<K.ins?mM(base,bsRot(a-ak.a0)):base);
}
}
function drawVM(idx,o){
var w=WP[idx],vm=VMT[ME.team===1?1:0][idx<6?idx:idx+5],off=vm.off,ba=o.ba||0,bt=o.bt,sx=o.sx||0,sy=o.sy||0,vb;
var e=o.eq===undefined?1:o.eq,x1=e-1,eb=e>=1?1:1+2.4*x1*x1*x1+1.4*x1*x1,q=1-eb;
var ox=Math.sin(bt)*0.011*ba+Math.sin(gt*1.3)*0.0016+sx,
oy=Math.abs(Math.cos(bt))*0.009*ba+Math.sin(gt*1.7)*0.0022+sy+(o.dip||0)+q*0.36+(o.drop||0),
oz=Math.cos(bt*2)*0.006*ba-q*0.1,
rz=Math.sin(bt)*0.02*ba-(o.ln||0)*0.14+sx*1.6+q*0.35,
rx=Math.cos(bt*2)*0.012*ba+sy*2.2-q*1.05,
ry=sx*2.4+q*0.28;
if(w.knife){
var swk=o.sk?1:0,sw2=(o.sw<1&&!swk)?Math.sin(o.sw*PI):0;
var kp=1-Math.min(1,e),ks=kp*kp*(3-2*kp),kb=oy-q*0.36,kz=oz+q*0.1;
var ix=0,iy=0,iz=0,irx=0,irz=0,spin=0;
if(swk&&o.sw<1){var pp2=o.sw,rr=pp2<0.3?Math.sin(pp2/0.3*PI*0.5):Math.max(0,1-(pp2-0.3)/0.15),cc=Math.sin(clamp((pp2-0.25)/0.55,0,1)*PI);iz=0.04*rr-0.2*cc;iy=-0.02*cc;}
if(o.ins>=0){var it=o.ins,s1=clamp(it/0.18,0,1),s2=clamp((it-0.85)/0.15,0,1),ie=s1*s1*(3-2*s1)*(1-s2*s2*(3-2*s2)),s3=clamp((it-0.25)/0.45,0,1);
spin=0.5*ie*Math.sin(s3*PI*2);ix+=-0.08*ie;iy+=0.05*ie;iz+=0.08*ie;irx+=0.18*ie;irz+=0.3*ie;}
vb=mM(mT(0.2+ox-sw2*0.16+ks*0.1+ix,-0.19-kb-ks*0.4-sw2*0.02+iy,-0.52-sw2*0.05+kz+ks*0.04+iz),mM(mRZ(rz-q*0.35+ks*0.25+irz),mM(mRY(0.2+sw2*0.85+ry-q*0.28),mM(mRX(-1.3+sw2*0.2+rx+q*1.05+ks*0.2+irx),mRY(spin)))));
}else{
var rl=o.rl,env=0,rack=0;
if(rl>=0){var reu=(RLC[idx]&&RLC[idx].eu)||1,a1=Math.min(1,rl/0.26),a2=Math.max(0,Math.min(1,(reu-rl)/(reu<1?0.2:0.22)));a1=a1*a1*(3-2*a1);a2=a2*a2*(3-2*a2);env=Math.min(a1,a2);rack=0;}
var kk=o.kick||0,fr=o.fr||0;
var rpz=(RLC[idx]&&RLC[idx].pose)||[0.015,-0.13,0.02,-0.62,-0.12,0.55];
vb=mM(mT(off[0]+ox+env*rpz[0],off[1]-oy+env*rpz[1],off[2]+oz+kk*0.07+rack+env*rpz[2]+Math.sin(fr*5)*kk*0.004),
mM(mRZ(rz+env*rpz[5]+Math.sin(fr*3)*kk*0.05),mM(mRX(rx+env*rpz[3]+kk*0.12+(o.pp||0)*0.25),mRY(-0.04+ry+(o.py||0)*0.25+env*rpz[4]))));
}
drawMesh(vm.m,vb);if(!w.knife)drawVMParts(vm,vb,idx,o.rl===undefined?-1:o.rl,o.bl===undefined?-1:o.bl);
if(trcPend&&lastCam&&!w.knife&&o.sm!==undefined){var tm2=mM(vb,mT(vm.mz[0],vm.mz[1],vm.mz[2]-0.01)),tk=Math.tan(lastCam.fov/2)/Math.tan(65*PI/360),tx0=tm2[12]*tk,ty0=tm2[13]*tk,tz0=-tm2[14],TL=lastCam;trcResolveAll(TL.e[0]+TL.r[0]*tx0+TL.u[0]*ty0+TL.f[0]*tz0,TL.e[1]+TL.r[1]*tx0+TL.u[1]*ty0+TL.f[1]*tz0,TL.e[2]+TL.r[2]*tx0+TL.u[2]*ty0+TL.f[2]*tz0);}
if(o.sm&&lastCam&&!w.knife){var pm=mM(vb,mT(vm.mz[0],vm.mz[1],vm.mz[2]-0.01)),fk=Math.tan(lastCam.fov/2)/Math.tan(65*PI/360),cx0=pm[12]*fk,cy0=pm[13]*fk,cz0=-pm[14],L=lastCam;smokeAdd(L.e[0]+L.r[0]*cx0+L.u[0]*cy0+L.f[0]*cz0,L.e[1]+L.r[1]*cx0+L.u[1]*cy0+L.f[1]*cz0,L.e[2]+L.r[2]*cx0+L.u[2]*cy0+L.f[2]*cz0,L.f[0],L.f[1],L.f[2],w.k);smkReq=false;}
if(o.flash>0&&!w.knife){
gl.disable(gl.DEPTH_TEST);
var s=(0.9+Math.random()*0.5)*(w.fs||((w.k===1||w.sil)?0.35:1));
drawMesh(flashMesh,mM(vb,mM(mT(vm.mz[0],vm.mz[1],vm.mz[2]-0.01-(w.fz||0)),mM(mRZ(o.fr),mS(s,s,s)))));
gl.enable(gl.DEPTH_TEST);
}
}
var lastVPb=null,WPL=new Float64Array(24);
// ===== client-side EXPANDED frustum culling =====
// The 6 culling planes are built analytically from the camera basis (r,u,f), eye e and fov: the real horizontal/vertical half-angles are each widened by CULL_EXT (5 deg) on every side, so geometry just outside the screen is still drawn and nothing pops in while turning. Planes are only recomputed when the camera actually changed; static chunks cache their visibility per plane-generation. No per-frame allocations.
var CULL_EXT=5*Math.PI/180,CFP=new Float64Array(24),CPK=new Float64Array(14),CPV=false,CPG=1;
function cullPl(i,nx,ny,nz,ox,oy,oz,off){CFP[i]=nx;CFP[i+1]=ny;CFP[i+2]=nz;CFP[i+3]=-(nx*ox+ny*oy+nz*oz)+off;}
function updateCull(e,r,u,f,fov,asp){
var k=CPK,i,same=CPV&&k[12]===fov&&k[13]===asp;
for(i=0;i<3&&same;i++)if(k[i]!==e[i]||k[3+i]!==r[i]||k[6+i]!==u[i]||k[9+i]!==f[i])same=false;
if(same)return;
for(i=0;i<3;i++){k[i]=e[i];k[3+i]=r[i];k[6+i]=u[i];k[9+i]=f[i];}
k[12]=fov;k[13]=asp;CPV=true;CPG++;
var ah=Math.min(1.5,Math.atan(Math.tan(fov*0.5)*asp)+CULL_EXT),av=Math.min(1.5,fov*0.5+CULL_EXT),
ch=Math.cos(ah),sh=Math.sin(ah),cvv=Math.cos(av),sv=Math.sin(av),eox=e[0],eoy=e[1],eoz=e[2];
cullPl(0,r[0]*ch+f[0]*sh,r[1]*ch+f[1]*sh,r[2]*ch+f[2]*sh,eox,eoy,eoz,0);
cullPl(4,-r[0]*ch+f[0]*sh,-r[1]*ch+f[1]*sh,-r[2]*ch+f[2]*sh,eox,eoy,eoz,0);
cullPl(8,u[0]*cvv+f[0]*sv,u[1]*cvv+f[1]*sv,u[2]*cvv+f[2]*sv,eox,eoy,eoz,0);
cullPl(12,-u[0]*cvv+f[0]*sv,-u[1]*cvv+f[1]*sv,-u[2]*cvv+f[2]*sv,eox,eoy,eoz,0);
cullPl(16,f[0],f[1],f[2],eox,eoy,eoz,-0.05);
cullPl(20,-f[0],-f[1],-f[2],eox,eoy,eoz,500);
}
// axis-aligned box vs the expanded frustum (positive-vertex test, conservative)
function boxIn(mn,mx){var p=CFP,i,x,y,z;
for(i=0;i<24;i+=4){x=p[i]>=0?mx[0]:mn[0];y=p[i+1]>=0?mx[1]:mn[1];z=p[i+2]>=0?mx[2]:mn[2];if(p[i]*x+p[i+1]*y+p[i+2]*z+p[i+3]<0)return false;}
return true;}
// bounding sphere vs the expanded frustum (planes are unit length)
function inSph(x,y,z,R){var p=CFP,i;
for(i=0;i<24;i+=4)if(p[i]*x+p[i+1]*y+p[i+2]*z+p[i+3]<-R)return false;
return true;}
// ===== client-side CONSERVATIVE occlusion culling (static world chunks only; runs after the frustum test) =====
// Occluders are the full-height wall cells (G===1, 0..WH). A chunk is hidden only if rays to its whole footprint outline hit wall before reaching it, below the wall top.
// Walls are shrunk by OCE = half the ray spacing (0.15) + the eye travel a result stays valid for (OCM), so gaps between rays and small movement can never hide anything visible.
// Rotation never invalidates a result. Anything untested or uncertain is drawn. Players, bots, bomb, kit and effects are never occlusion culled.
var OCC_ON=true,OCM=0.35,OCE=0.5,OCB=40,ocLeft=0,ocCulled=0;
function occW(x,z){var a=Math.floor(x/CS),b=Math.floor(z/CS);return a>=0&&b>=0&&a<N&&b<N&&G[b*N+a]===1;}
function occRay(ex0,ey0,ez0,tx,tz,top,lim){var dx=tx-ex0,dz=tz-ez0,len=Math.sqrt(dx*dx+dz*dz),d,t,x,z;
for(d=0.5;d<lim;d+=0.5){t=d/len;x=ex0+dx*t;z=ez0+dz*t;
if(occW(x-OCE,z-OCE)&&occW(x+OCE,z-OCE)&&occW(x-OCE,z+OCE)&&occW(x+OCE,z+OCE)){
if(ey0+(top-ey0)*(d/lim)<WH-0.15)return true;}}
return false;}
function occHidden(mn,mx,e){var x0=mn[0],x1=mx[0],z0=mn[2],z1=mx[2],ex0=e[0],ey0=e[1],ez0=e[2];
var qx=Math.max(x0-ex0,0,ex0-x1),qz=Math.max(z0-ez0,0,ez0-z1),lim=Math.sqrt(qx*qx+qz*qz)-OCM-0.3;
if(lim<2||ey0>WH-0.5||occW(ex0,ez0))return false;
var nx=Math.max(1,Math.ceil((x1-x0)/0.3)),nz=Math.max(1,Math.ceil((z1-z0)/0.3)),i,v;
if(nx+nz>200)return false;
for(i=0;i<=nx;i++){v=x0+(x1-x0)*i/nx;if(!occRay(ex0,ey0,ez0,v,z0,mx[1],lim)||!occRay(ex0,ey0,ez0,v,z1,mx[1],lim))return false;}
for(i=0;i<=nz;i++){v=z0+(z1-z0)*i/nz;if(!occRay(ex0,ey0,ez0,x0,v,mx[1],lim)||!occRay(ex0,ey0,ez0,x1,v,mx[1],lim))return false;}
return true;}
function occluded(c,e){var dx=e[0]-c.ox,dz=e[2]-c.oz;
if(dx*dx+dz*dz<=OCM*OCM&&Math.abs(e[1]-c.oy)<=0.08)return c.oh;
if(ocLeft<=0)return false; // out of budget this frame: never reuse an expired result
ocLeft--;c.ox=e[0];c.oy=e[1];c.oz=e[2];c.oh=occHidden(c.mn,c.mx,e);return c.oh;}
function drawChunks(L,e){var k,c;
for(k=0;k<L.length;k++){c=L[k];if(c.cg!==CPG){c.cg=CPG;c.cv=boxIn(c.mn,c.mx);}if(!c.cv)continue;if(e&&OCC_ON&&occluded(c,e)){ocCulled++;continue;}drawMesh(c,ID);}}
function drawWorld(M,e){ocLeft=OCB;ocCulled=0;drawChunks(WCH,e);drawChunks(siteCH,e);}
function render(){POOLON=true;try{renderI();}finally{POOLON=false;}}
function renderI(){
BLH.length=0;
var ey,a,p,exx=px,ezz=pz,spec=null;
if(playing){
if(pAlive){ey=eyeY()+Math.sin(bobT*2)*0.015*bobAmp-vmDip*0.7-Math.abs(leanA)*0.06+(Math.random()-0.5)*shk*3;a=yaw+punchY;p=Math.max(-1.55,Math.min(1.55,pitch+punchP));exx=px+Math.cos(yaw)*0.5*leanA;ezz=pz+Math.sin(yaw)*0.5*leanA;}
else{
spec=siteCam()?null:specTarget();
if(spec){
exx=spec.x;ezz=spec.z;
var swalk=spec.moving?1:0,skick=Math.max(0,spec.kick||0);
ey=1.62+(swalk?Math.sin(spec.walk*2)*0.015:0)+skick*0.008;
a=spec.yaw;
p=(spec.pit||0)+Math.min(0.065,skick*0.055);
}
else if(siteCam()){var sc=SCAM[bomb.site];exx=sc[0];ezz=sc[1];ey=4.6;var cdx=bomb.x-sc[0],cdz=bomb.z-sc[1];a=Math.atan2(cdx,-cdz);p=-Math.atan2(4.1,Math.hypot(cdx,cdz));}else{ey=0.5;a=yaw;p=pitch;}
}
}else{exx=24;ezz=27;ey=2.2;a=mY;p=-0.05;}
vX=exx;vZ=ezz;vYaw=a;
var cpp=Math.cos(p),f=[Math.sin(a)*cpp,Math.sin(p),-Math.cos(a)*cpp],r=[Math.cos(a),0,Math.sin(a)],u=vcross(r,f),e=[exx,ey,ezz];var camRoll=0;
if(playing&&pAlive&&(leanA||shk>0.0005||bobAmp>0.01)){
camRoll=leanA*0.2+shk*(Math.random()*2-1)*4+Math.sin(bobT)*0.004*bobAmp;
}else if(playing&&!pAlive&&spec){
camRoll=(spec.moving?Math.sin(spec.walk)*0.004:0)+(spec.kick||0)*0.012;
}
if(Math.abs(camRoll)>0.0001){
var rc=Math.cos(camRoll),rs=Math.sin(camRoll),r2=[r[0]*rc-u[0]*rs,r[1]*rc-u[1]*rs,r[2]*rc-u[2]*rs];
u=[u[0]*rc+r[0]*rs,u[1]*rc+r[1]*rs,u[2]*rc+r[2]*rs];r=r2;
}
var asp=W/H,fov=playing&&pAlive?curFov():72*PI/180,V0=new Float32Array(16);
V0[0]=r[0];V0[4]=r[1];V0[8]=r[2];V0[12]=-vdot(r,e);
V0[1]=u[0];V0[5]=u[1];V0[9]=u[2];V0[13]=-vdot(u,e);
V0[2]=-f[0];V0[6]=-f[1];V0[10]=-f[2];V0[14]=vdot(f,e);V0[15]=1;
var VP=mM(mP(fov,asp,0.05,500),V0);if(!lastVPb)lastVPb=new Float32Array(16);lastVPb.set(VP);lastVP=lastVPb;lastCam={r:r,u:u,f:f,e:e,fov:fov};updateCull(e,r,u,f,fov,asp);
gl.viewport(0,0,cv.width,cv.height);gl.clearColor(FOGC[0],FOGC[1],FOGC[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
gl.disable(gl.DEPTH_TEST);gl.useProgram(P2);
gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);gl.disableVertexAttribArray(3);gl.enableVertexAttribArray(0);
gl.bindBuffer(gl.ARRAY_BUFFER,skyBuf);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
gl.uniform3fv(U2.f,f);gl.uniform3fv(U2.r,r);gl.uniform3fv(U2.u,u);gl.uniform3fv(U2.s,SUN);
var ty=Math.tan(fov/2);gl.uniform2f(U2.t,ty*asp,ty);
gl.drawArrays(gl.TRIANGLES,0,3);
gl.enable(gl.DEPTH_TEST);gl.useProgram(P1);
for(var i=0;i<4;i++)gl.enableVertexAttribArray(i);
gl.uniform1f(U1.al,1);gl.uniformMatrix4fv(U1.vp,false,VP);
setLight(e,SUN,FOGD,1,1,1);drawWorld(VP,e);
gl.uniform1f(U1.nz,0);drawChunks(farCH);
var k;
for(k=0;k<bots.length;k++){
var b=bots[k];
if(b===spec||b.absent||!inSph(b.x,(b.jy||0)+0.9,b.z,2.2))continue;
var fAl=b.dead?Math.max(0,Math.min(1,(5-(b.dAge||0))/2)):1;if(fAl<=0)continue;if(fAl<1){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(U1.al,fAl);}
var lm=lmAt(b.x,b.z);gl.uniform2f(U1.sh,lm[0],0.6+0.4*lm[1]);
gl.uniform3f(U1.tint,b.hurt>0?0.4:0,b.hurt>0?0.05:0,b.hurt>0?0.05:0);
var bm=getBotMesh(b,((b.x-exx)*(b.x-exx)+(b.z-ezz)*(b.z-ezz))>400),A=botAnim(b);
drawMesh(bm.body,A.ub);if(b.dead||!gunDoorHide(b.x,b.z,b.yaw,exx,ezz))drawBotGun(bm,b,(b.wk>=0&&b.wk<=10)?(b.wk|0):0,A.gb);
var hm2=A.hm;drawMesh(bm.head,hm2);if(b.blind>0&&!b.dead)BLH.push([hm2[12],hm2[13]+0.15,hm2[14],0,Math.min(1,b.blind/0.6)]);
drawMesh(bm.thigh,A.tl);drawMesh(bm.shin,A.sl);drawMesh(bm.thigh,A.tr);drawMesh(bm.shin,A.sr);
if(fAl<1){gl.uniform1f(U1.al,1);gl.disable(gl.BLEND);}
}
gl.uniform3f(U1.tint,0,0,0);gl.uniform2f(U1.sh,1,1);
if((bomb.state==='planted'||bomb.state==='dropped')&&inSph(bomb.x,(bomb.y||0)+0.2,bomb.z,0.8)){
var bl=lmAt(bomb.x,bomb.z);gl.uniform2f(U1.sh,bl[0],0.6+0.4*bl[1]);
var bmx=mT(bomb.x,bomb.y||0,bomb.z);drawMesh(bombMesh,bmx);
if(bomb.state==='planted'&&(bomb.bt%1)<0.3)drawMesh(ledMesh,bmx);
gl.uniform2f(U1.sh,1,1);
}
if(kit.state==='dropped'&&inSph(kit.x,(kit.y||0)+0.1,kit.z,0.8)){var kl=lmAt(kit.x,kit.z);gl.uniform2f(U1.sh,kl[0],0.6+0.4*kl[1]);drawMesh(kitMesh,mM(mT(kit.x,(kit.y||0)+0.02,kit.z),mRY(0.6)));gl.uniform2f(U1.sh,1,1);}
for(k=0;k<bots.length;k++){
var bf=bots[k];if(bf===spec||bf.dead||bf.flash<=0)continue;
var bwk=(bf.wk>=0&&bf.wk<=10)?(bf.wk|0):0;if(bwk===4)continue;var fx2=bf.x+Math.sin(bf.yaw)*BOTMZ[bwk],fz2=bf.z-Math.cos(bf.yaw)*BOTMZ[bwk];
if(inSph(fx2,BOTMH[bwk],fz2,1.5))drawMesh(flashMesh,mM(mT(fx2,BOTMH[bwk],fz2),mM(mRY(Math.atan2(exx-fx2,ezz-fz2)),mS(2.6,2.6,2.6))));
}
if(bomb.exploded&&(bomb.et||0)<0.9){var fs=Math.min(8,0.4+(bomb.et||0)*14);drawMesh(fireMesh,mM(mT(bomb.x,1.2,bomb.z),mS(fs,fs,fs)));}if(decMesh&&boxIn(decMesh.mn,decMesh.mx))drawMesh(decMesh,ID);
drawSmoke(r,u,f,e);
drawGFX(r,u,f,e);
drawBlindHalos(r,u,f);drawTracers();
if(!playing)return;
var vdt=Math.max(0.001,Math.min(0.05,gt-vmGt));vmGt=gt;
var yr=wrap(yaw-vmY0)/vdt,pr=(pitch-vmP0)/vdt;vmY0=yaw;vmP0=pitch;
vmSX+=(clamp(-yr*0.0035,-0.045,0.045)-vmSX)*Math.min(1,vdt*8);vmSY+=(clamp(pr*0.0035,-0.04,0.04)-vmSY)*Math.min(1,vdt*8);
if(!onGround)vmVz=vz;else if(!vmWG)vmDip=Math.min(0.1,0.025+Math.abs(vmVz)*0.012);vmWG=onGround;vmDip*=Math.exp(-vdt*9);
var vo=null,vidx=0,ls0=vmS,ls1=vmA;
if(pAlive&&scopeA<0.55){
vidx=cur;
vo={bt:bobT,ba:bobAmp,pp:punchP,py:punchY,kick:kick,flash:flash,fr:flashRot,drop:0,eq:switchT,sx:vmSX,sy:vmSY,dip:vmDip,ln:leanA,rl:reloading?Math.min(1,reloadT/WP[cur].rl):-1,bl:(boltT>=0&&boltD>0)?boltT/boltD:-1,sw:swingT,sk:swingK,ins:inspT,sm:smkReq};
}else if(!pAlive&&spec){
vidx=spec.wk;if(spEqB!==spec||spEqW!==spec.wk){spEqT=(spEqB===spec&&spEqW!==undefined)?0:1;spEqB=spec;spEqW=spec.wk;}if(spEqT<1)spEqT=Math.min(1,spEqT+vdt/((WP[spec.wk]&&WP[spec.wk].knife)?0.45:0.34));var sl=lmAt(spec.x,spec.z);ls0=sl[0];ls1=sl[1];
vo={bt:spec.walk,ba:spec.moving?1:0,kick:spec.kick,flash:spec.flash,fr:spec.id,drop:0,eq:spEqT,rl:-1,sw:1};
}
if(smkReq&&!(vo&&vo.sm)){if(pAlive&&lastCam&&!WP[cur].knife)smokeAdd(lastCam.e[0]+lastCam.f[0]*0.85+lastCam.r[0]*0.1-lastCam.u[0]*0.08,lastCam.e[1]+lastCam.f[1]*0.85+lastCam.r[1]*0.1-lastCam.u[1]*0.08,lastCam.e[2]+lastCam.f[2]*0.85+lastCam.r[2]*0.1-lastCam.u[2]*0.08,lastCam.f[0],lastCam.f[1],lastCam.f[2],WP[cur].k);smkReq=false;}
if(!vo)return;
gl.clear(gl.DEPTH_BUFFER_BIT);
gl.uniformMatrix4fv(U1.vp,false,mP(65*PI/180,asp,0.01,10));
setLight([0,0,0],vnorm([0.3,0.7,0.6]),0,0,ls0,0.6+0.4*ls1);
if(gHold&&pAlive&&gType>=0&&vidx===cur)drawGVM(vo);else drawVM(vidx,vo);
}
var FONT='"Bahnschrift","Segoe UI Semibold","Roboto Condensed","Arial Narrow",Arial,sans-serif';
var CATK='#f0a030',CDEF='#4aa3ff';
function panel(x,y,w,h){hx.fillStyle='rgba(10,14,22,0.55)';hx.fillRect(x,y,w,h);hx.fillStyle='rgba(255,255,255,0.14)';hx.fillRect(x,y,w,1);}
function fmt(t){t=Math.max(0,Math.ceil(t));var m=(t/60)|0,s=t%60;return m+':'+(s<10?'0':'')+s;}
var RB=null;
function radarKind(e){
if(!e||e.team!==ME.team)return -1;
if(e!==ME&&(e.dead||e.absent))return -1;
if(ME.team===0&&bomb.state==='carried'&&bomb.carrier===e)return 0;
if(ME.team===1&&kit.state==='carried'&&kit.holder===e)return 1;
return -1;
}
function radarMark(x,y,kind){
var col=kind?'#4aa3ff':'#ffc233',pr=7.4+Math.sin(gt*5)*0.7,bx=x,by=y-pr-5.5;
hx.save();
hx.strokeStyle=col;hx.lineWidth=1.8;hx.beginPath();hx.arc(x,y,pr,0,6.2832);hx.stroke();
if(kind){hx.fillStyle='#2d7fd8';hx.beginPath();hx.arc(bx,by,5.4,0,6.2832);hx.fill();hx.strokeStyle='rgba(0,0,0,0.6)';hx.lineWidth=1;hx.stroke();hx.fillStyle='#ffffff';hx.fillRect(bx-0.8,by-3,1.6,6);hx.fillRect(bx-3,by-0.8,6,1.6);}
else{hx.lineJoin='round';hx.lineCap='round';
var pass,cl,lw;for(pass=0;pass<2;pass++){cl=pass?col:'rgba(0,0,0,0.45)';lw=pass?1.5:3.2;hx.strokeStyle=cl;hx.lineWidth=lw;
hx.strokeRect(bx-3.2,by-2.4,6.4,4.8);hx.beginPath();hx.moveTo(bx-5,by-3);hx.lineTo(bx-5,by+3);hx.moveTo(bx+5,by-3);hx.lineTo(bx+5,by+3);hx.moveTo(bx-1.6,by-0.4);hx.lineTo(bx+1.6,by-0.4);hx.stroke();}}
hx.restore();
}
function drawRadarFull(){
if(!RB){var bx0=N,bx1=-1,bz0=N,bz1=-1,cx2,cz2;for(cz2=0;cz2<N;cz2++)for(cx2=0;cx2<N;cx2++){if(G[cz2*N+cx2]===1)continue;if(cx2<bx0)bx0=cx2;if(cx2>bx1)bx1=cx2;if(cz2<bz0)bz0=cz2;if(cz2>bz1)bz1=cz2;}
if(bx1<0){bx0=0;bx1=N-1;bz0=0;bz1=N-1;}bx0=Math.max(0,bx0-1);bz0=Math.max(0,bz0-1);bx1=Math.min(N-1,bx1+1);bz1=Math.min(N-1,bz1+1);RB={sx:bx0*8,sy:bz0*8,sw:(bx1-bx0+1)*8,sh:(bz1-bz0+1)*8};}
var S=Math.max(200,Math.min(300,Math.floor((W-640)/2)-30)),X0=20,Y0=20,kk=S/Math.max(RB.sw,RB.sh),dw=RB.sw*kk,dh=RB.sh*kk,ox=X0+(S-dw)/2,oy=Y0+(S-dh)/2,k;
hx.save();
hx.fillStyle='rgba(8,12,20,0.82)';hx.fillRect(X0,Y0,S,S);
hx.beginPath();hx.rect(X0,Y0,S,S);hx.clip();
hx.globalAlpha=0.95;hx.drawImage(rmc,RB.sx,RB.sy,RB.sw,RB.sh,ox,oy,dw,dh);hx.globalAlpha=1;
function P(x,z){return [ox+(clamp(x,0,N*CS)*4-RB.sx)*kk,oy+(clamp(z,0,N*CS)*4-RB.sy)*kk];}
hx.textAlign='center';hx.textBaseline='middle';hx.font='bold 13px '+FONT;
SITES.forEach(function(st){var q=P(st.x,st.z);hx.lineWidth=3;hx.strokeStyle='rgba(0,0,0,0.7)';hx.strokeText(st.n,q[0],q[1]);hx.fillStyle='#ffd36b';hx.fillText(st.n,q[0],q[1]);});
if(bomb.state==='planted'){if(ME.team===0||bombSeenT>0){var q=P(bomb.x,bomb.z);hx.fillStyle='#ff3030';hx.beginPath();hx.arc(q[0],q[1],(bomb.bt%1)<0.5?5:3,0,6.2832);hx.fill();}}
else if(bomb.state==='dropped'&&(ME.team===0||bombDropSeenT>0)){var q2=P(bomb.x,bomb.z);hx.fillStyle='#ffe040';hx.fillRect(q2[0]-3,q2[1]-3,6,6);}
if(kit.state==='dropped'&&(ME.team===1||kitSeenT>0)){var q3=P(kit.x,kit.z);hx.fillStyle='#4aa3ff';hx.fillRect(q3[0]-3.5,q3[1]-3.5,7,7);hx.fillStyle='#fff';hx.fillRect(q3[0]-0.8,q3[1]-2.5,1.6,5);hx.fillRect(q3[0]-2.5,q3[1]-0.8,5,1.6);}
var allyCol=ME.team===0?CATK:CDEF;
function arrow(x,z,yw,col,sz){
var q=P(x,z);hx.save();hx.translate(q[0],q[1]);hx.rotate(yw);
hx.fillStyle=col;hx.strokeStyle='rgba(0,0,0,0.85)';hx.lineWidth=1.2;
hx.beginPath();hx.moveTo(0,-sz*1.5);hx.lineTo(-sz,sz);hx.lineTo(0,sz*0.45);hx.lineTo(sz,sz);hx.closePath();hx.fill();hx.stroke();hx.restore();
}
for(k=0;k<bots.length;k++){
var b=bots[k];if(b.dead||b.absent)continue;
if(!(b.team===ME.team||b.spot>0))continue;
arrow(b.x,b.z,b.yaw,b.team===ME.team?allyCol:'#ff3b3b',4);
var mk=radarKind(b);if(mk>=0){var qm=P(b.x,b.z);radarMark(qm[0],qm[1],mk);}
}
if(pAlive){arrow(vX,vZ,vYaw,'#ffffff',5);var mk2=radarKind(ME);if(mk2>=0){var qm2=P(vX,vZ);radarMark(qm2[0],qm2[1],mk2);}}
hx.restore();
hx.strokeStyle='rgba(255,255,255,0.5)';hx.lineWidth=2;hx.strokeRect(X0,Y0,S,S);
hx.textBaseline='alphabetic';
}
function drawRadar(){
var RR=105,RX=20+RR,RY=20+RR,rs=3.4,c=Math.cos(vYaw),s=Math.sin(vYaw),k;
hx.save();
hx.beginPath();hx.arc(RX,RY,RR,0,6.2832);hx.clip();
hx.fillStyle='rgba(8,12,20,0.75)';hx.fillRect(RX-RR,RY-RR,RR*2,RR*2);
hx.save();
hx.transform(rs/4*c,-rs/4*s,rs/4*s,rs/4*c,RX-rs*(c*vX+s*vZ),RY+rs*(s*vX-c*vZ));
hx.globalAlpha=0.9;hx.drawImage(rmc,0,0);
hx.restore();
if(pAlive&&ringA>0.01){var rr=Math.min(RR-2,ringR*rs);hx.lineWidth=2;hx.strokeStyle='rgba(255,255,255,'+ringA.toFixed(3)+')';hx.fillStyle='rgba(255,255,255,'+(ringA*0.08).toFixed(3)+')';hx.beginPath();hx.arc(RX,RY,rr,0,6.2832);hx.fill();hx.stroke();}
function P(x,z){
var dx=x-vX,dz=z-vZ,rx=(dx*c+dz*s)*rs,ry=(-dx*s+dz*c)*rs,d=Math.sqrt(rx*rx+ry*ry);
if(d>RR-6){rx*=(RR-6)/d;ry*=(RR-6)/d;}
return [RX+rx,RY+ry];
}
hx.textAlign='center';hx.textBaseline='middle';hx.font='bold 13px '+FONT;
SITES.forEach(function(st){var q=P(st.x,st.z);hx.fillStyle='#ffd36b';hx.fillText(st.n,q[0],q[1]);});
if(bomb.state==='planted'){
if(ME.team===0||bombSeenT>0){var q=P(bomb.x,bomb.z);hx.fillStyle='#ff3030';hx.beginPath();hx.arc(q[0],q[1],(bomb.bt%1)<0.5?5:3,0,6.2832);hx.fill();}
}else if(bomb.state==='dropped'&&(ME.team===0||bombDropSeenT>0)){
var q2=P(bomb.x,bomb.z);hx.fillStyle='#ffe040';hx.fillRect(q2[0]-3,q2[1]-3,6,6);
}
if(kit.state==='dropped'&&(ME.team===1||kitSeenT>0)){var q3=P(kit.x,kit.z);hx.fillStyle='#4aa3ff';hx.fillRect(q3[0]-3.5,q3[1]-3.5,7,7);hx.fillStyle='#fff';hx.fillRect(q3[0]-0.8,q3[1]-2.5,1.6,5);hx.fillRect(q3[0]-2.5,q3[1]-0.8,5,1.6);}
var allyCol=ME.team===0?CATK:CDEF;
for(k=0;k<bots.length;k++){
var b=bots[k];if(b.dead)continue;
var show=b.team===ME.team||b.spot>0;if(!show)continue;
var q3=P(b.x,b.z);
hx.fillStyle=b.team===ME.team?allyCol:'#ff3b3b';
hx.beginPath();hx.arc(q3[0],q3[1],4,0,6.2832);hx.fill();
hx.strokeStyle='rgba(0,0,0,0.6)';hx.lineWidth=1;hx.stroke();
var dl=b.yaw-vYaw;
hx.strokeStyle=hx.fillStyle;hx.lineWidth=2;hx.beginPath();hx.moveTo(q3[0],q3[1]);hx.lineTo(q3[0]+Math.sin(dl)*8,q3[1]-Math.cos(dl)*8);hx.stroke();
var mk3=radarKind(b);if(mk3>=0)radarMark(q3[0],q3[1],mk3);
}
if(pAlive){hx.fillStyle='#ffffff';hx.beginPath();hx.moveTo(RX,RY-7);hx.lineTo(RX-5,RY+5);hx.lineTo(RX+5,RY+5);hx.closePath();hx.fill();var mk4=radarKind(ME);if(mk4>=0)radarMark(RX,RY,mk4);}
hx.restore();
hx.strokeStyle='rgba(255,255,255,0.4)';hx.lineWidth=2;hx.beginPath();hx.arc(RX,RY,RR,0,6.2832);hx.stroke();
hx.textBaseline='alphabetic';
}
function drawScope(cx,cy){
var R=H*0.47;
hx.fillStyle='#000';hx.beginPath();hx.rect(0,0,W,H);hx.moveTo(cx+R,cy);hx.arc(cx,cy,R,0,6.2832,true);hx.closePath();hx.fill('evenodd');
hx.strokeStyle='rgba(0,0,0,0.9)';hx.lineWidth=1.5;hx.beginPath();
hx.moveTo(cx-R,cy);hx.lineTo(cx+R,cy);hx.moveTo(cx,cy-R);hx.lineTo(cx,cy+R);hx.stroke();
hx.lineWidth=5;hx.beginPath();
hx.moveTo(cx-R,cy);hx.lineTo(cx-R*0.3,cy);hx.moveTo(cx+R*0.3,cy);hx.lineTo(cx+R,cy);
hx.moveTo(cx,cy-R);hx.lineTo(cx,cy-R*0.3);hx.moveTo(cx,cy+R*0.3);hx.lineTo(cx,cy+R);hx.stroke();
hx.strokeStyle='rgba(0,0,0,0.6)';hx.lineWidth=3;hx.beginPath();hx.arc(cx,cy,R,0,6.2832);hx.stroke();
}
function drawBanner(){
var cx=W/2;hx.textAlign='center';hx.textBaseline='alphabetic';
if(banner.intro){if(phase==='freeze'){banner.t=Math.max(banner.t,1.2);}else if(!banner.fo){banner.fo=1;banner.t=Math.min(banner.t,1);}}
if(banner.t>0&&(banner.a||banner.b)){
var al=Math.min(1,banner.t);
hx.globalAlpha=al;
if(banner.a){hx.font='bold 36px '+FONT;hx.fillStyle='rgba(0,0,0,0.6)';hx.fillText(banner.a,cx+2,H*0.3+2);hx.fillStyle='#ffd36b';hx.fillText(banner.a,cx,H*0.3);}
if(banner.fo)hx.globalAlpha=Math.max(0,Math.min(1,(banner.t-0.4)/0.6));
if(banner.b){hx.font='17px '+FONT;hx.fillStyle='rgba(0,0,0,0.6)';hx.fillText(banner.b,cx+1,H*0.3+27);hx.fillStyle='#ffffff';hx.fillText(banner.b,cx,H*0.3+26);}
if(banner.c){hx.font='bold 17px '+FONT;hx.fillStyle='rgba(0,0,0,0.6)';hx.fillText(banner.c,cx+1,H*0.3+51);hx.fillStyle='#ffd36b';hx.fillText(banner.c,cx,H*0.3+50);}
hx.globalAlpha=1;
}
}
function drawHud(){
hx.setTransform(hud.width/W,0,0,hud.height/H,0,0);hx.clearRect(0,0,W,H);drawFx2D();
xhFrame(playing&&(pAlive||(!siteCam()&&!!specB))&&scopeA<0.3);
if(!playing)return;
var cx=W/2,cy=H/2,k;
if(dmgT>0){
var gr=hx.createRadialGradient(cx,cy,H*0.3,cx,cy,H*0.85);
gr.addColorStop(0,'rgba(200,0,0,0)');gr.addColorStop(1,'rgba(200,0,0,'+(Math.min(0.55,dmgT)).toFixed(2)+')');
hx.fillStyle=gr;hx.fillRect(0,0,W,H);
}
if(boom>0){hx.fillStyle='rgba(255,255,255,'+Math.min(1,boom).toFixed(2)+')';hx.fillRect(0,0,W,H);}
if(pAlive){
if(scopeA>0.9)drawScope(cx,cy);

if(hit>0){
hx.strokeStyle=hitHead?'#ff3b3b':'#ffffff';hx.lineWidth=2;hx.beginPath();
hx.moveTo(cx-12,cy-12);hx.lineTo(cx-6,cy-6);hx.moveTo(cx+12,cy-12);hx.lineTo(cx+6,cy-6);
hx.moveTo(cx-12,cy+12);hx.lineTo(cx-6,cy+6);hx.moveTo(cx+12,cy+12);hx.lineTo(cx+6,cy+6);hx.stroke();
}
}
if(K.Tab)drawRadarFull();else drawRadar();
var sx=(W-360)/2;
panel(sx,12,360,60);
hx.textBaseline='alphabetic';hx.textAlign='center';
hx.font='bold 10px '+FONT;hx.fillStyle=CATK;hx.fillText('ATTACKERS',sx+62,28);
hx.fillStyle=CDEF;hx.fillText('DEFENDERS',sx+298,28);
hx.font='bold 26px '+FONT;hx.fillStyle=CATK;hx.fillText(String(score[0]),sx+62,56);
hx.fillStyle=CDEF;hx.fillText(String(score[1]),sx+298,56);
hx.fillStyle=ME.team===0?CATK:CDEF;hx.fillRect(sx+(ME.team===0?30:266),32,64,2);
var a0=aliveCount(0),a1=aliveCount(1);
for(k=0;k<5;k++){
hx.fillStyle=k<a0?CATK:'rgba(255,255,255,0.15)';hx.fillRect(sx+34+k*11,62,8,5);
hx.fillStyle=k<a1?CDEF:'rgba(255,255,255,0.15)';hx.fillRect(sx+270+k*11,62,8,5);
}
var lab,tv,tc='#ffffff',bicon=false;
if(phase==='freeze'){lab='FREEZE';tv=fmt(phT);}
else if(phase==='end'){lab='ROUND OVER';tv='0:00';}
else if(bomb.state==='planted'){bicon=true;}
else{lab='TIME';tv=fmt(roundT);}
var mcx=sx+180;
hx.textAlign='center';hx.textBaseline='middle';
if(bicon){drawBombIcon(mcx,35,((bomb.bt%1)+1)%1);}
else{hx.font='bold 10px '+FONT;hx.fillStyle='#9fb0cc';hx.fillText(lab,mcx,22.5);
hx.font='bold 26px '+FONT;hx.fillStyle=tc;hx.fillText(tv,mcx,42);}
hx.font='11px '+FONT;hx.fillStyle='#9fb0cc';hx.fillText(roundLabel(),mcx,61.5);
hx.textBaseline='alphabetic';
if(siteCam()){drawBanner();drawFeed();return;}
drawBanner();
var prompt='',frac=-1;
if(pAlive&&phase==='live'){
if(ME.team===0&&bomb.state==='carried'&&bomb.carrier===ME){
if(zoneAt(px,pz)>=0&&onGround&&jz<hAt(px,pz)+0.1){prompt='HOLD 4 TO PLANT THE BOMB';if(busy)frac=pProg/PLANT_T;}

}
else if(ME.team===1&&bomb.state==='planted'&&Math.hypot(px-bomb.x,pz-bomb.z)<2.4){prompt=(!defOk(ME)||(MP&&bomb.defusing&&bomb.dby&&bomb.dby!==myId))?'TEAMMATE IS DEFUSING':(ME.kit?'HOLD 4 TO DEFUSE (KIT)':'HOLD 4 TO DEFUSE');if(busy)frac=Math.max(bomb.dprog,MP?mpDL:0)/(ME.kit?DEFKIT_T:DEFUSE_T);}
}
if(!pAlive){
if(specB&&!siteCam()){
if(specB&&!siteCam()){hx.fillStyle='rgba(20,20,20,0.6)';hx.fillRect(cx-90,H-156,180,56);hx.font='bold 16px '+FONT;hx.textAlign='center';hx.fillStyle='rgba(0,0,0,0.6)';hx.fillText(specB.name,cx+1,H-139);hx.fillStyle='#ffd36b';hx.fillText(specB.name,cx,H-140);hx.fillStyle='rgba(0,0,0,0.6)';hx.fillText(Math.max(0,Math.ceil(specB.hp))+' HP',cx+1,H-121);hx.fillStyle='#fff';hx.fillText(Math.max(0,Math.ceil(specB.hp))+' HP',cx,H-122);hx.fillStyle='rgba(0,0,0,0.6)';hx.fillText(WP[specB.wk].n,cx+1,H-103);hx.fillStyle='#fff';hx.fillText(WP[specB.wk].n,cx,H-104);hx.textAlign='left';}
}
}else if(prompt){
hx.font='bold 16px '+FONT;hx.fillStyle='rgba(0,0,0,0.6)';hx.fillText(prompt,cx+1,H-131);hx.fillStyle='#ffd36b';hx.fillText(prompt,cx,H-132);
}
if(frac>=0){
hx.fillStyle='rgba(10,14,22,0.7)';hx.fillRect(cx-110,H-122,220,12);
hx.fillStyle='#ffd36b';hx.fillRect(cx-108,H-120,216*clamp(frac,0,1),8);
}
if(dropCap.t>0&&pAlive&&!siteCam()){var dca=Math.min(1,dropCap.t/0.6);hx.textAlign='center';hx.font='bold 16px '+FONT;hx.fillStyle='rgba(0,0,0,'+(0.6*dca).toFixed(2)+')';hx.fillText(dropCap.txt,cx+1,H-161);hx.fillStyle='rgba(255,211,107,'+dca.toFixed(2)+')';hx.fillText(dropCap.txt,cx,H-162);}
var w=WP[cur];
hx.textAlign='left';
hx.font='bold 22px '+FONT;hx.fillStyle='#7dff9a';hx.textAlign='left';hx.fillText('$'+(ME.mo||0),26,H-80);
if(ME.kev&&pAlive){panel(210,H-70,46,46);hx.fillStyle='#cfe0ff';hx.beginPath();var kx=233,ky=H-47;hx.moveTo(kx-13,ky-14);hx.lineTo(kx-5,ky-17);hx.lineTo(kx,ky-12);hx.lineTo(kx+5,ky-17);hx.lineTo(kx+13,ky-14);hx.lineTo(kx+11,ky+15);hx.lineTo(kx-11,ky+15);hx.closePath();hx.fill();hx.fillStyle='rgba(10,14,22,0.75)';hx.fillRect(kx-1,ky-9,2,22);hx.fillRect(kx-8,ky+1,16,2);}
panel(24,H-70,178,46);
hx.font='bold 11px '+FONT;hx.fillStyle='#9fb0cc';hx.fillText('HEALTH',36,H-52);
var hc=ph>50?'#7dff9a':(ph>25?'#ffd54a':'#ff5a4a');
hx.font='bold 26px '+FONT;hx.fillStyle=hc;hx.fillText(String(Math.max(0,Math.ceil(ph))),36,H-29);
hx.fillStyle='rgba(255,255,255,0.18)';hx.fillRect(92,H-40,98,7);
hx.fillStyle=hc;hx.fillRect(92,H-40,98*clamp(ph/100,0,1),7);
if(pAlive&&bomb.state==='carried'&&bomb.carrier===ME){hx.font='bold 12px '+FONT;hx.fillStyle='#ff6a4a';hx.fillText('C4',172,H-52);}
if(pAlive&&ME.team===1&&ME.kit){hx.font='bold 12px '+FONT;hx.fillStyle='#4aa3ff';hx.fillText('KIT',172,H-52);}
var kN=(!pAlive&&specB)?(specB.rk||0):rk;
if(kN>0){var kcl='#ffffff',ksx=W-24,kcy=H-88;hx.save();hx.translate(W-24,kcy);hx.scale(0.88,0.88);hx.translate(-(W-24),-kcy);
if(kN>1){hx.textAlign='right';hx.textBaseline='middle';hx.font='bold 16px '+FONT;hx.lineWidth=3;hx.strokeStyle='rgba(0,0,0,0.7)';hx.strokeText('x'+kN,ksx,kcy);hx.fillStyle=kcl;hx.fillText('x'+kN,ksx,kcy);ksx-=hx.measureText('x'+kN).width+5;hx.textBaseline='alphabetic';}
var skx=ksx-9;hx.fillStyle='rgba(0,0,0,0.7)';hx.beginPath();hx.arc(skx,kcy-2,10,0,6.2832);hx.fill();hx.fillRect(skx-6,kcy+4,12,8);
hx.fillStyle=kcl;hx.beginPath();hx.arc(skx,kcy-2,8.5,0,6.2832);hx.fill();hx.fillRect(skx-5,kcy+3,10,7);
hx.fillStyle='#0b0f18';hx.beginPath();hx.arc(skx-3.2,kcy-2,2.4,0,6.2832);hx.arc(skx+3.2,kcy-2,2.4,0,6.2832);hx.fill();
hx.beginPath();hx.moveTo(skx,kcy+1);hx.lineTo(skx-1.6,kcy+4);hx.lineTo(skx+1.6,kcy+4);hx.fill();hx.fillRect(skx-3,kcy+7,1.4,3);hx.fillRect(skx-0.7,kcy+7,1.4,3);hx.fillRect(skx+1.6,kcy+7,1.4,3);hx.restore();}
panel(W-196,H-70,172,46);
hx.textAlign='left';hx.font='bold 11px '+FONT;hx.fillStyle='#9fb0cc';hx.fillText((gHold&&gType>=0)?'GRENADE':(w.knife?'MELEE':'AMMO'),W-184,H-52);
hx.textAlign='center';hx.font='bold 26px '+FONT;
if(gHold&&gType>=0&&pAlive){fitFont(GN[gType],150,20,1,10);hx.fillStyle='#fff';hx.fillText(GN[gType],W-110,H-31);}
else if(w.knife){fitFont('BAYONET',150,26,1,12);hx.fillStyle='#fff';hx.fillText('BAYONET',W-110,H-29);}
else{var amT=w.ammo+' / '+w.res;fitFont(amT,150,26,1,12);hx.fillStyle=w.ammo<=5&&w.mag>5?'#ff5a4a':'#ffffff';hx.fillText(amT,W-110,H-29);}
var rowY=H/2-54;
for(k=1;k<=3;k++){
if(k===1&&!(hudSb?(((hudSb.pri||[]).length>0)||(WP[hudSb.wk]&&WP[hudSb.wk].s===1)):((ME.pri||[]).length>0)))continue;
// ONE slot for the primaries: it shows the weapon you hold / last held, and when you own two primaries the other one is listed under it in the same slot (pressing 1 swaps between them)
var wi=lastIn[k],oth=-1,sel=WP[cur].s===k&&!(gHold&&pAlive),hh=28,y=rowY;
if(k===1&&!hudSb&&ME.pri&&ME.pri.length>1){if(ME.pri.indexOf(wi)<0)wi=ME.pri[0];oth=ME.pri[0]===wi?ME.pri[1]:ME.pri[0];hh=44;}
panel(W-196,y,172,hh);
if(sel){hx.strokeStyle='#ffb82e';hx.lineWidth=2;hx.strokeRect(W-195,y+1,170,hh-2);}
hx.textAlign='left';hx.font='bold 13px '+FONT;hx.fillStyle=sel?'#ffb82e':'#8896b0';hx.fillText(String(k),W-184,y+19);
fitFont(WP[wi].n,132,14,0,9);hx.fillStyle=sel?'#ffffff':'#aab6cc';hx.fillText(WP[wi].n,W-164,y+19);
if(oth>=0){fitFont(WP[oth].n,132,11,0,8);hx.fillStyle='#6f7d96';hx.fillText(WP[oth].n,W-164,y+36);}
rowY+=hh+6;
}
if(pAlive&&gType>=0){var gy=rowY,gs=gHold,go=-1,gi2,gh=28;
// ONE grenade slot: when you carry two grenades the other one is listed under the selected one, like the primary slot
for(gi2=0;gi2<ME.grs.length;gi2++)if(ME.grs[gi2]!==gType&&GN[ME.grs[gi2]]){go=ME.grs[gi2];break;}
if(go>=0)gh=44;
panel(W-196,gy,172,gh);if(gs){hx.strokeStyle='#ffb82e';hx.lineWidth=2;hx.strokeRect(W-195,gy+1,170,gh-2);}
hx.textAlign='left';hx.font='bold 13px '+FONT;hx.fillStyle=gs?'#ffb82e':'#8896b0';hx.fillText('G',W-184,gy+19);
fitFont(GN[gType],132,14,0,9);hx.fillStyle=gs?'#ffffff':'#aab6cc';hx.fillText(GN[gType],W-164,gy+19);
if(go>=0){fitFont(GN[go],132,11,0,8);hx.fillStyle='#6f7d96';hx.fillText(GN[go],W-164,gy+36);}}
drawFeed();
}
var dropCap={txt:'',t:0,k:''},pbS='carried',pkS='none',bombSeenT=0,bombDropSeenT=0,kitSeenT=0;
function capWatch(dt){
if(dropCap.t>0)dropCap.t-=dt;
if(bomb.state!==pbS){
if(bomb.state==='dropped'&&ME.team===0)dropCap={txt:'THE BOMB WAS DROPPED',t:3,k:'b'};
else if(dropCap.k==='b')dropCap.t=0;
pbS=bomb.state;
}
if(kit.state!==pkS){
if(kit.state==='dropped'&&ME.team===1)dropCap={txt:'THE DEFUSE KIT WAS DROPPED',t:3,k:'k'};
else if(dropCap.k==='k')dropCap.t=0;
pkS=kit.state;
}
}
function lookSeen(x,z){var dx=x-vX,dz=z-vZ,d=Math.hypot(dx,dz),ey=lastCam?lastCam.e[1]:1.6;if(d<1.5)return true;return d<70&&(dx*Math.sin(vYaw)-dz*Math.cos(vYaw))/d>0.55&&los(vX,vZ,x,z,ey,0.25,true);}
function updBombSeen(dt){
// the enemy team sees a dropped bomb / defuse kit on the radar only while it is in view
if(bomb.state==='dropped'&&ME.team===1){if(lookSeen(bomb.x,bomb.z))bombDropSeenT=1.2;else if(bombDropSeenT>0)bombDropSeenT-=dt;}else bombDropSeenT=0;
if(kit.state==='dropped'&&ME.team===0){if(lookSeen(kit.x,kit.z))kitSeenT=1.2;else if(kitSeenT>0)kitSeenT-=dt;}else kitSeenT=0;
if(bomb.state!=='planted'){bombSeenT=0;return;}
if(ME.team===0){bombSeenT=99;return;}
var dx=bomb.x-vX,dz=bomb.z-vZ,d=Math.hypot(dx,dz),ey=lastCam?lastCam.e[1]:1.6,look=false;
if(d<1.5)look=true;
else if(d<70&&(dx*Math.sin(vYaw)-dz*Math.cos(vYaw))/d>0.55&&los(vX,vZ,bomb.x,bomb.z,ey,0.25,true))look=true;
if(look)bombSeenT=1.2;else if(bombSeenT>0)bombSeenT-=dt;
}
function fitFont(txt,maxW,sz,bold,minSz){var s=sz;hx.font=(bold?'bold ':'')+s+'px '+FONT;while(s>minSz&&hx.measureText(txt).width>maxW){s-=0.5;hx.font=(bold?'bold ':'')+s+'px '+FONT;}return s;}
function drawFeed(){
var k,t,tw,bw,maxW=Math.max(120,Math.min(420,W*0.45)-16);hx.textAlign='left';
for(k=0;k<feed.length;k++){
var fa=Math.min(1,feed[k].t);t=feed[k].txt;
fitFont(t,maxW,13,0,9);tw=hx.measureText(t).width;bw=Math.max(150,Math.ceil(tw)+16);
hx.fillStyle='rgba(10,14,22,'+(0.5*fa).toFixed(2)+')';hx.fillRect(16,244+k*22,bw,19);
hx.fillStyle='rgba(255,255,255,'+fa.toFixed(2)+')';hx.fillText(t,24,258+k*22);
}
}
function hudRR(x,y,w,h,r){hx.moveTo(x+r,y);hx.arcTo(x+w,y,x+w,y+h,r);hx.arcTo(x+w,y+h,x,y+h,r);hx.arcTo(x,y+h,x,y,r);hx.arcTo(x,y,x+w,y,r);hx.closePath();}
function drawBombIcon(x,y,ph){
var on=ph<0.3,sc=0.82*(1+(ph<0.18?0.07*(1-ph/0.18):0));
hx.save();hx.translate(x,y);hx.scale(sc,sc);
if(on){var g=hx.createRadialGradient(0,0,4,0,0,26);g.addColorStop(0,'rgba(255,50,35,0.45)');g.addColorStop(1,'rgba(255,50,35,0)');hx.fillStyle=g;hx.beginPath();hx.arc(0,0,26,0,6.2832);hx.fill();hx.shadowColor='rgba(255,60,40,0.95)';hx.shadowBlur=12;}
hx.fillStyle=on?'#ff5a4a':'#d6dce8';
hx.beginPath();
hudRR(-14,-11,28,22,4);hudRR(-9.5,-7,19,7.5,1.5);hudRR(-8.8,3.6,6.5,2.6,1.3);hudRR(2.3,3.6,6.5,2.6,1.3);
hudRR(16.2,-12,4.8,24,2.2);hudRR(-21,-12,4.8,24,2.2);hudRR(22.6,-8,3.8,16,1.9);hudRR(-26.4,-8,3.8,16,1.9);
hx.fill('evenodd');
hx.restore();
}
function drawBoard(){
var bw=640,bx=(W-bw)/2,by=96,all=[ME].concat(bots.filter(function(b){return !b.absent;})),y=by+44,t,k,tm,l,col;
hx.fillStyle='rgba(8,12,20,0.86)';hx.fillRect(bx,by,bw,372);
hx.fillStyle='rgba(255,255,255,0.15)';hx.fillRect(bx,by,bw,2);
hx.textBaseline='alphabetic';hx.textAlign='center';hx.font='bold 20px '+FONT;hx.fillStyle='#ffd36b';
hx.fillText('SCOREBOARD   '+score[ME.team]+' - '+score[1-ME.team],W/2,by+30);
for(t=0;t<2;t++){
tm=t===0?ME.team:1-ME.team;col=tm===0?CATK:CDEF;
hx.fillStyle='rgba(255,255,255,0.07)';hx.fillRect(bx+12,y,bw-24,24);
hx.font='bold 13px '+FONT;hx.textAlign='left';hx.fillStyle=col;hx.fillText(tm===0?'ATTACKERS':'DEFENDERS',bx+22,y+17);
if(tm===ME.team){hx.textAlign='right';hx.fillStyle='#9fb0cc';hx.fillText('MONEY',bx+bw-250,y+17);}
hx.textAlign='right';hx.fillStyle='#9fb0cc';hx.fillText('KILLS',bx+bw-190,y+17);hx.fillText('DEATHS',bx+bw-120,y+17);hx.fillText('ASSISTS',bx+bw-30,y+17);
l=all.filter(function(e){return e.team===tm;}).sort(function(a,b){return b.kills-a.kills;});
y+=24;
for(k=0;k<l.length;k++){
var e=l[k],me=(e===ME);
if(me){hx.fillStyle='rgba(125,255,154,0.12)';hx.fillRect(bx+12,y,bw-24,22);}
hx.font=(me?'bold ':'')+'14px '+FONT;hx.fillStyle=me?'#7dff9a':(isDead(e)?'#7d8798':'#e6ebf7');
hx.textAlign='left';hx.fillText(e.name,bx+22,y+16);
hx.textAlign='right';if(e.team===ME.team){hx.fillStyle='#7dff9a';hx.fillText('$'+(e.mo||0),bx+bw-250,y+16);hx.fillStyle=me?'#7dff9a':(isDead(e)?'#7d8798':'#e6ebf7');}hx.fillText(String(e.kills),bx+bw-190,y+16);hx.fillText(String(e.deaths),bx+bw-120,y+16);hx.fillText(String(e.assists||0),bx+bw-30,y+16);
y+=22;
}
y+=12;
}
hx.textAlign='left';
}
var MP=false,myId=0,inLobby=false,mpDef=false,mpPick=0,lastVP=null;
var mpDL=0,mpDfT=0,mpNP=0,mpNeedLb=true,mpRtt=0,mpSent=0,mpLost=0,mpRecon=false,mpDefFlag=0,mpJoining=false;
var mpLid='',mpCid=Math.random().toString(36).slice(2)+Date.now().toString(36),mpHostLid='';
function mpEnt(id){
if(!id)return null;
if(id===myId)return ME;
for(var k=0;k<bots.length;k++)if(bots[k].remote&&!bots[k].absent&&bots[k].nid===id)return bots[k];
return null;
}
function mpSync(list){
var k,j,seen={},p,s,b;
for(j=0;j<list.length;j++){
p=list[j];seen[p.id]=1;
if(p.id===myId){if(inLobby||!MP||mpTeamOk)ME.team=p.team;continue;}
s=null;
for(k=0;k<bots.length;k++)if(bots[k].remote&&!bots[k].absent&&bots[k].nid===p.id){s=bots[k];break;}
if(!s){for(k=0;k<bots.length;k++)if(!bots[k].remote||bots[k].absent){s=bots[k];break;}}
if(!s)continue;
if(!s.remote||s.absent||s.nid!==p.id||!s.sn){s.sn=[];s.off=undefined;s.lts=0;s.jit=0.05;s.jm=0.05;s.jd=0.02;s.gap=0.1;s.D=0.15;s.mvS=0;s.offS=undefined;s.rc=null;s.rate=1;s.boost=0;s.bT=0;}
s.remote=true;s.absent=false;s.nid=p.id;s.name=p.name;s.team=p.team;s.vis=true;
if(s.tx===undefined||s.tx===null){s.tx=s.x;s.tz=s.z;s.tyaw=s.yaw;s.dead=true;}
}
for(k=0;k<bots.length;k++){b=bots[k];if(b.remote&&!b.absent&&!seen[b.nid]){b.remote=false;b.absent=true;b.dead=true;b.nid=0;}}
}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function lbUiX(m){
var isH=!!(S&&S.host),run=m.cd>=0&&m.ph==='lobby',ok=isH&&m.ph==='lobby'&&!run&&m.players.length>=2;
var st=document.getElementById('lbStart'),ct=document.getElementById('lbCount'),mpl=document.getElementById('lbMap');
if(st){st.disabled=!ok;st.textContent=isH?(run?'STARTING...':'START MATCH'):'WAITING FOR HOST';}
if(ct)ct.textContent=run?String(Math.max(1,Math.ceil(m.cd))):'';
if(mpl)mpl.textContent='MAP: '+String(m.map||MAPID).toUpperCase();
if(m.map&&m.map!==MAPID&&!isH&&!mapFix){mapFix=true;mapSwitch(m.map,{m:'join',lid:mpLid,nick:ME.name});}
}
function lbRender(m){
var a=[],d=[],k;
for(k=0;k<m.players.length;k++){(m.players[k].team===0?a:d).push(m.players[k]);}
function col(arr,title){return '<b>'+title+' '+arr.length+'/5</b>'+arr.map(function(p){return '<div'+(p.id===myId?' class="me"':'')+'>'+esc(p.name)+'</div>';}).join('');}
lbA.innerHTML=col(a,'ATTACKERS');lbD.innerHTML=col(d,'DEFENDERS');
lbStatus.style.color='#ffd36b';
if(m.ph!=='lobby')lbStatus.textContent='MATCH IN PROGRESS - JOINING...';
else if(m.cd>=0)lbStatus.textContent='MATCH STARTING IN...';else if(m.players.length>=2)lbStatus.textContent=(S&&S.host)?'READY - PRESS START MATCH':'WAITING FOR THE HOST TO START';
else lbStatus.textContent='WAITING FOR PLAYERS... ('+m.players.length+'/10 players)';
lbUiX(m);
}
// ===== SandStrike host engine: the lobby creator's page runs the authoritative match =====
// Pure game logic (no networking, no DOM). The transport layer gives it an "out" object: out.rel(player,msg) delivers a message
// reliably to one player, out.unrel(fromPlayer,msg) broadcasts a cosmetic message (shots / scope sounds) to everybody else.
function heNew(out){
var MAXT=5,MAXP=10,FREEZE_T=12,END_T=5,ROUND_T=115,BOMB_T=35,DEFUSE_T=8,DEFKIT_T=4,WIN=13,HALF=12,LOBBY_CD=8,STALE_MS=12000,GRACE_MS=150;
var ATK_SP=MAP_ATK,DEF_SP=MAP_DEF,SITE=SITES.map(function(s){return {x:s.x,z:s.z};});
var KNIFE=4;
var BODY=[24,20,26.0396,19.5979,100,130,17,24.2,15.8,18.335,45,73,4],HEAD=[100,60,41.5007,53.1941,100,390,51,72.6,47.2,55.005,105,73,4];
var BUYS={awm:{c:0,p:4800,w:5},akm:{c:1,p:2900,w:0},hk:{c:1,p:2700,w:1},famas:{c:1,p:2200,w:9},mp7:{c:2,p:1600,w:6},mp9:{c:2,p:1300,w:8},b686:{c:3,p:1400,w:7},b92:{c:4,p:0,w:2},glock:{c:4,p:500,w:3},deagle:{c:4,p:800,w:10},gr0:{c:5,p:200,g:0},gr1:{c:5,p:300,g:1},gr2:{c:5,p:300,g:2},gr3:{c:5,p:400,g:3},kev:{c:6,p:800,k:1}};
function num(v,d){return typeof v==='number'&&isFinite(v)?v:d;}
function ci(v,lo,hi){return Math.max(lo,Math.min(hi,Math.floor(num(v,lo))));}
function cl(v,lo,hi){return Math.max(lo,Math.min(hi,num(v,0)));}
function r3(v){return Math.round(num(v,0)*1000)/1000;}
function h32(s){var h=2166136261,i;for(i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(36);}
function newE(){return {mo:800,pri:[],sec:2,kev:0,grs:[],off:[],db:0};}
function newG(){return {map:MAPID,ph:'lobby',pt:0,rt:0,sc:[0,0],rn:0,cd:-1,lt:Date.now(),b:{s:'carried',x:0,z:0,y:0,si:-1,tm:0,dp:0,c:0,df:0,dby:0,dk:0},kit:{s:'none',c:0,x:0,z:0,y:0},round:null,ws:[0,0],ls:[0,0],eco0:0};}
var g=newG(),P=[],byId={},nextId=1,ecoDirty=false,rosterDirty=false,lobbyAt=0,inTick=false;
function tc(t){var n=0,i;for(i=0;i<P.length;i++)if(P[i].team===t)n++;return n;}
function alive(t){var n=0,i;for(i=0;i<P.length;i++)if(P[i].team===t&&P[i].al)n++;return n;}
function emit(m){var i;for(i=0;i<P.length;i++)out.rel(P[i],m);}
function lobbyMsg(){var hp=null,hi;for(hi=0;hi<P.length;hi++)if(!P[hi].remote){hp=P[hi];break;}return {t:'lobby',map:MAPID,hid:hp?hp.id:0,ph:g.ph,cd:g.cd,players:P.map(function(p){return {id:p.id,name:p.name,team:p.team};})};}
function mkP(name,tok,team,conn){var now=Date.now();return {id:nextId++,tok:tok,name:name,team:team,remote:!!conn,conn:conn||null,x:0,z:0,y:0,yaw:0,pitch:0,wk:0,mv:0,pl:0,df:0,ln:0,cr:0,qx:0,qz:0,qy:0,ts:0,at:0,hp:100,al:0,k:0,d:0,a:0,lh:0,lhh:0,hb:{},seen:now,lock:0,deadAt:0,e:newE(),ek:'',hitTok:120,hitAt:now,shotTok:40,shotAt:now,rtt:0,dcAt:0};}
// ---------- economy (the host is the only authority on money, prices, slots, grenade offers and rewards) ----------
function ecoCan(p,e,id){
var it=BUYS[id];if(!it)return 'item';
if(it.p>e.mo)return 'money';
if(it.w!==undefined){if(it.c<=3){if(e.pri.indexOf(it.w)>=0||e.pri.length>=2)return 'slot';}else if(e.sec===it.w)return 'own';}
else if(it.g!==undefined){
if(tc(p.team)>=2&&((g.b&&g.b.s==='carried'&&g.b.c===p.id)||(g.kit&&g.kit.s==='carried'&&g.kit.c===p.id)))return 'carrier';
if(e.off.indexOf(it.g)<0||e.grs.length>=2||e.grs.indexOf(it.g)>=0)return 'gren';
}else if(it.k&&e.kev)return 'own';
return '';
}
function ecoApply(e,it){e.mo-=it.p;if(it.w!==undefined){if(it.c<=3)e.pri.push(it.w);else e.sec=it.w;}else if(it.g!==undefined)e.grs.push(it.g);else if(it.k)e.kev=1;}
function ecoMsg(p){
var e=p.e,tm={},q,i;
for(i=0;i<P.length;i++){q=P[i];if(q.team===p.team)tm[q.id]=q.e.mo;}
var m={t:'eco',mo:e.mo,pri:e.pri.slice(),sec:e.sec,kev:e.kev?1:0,grs:e.grs.slice(),off:e.off.slice(),tm:tm};
m.k=h32(JSON.stringify([m.mo,m.pri,m.sec,m.kev,m.grs,m.off,tm]));
return m;
}
function flushEco(force){
var i,p,m;
if(!ecoDirty&&!force)return;ecoDirty=false;
for(i=0;i<P.length;i++){p=P[i];m=ecoMsg(p);if(m.k!==p.ek){p.ek=m.k;out.rel(p,m);}}
}
// ---------- helpers ----------
function dropGear(p){
var b=g.b,k=g.kit,y=Math.max(0,Math.min(12,Number(p.y)||0));
if(b.s==='carried'&&b.c===p.id){b.s='dropped';b.x=p.x;b.z=p.z;b.y=y;b.c=0;}
if(k&&k.s==='carried'&&k.c===p.id){k.s='dropped';k.x=p.x;k.z=p.z;k.y=y;k.c=0;}
if(b.dby===p.id){b.df=0;b.dby=0;b.dp=0;}
}
function resetMatch(){
var lt=g.lt,i,p;g=newG();g.lt=lt;
for(i=0;i<P.length;i++){p=P[i];p.k=0;p.d=0;p.a=0;p.al=0;p.hp=100;p.hb={};p.pr=0;p.df=0;p.pl=0;p.lh=0;p.lhh=0;}
ecoDirty=true;rosterDirty=true;
}
function die(v,killerId,head){
if(!v.al)return;
v.al=0;v.hp=0;v.d++;v.deadAt=Date.now();
var k=null,i,q,ke,a,sn={},key;
for(i=0;i<P.length;i++){q=P[i];if(q.id===killerId&&q.team!==v.team&&q.id!==v.id){k=q;break;}}
if(k){k.k++;ke=k.e;ke.mo=Math.min(9000,ke.mo+(v.lw===KNIFE?750:200));ecoDirty=true;}
for(key in v.hb){var id=+key;if(id&&!sn[id]&&(!k||id!==k.id)){sn[id]=1;a=byId[id];if(a&&a.team!==v.team)a.a++;}}
v.hb={};v.lh=0;v.lhh=0;
dropGear(v);
emit({t:'kill',k:k?k.id:0,v:v.id,h:head?1:0});
}
function startRound(sw){
var i,p,e,sp,spawns={},ai=0,di=0,now=Date.now();
g.ph='freeze';g.pt=FREEZE_T;g.rt=ROUND_T;
var fresh=!g.eco0||sw;g.eco0=1;
if(sw){g.ws=[0,0];g.ls=[0,0];}
for(i=0;i<P.length;i++){
p=P[i];e=p.e;
if(fresh)e.mo=800;
if(fresh||!p.al){e.pri=[];e.sec=2;e.kev=0;e.grs=[];}
var a0=Math.floor(Math.random()*4);e.off=[a0,(a0+1+Math.floor(Math.random()*3))%4];
}
for(i=0;i<P.length;i++){
p=P[i];sp=p.team===0?ATK_SP[ai++%5]:DEF_SP[di++%5];
var yaw=p.team===0?MAP_ATK_YAW:MAP_DEF_YAW;
p.x=sp[0];p.z=sp[1];p.y=0;p.yaw=yaw;p.pitch=0;p.hp=100;p.al=1;p.hb={};p.pr=0;p.df=0;p.pl=0;p.mv=0;p.lh=0;p.lhh=0;p.qx=0;p.qz=0;p.qy=0;p.cr=0;p.ln=0;p.at=0;
p.lock=now+900;p.sx=sp[0];p.sz=sp[1];
spawns[p.id]=[sp[0],sp[1],yaw];
}
var atk=P.filter(function(q){return q.team===0;});
var car=atk.length?atk[Math.floor(Math.random()*atk.length)].id:0;
g.b={s:'carried',x:0,z:0,y:0,si:-1,tm:0,dp:0,c:car,df:0,dby:0,dk:0};
var defs=P.filter(function(q){return q.team===1;});
var kid=defs.length?defs[Math.floor(Math.random()*defs.length)].id:0;
g.kit={s:kid?'carried':'none',c:kid,x:0,z:0,y:0};
for(i=0;i<P.length;i++){p=P[i];if(p.id!==car&&p.id!==kid)continue;e=p.e;if(e.kev)e.mo=Math.min(9000,e.mo+50);e.kev=1;if(tc(p.team)<2)continue;if(e.grs&&e.grs.length){e.grs=[];e.mo=Math.min(9000,e.mo+50);}}
var gr={};
for(i=0;i<P.length;i++){p=P[i];gr[p.id]=((p.id===car||p.id===kid)&&tc(p.team)>=2)?-1:Math.floor(Math.random()*4);}
g.round={t:'round',map:MAPID,n:g.rn+1,sc:g.sc.slice(),sw:sw?1:0,car:car,kit:kid,gr:gr,spawns:spawns,players:P.map(function(q){return {id:q.id,name:q.name,team:q.team};})};
ecoDirty=true;
emit(g.round);
}
function endRound(win,why){
if(g.ph!=='live')return;
g.ph='end';g.pt=END_T;g.sc[win]++;g.rn++;
g.b.post=win===0&&g.b.s==='planted'&&why!=='the bomb detonated';
g.ws=g.ws||[0,0];g.ls=g.ls||[0,0];
g.ws[win]++;g.ls[win]=0;g.ws[1-win]=0;g.ls[1-win]++;
var wr=1800+Math.min(g.ws[win]-1,2)*200,lr=1200+Math.min(g.ls[1-win]-1,2)*200,i,p,e;
for(i=0;i<P.length;i++){
p=P[i];e=p.e;
if(!(p.team===0&&win!==0&&p.al&&why!=='the bomb was defused'))e.mo=Math.min(9000,e.mo+(p.team===win?wr:lr)+(e.db||0));
e.db=0;
}
ecoDirty=true;
emit({t:'end',win:win,why:why,sc:g.sc.slice()});
}
// ---------- one game step (runs 30x per second, and immediately after every action that matters) ----------
function blast(b){var i,p;emit({t:'boom'});for(i=0;i<P.length;i++){p=P[i];if(p.al&&Math.hypot(p.x-b.x,p.z-b.z)<20)die(p,0,0);}}
function liveStep(dt,dfcId){
var i,p,b=g.b,q;
g.rt-=dt;
for(i=0;i<P.length;i++){p=P[i];if(p.al&&p.hp>0&&p.hp<=50&&p.e.kev){p.e.kev=0;ecoDirty=true;}}
for(i=0;i<P.length;i++){p=P[i];if(p.al&&p.hp<=0)die(p,p.lh,p.lhh);}
b=g.b;
if(b.s==='planted'){
b.tm-=dt;
var def=null;
var canDef=function(x){return x.team===1&&x.al&&x.df&&Math.hypot(x.x-b.x,x.z-b.z)<3.2;};
if(b.dby){q=byId[b.dby];if(q&&canDef(q))def=q;}
if(!def){for(i=0;i<P.length;i++){if(canDef(P[i])){def=P[i];break;}}if(def&&b.dby&&def.id!==b.dby)b.dp=0;}
if(def){b.dp+=dt;b.df=1;b.dby=def.id;b.dk=(g.kit&&g.kit.s==='carried'&&g.kit.c===def.id)?1:0;}
else{b.dp=0;b.df=0;b.dby=0;b.dk=0;}
var need=b.dk?DEFKIT_T:DEFUSE_T;
if(dfcId&&def&&def.id===dfcId&&b.dp>=need-1.0)b.dp=need;
if(b.dp>=need){if(def){def.e.db=300;}endRound(1,'the bomb was defused');}
else if(b.tm<=0){
blast(b);
endRound(0,'the bomb detonated');
}
}
if(g.ph==='live'){
b=g.b;
if(alive(1)===0)endRound(0,'Defenders eliminated');
else if(alive(0)===0&&b.s!=='planted')endRound(1,'Attackers eliminated');
else if(g.rt<=0&&b.s!=='planted')endRound(1,'time ran out');
}
}
function tick(dfcId){
if(inTick)return;inTick=true;
try{
var now=Date.now(),dt=Math.min(1.5,Math.max(0,(now-g.lt)/1000)),i,p;
g.lt=now;
for(i=P.length-1;i>=0;i--){p=P[i];if(p.remote&&now-p.seen>STALE_MS)leave(p);}
if(!P.length){if(g.ph!=='lobby')resetMatch();}
else if(g.ph!=='lobby'&&(tc(0)===0||tc(1)===0)){emit({t:'match',win:-1,sc:g.sc.slice(),why:'Not enough players'});resetMatch();}
else if(g.ph==='lobby'){
if(g.cd>=0&&P.length>=2){

g.cd-=dt;
if(g.cd<=0){g.cd=-1;balanceTeams();g.sc=[0,0];g.rn=0;for(i=0;i<P.length;i++){P[i].k=0;P[i].d=0;P[i].a=0;}startRound(false);}
}else{if(g.cd>=0)rosterDirty=true;g.cd=-1;}
}else if(g.ph==='freeze'){g.pt-=dt;if(g.pt<=0){g.ph='live';}}
else if(g.ph==='live')liveStep(dt,dfcId||0);
else if(g.ph==='end'){
if(g.b.post){g.b.tm-=dt;if(g.b.tm<=0){g.b.post=false;blast(g.b);}}
g.pt-=dt;
if(g.pt<=0){
if(Math.max(g.sc[0],g.sc[1])>=WIN){
var res={t:'match',win:g.sc[0]>=WIN?0:1,sc:g.sc.slice(),why:''};
emit(res);
if(he.onMatch){try{he.onMatch(res,P);}catch(e){}}
resetMatch();
}else{
var sw=false;
if(g.rn===HALF||g.rn>=2*HALF){for(i=0;i<P.length;i++)P[i].team^=1;g.sc=[g.sc[1],g.sc[0]];sw=true;}
startRound(sw);
}
}
}
if(g.ph==='lobby'&&(rosterDirty||now-lobbyAt>=(g.cd>=0?200:500))){rosterDirty=false;lobbyAt=now;emit(lobbyMsg());}
else if(rosterDirty){rosterDirty=false;emit(lobbyMsg());}
flushEco();
}finally{inTick=false;}
}
// ---------- players ----------
function join(name,tok,conn){
if(P.length>=MAXP)return null;
if(g.ph!=='lobby'&&P.length)return null;
var nm=Array.from(String(name||'Player')).filter(function(ch){return /[A-Za-z0-9 _.-]/.test(ch);}).join('').trim().slice(0,14)||'Player';
var names={},i,base=nm,n=1;
for(i=0;i<P.length;i++)names[String(P[i].name).toLowerCase()]=1;
while(names[nm.toLowerCase()])nm=base+' ('+(n++)+')';
if(!P.length&&g.ph==='lobby')g=newG();
var p=mkP(nm,tok,tc(0)<=tc(1)?0:1,conn);
P.push(p);byId[p.id]=p;
rosterDirty=true;ecoDirty=true;
return p;
}
function leave(p){
var i=P.indexOf(p);if(i<0)return;
P.splice(i,1);delete byId[p.id];
dropGear(p);
rosterDirty=true;ecoDirty=true;
emit({t:'left',n:p.name});
}
`;
