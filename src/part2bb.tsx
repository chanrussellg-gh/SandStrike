export const part2bb = String
  .raw`function botRoam(b,dt){
// after the round ends the bots keep walking around (no shooting, no objectives); they still avoid molotov fire
if(fireFlee(b,dt))return;
b.rt=(b.rt||0)-dt;
if(!b.path||b.rt<=0){var ra=Math.random()*6.283,rr=3+Math.random()*9;goTo(b,b.x+Math.cos(ra)*rr,b.z+Math.sin(ra)*rr);b.rt=2.5+Math.random()*3;}
var mvd=b.path?follow(b,dt,botSpd(b,true),true):false;
b.moving=mvd;if(mvd){b.walk+=dt*8;b.stp=(b.stp||0)+dt;if(b.stp>0.5){b.stp=0;botStep(b);}}
}
// when bots creep (shift-walk): just heard something, closing in on a sound/last-seen spot, or moving through a bomb site before the bomb is down; never while fighting or racing a planted bomb
function botWalk(b){
if(b.tgt||b.vis)return false;
if(bomb.state==='planted')return false;
if(b.heard>0)return true;
if(b.mode===2&&b.ls&&Math.hypot(b.ls.x-b.x,b.ls.z-b.z)<20)return true;
if(bomb.carrier!==b&&zoneAt(b.x,b.z)>=0)return true;
return false;
}
function botUpdate(b,dt){if(MP){mpBot(b,dt);return;}
if(!b.dead)b.dAge=0;if(b.dead){b.dAge=(b.dAge||0)+dt;b.fall=Math.min(1,b.fall+dt*2.5);return;}
if(b.flash>0)b.flash-=dt;if(b.hurt>0)b.hurt-=dt;b.kick*=Math.exp(-dt*16);
var dkb=Math.exp(-((b.wk|0)===5?5:3.4)*dt);b.pP=(b.pP||0)*dkb;b.pY=(b.pY||0)*dkb;if(b.heard>0)b.heard-=dt;if(b.look&&b.look.t>0)b.look.t-=dt;b.wlk=false;b.sil=false;
if(phase==='end'){botRoam(b,dt);return;}
if(phase!=='live'){b.moving=false;return;}
if(b.lwk!==b.wk){if(b.lwk!==undefined){b.fcd=Math.max(b.fcd,(WP[b.wk|0]&&WP[b.wk|0].knife)?0.5:0.4);}b.lwk=b.wk;}
b.fcd-=dt;if(b.shootLock>0)b.shootLock=Math.max(0,b.shootLock-dt);if(b.vgr>0)b.vgr-=dt;b.pt-=dt;if(b.rld>0)b.rld-=dt;if(b.nos>0)b.nos-=dt;b.spT=(b.spT||0)-dt;if(b.spT<=0){b.spT=2+Math.random()*3;b.sp=false;}
botAmmoStep(b);
if(b.blind>0){botBlind(b,dt);return;}
if(fireFlee(b,dt))return;
if(b.pt<=0){b.pt=0.07+Math.random()*0.03;perceive(b);hear(b);teamIntel(b);defuseReact(b);}
var t=b.tgt;
if(t&&isDead(t)){b.tgt=null;t=null;b.vis=false;b.path=null;assign(b);}
var moved=false,want=null,chore=false,carrier=(bomb.state==='carried'&&bomb.carrier===b);
if(t&&b.vis){
var dx=ex(t)-b.x,dz=ez(t)-b.z,d=Math.sqrt(dx*dx+dz*dz);
want=Math.atan2(dx,-dz);if(carrier&&zoneAt(b.x,b.z)>=0&&d>14){b.prog+=dt;bombTick(0,b.x,b.z,dt);chore=true;if(b.prog>=PLANT_T){b.prog=0;plantBomb(b);return;}}else b.prog=0;if(b.team===1&&bomb.state==='planted'&&bomb.defuser===b&&d>14&&Math.hypot(b.x-bomb.x,b.z-bomb.z)<2.2){bomb.dflag=true;bomb.dkit=!!b.kit;chore=true;}
if(b.react>0)b.react-=dt;
want+=Math.sin(gt*2.1+b.id*1.7)*0.012*b.sk;
var pth=(t===ME?eyeY()-(b.ah?0.1:0.5):(b.ah?1.62:1.1)+(t.jy||0)),pwn=Math.atan2(pth-1.5-(b.jy||0),Math.max(0.5,Math.hypot(ex(t)-b.x,ez(t)-b.z)));b.pit=(b.pit||0)+(pwn-(b.pit||0))*Math.min(1,dt*6);
var readyAim=b.react<=0&&b.fcd<=0&&!(b.rld>0)&&botInv(b).am>0&&Math.abs(wrap(want-b.yaw))<0.06&&Math.abs(pwn-b.pit)<0.05&&!(clouds.length&&segSmoke(b.x,1.5+(b.jy||0),b.z,ex(t),(t===ME?eyeY()-0.3:1.2+(t.jy||0)),ez(t)));
var burstActive=(b.burst||0)>0;
if(chore){b.path=null;b.route=[];b.strafe=0;b.sv=0;b.burst=0;}else if(burstActive){
  // A burst is one firing action: stay planted and finish every remaining round
  // at the weapon's configured fire interval, even if the target shifts slightly.
  b.path=null;b.route=[];b.strafe=0;b.sv=0;
  if(b.fcd<=0&&!(b.rld>0)&&botInv(b).am>0)botFire(b,t,d);
}else if(readyAim&&(b.moving||Math.abs(b.sv||0)>0.08)){
  b.path=null;b.route=[];b.strafe=0;b.sv=0;
}else if(readyAim&&!(b.shootLock>0)&&!b.moving){
  botFire(b,t,d);
}
var firing=chore||burstActive||(b.shootLock||0)>0;
if(d>26||(carrier&&zoneAt(b.x,b.z)<0)){
if(!firing&&!readyAim&&!b.path&&b.route.length)startLeg(b);
if(!firing&&!readyAim&&b.path)moved=follow(b,dt,botSpd(b,false),false);
}else{
var tyy=(t===ME?eyeY()-0.15:1.5+(t.jy||0)),sg2=b.strafe||0;
b.stT-=dt;
if(b.stT<=0){
var opts=[];
[-1,1].forEach(function(sd){var cx2=b.x+Math.cos(b.yaw)*sd*0.9,cz2=b.z+Math.sin(b.yaw)*sd*0.9;if(!blk(cx2,cz2,0.34)&&los(cx2,cz2,ex(t),ez(t),1.5+(b.jy||0),tyy))opts.push(sd);});
b.strafe=(opts.length&&Math.random()>0.3)?opts[(Math.random()*opts.length)|0]:0;
b.stT=0.7+Math.random()*1.3;sg2=b.strafe;
}
if(sg2!==0){var nxp=b.x+Math.cos(b.yaw)*sg2*0.55,nzp=b.z+Math.sin(b.yaw)*sg2*0.55;if(blk(nxp,nzp,0.34)||!los(nxp,nzp,ex(t),ez(t),1.5+(b.jy||0),tyy)||(fires.length&&fireAt(nxp,nzp,0.4))){b.strafe=0;sg2=0;b.stT=Math.min(b.stT,0.4);}}
var stv=(firing||readyAim||sg2===0)?0:botSpd(b,true)*sg2;
b.sv=(b.sv||0)+(stv-(b.sv||0))*Math.min(1,dt*(stv===0?10:5));
var ox=b.x,oz=b.z;
var rtr=!firing&&!readyAim&&(b.hp<35||b.rld>0||botInv(b).am<=0),dgf=(rtr&&Math.abs(b.sv)>0.05)?0.70711:1;if(rtr)mv(b,-Math.sin(b.yaw)*botSpd(b,true)*dgf*dt,Math.cos(b.yaw)*botSpd(b,true)*dgf*dt);
if(Math.abs(b.sv)>0.05)mv(b,Math.cos(b.yaw)*b.sv*dgf*dt,Math.sin(b.yaw)*b.sv*dgf*dt);
moved=(Math.abs(b.x-ox)+Math.abs(b.z-oz))>dt*0.4;
}
}else if(t&&b.vgr>0&&b.ls&&!carrier&&!(bomb.state==='planted'&&bomb.defuser===b)){
want=Math.atan2(b.ls.x-b.x,-(b.ls.z-b.z));if(b.react>0)b.react-=dt;b.sv=(b.sv||0)*Math.exp(-dt*10);
}else if(t&&b.ls&&!carrier&&!(bomb.state==='planted'&&bomb.defuser===b)){
b.repath-=dt;
if(!b.path&&b.repath<=0){goTo(b,b.ls.x,b.ls.z);b.repath=1.0;}
moved=follow(b,dt,botSpd(b,false),true);
}else{
if(!b.path&&b.route.length)startLeg(b);
var wk0=botWalk(b);b.sil=wk0;b.wlk=wk0;if(b.path)moved=follow(b,dt,botSpd(b,wk0),true);
else if(b.mode===2){b.mode=0;assign(b);}
else idleAct(b,dt);
}
if(want===null&&b.look&&b.look.t>0&&(!b.path||b.heard>3.2))want=Math.atan2(b.look.x-b.x,-(b.look.z-b.z));
if(want!==null)turn(b,want,dt,3.2);
if(!(t&&b.vis))b.pit=(b.pit||0)*Math.max(0,1-dt*4);b.spr=(b.spr||0)*Math.max(0,1-dt*5);
if(!moved){b.fv=0;b.pvx=0;b.pvz=0;b.hx=undefined;}
if(moved&&!chore)b.prog=0;b.moving=moved;if(moved){b.walk+=dt*8;b.stp=(b.stp||0)+dt;if(b.stp>0.42){b.stp=0;botStep(b);}}
}
var pSil=false,pWalk=false;
function bombBeepStep(dt){
if(!(phase==='live'||(phase==='end'&&bomb.post&&!bomb.exploded))||bomb.state!=='planted'){bomb.bc=0;bomb.bt=0;return;}
var r=Math.max(0,bomb.timer);
var fr=clamp(r/BOMB_T,0,1),iv=0.09+0.91*Math.pow(fr,1.3);
bomb.bc=(bomb.bc||0)+dt;
if(bomb.bc>=iv){bomb.bc-=iv;if(bomb.bc>iv)bomb.bc=0;var dm=Math.hypot(vX-bomb.x,vZ-bomb.z),tv=Math.pow(clamp(1-dm/50,0,1),1.8);
if(dm>2&&!los(vX,vZ,bomb.x,bomb.z))tv*=0.5;
if(iv<0.25)tv*=0.85;
bomb.bv=(bomb.bv===undefined)?tv:bomb.bv+(tv-bomb.bv)*0.55;
if(bomb.bv>0.02){curPan=clamp(Math.sin(Math.atan2(bomb.x-vX,-(bomb.z-vZ))-vYaw),-1,1);snd('beep',1-fr,Math.min(0.9,bomb.bv));curPan=0;}}
bomb.bt=Math.min(0.999,bomb.bc/iv);
}
function defOk(e){var w=bomb.dwho;return !w||w===e||isDead(w)||!(bomb.dwt>0);}
function defSet(e){bomb.dwho=e;bomb.dwt=0.2;}
var tkT=[0,0];
var tkLast=[-9,-9];
function bombTick(k,x,z,dt){
var was=tkLast[k];tkLast[k]=gt;if(gt-was<0.5)return;
var dm=Math.hypot(vX-x,vZ-z),v=clamp(1-dm/34,0,1);v=Math.pow(v,1.1)*(los(vX,vZ,x,z)?1:0.6);
if(v>0.03){curPan=clamp(Math.sin(Math.atan2(x-vX,-(z-vZ))-vYaw),-1,1);snd(k?'defTick':'plTick',null,Math.min(1,v*1.6));curPan=0;}
}
// reload sound heard at the same proximity range as footsteps (25.2 units, squared falloff, quieter without line of sight)
function rlSnd(e,w){if(!w||w.knife||!AC)return;var dm=Math.hypot(vX-e.x,vZ-e.z),v=clamp(1-dm/25.2,0,1);v=v*v*(los(vX,vZ,e.x,e.z)?1:0.5);
if(v>0.03){curPan=clamp(Math.sin(Math.atan2(e.x-vX,-(e.z-vZ))-vYaw),-1,1);snd('reload',w,v*1.1);curPan=0;}}
function botStep(b){if(b.sil)return;
var dm=Math.hypot(vX-b.x,vZ-b.z),v=clamp(1-dm/35.28,0,1);v=v*v*(los(vX,vZ,b.x,b.z)?1:0.5);
if(v>0.03){curPan=clamp(Math.sin(Math.atan2(b.x-vX,-(b.z-vZ))-vYaw),-1,1);snd('step',null,v*1.1);curPan=0;}
b.sc=(b.sc||0)+1;if(b.sc%3===0)noise(b.x,b.z,14,b);
}
function updateBots(dt){
var k,j;
for(k=0;k<bots.length;k++){botUpdate(bots[k],dt);if(!MP&&!bots[k].dead){var hb=hAt(bots[k].x,bots[k].z);bots[k].jy=(bots[k].jy||0)+(hb-(bots[k].jy||0))*Math.min(1,dt*14);}}if(MP)return;
// (bot-vs-bot and bot-vs-player push-apart removed: nobody can push anyone, bots stay exactly where they are while planting, defusing or walking)
}
function updateSpots(dt){
var k,j;
for(k=0;k<bots.length;k++)if(bots[k].spot>0)bots[k].spot-=dt;
spT-=dt;if(spT>0)return;spT=0.1;
for(k=0;k<bots.length;k++){
var e=bots[k];if(e.dead||e.team===ME.team)continue;
var seen=false;
for(j=0;j<bots.length&&!seen;j++){var a=bots[j];if(a.dead||a.team!==ME.team)continue;if(a.vis&&a.tgt===e)seen=true;}
if(!seen&&pAlive){
var dx=e.x-px,dz=e.z-pz,d=Math.sqrt(dx*dx+dz*dz);
if(d<60&&d>0.01&&(dx*Math.sin(yaw)-dz*Math.cos(yaw))/d>0.55&&los(px,pz,e.x,e.z,eyeY(),1.5+(e.jy||0),true))seen=true;
}
if(seen)e.spot=1.6;
}
}
function hitscan(a,p,dmg,pen){
var cpp=Math.cos(p),d=[Math.sin(a)*cpp,Math.sin(p),-Math.cos(a)*cpp],o=[px,eyeY(),pz];
o[0]+=Math.cos(yaw)*0.5*leanA;o[2]+=Math.sin(yaw)*0.5*leanA;castShot(ME,o,d,dmg,pen||0);
}
var bsLeft=0;
var rlEvI=0,rlEj=false,boltT=-1,boltD=1,boltE=0;
function startReload(){var w=WP[cur];if(!pAlive||gHold||w.knife||reloading||w.ammo>=w.mag||w.res<=0)return;bsLeft=0;reloading=true;boltT=-1;rescopeT=0;reloadT=0;rlEvI=0;rlEj=false;scoped=false;snd('reload',w);if(MP)netSend({t:'rl',wk:cur});}
// ---- crosshair firing / movement error: the gap grows by the same spread the gun really has (movement) and by the recoil kick plus the shot's own spread (firing)
var xhEx=0,xhAng=0,xhShotAcc=0,xhShotT=9,xhLastT=0,xhShotN=0,xhSeenN=0,xhFe=0,xhHold=0,xhPP0=0,xhPY0=0;
function xhMoveSpread(w){var air=!onGround,running=pSpd>0.9&&!pCr&&!pWalk,walking=pWalk&&pSpd>0.5,mov=pSpd>0.9;
var mvg=pSpd>0.5,sp=0;
// per-weapon inaccuracy presets come from INAC (part2.tsx); AWM keeps its own scoped preset: still/crouch still/crouch moving 0, walking 0.108, moving 0.144, jump in place 0.195, jumping while moving 0.2028, crouch jump 0.144, crouch jumping while moving 0.180648 (unscoped AWM keeps its hip-fire spread)
if(w.scope){var im=1,sfc=1;if(air){im=(pCr&&mvg)?1.2:1.3;sfc=mov?1.3:1.25;if(pCr)sfc*=(mov?0.965:0.95);}else if(mvg)im=pCr?1.085:1.2;if(scoped){if(air)sp=pCr?(mvg?0.180648:0.144):(mvg?0.2028:0.195);else if(!mvg||pCr)sp=0;else sp=walking?0.108:0.144;}else sp=(0.14+(running?0.04:((walking&&!pCr)?0.03:0)))*sfc*im;}
else sp=inacOf(w.k,air?(pCr?(mvg?8:7):(mvg?6:5)):(pCr?(mvg?2:1):(walking?3:(running?4:0))));
return sp;}
function xhErrUpd(){var now=performance.now(),dt=xhLastT?Math.min(0.1,Math.max(0,(now-xhLastT)/1000)):0.016,tgt=0,w=WP[cur],fov,fl,ex;xhLastT=now;
if((XH.fe||XH.me)&&pAlive&&!gHold&&gAnim<0&&w&&!w.knife){
if(XH.me)tgt+=xhMoveSpread(w);
xhShotT+=dt;if(XH.fe){if(xhShotN!==xhSeenN){var n=xhShotN-xhSeenN;xhSeenN=xhShotN;xhFe=Math.min(0.085,xhFe+n*(1.1*Math.max(0,punchP-xhPP0)/n+0.7*Math.abs(punchY-xhPY0)/n+xhShotAcc+0.004));}
else if(xhShotT<w.dl*1.6)xhFe*=Math.exp(dt*Math.log(0.55)/Math.max(0.05,w.dl));else{xhFe*=Math.exp(-dt*14);if(xhFe<0.0008)xhFe=0;}tgt+=xhFe;}}
else{xhFe=0;xhSeenN=xhShotN;}xhPP0=punchP;xhPY0=punchY;
var tg=Math.min(0.14,tgt)*0.6;xhAng+=(tg-xhAng)*Math.min(1,dt*(tg>xhAng?45:20));if(xhAng<0.0004&&tg===0)xhAng=0;
fov=(typeof lastCam!=='undefined'&&lastCam&&lastCam.fov)||1.13;fl=(xh.height/2)/Math.tan(fov/2);ex=Math.round(Math.tan(xhAng)*fl);
if(Math.abs(ex-xhEx)>=1){xhEx=ex;return true;}return false;}
function fire(){
var w=WP[cur];
if(w.ammo<=0){snd('empty');cd=0.2;startReload();return;}
w.ammo--;cd=w.dl;
if(sinceShot>0.35)spray=0;
var ya=yaw+punchY,pa=pitch+punchP;
var pt0=RECOIL[w.k]||RECOIL[0],pk=pt0[spray<pt0.length?spray:Math.max(0,pt0.length-8)+((spray-pt0.length)%Math.min(8,pt0.length))];
var air=!onGround,running=pSpd>0.9&&!pCr&&!pWalk,walking=pWalk&&pSpd>0.5,mov=pSpd>0.9,msp=0.018+Math.min(1,pSpd/5)*0.03,
// crouching still = standing still (same inaccuracy, all weapons); crouching while moving = crouching still +8.5% (im 1.085 below); relative to the weapon's full-speed movement inaccuracy (mrn): jumping in place 25% higher (crouched 5% lower); moving while jumping 30% higher (crouched 3.5% lower)
mrn=0.018+Math.min(1,4.61703*(w.mv||1)/5)*0.03,jsp=1.25*mrn,
runSpread=air?((mov?1.3*mrn:jsp)*(pCr?(mov?0.965:0.95):1)):(pCr?0:msp),bad=air||running,sbad=bad||pCr,rm=(bad?1.25:((pCr&&w.k!==5)?0.99:(walking?1.1875:((pCr&&pSpd<=0.9)?0.88:1))))*([1.96,1.68,1.3,1.932,1,1,1.7,1.45,1.7,1.68,1.3][w.k]||1)*([1.3,1.3,1.3,1.3,1,1.2,1.4,1.6,1.4,1.3,1.3][w.k]||1)*([1,1,1.2,1,1,1.7,1.3,1.175,1.3,1,1.2][w.k]||1)*(w.rcm||1)*((w.mrc&&(bad||walking))?w.mrc:1);
spray++;sinceShot=0;
punchP=Math.min(0.7,punchP+pk[1]*rm);
punchY=Math.max(-0.4,Math.min(0.4,punchY+pk[0]*rm));
kick=1;flash=0.05;flashRot=Math.random()*6.28;smkReq=true;shk=Math.max(shk,w.k===5?0.016:(w.k===7?0.014:(w.s===2?0.011:0.008)));
snd('shot',w);if(MP)netSend({t:'shot',wk:cur});noise(px,pz,w.scope?36:((w.k===1||w.sil)?12:28),ME);selfPing(w.scope?36:((w.k===1||w.sil)?12:28),'shot');shellMe(w);hdDmg=w.hd||w.dmg*3;
var mvg=pSpd>0.5,sp=0;
// per-weapon inaccuracy presets come from INAC (part2.tsx); AWM keeps its own scoped preset: still/crouch still/crouch moving 0, walking 0.108, moving 0.144, jump in place 0.195, jumping while moving 0.2028, crouch jump 0.144, crouch jumping while moving 0.180648 (unscoped AWM keeps its hip-fire spread)
if(w.scope){var im=1,sfc=1;if(air){im=(pCr&&mvg)?1.2:1.3;sfc=mov?1.3:1.25;if(pCr)sfc*=(mov?0.965:0.95);}else if(mvg)im=pCr?1.085:1.2;if(scoped){if(air)sp=pCr?(mvg?0.180648:0.144):(mvg?0.2028:0.195);else if(!mvg||pCr)sp=0;else sp=walking?0.108:0.144;}else sp=(0.14+(running?0.04:((walking&&!pCr)?0.03:0)))*sfc*im;}
else sp=inacOf(w.k,air?(pCr?(mvg?8:7):(mvg?6:5)):(pCr?(mvg?2:1):(walking?3:(running?4:0))));
xhShotAcc=sp;xhShotT=0;xhShotN++;
ya+=(Math.random()*2-1)*sp;pa+=(Math.random()*2-1)*sp;
pa=Math.max(-1.55,Math.min(1.55,pa));
if(w.pel){FALL=w.fall;pelSnd=false;pelMode=true;for(var pi=0;pi<w.pel;pi++){var pr=Math.sqrt(Math.random())*0.064616,pth=Math.random()*6.2832;hitscan(ya+Math.cos(pth)*pr,Math.max(-1.55,Math.min(1.55,pa+Math.sin(pth)*pr)),w.dmg,0);}pelMode=false;FALL=null;}
else{FALL=w.fall||null;hitscan(ya,pa,w.dmg,w.pen||0);FALL=null;}
if(w.scope){snd('bolt',w);boltT=0;boltE=0;boltD=w.dl||1.5;scopeLock=boltD;if(scoped){scoped=false;rescopeT=boltD;}}if(w.ammo<=0&&w.res>0)startReload();
}
var rmbDown=false;
function knifeAlt(){
var w=WP[cur];
if(!pAlive||!w.knife||gHold||switchT<1||cd>0||(phase!=='live'&&phase!=='end')||busy)return;
cd=w.dl*1.6;swingT=0;swingK=1;stabDmg=50;stabT=0.2;inspT=-1;snd('swing');selfPing(10,'knife');if(MP)netSend({t:'shot',wk:cur});
}
function inspectKnife(){
if(!pAlive||gHold||!WP[cur].knife||switchT<1||swingT<1||stabT>0||inspT>=0||(phase!=='live'&&phase!=='end'&&phase!=='freeze'))return;
inspT=0;
}
function doStab(){
var cpp=Math.cos(pitch),d=[Math.sin(yaw)*cpp,Math.sin(pitch),-Math.cos(yaw)*cpp],o=[px,eyeY(),pz];
rayGrid(o,d);var wd=RT,best=null,bt=1.87;
for(var k=0;k<bots.length;k++){var b=bots[k];if(b.dead||b.team===ME.team)continue;var r=rayDummy(o,d,b.x,b.z,(b.ln||0)*Math.cos(b.yaw)*0.46,(b.ln||0)*Math.sin(b.yaw)*0.46,b.cr?0.8:1);if(r.t<bt&&r.t<wd){bt=r.t;best=b;}}
if(best){if(phase!=='end'){hit=0.2;hitHead=false;snd('stab');selfPing(10,'knife');}var tax=px-best.x,taz=pz-best.z,tal=Math.hypot(tax,taz)||1,back=(Math.sin(best.yaw)*tax-Math.cos(best.yaw)*taz)/tal<-0.35;
if(back)stabDmg=swingK?100:50;damage(best,stabDmg,ME);}
else if(wd<2.2)snd('thud');
}
function switchTo(n){if(gAnim>=0)return;if(gHold){gHold=false;gReq=0;switchT=0;}if(n===cur)return;bsLeft=0;WP[cur].rdy=gt+cd;cur=n;lastIn[WP[n].s]=n;reloading=false;boltT=-1;scoped=false;rescopeT=0;scopeLock=0;switchT=0;cd=Math.max(0.25,(WP[n].rdy||0)-gt);swingT=1;stabT=0;snd('switch',WP[n]);selfPing(6,'sw');}
function selectSlot(n){
if(n===1&&!ME.pri.length)return;
if(!pAlive)return;
if(gHold){if(gAnim>=0)return;gHold=false;switchT=0;snd('switch',WP[cur]);selfPing(6,'sw');if(WP[cur].s!==n)switchTo(lastIn[n]);return;}
if(WP[cur].s===n){var l=SLOTS[n];if(l.length>1)switchTo(l[(l.indexOf(cur)+1)%l.length]);}
else switchTo(lastIn[n]);
}
function toggleScope(){
var w=WP[cur];
if(!pAlive||gHold||!w.scope||switchT<1||reloading)return;
if(scopeLock>0||gHold||gAnim>=0)return;rescopeT=0;scoped=!scoped;snd('scope');scopeNoise();selfPing(7,'scope');
}
function specList(){
var l=[],k;
for(k=0;k<bots.length;k++)if(!bots[k].dead&&!bots[k].absent&&bots[k].team===ME.team)l.push(bots[k]);
return l;
}
function specTarget(){var l=specList();if(!l.length){specB=null;return null;}if(!specB||l.indexOf(specB)<0)specB=l[0];return specB;}
function cycleSpec(d){var l=specList();if(!l.length)return;var i=l.indexOf(specB);i=i<0?0:(i+d+l.length)%l.length;specB=l[i];}
// cross-browser keyboard: browsers/layouts/IMEs that report an empty or 'Unidentified' e.code fall back to e.key; held modifiers are re-synced on every key/mouse event so keys released outside the window never stick
function KC(e){var c=e.code;if(c&&c!=='Unidentified')return c;var k=e.key||'',l=k.length===1?k.toUpperCase():k,m={' ':'Space','Spacebar':'Space','Shift':'ShiftLeft','Control':'ControlLeft','Alt':'AltLeft','Meta':'MetaLeft','Tab':'Tab','Escape':'Escape','Esc':'Escape','ArrowLeft':'ArrowLeft','Left':'ArrowLeft','ArrowRight':'ArrowRight','Right':'ArrowRight','ArrowUp':'ArrowUp','Up':'ArrowUp','ArrowDown':'ArrowDown','Down':'ArrowDown'};
if(l.length===1&&l>='A'&&l<='Z')return 'Key'+l;if(l.length===1&&l>='0'&&l<='9')return 'Digit'+l;return m[k]||m[l]||c||k;}
function syncMods(e){if(e.shiftKey===false){K.ShiftLeft=false;K.ShiftRight=false;}if(e.ctrlKey===false){K.ControlLeft=false;K.ControlRight=false;}if(e.altKey===false){K.AltLeft=false;K.AltRight=false;}}
document.addEventListener('keydown',function(e){
var kc=KC(e);syncMods(e);
if(playing&&e.ctrlKey&&kc==='KeyW'){e.preventDefault();e.stopPropagation();}
if(buyOpen){if(kc==='KeyB'){e.preventDefault();closeBuy();}return;}
if(kc==='Escape'){if(playing)showMenu();return;}
if(!playing)return;
if(kc==='KeyB'){if(!e.repeat)openBuy();return;}
K[kc]=true;if(document.pointerLockElement!==cv&&fallback){fallback=false;tryLock();}
if((e.ctrlKey||e.metaKey||/^(Key[A-Z]|Digit[0-9]|Space|Tab|Arrow(Left|Right|Up|Down)|Alt(Left|Right)|Shift(Left|Right)|Control(Left|Right))$/.test(kc))&&!(e.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)))e.preventDefault();
if(e.repeat)return;
if(kc==='Digit1')selectSlot(1);else if(kc==='Digit2')selectSlot(2);else if(kc==='Digit3')selectSlot(3);else if(kc==='KeyR')startReload();else if(kc==='KeyG')toggleGren();else if(kc==='KeyF')inspectKnife();
else if(kc==='ArrowRight'&&!pAlive)cycleSpec(1);else if(kc==='ArrowLeft'&&!pAlive)cycleSpec(-1);
if(leanToggle&&pAlive){if(kc==='KeyQ')leanTog=leanTog===-1?0:-1;else if(kc==='KeyE')leanTog=leanTog===1?0:1;}
},true);
document.addEventListener('keyup',function(e){var kc=KC(e);K[kc]=false;syncMods(e);if(kc==='MetaLeft'||kc==='MetaRight'||e.key==='Meta')K={};if(playing&&(kc==='AltLeft'||kc==='AltRight'))e.preventDefault();});
var wheelJ=false,spPrev=false,jb=0; // holding space no longer re-jumps on landing: every jump needs a fresh press
var wheelT=0,wgG=-1,wgL=0;
function wheelCycle(){var t=performance.now();if(t-wheelT<140)return;wheelT=t;if(!pAlive||gAnim>=0||busy)return;
var G=[SLOTS[1],SLOTS[2],SLOTS[3]],ng=(gType>=0&&ME.grs)?ME.grs.length:0,cg=-1,p=0,n,j,tg,lp,ga=[];
for(j=0;j<ng;j++)ga.push(j);G.push(ga);               // 4th group = grenade slots (entries are slot indexes)
if(gIdx>=ng||gIdx<0)gIdx=0;
if(gHold&&ng){cg=3;p=gIdx;}else for(j=0;j<3;j++){p=G[j].indexOf(cur);if(p>=0){cg=j;break;}}
if(cg<0){cg=0;p=0;}
n=G[cg].length;
if(wgG!==cg){wgG=cg;wgL=Math.max(0,n-1);}          // start by walking the rest of the current group
if(wgL>0&&n>1){wgL--;wheelPick(cg,G,(p-1+n)%n);return;}
for(j=1;j<=G.length;j++){tg=(cg-j+G.length)%G.length;if(!G[tg].length)continue;
if(tg===cg){if(n>1){wgL=n-2;wheelPick(cg,G,(p-1+n)%n);}return;}
lp=(tg===3)?gIdx:G[tg].indexOf(lastIn[tg+1]);if(lp<0||lp>=G[tg].length)lp=G[tg].length-1;
wgG=tg;wgL=G[tg].length-1;wheelPick(tg,G,lp);return;}
}
function wheelPick(g,G,i){
if(g===3){if(gHold){if(i!==gIdx){gIdx=i;gType=ME.grs[gIdx];ME.gren=gType;switchT=0;gReq=0;mouseDown=false;snd('gpin');}}else{gIdx=i;toggleGren();}}
else switchTo(G[g][i]);}
document.addEventListener('wheel',function(e){if(!playing)return;e.preventDefault();if(e.deltaY>0)wheelJ=true;else if(e.deltaY<0)wheelCycle();},{passive:false});
window.addEventListener('blur',function(){K={};mouseDown=false;rmbDown=false;mDX=0;mDY=0;});
window.addEventListener('focus',function(){K={};mDX=0;mDY=0;});
document.addEventListener('visibilitychange',function(){if(document.hidden){K={};mouseDown=false;}});
// mouse look: movement is summed per event and applied once per frame (high-polling mice no longer flood the game with work; look speed is identical on every browser and frame rate)
var mDX=0,mDY=0,pmx=0,pmy=0;
document.addEventListener('mousemove',function(e){
syncMods(e);
var mx=e.movementX,my=e.movementY;if(mx===undefined||my===undefined){mx=e.screenX-pmx;my=e.screenY-pmy;}pmx=e.screenX;pmy=e.screenY;
if(!playing||buyOpen)return;
if(document.pointerLockElement!==cv&&!fallback)return;
if(!isFinite(mx)||!isFinite(my)||mx>1500||mx<-1500||my>1500||my<-1500)return;
mDX+=mx;mDY+=my;
});
function applyMouse(){
if(!mDX&&!mDY)return;var dx=mDX,dy=mDY;mDX=0;mDY=0;if(!playing||buyOpen)return;
var sm=sens*Math.tan(curFov()/2)/Math.tan(36*PI/180);
yaw=wrap(yaw+dx*0.0022*sm);if(!isFinite(yaw))yaw=0;pitch-=dy*0.0022*sm;
if(pitch>1.5)pitch=1.5;if(pitch<-1.5)pitch=-1.5;
}
cv.addEventListener('mousedown',function(e){
if(!playing||buyOpen)return;e.preventDefault();
if(document.pointerLockElement!==cv){var wasFb=fallback;fallback=false;tryLock();if(!wasFb)return;}
if(!pAlive){if(e.button===0)cycleSpec(1);else if(e.button===2)cycleSpec(-1);return;}
if(e.button===0){mouseDown=true;if(phase!=='freeze')inspT=-1;if(gHold)gReq=1;}
else if(e.button===2){if(phase!=='freeze')inspT=-1;if(gHold)gReq=2;else if(WP[cur].knife){rmbDown=true;knifeAlt();}else toggleScope();}
});
var mUp=function(e){if(e.button===0){mouseDown=false;semiLatch=false;}else if(e.button===2)rmbDown=false;};
document.addEventListener('mouseup',mUp);window.addEventListener('mouseup',mUp);
document.addEventListener('contextmenu',function(e){e.preventDefault();});
function tryLock(){if(buyOpen)return;try{var r=cv.requestPointerLock({unadjustedMovement:true});if(r&&r.catch)r.catch(function(){try{var r2=cv.requestPointerLock();if(r2&&r2.catch)r2.catch(function(){fallback=true;});}catch(e2){fallback=true;}});}catch(e){try{var r3=cv.requestPointerLock();if(r3&&r3.catch)r3.catch(function(){fallback=true;});}catch(e3){fallback=true;}}}
function lockKeys(){
try{
if(navigator.keyboard&&navigator.keyboard.lock){
var r=navigator.keyboard.lock(['KeyW','KeyA','KeyS','KeyD','KeyE','KeyQ','Digit4','KeyR','KeyC','ControlLeft','ControlRight','ShiftLeft','ShiftRight','Tab','Digit1','Digit2','Digit3']);
if(r&&r.catch)r.catch(function(){});
}
}catch(e){}
}
function unlockKeys(){try{if(navigator.keyboard&&navigator.keyboard.unlock)navigator.keyboard.unlock();}catch(e){}}
function guardUnload(e){e.preventDefault();e.returnValue='';return '';}
document.addEventListener('pointerlockchange',function(){if(document.pointerLockElement===cv){if(buyOpen){document.exitPointerLock();return;}fallback=false;}else if(playing&&!buyOpen)showMenu();});
document.addEventListener('pointerlockerror',function(){fallback=true;});
document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&playing&&fsEntered)showMenu();});
var mpPhT=0;
function menuPhys(){
var n=performance.now(),dt=Math.min(0.1,Math.max(0,(n-mpPhT)/1000));mpPhT=n;
if(!MP||playing||!pAlive)return;
pvx=0;pvz=0;pSpd=0;pSil=false;pWalk=false;pCr=false;
if(!onGround){jz+=vz*dt;vz-=14*dt;var fy0=topAtB(px,pz,0.3,jz);if(vz<=0&&jz<=fy0){jz=fy0;vz=0;onGround=true;}}
}
function startGame(){
mpPhT=performance.now();ambFade(true);smk.length=0;smkReq=false;
playing=true;menu.style.display='none';resultEl.style.display='none';K={};mouseDown=false;semiLatch=false;
setPanel.style.display='none';mainPanel.style.display='flex';cv.style.cursor='none';last=performance.now();
window.addEventListener('beforeunload',guardUnload);
var el=document.documentElement,p=null;
try{p=el.requestFullscreen?el.requestFullscreen():null;}catch(e){p=null;}
if(p&&p.then){p.then(function(){fsEntered=true;lockKeys();tryLock();},function(){tryLock();});}
else tryLock();
}
function showMenu(){
ambFade(false);smk.length=0;smkReq=false;
mpPhT=performance.now();
playing=false;busy=false;pProg=0;K={};mouseDown=false;scoped=false;fsEntered=false;
window.removeEventListener('beforeunload',guardUnload);
unlockKeys();
try{if(document.pointerLockElement)document.exitPointerLock();}catch(e){}
try{if(document.fullscreenElement&&document.exitFullscreen){var r=document.exitFullscreen();if(r&&r.catch)r.catch(function(){});}}catch(e){}
cv.style.cursor='default';menu.style.display='flex';setPanel.style.display='none';namePanel.style.display='none';sidePanel.style.display='none';modePanel.style.display='none';lobbyPanel.style.display='none';mainPanel.style.display='flex';document.getElementById('confirmPanel').style.display='none';document.getElementById('leaveBtn').style.display=inMatch?'':'none';
}
function leaveMatch(){var was=MP;if(was)mpReset();inMatch=false;showMenu();newMatch();}
document.getElementById('leaveBtn').onclick=function(){mainPanel.style.display='none';document.getElementById('confirmPanel').style.display='flex';};
document.getElementById('leaveNo').onclick=function(){document.getElementById('confirmPanel').style.display='none';mainPanel.style.display='flex';};
document.getElementById('leaveYes').onclick=function(){leaveMatch();};
function update(dt){
var w=WP[cur];
sinceShot+=dt;if(cd>0)cd-=dt;if(flash>0)flash-=dt;if(hit>0)hit-=dt;if(dmgT>0)dmgT-=dt;shk*=Math.exp(-dt*12);if(scopeLock>0)scopeLock-=dt;if(rescopeT>0){rescopeT-=dt;if(rescopeT<=0&&WP[cur].scope&&!scoped&&!reloading&&!gHold&&gAnim<0&&switchT>=1&&pAlive)scoped=true;}
for(var f=0;f<feed.length;f++)feed[f].t-=dt;
while(feed.length&&feed[0].t<=0)feed.shift();
kick*=Math.exp(-dt*16);
if(switchT<1)switchT=Math.min(1,switchT+dt/(WP[cur].knife?0.45:0.34));
updGren(dt);
if(swingT<1)swingT=Math.min(1,swingT+dt/(swingK?0.55:0.4));
if(inspT>=0){if(!WP[cur].knife||gHold||!pAlive||switchT<1||swingT<1||stabT>0||(phase!=='live'&&phase!=='end'&&phase!=='freeze'))inspT=-1;else{inspT+=dt/2.6;if(inspT>=1)inspT=-1;}}
if(gHold||gAnim>=0){scoped=false;rescopeT=0;scopeA=0;}
scopeA+=((scoped?1:0)-scopeA)*Math.min(1,dt*14);
if(!scoped&&scopeA<0.01)scopeA=0;
var lm=lmAt(px,pz);vmS+=(lm[0]-vmS)*Math.min(1,dt*6);vmA+=(lm[1]-vmA)*Math.min(1,dt*6);
if(!pAlive){busy=false;scoped=false;pNoise=0;pSil=false;pWalk=false;pSpd=0;leanA=0;pvx=0;pvz=0;return;}
if(stabT>0){stabT-=dt;if(stabT<=0)doStab();}
if(boltT>=0){boltT+=dt;if(boltE<1&&boltT>=0.38*boltD){boltE=1;noise(px,pz,12,ME);selfPing(12,'reload');}if(boltE<2&&boltT>=0.66*boltD){boltE=2;noise(px,pz,12,ME);selfPing(12,'reload');}if(boltT>=boltD||!pAlive||reloading||gHold)boltT=-1;}
if(reloading){reloadT+=dt;var rlc=RLCLS[w.k],rle=RLEV[rlc],rlu=reloadT/w.rl;if(rle)while(rlEvI<rle.length&&rlu>=rle[rlEvI][0]){noise(px,pz,rle[rlEvI][1],ME);selfPing(rle[rlEvI][1],'reload');rlEvI++;}
if(rlc==='shot'&&!rlEj&&rlu>=RLK.shot.eject){rlEj=true;shellMe(w);shellMe(w);}
if(reloadT>=w.rl){reloading=false;var nd=w.mag-w.ammo,tk=Math.min(nd,w.res);w.ammo+=tk;w.res-=tk;}}
if(sinceShot>Math.min(w.dl||0.1,0.14)+0.06){
var dk=Math.exp(-(w.k===5?5:3.4)*dt);punchP*=dk;punchY*=dk;
if(Math.abs(punchP)<0.0004)punchP=0;if(Math.abs(punchY)<0.0004)punchY=0;
}
busy=false;
var ie=!!K.Digit4&&onGround&&phase==='live';
if(ie){
if(ME.team===0&&bomb.state==='carried'&&bomb.carrier===ME&&zoneAt(px,pz)>=0&&onGround&&jz<0.1){
busy=true;pProg+=dt;bombTick(0,px,pz,dt);if(gt-plPing>0.75){plPing=gt;selfPing(20,'plant');}
if(pProg>=PLANT_T){pProg=0;busy=false;plantBomb(ME);}
}else if(ME.team===1&&bomb.state==='planted'&&Math.hypot(px-bomb.x,pz-bomb.z)<2.4&&defOk(ME)&&!(MP&&bomb.defusing&&bomb.dby&&bomb.dby!==myId)){
busy=true;if(gt-plPing>0.75){plPing=gt;selfPing(22,'plant');}defSet(ME);bomb.dflag=true;bomb.dkit=!!ME.kit;pProg=0;
}else pProg=0;
}else pProg=0;
var mx=0,my=0;
if(K.KeyW)my+=1;if(K.KeyS)my-=1;if(K.KeyD)mx+=1;if(K.KeyA)mx-=1;
var crouch=!!(K.ControlLeft||K.ControlRight||K.KeyC),walkK=!!(K.ShiftLeft||K.ShiftRight)&&!crouch,quiet=crouch||walkK;
var spd=(crouch?1.77:(walkK?2.901952:4.938))*((gHold||gAnim>=0)?knifeMv():w.mv)*(scoped?(0.98*0.9775*0.975*0.965*0.945*0.8975*0.975*0.905*0.95/0.9801/0.9875/0.9925/0.9975/0.9975/0.97/0.99/0.99):1)*(crouch&&w.k===5&&!(gHold||gAnim>=0)?(scoped?1.10/0.95*1.10:1.035/0.99*1.085):1)*0.935,moving=false,len=Math.sqrt(mx*mx+my*my);
pNoise=0;
var can=!busy&&phase!=='freeze',wx=0,wz=0;
if(len>0&&can){mx/=len;my/=len;var fx=Math.sin(yaw),fz=-Math.cos(yaw),rx=Math.cos(yaw),rz=Math.sin(yaw);wx=fx*my+rx*mx;wz=fz*my+rz*mx;}
var sp0=Math.sqrt(pvx*pvx+pvz*pvz);
if(onGround){
var fk=((len>0&&can)&&(pvx*wx+pvz*wz)>0)?5.2:6.24;if(sp0>0.001){var ns=Math.max(0,sp0-Math.max(sp0,1.3)*fk*dt);pvx*=ns/sp0;pvz*=ns/sp0;}
if(len>0&&can){var cv=pvx*wx+pvz*wz,ad=spd-cv;if(ad>0){var ac=Math.min(ad,Math.max(5.5*spd,13.5)*dt);pvx+=wx*ac;pvz+=wz*ac;}}
if(walkK||scoped){var sq=Math.sqrt(pvx*pvx+pvz*pvz);if(sq>spd){pvx*=spd/sq;pvz*=spd/sq;}}
}else if(len>0&&can){
var cv2=pvx*wx+pvz*wz,ad2=0.6-cv2;if(ad2>0){var ac2=Math.min(ad2,4.33755*spd*dt);pvx+=wx*ac2;pvz+=wz*ac2;}
}
var sp2=Math.sqrt(pvx*pvx+pvz*pvz);if(sp2>7){pvx*=7/sp2;pvz*=7/sp2;}
var ox0=px,oz0=pz;tryMove(pvx*dt,pvz*dt);bodyPush(dt);
if(Math.abs(px-ox0)<Math.abs(pvx*dt)*0.5)pvx=0;
if(Math.abs(pz-oz0)<Math.abs(pvz*dt)*0.5)pvz=0;
var sp1=Math.sqrt(pvx*pvx+pvz*pvz);pSpd=sp1;pCr=crouch;pWalk=walkK;pSil=quiet;
if(onGround&&sp1>0.6){moving=true;bobT+=dt*sp1*2.2;stAcc+=dt*sp1;if(stAcc>2.0){stAcc=0;if(!quiet){snd('step',null,0.72);selfPing(15.4,'step');}}if(!quiet&&sp1>2.2)pNoise=15.4;}
var lt=leanToggle?leanTog:((K.KeyE?1:0)-(K.KeyQ?1:0));
if(lt&&!busy){var lrx=Math.cos(yaw),lrz=Math.sin(yaw);if(blkP(px+lrx*lt*0.6,pz+lrz*lt*0.6,0.1,jz))lt*=0.3;}else lt=0;
leanA+=(lt-leanA)*Math.min(1,dt*10);
bobAmp+=((moving?(walkK?0.8:1):0)-bobAmp)*Math.min(1,dt*8);
eyeH+=((crouch?1.15:1.62)-eyeH)*Math.min(1,dt*12);
if(K.Space&&!spPrev)jb=0.14;spPrev=!!K.Space;if(jb>0)jb-=dt;if((jb>0||wheelJ)&&onGround&&phase!=='freeze'&&!busy){vz=5;onGround=false;jb=0;snd('jump');selfPing(12.6,'jump');}wheelJ=false;
var fy=topAtB(px,pz,0.3,jz);
if(onGround){if(jz<fy-0.001)jz=Math.min(fy,jz+14*dt);else if(jz>fy+0.02){if(jz-fy<=0.52)jz=Math.max(fy,jz-14*dt);else{onGround=false;vz=0;}}}
else{if(vz>0){var ce=ceilAt(px,pz,0.3,jz);if(ce<1e8&&jz+vz*dt+HB>ce){jz=Math.max(jz,ce-HB);vz=0;}}jz+=vz*dt;vz-=14*dt;fy=topAtB(px,pz,0.3,jz);if(vz<=0&&jz<=fy){var lv=-vz;jz=fy;vz=0;onGround=true;snd('land',null,Math.max(0.6,Math.min(1,lv/5)));selfPing(15.4*Math.max(0.6,Math.min(1,lv/5)),'land');}}
if(ONBODY&&onGround)tryMove(ONBODY[0]*3.4*dt,ONBODY[1]*3.4*dt); // slide off a head
palmPush();unstick();
if(bsLeft>0&&(!w.burst||reloading||busy||(phase!=='live'&&phase!=='end')))bsLeft=0;
if(rmbDown&&WP[cur].knife&&!mouseDown)knifeAlt();
if((mouseDown||bsLeft>0)&&switchT>=1&&cd<=0&&(phase==='live'||phase==='end')&&!busy&&!gHold){
if(rmbDown&&!w.knife)rmbDown=false;
if(w.knife){cd=w.dl;swingT=0;swingK=0;stabDmg=w.dmg;stabT=0.12;inspT=-1;snd('swing');selfPing(10,'knife');if(MP)netSend({t:'shot',wk:cur});}
else if(!reloading){if(w.burst){var bfirst=bsLeft<=0,bhad=w.ammo>0;fire();if(!bhad||w.ammo<=0)bsLeft=0;else{if(bfirst)bsLeft=w.burst-1;else bsLeft--;if(bsLeft<=0)cd=Math.max(cd,w.bcd||0.15);}}else if(w.auto||!semiLatch){semiLatch=true;fire();}}
}
}
function setLight(cam,sun,fog,nz,s0,s1){TRCAM=cam;gl.uniform3fv(U1.cam,cam);gl.uniform3fv(U1.sun,sun);gl.uniform1f(U1.fog,fog);gl.uniform1f(U1.nz,nz);gl.uniform3f(U1.tint,0,0,0);gl.uniform3f(U1.fogc,FOGC[0],FOGC[1],FOGC[2]);gl.uniform2f(U1.sh,s0,s1);}
var smk=[],smkReq=false,lastCam=null;
function smokeAdd(x,y,z,dx,dy,dz,k){
var n=k===5?4:(k===1?2:(k>=2?2:3)),i;
for(i=0;i<n;i++){
if(smk.length>=140)smk.shift();
var sp=(0.45+Math.random()*0.5)*(k===5?1.35:1),big=k===5;
smk.push({x:x+dx*0.012*i,y:y+dy*0.012*i,z:z+dz*0.012*i,vx:dx*sp+(Math.random()-0.5)*0.16,vy:dy*sp+0.14+Math.random()*0.1,vz:dz*sp+(Math.random()-0.5)*0.16,age:-i*0.03,life:(big?1.8:1.15)+Math.random()*0.45,s0:big?0.034:0.02,s1:(big?0.2:0.115)+Math.random()*0.04,a:(k===1?0.07:0.12)*(big?1.35:1),rot:Math.random()*6.283,rs:(Math.random()-0.5)*0.9});
}
}
function bSmoke(b){
var wk=(b.wk>=0&&b.wk<=10)?(b.wk|0):0;if(wk===4)return;
shellBot(b,wk);
var yw=b.yaw,sx=Math.sin(yw),sz=-Math.cos(yw);
smokeAdd(b.x+sx*BOTMZ[wk],BOTMH[wk],b.z+sz*BOTMZ[wk],sx,0.02,sz,wk);
}
function updSmoke(dt){
var i,p,dm=Math.exp(-dt*2.6),dv=Math.exp(-dt*1.2);
for(i=smk.length-1;i>=0;i--){
p=smk[i];
if(p.age<0){p.age+=dt;continue;}
p.age+=dt;
if(p.age>=p.life){smk.splice(i,1);continue;}
p.vx*=dm;p.vz*=dm;p.vy=p.vy*dv+0.2*dt;
p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.rot+=p.rs*dt;
}
}
function drawSmoke(r,u,f,e){
if(!smk.length)return;
var i,p,L=[];
for(i=0;i<smk.length;i++){p=smk[i];if(p.age<0)continue;p.d=Math.hypot(p.x-e[0],p.y-e[1],p.z-e[2]);L.push(p);}
if(!L.length)return;
L.sort(function(a,b){return b.d-a.d;});
var cull=gl.isEnabled(gl.CULL_FACE);
if(cull)gl.disable(gl.CULL_FACE);
gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);gl.depthMask(false);
gl.uniform3f(U1.tint,0,0,0);
for(i=0;i<L.length;i++){
p=L[i];
var t=p.age/p.life,s=p.s0+(p.s1-p.s0)*(1-Math.exp(-p.age*3.2));
var al=p.a*Math.pow(1-t,1.5)*Math.min(1,p.age*18)*clamp((p.d-0.2)/0.5,0,1);
if(al<0.004)continue;
var cs=Math.cos(p.rot),sn=Math.sin(p.rot);
var M=new Float32Array([(r[0]*cs+u[0]*sn)*s,(r[1]*cs+u[1]*sn)*s,(r[2]*cs+u[2]*sn)*s,0,(u[0]*cs-r[0]*sn)*s,(u[1]*cs-r[1]*sn)*s,(u[2]*cs-r[2]*sn)*s,0,-f[0],-f[1],-f[2],0,p.x,p.y,p.z,1]);
gl.uniform1f(U1.al,al);drawMesh(smokeMesh,M);
}
gl.uniform1f(U1.al,1);gl.depthMask(true);gl.disable(gl.BLEND);
if(cull)gl.enable(gl.CULL_FACE);
}
/* ===== GRENADES / SMOKE / FIRE / DEFUSE KIT ===== */
var GN=['FLASHBANG','SMOKE GRENADE','HE GRENADE','MOLOTOV'];
var kit={state:'none',holder:null,x:0,z:0,fetch:null};
var gTk=-1,gCn=0,gType=-1,gHold=false,gAnim=-1,gReq=0,gSpawned=false,gShortT=false;
var nades=[],clouds=[],fires=[],blasts=[],gpuf=[];
var flashT=0,flashDur=2.5,hurtGate=0,smokeFog=0,fireBurn=0,fireDmgT=0.5,fireSndT=0,flEl=null;
function makePuff(c){var m=[],N=14,rd=[],k;for(k=0;k<N;k++)rd.push(0.86+((k*37)%7)/7*0.28);
function disc(R,z){for(var q=0;q<N;q++){var a0=q*2*PI/N,a1=(q+1)*2*PI/N,r0=R*rd[q],r1=R*rd[(q+1)%N];V(m,[0,0,z],[0,0,1],c,1);V(m,[Math.cos(a0)*r0,Math.sin(a0)*r0,z],[0,0,1],c,1);V(m,[Math.cos(a1)*r1,Math.sin(a1)*r1,z],[0,0,1],c,1);}}
disc(1,0);disc(0.74,0.001);disc(0.46,0.002);return upload(m);}
var puffG=makePuff([0.6,0.62,0.66]),puffD=makePuff([0.27,0.27,0.29]),puffR=makePuff([0.62,0.04,0.05]);
var nadeMesh=[0,1,2,3].map(function(t){var m=[];nadeBody(m,t,0);return upload(m);});
var kitMesh=(function(){var m=[];B(m,-0.2,0,-0.13,0.2,0.13,0.13,0x2f6fb0);B(m,-0.21,0.11,-0.14,0.21,0.13,0.14,0x234f80);B(m,-0.035,0.13,-0.1,0.035,0.136,0.1,0xffffff);B(m,-0.1,0.13,-0.035,0.1,0.136,0.035,0xffffff);B(m,-0.06,0.13,0.13,0.06,0.17,0.14,0x2a2c30);return upload(m);})();
var shellMesh=(function(){var m=[];B(m,-0.5,-0.5,-1,0.5,0.5,1,0xd9a834);B(m,-0.58,-0.58,-1,0.58,0.58,-0.72,0xa87a22);return upload(m);})();
var SHELLS=[],SHK=[[0.056,0.0058],[0.045,0.0056],[0.019,0.0048],[0.019,0.0048],null,[0.069,0.0085],[0.03,0.0042],[0.07,0.0105],[0.019,0.0048],[0.045,0.0056],[0.033,0.0075]];
var selfSnd={},ringR=0,ringA=0,plPing=-9,SDUR={step:0.75,jump:0.5,land:0.5,shot:0.6,reload:1.4,knife:0.5,sw:0.4,scope:0.5,gpin:0.4,throw:0.6,plant:0.9};
// radar ring around yourself: ONE ring only, sized by the loudest sound you are making right now; it stays up while that sound continues (footsteps keep it up) and fades once everything goes quiet
function selfPing(r,key){if(!pAlive||!(r>0))return;key=key||'x';selfSnd[key]={r:r,u:gt+(SDUR[key]||0.6)};}
function ringStep(dt){var R=0,k;if(!pAlive)selfSnd={};for(k in selfSnd){if(selfSnd[k].u<=gt)delete selfSnd[k];else if(selfSnd[k].r>R)R=selfSnd[k].r;}
if(R>0){ringR+=(R-ringR)*Math.min(1,dt*(R>ringR?14:6));ringA=Math.min(0.85,ringA+dt*6);}else{ringA=Math.max(0,ringA-dt*2.4);if(ringA<=0)ringR=0;}}
function shellOut(x,y,z,yw,k,vx0,vz0){var sp=SHK[k];if(!sp)return;var rx=Math.cos(yw),rz=Math.sin(yw),fx=Math.sin(yw),fz=-Math.cos(yw),a=1.5+Math.random()*1.0,b=(Math.random()-0.3)*0.8;
if(SHELLS.length>90)SHELLS.shift();
SHELLS.push({x:x,y:y,z:z,vx:rx*a+fx*b+(vx0||0)*0.5,vy:1.5+Math.random()*0.9,vz:rz*a+fz*b+(vz0||0)*0.5,ry:Math.random()*6.28,t:Math.random()*6.28,sp:(Math.random()<0.5?-1:1)*(14+Math.random()*14),len:sp[0]*1.7,rad:sp[1]*1.7,age:0,life:2.6,rest:false});}
// delayed eject (bolt / pump guns cycle after the shot)
function shellLater(fn,k){fn();}
function shellMe(w){if(!w||w.knife)return;var k=w.k,yw=yaw;shellLater(function(){if(!pAlive)return;var cp=Math.cos(pitch),sp=Math.sin(pitch),sy=Math.sin(yw),cy=Math.cos(yw),ex=px+cy*0.5*leanA,ez=pz+sy*0.5*leanA,ey=eyeY();
shellOut(ex+sy*cp*0.5+cy*0.17-sy*sp*(-0.13),ey+sp*0.5+cp*(-0.13),ez-cy*cp*0.5+sy*0.17+cy*sp*(-0.13),yw,k,pvx,pvz);},k);}
function shellBot(b,wk){var k=wk,yw=b.yaw;if(!SHK[k])return;shellLater(function(){var sx=Math.sin(yw),sz=-Math.cos(yw);shellOut(b.x+sx*0.3+Math.cos(yw)*0.2,(BOTMH[k]||1.3)-0.05,b.z+sz*0.3+Math.sin(yw)*0.2,yw,k,0,0);},k);}
function shellStep(dt){var i,s,fy;for(i=SHELLS.length-1;i>=0;i--){s=SHELLS[i];s.age+=dt;if(s.age>=s.life){SHELLS.splice(i,1);continue;}if(s.rest)continue;
s.vy-=9.8*dt;if(nadeSolid(s.x+s.vx*dt,s.y,s.z+s.vz*dt)){s.vx*=-0.3;s.vz*=-0.3;}
s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;s.t+=s.sp*dt;fy=nadeFloor(s.x,s.z,s.y+0.15)+s.rad;
if(s.y<=fy){s.y=fy;if(s.vy<-0.9){s.vy*=-0.32;s.vx*=0.55;s.vz*=0.55;s.sp*=0.5;}else{s.rest=true;s.vx=0;s.vy=0;s.vz=0;s.t=0;}}}}
function drawShells(){var i,s,m;for(i=0;i<SHELLS.length;i++){s=SHELLS[i];if(!inSph(s.x,s.y,s.z,0.3))continue;m=Math.min(1,(s.life-s.age)/0.5);drawMesh(shellMesh,mM(mT(s.x,s.y,s.z),mM(mRY(s.ry),mM(mRX(s.t),mS(s.rad*m,s.rad*m,s.len*0.5*m)))));}}
var blindMesh=(function(){var m=[];[-1,1].forEach(function(sx){Sp(m,sx*0.045,0.155,-0.119,0.034,0.024,0.012,[1,0.72,0.62],1);Sp(m,sx*0.045,0.155,-0.126,0.027,0.018,0.012,[1,1,1],1);});return upload(m);})();
var flameMesh=(function(){var m=[],n=[0,0,1],bL=[-0.25,0,0],bR=[0.25,0,0],mL=[-0.2,0.45,0],mR=[0.2,0.45,0],tp=[0.02,1,0],cb=[1,0.72,0.2],cm=[0.9,0.3,0.04],ct=[0,0,0];
V(m,bL,n,cb,1);V(m,bR,n,cb,1);V(m,mR,n,cm,1);V(m,bL,n,cb,1);V(m,mR,n,cm,1);V(m,mL,n,cm,1);V(m,mL,n,cm,1);V(m,mR,n,cm,1);V(m,tp,n,ct,1);
return upload(m);})();
var discMesh=(function(){var m=[],n=[0,1,0],N=30,rad=[0,0.55,0.86,1],col=[[0.55,0.22,0.04],[0.6,0.2,0.03],[0.95,0.34,0.05],[0,0,0]],q,r;
for(q=0;q<N;q++){var a0=q*2*PI/N,a1=(q+1)*2*PI/N;for(r=0;r<3;r++){var r0=rad[r],r1=rad[r+1],p00=[Math.cos(a0)*r0,0,Math.sin(a0)*r0],p01=[Math.cos(a1)*r0,0,Math.sin(a1)*r0],p10=[Math.cos(a0)*r1,0,Math.sin(a0)*r1],p11=[Math.cos(a1)*r1,0,Math.sin(a1)*r1];
V(m,p00,n,col[r],1);V(m,p10,n,col[r+1],1);V(m,p11,n,col[r+1],1);V(m,p00,n,col[r],1);V(m,p11,n,col[r+1],1);V(m,p01,n,col[r],1);}}
return upload(m);})();
var padMesh=(function(){var m=[],n=[0,1,0],N=16,rad=[0,0.5,1],col=[[0.5,0.19,0.03],[0.3,0.11,0.02],[0,0,0]],q,r;
for(q=0;q<N;q++){var a0=q*2*PI/N,a1=(q+1)*2*PI/N;for(r=0;r<2;r++){var r0=rad[r],r1=rad[r+1],p00=[Math.cos(a0)*r0,0,Math.sin(a0)*r0],p01=[Math.cos(a1)*r0,0,Math.sin(a1)*r0],p10=[Math.cos(a0)*r1,0,Math.sin(a0)*r1],p11=[Math.cos(a1)*r1,0,Math.sin(a1)*r1];
V(m,p00,n,col[r],1);V(m,p10,n,col[r+1],1);V(m,p11,n,col[r+1],1);V(m,p00,n,col[r],1);V(m,p11,n,col[r+1],1);V(m,p01,n,col[r],1);}}
return upload(m);})();
var ballMesh=(function(){var m=[];Sp(m,0,0,0,1,1,1,[1,0.62,0.2],1);return upload(m);})();
var ballW=(function(){var m=[];Sp(m,0,0,0,1,1,1,[1,1,1],1);return upload(m);})();
function nadeVol(x,z,range){return Math.pow(clamp(1-Math.hypot(x-vX,z-vZ)/range,0,1),1.3);}
function nadeSnd(type,x,z,range){var v=nadeVol(x,z,range);if(v<0.02)return;curPan=clamp(Math.sin(Math.atan2(x-vX,-(z-vZ))-vYaw),-1,1);snd(type,null,v);curPan=0;}
// exact wall-top boxes (battlements, cornice, trim): solid for grenades, with their tops as landing surfaces
function wbSolid(x,y,z){if(y<WH-0.8||y>WH+1.0)return false;var cx=Math.floor(x/CS),cz=Math.floor(z/CS),A=WB.a,i,b,L;if(cx<0||cz<0||cx>=N||cz>=N)return false;L=WB.c[cz*N+cx];if(!L)return false;for(i=0;i<L.length;i++){b=L[i]*6;if(x>=A[b]&&x<=A[b+3]&&y>=A[b+1]&&y<=A[b+4]&&z>=A[b+2]&&z<=A[b+5])return true;}return false;}
function wbTop(x,z,y){if(y<WH-0.8)return 0;var cx=Math.floor(x/CS),cz=Math.floor(z/CS),A=WB.a,i,b,L,m=0;if(cx<0||cz<0||cx>=N||cz>=N)return 0;L=WB.c[cz*N+cx];if(!L)return 0;for(i=0;i<L.length;i++){b=L[i]*6;if(x>=A[b]&&x<=A[b+3]&&z>=A[b+2]&&z<=A[b+5]&&y>=A[b+4]-0.12&&A[b+4]>m)m=A[b+4];}return m;}
function nadeSolid(x,y,z){if(x<0||z<0||x>=N*CS||z>=N*CS)return true;if(dHit(x,z,0.02,y,1))return true;if(wbSolid(x,y,z))return true;var g=gAt(x,z),fh=hAt(x,z);if(g===1)return y<WH;if(g>1)return y<fh+cellTop(g);if(fh>0&&y<fh)return true;if(pilHit(x,z,0.1))return y<WH;var ru=roofUnder(x,z);if(ru<1e8&&y>=ru&&y<=RH+ROOFT)return true;return awnSolid(x,y,z);}
function awnSolid(x,y,z){var i,a,s;for(i=0;i<AWL.length;i++){a=AWL[i];if(awnIn(a,x,z)){s=awnH(a,x,z);if(y<=s&&y>=s-ATH)return true;}}return false;}
function nadeFloor(x,z,y){var g=gAt(x,z),fl=0,t,ru,at,fh=hAt(x,z);if(g>1){t=fh+cellTop(g);if(y>=t-0.12)fl=t;}else if(g===0&&fh>0&&y>=fh-0.12)fl=fh;
// wall tops and pillar tops are solid ground too: grenades land and bounce on them instead of sinking through
if(g===1&&y>=WH-0.12)fl=WH;if(g!==1&&y>=WH-0.12&&pilHit(x,z,0.1))fl=Math.max(fl,WH);
if(g!==1){ru=roofUnder(x,z);if(ru<1e8&&y>=RH+ROOFT-0.12)fl=Math.max(fl,RH+ROOFT);at=awnTopPt(x,z);if(at>0&&y>=at-0.12&&at>fl)fl=at;}
at=wbTop(x,z,y);if(at>fl)fl=at;
return fl;}
function nadeStep(n,h){
var hit=0,nx=n.x+n.vx*h,nz2,ny,fl,sp;
if(nadeSolid(nx,n.y,n.z)){sp=Math.abs(n.vx);n.vx=-n.vx*0.45;n.vz*=0.9;n.vy*=0.9;if(sp>hit)hit=sp;}else n.x=nx;
nz2=n.z+n.vz*h;
if(nadeSolid(n.x,n.y,nz2)){sp=Math.abs(n.vz);n.vz=-n.vz*0.45;n.vx*=0.9;n.vy*=0.9;if(sp>hit)hit=sp;}else n.z=nz2;
n.vy-=15*h;ny=n.y+n.vy*h;fl=nadeFloor(n.x,n.z,n.y);
if(ny<=fl+0.04){
if(n.t>0.04)n.gnd=true;
if(n.vy<-1.2){if(-n.vy>hit)hit=-n.vy;n.vy=-n.vy*0.45;n.vx*=0.72;n.vz*=0.72;}else n.vy=0;
n.y=fl+0.04;
if(n.vy===0){var fr=Math.exp(-3.6*h);n.vx*=fr;n.vz*=fr;}
}else if(n.vy>0&&nadeSolid(n.x,ny+0.04,n.z)){n.vy=-n.vy*0.3;}
else n.y=ny;
return hit;
}
function nadeFuse(type,short){var f=short?1.5:2.5;if(type===2)f-=short?0.15:0.9;else if(type===0)f-=short?0.35:1;return f;}
function nadeThrow(type,x,y,z,vx,vy,vz,fuse,own,loc){
if(nades.length>=24)nades.shift();
nades.push({k:type,x:x,y:y,z:z,vx:vx,vy:vy,vz:vz,t:0,fuse:fuse,own:own,loc:loc,rx:Math.random()*6.28,rz:0,bs:0});
if(!MP&&own!==ME)nadeSnd('gthrow',x,z,90);
}
function throwNade(short){
var cp=Math.cos(pitch),sp=Math.sin(pitch),ap=Math.min(1.45,pitch+(short?0.3:0.16)),ca=Math.cos(ap),sa=Math.sin(ap);
var f=[Math.sin(yaw)*cp,sp,-Math.cos(yaw)*cp],d=[Math.sin(yaw)*ca,sa,-Math.cos(yaw)*ca],r=[Math.cos(yaw),0,Math.sin(yaw)];
var lx=px+r[0]*0.5*leanA,lz=pz+r[2]*0.5*leanA,ly=eyeY()-Math.abs(leanA)*0.06;
var x=lx+f[0]*0.45+r[0]*0.12,y=ly-0.14+f[1]*0.45,z=lz+f[2]*0.45+r[2]*0.12;
if(nadeSolid(x,y,z)){x=lx;y=ly-0.1;z=lz;if(nadeSolid(x,y,z)){x=px;y=eyeY()-0.1;z=pz;}}
var tk=short?(onGround?1.05:1.1):(onGround?1.15:1.3),spd=(short?6.97:21.01)*Math.sqrt(tk),vx=d[0]*spd+pvx*0.7,vy=d[1]*spd+(onGround?0:vz*0.5),vz2=d[2]*spd+pvz*0.7,fu=nadeFuse(gType,short);
nadeThrow(gType,x,y,z,vx,vy,vz2,fu,ME,true);
if(MP)netSend({t:'gren',k:gType,x:+x.toFixed(2),y:+y.toFixed(2),z:+z.toFixed(2),vx:+vx.toFixed(2),vy:+vy.toFixed(2),vz:+vz2.toFixed(2),f:short?1:0});
snd('gthrow',null,1);selfPing(9,'throw');noise(px,pz,9,ME);
}
function toggleGren(){
if(!pAlive||!ME.grs||!ME.grs.length||gAnim>=0||busy)return;
var n=ME.grs.length;if(gIdx>=n||gIdx<0)gIdx=0;
if(gHold){if(n>1){gIdx=(gIdx+1)%n;gType=ME.grs[gIdx];ME.gren=gType;switchT=0;gReq=0;mouseDown=false;snd('gpin');return;}return;}
gType=ME.grs[gIdx];ME.gren=gType;gHold=true;reloading=false;scoped=false;scopeA=0;rescopeT=0;bsLeft=0;mouseDown=false;switchT=0;gReq=0;snd('gpin');
}
function updGren(dt){
buyTick();
if(gReq){if(gHold&&gAnim<0&&switchT>=1&&(phase==='live'||phase==='end')&&!busy&&pAlive){gShortT=(gReq===2);gAnim=0;gSpawned=false;mouseDown=false;snd('gpin');selfPing(5,'gpin');}gReq=0;}
if(gAnim>=0){gAnim+=dt;
if(!gSpawned&&gAnim>=0.16){gSpawned=true;gTk=gType;gCn=ME.grs.filter(function(q){return q===gTk;}).length;throwNade(gShortT);}
if(gAnim>=0.5){gAnim=-1;gHold=false;var gk=ME.grs.indexOf(gTk);if(gSpawned&&gk>=0&&ME.grs.filter(function(q){return q===gTk;}).length>=gCn)ME.grs.splice(gk,1);gIdx=0;gType=ME.grs.length?ME.grs[0]:-1;ME.gren=gType;switchT=0;cd=0.25;mouseDown=false;snd('switch',WP[cur]);}}
}
function cloudR(c){return c.R*(1-Math.exp(-c.age*4.2));}
function cloudA(c){return Math.min(1,c.age*4)*Math.min(1,Math.max(0,(c.life-c.age)/2.2));}
// true when the point is inside a live smoke cloud (used to snuff out molotovs thrown onto smoke)
function inSmokeAt(x,y,z){for(var i=0;i<clouds.length;i++){var c=clouds[i];if(cloudA(c)<0.3)continue;var R=cloudR(c)*0.92;if(R<0.5)continue;if(Math.hypot(x-c.x,z-c.z)<R&&y>=c.by-0.5&&y<=c.by+3.8)return true;}return false;}
function segSmoke(x0,y0,z0,x1,y1,z1){
for(var i=0;i<clouds.length;i++){var c=clouds[i];if(cloudA(c)<0.3)continue;var R=cloudR(c)*0.92;if(R<0.5)continue;
var dx=x1-x0,dz=z1-z0,fx=x0-c.x,fz=z0-c.z,a=dx*dx+dz*dz,b=2*(fx*dx+fz*dz),cq=fx*fx+fz*fz-R*R,ta,tb;
if(a<1e-8){if(cq>0)continue;ta=0;tb=1;}
else{var ds=b*b-4*a*cq;if(ds<0)continue;var sq=Math.sqrt(ds);ta=(-b-sq)/(2*a);tb=(-b+sq)/(2*a);if(tb<0||ta>1)continue;ta=Math.max(ta,0);tb=Math.min(tb,1);if(ta>tb)continue;}
var ya=y0+(y1-y0)*ta,yb=y0+(y1-y0)*tb;
if(Math.max(ya,yb)>=c.by&&Math.min(ya,yb)<=c.by+3.8)return true;}
return false;
}
function fireR(f){return f.R*Math.min(1,0.35+f.age*2.2);}
function fireGround(f){
var sp=0.7,nn=Math.ceil(f.R/sp),a,b,ox,oz,d,x,z,g,y,j,pt;
for(b=-nn;b<=nn;b++)for(a=-nn;a<=nn;a++){
ox=a*sp+((b&1)?sp*0.5:0);oz=b*sp*0.87;d=Math.hypot(ox,oz);if(d>f.R-0.1)continue;
x=f.x+ox;z=f.z+oz;g=gAt(x,z);if(g===1)continue;
if(g>1&&hAt(x,z)+cellTop(g)>f.y+0.25)continue;y=nadeFloor(x,z,f.y+0.05);if(y>f.y+0.25)continue;if(f.y>2.4&&y<f.y-0.8)continue;
if(d>0.01&&!los(f.x,f.z,x,z,f.y+0.45,y+0.45))continue;
f.pts.push({ox:ox,oz:oz,y:y,d:d});
}
if(!f.pts.length)f.pts.push({ox:0,oz:0,y:f.y,d:0});
for(j=0;j<44;j++)f.fl.push({pi:(Math.random()*f.pts.length)|0,jx:(Math.random()-0.5)*0.5,jz:(Math.random()-0.5)*0.5,h:0.7+Math.random()*0.7,w:0.6+Math.random()*0.5,ph:Math.random()*6.28});
}
function fireCovers(f,x,z,feet,pad){
var R=fireR(f),j,pt;if(!f.pts||!f.pts.length)return false;
if(Math.hypot(x-f.x,z-f.z)>R+0.8+pad)return false;
for(j=0;j<f.pts.length;j++){pt=f.pts[j];if(pt.d>R)continue;
if(Math.hypot(x-(f.x+pt.ox),z-(f.z+pt.oz))<0.62+pad&&(feet===null||(feet<=pt.y+1.0&&feet>=pt.y-1.3)))return true;}
return false;
}
function fireAt(x,z,pad){for(var i=0;i<fires.length;i++){var f=fires[i];if(f.age>=f.life)continue;if(fireCovers(f,x,z,null,pad))return f;}return null;}
function puffBurst(x,y,z,n,m,spd,s0,s1,a,life){for(var i=0;i<n;i++){var an=Math.random()*6.2832,el=(Math.random()-0.3)*1.2,sp=spd*(0.4+Math.random()*0.6);
if(gpuf.length>160)gpuf.shift();
gpuf.push({x:x,y:y,z:z,vx:Math.cos(an)*Math.cos(el)*sp,vy:Math.sin(el)*sp+0.6,vz:Math.sin(an)*Math.cos(el)*sp,age:0,life:life*(0.7+Math.random()*0.5),s0:s0,s1:s1*(0.8+Math.random()*0.4),a:a,rot:Math.random()*6.28,rs:(Math.random()-0.5)*0.8,m:m});}}
function applyNadeDmg(e,dm,n,wi){
if(!n.loc||isDead(e)||phase==='end')return;
var own=n.own;
if(e===own){if(MP)netSend({t:'sd',dmg:dm});else damage(ME,dm,ME);return;}
if(!own)return;
// HE and molotov also hurt teammates, for 5% less than they hurt enemies (molotov ticks are whole points, so the 5% is carried over between ticks)
if(e.team===own.team){if(wi===9){e.ffa=(e.ffa||0)+dm*0.95;dm=Math.floor(e.ffa);e.ffa-=dm;if(dm<1)return;}else dm=Math.round(dm*0.95*10)/10;}
if(MP){if(e.remote)netSend({t:'hit',id:e.nid,dmg:dm,h:0,w:wi+3});}else damage(e,dm,own);
}
function flashAffect(e,n){
var ex0=ex(e),ez0=ez(e),ey0=(e===ME?eyeY():(e.cr?1.15:1.55)+(e.jy||0)),dx=n.x-ex0,dy=n.y-ey0,dz=n.z-ez0,d=Math.sqrt(dx*dx+dy*dy+dz*dz);
if(d<0.05)return 1;
// judged from the GRENADE's side: if it has a clear line of sight to the player model (head or chest) he is blinded,
// no matter where he is looking, how far away he is, or whether a smoke cloud is in between
var gy=[Math.max(n.y,0.3),n.y+0.5,n.y+1],ty=[ey0,ey0-0.45],a,c,o,hd=Math.sqrt(dx*dx+dz*dz)||1,gox=[n.x,n.x+dx/hd*0.35],goz=[n.z,n.z+dz/hd*0.35];
for(o=0;o<2;o++)for(a=0;a<gy.length;a++)for(c=0;c<ty.length;c++){if(los(gox[o],goz[o],ex0,ez0,gy[a],ty[c],false))return 1;}
return 0;
}
function nadeBoom(n){
var fy=nadeFloor(n.x,n.z,n.y),k;
if(n.k===0){
blasts.push({x:n.x,y:n.y+0.1,z:n.z,age:0,life:0.3,smax:1.1,w:1});
nadeSnd('flashbang',n.x,n.z,140);
var ffm=(pAlive&&playing)?flashAffect(ME,n):0;if(ffm>0){flashDur=Math.max(flashT,2.5*ffm);flashT=flashDur;flashAudio(0.9*ffm);}
bots.forEach(function(b){if(b.dead||b.absent)return;var fb=flashAffect(b,n);if(fb>0)b.blind=Math.max(b.blind||0,2.5*fb);});
}else if(n.k===1){
if(clouds.length>=6)clouds.shift();
var c={x:n.x,z:n.z,by:fy,age:0,life:13.5,R:4.158,pf:[]},i;
for(i=0;i<40;i++){var a=Math.random()*6.2832,dr=Math.sqrt(Math.random())*0.82;c.pf.push({a:a,r:dr,y:0.4+Math.random()*2.9*(1-dr*0.35),s:1.4+Math.random()*1.1,rot:Math.random()*6.28,rs:(Math.random()-0.5)*0.3,ph:Math.random()*6.28});}
clouds.push(c);puffBurst(n.x,n.y+0.3,n.z,10,0,3.2,0.5,1.6,0.35,1.2);
nadeSnd('smokepop',n.x,n.z,110);
}else if(n.k===2){
blasts.push({x:n.x,y:n.y+0.3,z:n.z,age:0,life:0.55,smax:3.1,w:0});
puffBurst(n.x,n.y+0.3,n.z,14,1,5.4,0.8,2.6,0.5,1.7);
nadeSnd('heboom',n.x,n.z,180);
var dd=Math.hypot(vX-n.x,vZ-n.z);shk=Math.max(shk,0.022*clamp(1-dd/22,0,1));
if(n.loc){[ME].concat(bots).forEach(function(e){
if(isDead(e)||e.absent)return;
var ex0=ex(e),ez0=ez(e),ey0=(e===ME?eyeY()-0.5:(e.cr?0.7:1.0)+(e.jy||0)),d=Math.sqrt(Math.pow(ex0-n.x,2)+Math.pow(ez0-n.z,2)+Math.pow((ey0-n.y)*0.7,2));
if(d>=9)return;if(!los(n.x,n.z,ex0,ez0,Math.max(n.y,0.25),ey0))return;
applyNadeDmg(e,Math.max(1,Math.round(72.71*(1-d/9))),n,8);});}
}else if(inSmokeAt(n.x,n.y,n.z)){
// molotov landed in smoke: it fizzles out - no fire, no fireball, no explosion sound
puffBurst(n.x,n.y+0.2,n.z,4,0,1.2,0.3,0.9,0.25,0.8);
nadeSnd('molofizz',n.x,n.z,70);
}else if(!n.gnd){
blasts.push({x:n.x,y:n.y+0.3,z:n.z,age:0,life:0.55,smax:3.1,w:0});
puffBurst(n.x,n.y+0.3,n.z,14,1,5.4,0.8,2.6,0.5,1.7);
nadeSnd('molotov',n.x,n.z,110);
var dd2=Math.hypot(vX-n.x,vZ-n.z);shk=Math.max(shk,0.022*clamp(1-dd2/22,0,1));
}else{
if(fires.length>=6)fires.shift();
var f={x:n.x,z:n.z,y:fy,age:0,life:6,R:5.3746875,own:n.own,loc:n.loc,fl:[],pts:[]};
fireGround(f);
fires.push(f);fireDmgT=Math.min(fireDmgT,0.1);
blasts.push({x:n.x,y:fy+0.3,z:n.z,age:0,life:0.35,smax:1.9,w:0});
nadeSnd('molotov',n.x,n.z,110);
}
}
`;
