export const part2c = String
  .raw`function byTok(tok){var i;if(!tok)return null;for(i=0;i<P.length;i++)if(P[i].tok===tok)return P[i];return null;}
// what a (re)joining player needs to catch up with the match
function welcome(p,lastRound){
out.rel(p,lobbyMsg());
if(g.ph!=='lobby'&&g.round&&(!lastRound||lastRound!==g.round.n))out.rel(p,g.round);
p.ek='';ecoDirty=true;
flushEco();
}
// ---------- actions (each one is validated here; the clients only ever *ask*) ----------
function input(p,s,now){
p.seen=now;
p.wk=ci(s.wk,0,10);
if(!p.al)return;
var ets=num(s.ts,now);
if(p.at&&!(ets>=p.ts||p.ts-ets>10000))return;
var sx=num(s.x,0),sz=num(s.z,0);
if(p.lock>now&&Math.hypot(sx-p.x,sz-p.z)>5)return;
p.x=Math.max(0,Math.min(N*CS,sx));p.z=Math.max(0,Math.min(N*CS,sz));p.y=Math.max(-1,Math.min(12,num(s.y,0)));
p.yaw=num(s.yaw,0);p.pitch=num(s.pitch,0);
p.mv=s.mv===2?2:(s.mv?1:0);p.pl=s.pl?1:0;p.df=s.df?1:0;p.cr=s.cr?1:0;
p.ln=Math.max(-1,Math.min(1,num(s.ln,0)));
p.qx=cl(s.qx,-30,30);p.qz=cl(s.qz,-30,30);p.qy=cl(s.qy,-30,30);
p.ts=ets;p.at=now;
}
function hit(p,hits){
var now=Date.now(),ack=[],i,h,wi,head,v,dmg,cap,changed=false;
if(g.ph!=='live'||!Array.isArray(hits))return;
var grace=GRACE_MS+Math.min(400,p.rtt||0);
if(!p.al&&now-p.deadAt>=grace)return;
p.hitTok=Math.min(120,p.hitTok+(now-p.hitAt)/1000*80);p.hitAt=now;
for(i=0;i<hits.length&&i<24;i++){
h=hits[i];if(!Array.isArray(h))continue;
if(p.hitTok<1)break;p.hitTok--;
wi=ci(h[3],0,12);head=h[2]?1:0;
v=byId[ci(h[0],0,1<<30)];
if(!v||v===p||!v.al||v.hp<=0)continue;
if(!(v.team!==p.team||wi>=11))continue;
if(wi<11&&wi!==KNIFE&&p.e.pri.indexOf(wi)<0&&p.e.sec!==wi)continue;
if(wi===KNIFE&&Math.hypot(p.x-v.x,p.z-v.z)>9)continue;
cap=head?HEAD[wi]:BODY[wi];
dmg=Math.max(1,Math.min(cap,num(h[1],1)))*(v.e.kev?1:1.02);
v.hp-=dmg;v.lh=p.id;v.lhh=head;v.lw=wi;v.hb[p.id]=1;changed=true;
ack.push([v.id,Math.max(0,Math.round(v.hp))]);
}
if(ack.length)out.rel(p,{t:'ha',a:ack});
if(changed){tick();}
}
function selfDmg(p,dmg){
if(g.ph!=='live'||!p.al||p.hp<=0)return;
p.hp-=Math.max(0,Math.min(80,num(dmg,0)));p.lh=p.id;p.lhh=0;
tick();
}
function plant(p){
var b=g.b;
if(g.ph!=='live'||!p.al||p.team!==0||b.s!=='carried'||b.c!==p.id)return;
var si=-1,bd=1e9,i,d;
for(i=0;i<SITE.length;i++){d=Math.hypot(p.x-SITE[i].x,p.z-SITE[i].z);if(d<bd){bd=d;si=i;}}
if(bd>5.8||p.y>0.25)return;
b.s='planted';b.y=0;b.x=p.x;b.z=p.z;b.si=si;b.tm=BOMB_T;b.dp=0;b.df=0;b.dby=0;b.dk=0;b.c=0;
p.e.mo=Math.min(9000,p.e.mo+300);ecoDirty=true;
emit({t:'planted',site:si});
tick();
}
function pick(p){
var b=g.b,k=g.kit;
if(g.ph!=='live'||!p.al)return;
if(b.s==='dropped'&&p.team===0&&Math.hypot(p.x-b.x,p.z-b.z)<=2.6&&Math.abs((Number(p.y)||0)-(b.y||0))<=1.6){b.s='carried';b.c=p.id;ecoDirty=true;}
if(k&&k.s==='dropped'&&p.team===1&&Math.hypot(p.x-k.x,p.z-k.z)<=2.6&&Math.abs((Number(p.y)||0)-(k.y||0))<=1.6){k.s='carried';k.c=p.id;ecoDirty=true;}
}
function dfc(p){if(g.ph==='live'&&g.b.s==='planted')tick(p.id);}
function buy(p,id){
id=String(id||'').slice(0,8);
if(!BUYS[id]||g.ph!=='freeze'||!p.al)return;
if(ecoCan(p,p.e,id))return;
ecoApply(p.e,BUYS[id]);
ecoDirty=true;flushEco();
}
function balanceTeams(){var t,o,i,guard=0;if(tc(0)>0&&tc(1)>0)return;t=tc(0)===0?0:1;o=1-t;
while(tc(t)<tc(o)-1&&tc(t)<MAXT&&guard++<12){for(i=P.length-1;i>=0;i--)if(P[i].team===o){P[i].team=t;break;}}
rosterDirty=true;}
// only the lobby host (the local, non-remote player) can start; needs at least two players; one countdown at a time
function start(p){if(!p||p.remote||g.ph!=='lobby'||g.cd>=0||P.length<2)return;g.cd=LOBBY_CD;rosterDirty=true;tick();}
function team(p,t){
if(t!==0&&t!==1)return;
var open=g.ph==='lobby'&&!(g.cd>=0&&g.cd<0.7);
if(open&&p.team!==t&&tc(t)<MAXT){p.team=t;rosterDirty=true;tick();}
}
function gren(p,o){
if(g.ph!=='live'||!p.al||!o)return;
var k=ci(o.k,0,3),ix=p.e.grs.indexOf(k);
if(ix<0)return;
p.e.grs.splice(ix,1);ecoDirty=true;
emit({t:'gr',id:p.id,k:k,x:cl(o.x,0,N*CS),y:cl(o.y,-1,12),z:cl(o.z,0,N*CS),vx:cl(o.vx,-30,30),vy:cl(o.vy,-30,30),vz:cl(o.vz,-30,30),f:o.f===1?1:3});
flushEco();
}
function cosmetic(p,m){
var now=Date.now();
p.shotTok=Math.min(40,p.shotTok+(now-p.shotAt)/1000*30);p.shotAt=now;
if(p.shotTok<1)return;p.shotTok--;
out.unrel(p,m);
}
function shot(p,wk){cosmetic(p,{t:'shot',id:p.id,wk:ci(wk,0,10)});}
function scope(p){cosmetic(p,{t:'scope',id:p.id});}
function reload(p,wk){cosmetic(p,{t:'rl',id:p.id,wk:ci(wk,0,10)});}
// ---------- snapshot (the same object feeds the host's own client and the binary encoder for everyone else) ----------
function snap(){
var b=g.b,k=g.kit||{s:'none',c:0,x:0,z:0,y:0},ps=[],i,p;
for(i=0;i<P.length;i++){p=P[i];
ps.push([p.id,r3(p.x),r3(p.z),r3(p.y),r3(p.yaw),r3(p.pitch),p.wk,p.mv,Math.max(0,Math.round(p.hp*10)/10),p.al?1:0,p.k,p.d,p.a,0,p.pl,r3(p.ln),p.cr,p.ts||0,r3(p.qx),r3(p.qz),r3(p.qy)]);}
return {t:'s',ph:g.ph,pt:Math.max(0,g.pt),rt:Math.max(0,g.rt),sc:[g.sc[0],g.sc[1]],rn:g.rn,
b:{s:b.s,y:b.y||0,x:b.x,z:b.z,si:b.si,tm:Math.max(0,b.tm),dp:b.dp,c:b.c,df:b.df,dby:b.dby||0,dk:b.dk||0},
k:{s:k.s,c:k.c,x:k.x,z:k.z,y:k.y||0},p:ps};
}
var he={tick:tick,join:join,leave:leave,byTok:byTok,welcome:welcome,input:input,hit:hit,selfDmg:selfDmg,plant:plant,pick:pick,dfc:dfc,buy:buy,team:team,start:start,gren:gren,shot:shot,scope:scope,reload:reload,snap:snap,lobbyMsg:lobbyMsg,flushEco:flushEco,
get g(){return g;},get P(){return P;},get count(){return P.length;},onMatch:null,MAXP:MAXP};
return he;
}
// ===== SandStrike networking v2: WebRTC peer-to-peer, host-authoritative =====
// The lobby creator is the host: their page runs the authoritative match (heNew) and they play normally. Everybody else talks to the
// host over two WebRTC DataChannels: "r" (reliable, ordered: actions + game events) and "u" (unreliable, unordered: movement,
// snapshots, shots, pings). Val Town (HTTP + SQLite) only lists lobbies, relays the WebRTC handshake and hands out ICE servers - it
// never carries a gameplay packet. Nothing in here blocks rendering: all work is event driven or runs from a worker-driven pulse.
var NET_STUN=[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']},{urls:'stun:stun.cloudflare.com:3478'}];
var NET_ICE=null,NET_ICE_AT=0,NET_ICE_P=null;
var S=null,netW=null,netIvT=0,netErrN=0;
function mpUrl(){return location.href.split('#')[0].split('?')[0];}
function mpPost(body,tmo){
var ac=(typeof AbortController!=='undefined')?new AbortController():null,tm=0;
if(ac)tm=setTimeout(function(){try{ac.abort();}catch(e){}},tmo||8000);
return fetch(mpUrl(),{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(body),cache:'no-store',signal:ac?ac.signal:undefined}).then(function(r){
return r.text().then(function(t){clearTimeout(tm);
var j=null;try{j=JSON.parse(t);}catch(e){}
if(j===null||!r.ok){var er=new Error((j&&j.err)?String(j.err):('HTTP '+r.status));er.http=r.status;throw er;}
if(body&&body.a==='create'&&j&&j.lid)mpHostLid=j.lid;
return j;
});
},function(er){clearTimeout(tm);throw er;});
}
function netErr(w,e){if(netErrN++<20){try{console.warn('[SandStrike net] '+w+': '+String((e&&e.stack)||e));}catch(x){}}}
function netRand(){var a='',i;for(i=0;i<4;i++)a+=Math.random().toString(36).slice(2,8);return a.slice(0,24);}
function netN(v,d){return (typeof v==='number'&&isFinite(v))?v:d;}
function netIce(){
if(NET_ICE&&Date.now()-NET_ICE_AT<1200000)return Promise.resolve(NET_ICE);
if(!NET_ICE_P)NET_ICE_P=mpPost({a:'cfg'},5000).then(function(r){NET_ICE_P=null;if(r&&r.ice&&r.ice.length){NET_ICE=r.ice;NET_ICE_AT=Date.now();}return NET_ICE||NET_STUN;},function(){NET_ICE_P=null;return NET_ICE||NET_STUN;});
return NET_ICE_P;
}
// ---------- binary codecs (little endian). 1 input, 2 snapshot, 4 shot, 5 scope, 7 ping, 8 pong ----------
var NET_PH=['lobby','freeze','live','end'],NET_BS=['carried','dropped','planted'],NET_KS=['none','carried','dropped'];
function netQ16(v){return Math.max(-32767,Math.min(32767,Math.round(netN(v,0)*100)));}
function netEncIn(s,seq){
var b=new ArrayBuffer(40),v=new DataView(b);
v.setUint8(0,1);v.setUint16(1,seq&65535,true);v.setFloat64(3,s.ts,true);
v.setFloat32(11,s.x,true);v.setFloat32(15,s.z,true);v.setFloat32(19,s.y,true);v.setFloat32(23,s.yaw,true);v.setFloat32(27,s.pitch,true);
v.setUint8(31,Math.max(0,Math.min(255,s.wk|0)));v.setUint8(32,(s.mv&3)|(s.pl?4:0)|(s.df?8:0)|(s.cr?16:0));
v.setInt8(33,Math.round(Math.max(-1,Math.min(1,netN(s.ln,0)))*127));
v.setInt16(34,netQ16(s.qx),true);v.setInt16(36,netQ16(s.qz),true);v.setInt16(38,netQ16(s.qy),true);
return b;
}
function netDecIn(v){
var f=v.getUint8(32);
return {seq:v.getUint16(1,true),ts:v.getFloat64(3,true),x:v.getFloat32(11,true),z:v.getFloat32(15,true),y:v.getFloat32(19,true),yaw:v.getFloat32(23,true),pitch:v.getFloat32(27,true),wk:v.getUint8(31),mv:f&3,pl:(f&4)?1:0,df:(f&8)?1:0,cr:(f&16)?1:0,ln:v.getInt8(33)/127,qx:v.getInt16(34,true)/100,qz:v.getInt16(36,true)/100,qy:v.getInt16(38,true)/100};
}
function netEncSnap(m,seq,es){
var n=m.p.length,buf=new ArrayBuffer(59+44*n),v=new DataView(buf),b=m.b,k=m.k,i,o,r;
v.setUint8(0,2);v.setUint16(1,seq&65535,true);v.setUint16(3,es&65535,true);
v.setUint8(5,Math.max(0,NET_PH.indexOf(m.ph)));
v.setFloat32(6,m.pt,true);v.setFloat32(10,m.rt,true);
v.setUint8(14,m.sc[0]&255);v.setUint8(15,m.sc[1]&255);v.setUint8(16,m.rn&255);
v.setUint8(17,(Math.max(0,NET_BS.indexOf(b.s))&3)|(b.df?4:0)|(b.dk?8:0));
v.setFloat32(18,b.x,true);v.setFloat32(22,b.z,true);v.setFloat32(26,b.y,true);
v.setInt8(30,b.si);v.setFloat32(31,b.tm,true);v.setFloat32(35,b.dp,true);v.setUint16(39,b.c&65535,true);v.setUint16(41,b.dby&65535,true);
v.setUint8(43,Math.max(0,NET_KS.indexOf(k.s)));v.setUint16(44,k.c&65535,true);v.setFloat32(46,k.x,true);v.setFloat32(50,k.z,true);v.setFloat32(54,k.y,true);
v.setUint8(58,n);
for(i=0;i<n;i++){
r=m.p[i];o=59+44*i;
v.setUint16(o,r[0],true);v.setFloat32(o+2,r[1],true);v.setFloat32(o+6,r[2],true);v.setFloat32(o+10,r[3],true);v.setFloat32(o+14,r[4],true);v.setFloat32(o+18,r[5],true);
v.setUint8(o+22,r[6]&255);v.setUint8(o+23,(r[7]&3)|(r[9]?4:0)|(r[14]?8:0)|(r[16]?16:0));
v.setUint16(o+24,Math.max(0,Math.min(65535,Math.round(r[8]*10))),true);
v.setUint8(o+26,r[10]&255);v.setUint8(o+27,r[11]&255);v.setUint8(o+28,r[12]&255);
v.setInt8(o+29,Math.round(Math.max(-1,Math.min(1,r[15]))*127));
v.setFloat64(o+30,r[17],true);
v.setInt16(o+38,netQ16(r[18]),true);v.setInt16(o+40,netQ16(r[19]),true);v.setInt16(o+42,netQ16(r[20]),true);
}
return buf;
}
function netDecSnap(v){
var n=v.getUint8(58),ps=[],i,o,f;
for(i=0;i<n;i++){
o=59+44*i;f=v.getUint8(o+23);
ps.push([v.getUint16(o,true),v.getFloat32(o+2,true),v.getFloat32(o+6,true),v.getFloat32(o+10,true),v.getFloat32(o+14,true),v.getFloat32(o+18,true),v.getUint8(o+22),f&3,v.getUint16(o+24,true)/10,(f&4)?1:0,v.getUint8(o+26),v.getUint8(o+27),v.getUint8(o+28),0,(f&8)?1:0,v.getInt8(o+29)/127,(f&16)?1:0,v.getFloat64(o+30,true),v.getInt16(o+38,true)/100,v.getInt16(o+40,true)/100,v.getInt16(o+42,true)/100]);
}
var bf=v.getUint8(17);
return {seq:v.getUint16(1,true),es:v.getUint16(3,true),m:{t:'s',ph:NET_PH[v.getUint8(5)]||'lobby',pt:v.getFloat32(6,true),rt:v.getFloat32(10,true),sc:[v.getUint8(14),v.getUint8(15)],rn:v.getUint8(16),
b:{s:NET_BS[bf&3]||'carried',y:v.getFloat32(26,true),x:v.getFloat32(18,true),z:v.getFloat32(22,true),si:v.getInt8(30),tm:v.getFloat32(31,true),dp:v.getFloat32(35,true),c:v.getUint16(39,true),df:(bf&4)?1:0,dby:v.getUint16(41,true),dk:(bf&8)?1:0},
k:{s:NET_KS[v.getUint8(43)]||'none',c:v.getUint16(44,true),x:v.getFloat32(46,true),z:v.getFloat32(50,true),y:v.getFloat32(54,true)},p:ps}};
}
function netSendU(c,buf){
var u=c&&c.u;
if(!u||u.readyState!=='open'||u.bufferedAmount>65536)return false;
try{u.send(buf);return true;}catch(e){return false;}
}
function netEvLt(a,b){return a!==b&&((b-a)&65535)<32768;}
// ---------- worker-driven pulse: keeps networking alive (and the host simulating) even when the tab is in the background ----------
function netTickOn(){
if(netW||netIvT)return;
try{
var bl=new Blob(['setInterval(function(){postMessage(0)},8);'],{type:'text/javascript'});
netW=new Worker(URL.createObjectURL(bl));
netW.onmessage=function(){netPulse();};
netW.onerror=function(){netTickFallback();};
}catch(e){netTickFallback();}
}
function netTickFallback(){
if(netW){try{netW.terminate();}catch(e){}netW=null;}
if(!netIvT)netIvT=setInterval(netPulse,8);
}
function netTickOff(){
if(netW){try{netW.terminate();}catch(e){}netW=null;}
if(netIvT){clearInterval(netIvT);netIvT=0;}
}
function netPulse(){
var s=S;if(!s||s.busy)return;
s.busy=true;
try{var t=performance.now();if(s.host)hostPulse(s,t);else guestPulse(s,t);}catch(e){netErr('pulse',e);}
s.busy=false;
}
function netCur(){
return {x:px,z:pz,y:jz,yaw:yaw,pitch:pitch,wk:cur,mv:(pSpd>0.9&&onGround)?(pSil?2:1):0,pl:(playing&&pAlive&&busy&&ME.team===0)?1:0,ln:leanA,cr:pCr?1:0,df:mpDefFlag,ts:Date.now(),qx:pvx,qz:pvz,qy:onGround?0:vz};
}
function mpTick(dt){if(S)netPulse();}
// ---------- the one entry point the game uses to tell the match something ----------
function netSend(o){
var s=S;if(!s||!o)return;
var t=o.t;
if(t==='def'){mpDefFlag=o.on?1:0;return;}
if(s.host){
var he=s.he,me=s.me;
if(t==='hit')he.hit(me,[[o.id,o.dmg,o.h,o.w]]);
else if(t==='shot')he.shot(me,o.wk);
else if(t==='scp')he.scope(me);
else if(t==='rl')he.reload(me,o.wk);
else if(t==='plant')he.plant(me);
else if(t==='pick')he.pick(me);
else if(t==='dfc')he.dfc(me);
else if(t==='buy')he.buy(me,o.id);
else if(t==='team')he.team(me,o.team);
else if(t==='start')he.start(me);
else if(t==='gren')he.gren(me,o);
else if(t==='sd')he.selfDmg(me,o.dmg);
hostAfter(s,t==='hit'||t==='plant'||t==='dfc'||t==='sd');
return;
}
if(t==='shot'){var b=new ArrayBuffer(2),v=new DataView(b);v.setUint8(0,4);v.setUint8(1,Math.max(0,Math.min(255,o.wk|0)));netSendU(s.conn,b);return;}
if(t==='scp'){var b2=new ArrayBuffer(1);new DataView(b2).setUint8(0,5);netSendU(s.conn,b2);return;}
if(t==='rl'){var b3=new ArrayBuffer(2),v3=new DataView(b3);v3.setUint8(0,9);v3.setUint8(1,Math.max(0,Math.min(255,o.wk|0)));netSendU(s.conn,b3);return;}
var q=s.gq,last=q.length?q[q.length-1]:null;
if(t==='hit'){
if(last&&last.t==='hit'&&last.h.length<24)last.h.push([o.id,o.dmg,o.h,o.w]);
else q.push({t:'hit',h:[[o.id,o.dmg,o.h,o.w]],at:Date.now()});
}else if(t==='buy')q.push({t:'buy',id:o.id,at:Date.now()});
else if(t==='team')q.push({t:'team',team:o.team,at:Date.now()});
else if(t==='gren')q.push({t:'gren',k:o.k,x:o.x,y:o.y,z:o.z,vx:o.vx,vy:o.vy,vz:o.vz,f:o.f,at:Date.now()});
else if(t==='sd')q.push({t:'sd',dmg:o.dmg,at:Date.now()});
else if(t==='plant'||t==='pick'||t==='dfc')q.push({t:t,at:Date.now()});
else return;
if(q.length>60)q.splice(0,q.length-60);
if(!s.gqP){s.gqP=true;(typeof queueMicrotask==='function'?queueMicrotask:function(f){Promise.resolve().then(f);})(function(){s.gqP=false;guestFlush(s);});}
}
// =====================================================================================================================
// HOST
// =====================================================================================================================
function hostStart(){
var s=S={host:true,lid:mpLid,tok:netRand(),peers:{},since:0,polling:false,pollFail:0,localQ:[],localSnap:null,he:null,me:null,seq:0,tTick:0,tSnap:0,tSnapLast:0,tMaint:0,busy:false,dead:false};
var out={
rel:function(p,m){
if(!p.remote){s.localQ.push(m.t==='s'?m:JSON.parse(JSON.stringify(m)));return;}
var c=p.conn;if(c&&c.up&&c.q.length<500)c.q.push(m);
},
unrel:function(from,m){
var P=s.he.P,i,q,buf=null;
for(i=0;i<P.length;i++){
q=P[i];if(q===from)continue;
if(!q.remote){s.localQ.push(m);continue;}
if(!q.conn||!q.conn.up)continue;
if(!buf){
if(m.t==='shot'){buf=new ArrayBuffer(4);var v=new DataView(buf);v.setUint8(0,4);v.setUint16(1,m.id,true);v.setUint8(3,m.wk);}
else if(m.t==='rl'){buf=new ArrayBuffer(4);var v3=new DataView(buf);v3.setUint8(0,9);v3.setUint16(1,m.id,true);v3.setUint8(3,m.wk);}
else{buf=new ArrayBuffer(3);var v2=new DataView(buf);v2.setUint8(0,5);v2.setUint16(1,m.id,true);}
}
netSendU(q.conn,buf);
}
}
};
var he=s.he=heNew(out);
he.onMatch=function(res,P){
try{mpPost({a:'result',lid:s.lid,cid:mpCid,win:res.win,sc:res.sc,pl:P.map(function(q){return [q.name,q.team,q.k,q.d,q.a];})},5000).catch(function(){});}catch(e){}
};
var p=s.me=he.join(ME.name,s.tok,null);
myId=p.id;ME.team=p.team;inLobby=true;mpJoining=false;mpRecon=false;mpSent=0;mpLost=0;mpRtt=0;
lbStatus.style.color='#ffd36b';lbStatus.textContent='CONNECTED';
he.welcome(p,0);
netFlushLocal();
netTickOn();
netIce();
hostPoll(s);
}
function hostPoll(s){
if(S!==s||s.polling)return;
s.polling=true;
mpPost({a:'poll',lid:s.lid,me:'H',since:s.since,wait:2500,n:s.he.count,ph:s.he.g.ph,cid:mpCid},9000).then(function(r){
s.polling=false;if(S!==s)return;
if(r&&r.err){
if(r.err==='closed'||r.err==='forbidden'){mpFail('The lobby was closed');return;}
throw new Error(r.err);
}
s.pollFail=0;
if(r.last>s.since)s.since=r.last;
var ms=r.msgs||[],i;
for(i=0;i<ms.length;i++){try{hostSig(s,ms[i]);}catch(e){netErr('sig',e);}}
setTimeout(function(){hostPoll(s);},0);
}).catch(function(){
s.polling=false;if(S!==s)return;
s.pollFail++;
setTimeout(function(){hostPoll(s);},Math.min(3000,250*s.pollFail));
});
}
function hostSig(s,m){
var gid=String(m.frm||''),d=m.d||{},peer=s.peers[gid];
if(m.k==='hello'){
var tok=String(d.tok||'').slice(0,40),att=d.att|0;
if(peer&&peer.att===att)return;
if(s.he.g.ph!=='lobby'){netSig(s,gid,'deny','started');return;}
if(!s.he.byTok(tok)&&s.he.count>=s.he.MAXP){netSig(s,gid,'deny','full');return;}
if(peer)hostKill(s,peer,true);
hostMakePeer(s,gid,{tok:tok,att:att,lr:d.lr|0,name:String(d.name||'Player').slice(0,20)});
}else if(m.k==='answer'){
if(!peer||peer.att!==(d.att|0)||!peer.pc||peer.remoteSet)return;
peer.pc.setRemoteDescription(d.sdp).then(function(){
peer.remoteSet=true;
var c=peer.cand;peer.cand=[];
for(var i=0;i<c.length;i++)peer.pc.addIceCandidate(c[i]).catch(function(){});
}).catch(function(e){netErr('answer',e);});
}else if(m.k==='ice'){
if(!peer||peer.att!==(d.att|0)||!peer.pc)return;
var cs=d.c||[],j;
for(j=0;j<cs.length;j++){
if(peer.remoteSet)peer.pc.addIceCandidate(cs[j]).catch(function(){});
else peer.cand.push(cs[j]);
}
}
}
function netSig(s,to,k,d){
var body={a:'sig',lid:s.lid,from:s.host?'H':s.gid,to:to,k:k,d:d},tries=0;
(function go(){mpPost(body,6000).catch(function(){if(S===s&&++tries<4)setTimeout(go,250*tries);});})();
}
function netIceOut(s,to,c,cand){
c.ic.push(cand.toJSON?cand.toJSON():cand);
if(c.icT)return;
c.icT=setTimeout(function(){
c.icT=0;var a=c.ic;c.ic=[];
if(a.length&&S===s&&!c.closed)netSig(s,to,'ice',{c:a,att:c.att});
},25);
}
function netNewPC(ice){
return new RTCPeerConnection({iceServers:ice,iceCandidatePoolSize:2,bundlePolicy:'max-bundle',rtcpMuxPolicy:'require'});
}
function netClosePeer(c){
if(!c||c.closed)return;
c.closed=true;clearTimeout(c.icT);clearTimeout(c.dT);
try{if(c.r)c.r.onclose=null;if(c.u)c.u.onclose=null;}catch(e){}
try{if(c.r)c.r.close();}catch(e){}
try{if(c.u)c.u.close();}catch(e){}
try{if(c.pc){c.pc.onconnectionstatechange=null;c.pc.onicecandidate=null;c.pc.close();}}catch(e){}
}
function hostMakePeer(s,gid,d){
var peer={gid:gid,tok:d.tok,att:d.att,lr:d.lr,name:d.name,pc:null,r:null,u:null,q:[],rseq:0,remoteSet:false,cand:[],ic:[],icT:0,dT:0,ro:false,uo:false,up:false,p:null,lastRx:performance.now(),closed:false,t0:Date.now(),iseq:-1};
s.peers[gid]=peer;
netIce().then(function(ice){
if(S!==s||s.peers[gid]!==peer||peer.closed)return;
if(typeof RTCPeerConnection==='undefined')return;
var pc=peer.pc=netNewPC(ice);
peer.r=pc.createDataChannel('r',{negotiated:true,id:0,ordered:true});
peer.u=pc.createDataChannel('u',{negotiated:true,id:1,ordered:false,maxRetransmits:0});
peer.r.binaryType='arraybuffer';peer.u.binaryType='arraybuffer';
pc.onicecandidate=function(e){if(e.candidate)netIceOut(s,gid,peer,e.candidate);};
peer.r.onopen=function(){peer.ro=true;hostOpen(s,peer);};
peer.u.onopen=function(){peer.uo=true;hostOpen(s,peer);};
peer.r.onmessage=function(e){hostRel(s,peer,e.data);};
peer.u.onmessage=function(e){hostUnrel(s,peer,e.data);};
peer.r.onclose=function(){hostDown(s,peer,'closed');};
pc.onconnectionstatechange=function(){
var st=pc.connectionState;
if(st==='failed'||st==='closed')hostDown(s,peer,st);
else if(st==='disconnected'){clearTimeout(peer.dT);peer.dT=setTimeout(function(){if(pc.connectionState==='disconnected')hostDown(s,peer,'disconnected');},4000);}
};
pc.createOffer().then(function(o){return pc.setLocalDescription(o);}).then(function(){
netSig(s,gid,'offer',{sdp:pc.localDescription,att:peer.att});
}).catch(function(e){netErr('offer',e);});
}).catch(function(e){netErr('peer',e);});
}
function hostOpen(s,peer){
if(S!==s||peer.up||!peer.ro||!peer.uo||peer.closed)return;
var he=s.he,p=he.byTok(peer.tok),re=0;
if(p){
re=1;
if(p.conn&&p.conn!==peer){var oc=p.conn;p.conn=null;oc.p=null;hostKill(s,oc,false);}
}else{
p=he.join(peer.name,peer.tok,peer);
}
if(!p){netSig(s,peer.gid,'deny','full');hostKill(s,peer,true);return;}
peer.up=true;peer.p=p;p.conn=peer;p.remote=true;p.seen=Date.now();p.dcAt=0;
peer.q.push({t:'joined',id:p.id,team:p.team,re:re,name:p.name});
he.welcome(p,peer.lr);
netFlush(peer);
hostSnap(s);
}
function hostKill(s,peer,drop){
if(drop&&s.peers[peer.gid]===peer)delete s.peers[peer.gid];
if(peer.p&&peer.p.conn===peer)peer.p.conn=null;
peer.up=false;
netClosePeer(peer);
}
function hostDown(s,peer,why){
if(S!==s||peer.closed||peer.dead)return;
peer.dead=true;
var p=peer.p;
hostKill(s,peer,true);
if(!p)return;
// someone who drops out of the lobby leaves immediately; someone who drops out of a running match keeps their seat for a few seconds so they can reconnect
if(s.he.g.ph==='lobby')s.he.leave(p);
else s.he.leave(p);
}
function hostRel(s,peer,data){
if(S!==s||peer.closed||typeof data!=='string')return;
var p=peer.p;if(!p)return;
peer.lastRx=performance.now();p.seen=Date.now();
var arr;try{arr=JSON.parse(data);}catch(e){return;}
if(!Array.isArray(arr))arr=[arr];
var i,m,urgent=false,he=s.he;
for(i=0;i<arr.length&&i<64;i++){
m=arr[i];if(!m||typeof m!=='object')continue;
switch(m.t){
case 'hit':he.hit(p,m.h);urgent=true;break;
case 'sd':he.selfDmg(p,m.dmg);urgent=true;break;
case 'plant':he.plant(p);urgent=true;break;
case 'pick':he.pick(p);break;
case 'dfc':he.dfc(p);urgent=true;break;
case 'buy':he.buy(p,m.id);break;
case 'team':he.team(p,m.team);break;
case 'gren':he.gren(p,m);break;
case 'bye':peer.dead=true;hostKill(s,peer,true);he.leave(p);hostAfter(s,false);return;
}
}
hostAfter(s,urgent);
}
function hostUnrel(s,peer,data){
if(S!==s||peer.closed||!(data instanceof ArrayBuffer)||data.byteLength<1)return;
var p=peer.p;if(!p)return;
var v=new DataView(data),t=v.getUint8(0),now=Date.now();
peer.lastRx=performance.now();p.seen=now;
if(t===1){if(data.byteLength>=40){var inp=netDecIn(v);s.he.input(p,inp,now);}}
else if(t===4){if(data.byteLength>=2)s.he.shot(p,v.getUint8(1));}
else if(t===5)s.he.scope(p);
else if(t===9){if(data.byteLength>=2)s.he.reload(p,v.getUint8(1));}
else if(t===7){
if(data.byteLength>=11)p.rtt=v.getUint16(9,true);
var b=new ArrayBuffer(9),w=new DataView(b);w.setUint8(0,8);w.setFloat64(1,v.getFloat64(1,true),true);
netSendU(peer,b);
}
}
function netFlush(peer){
if(!peer.q.length)return;
var arr=peer.q;peer.q=[];
var r=peer.r;
if(!r||r.readyState!=='open')return;
if(r.bufferedAmount>1048576){peer.over=true;return;}
try{r.send(JSON.stringify(arr));peer.rseq=(peer.rseq+arr.length)&65535;}catch(e){}
}
function netFlushPeers(s){
var k,c;
for(k in s.peers){c=s.peers[k];if(c.up)netFlush(c);}
}
function netFlushLocal(){
var s=S;if(!s||!s.host)return;
var q=s.localQ,i,m;
if(q.length){
s.localQ=[];
for(i=0;i<q.length;i++){if(S!==s)return;try{mpMsg(q[i]);}catch(e){netErr('msg '+q[i].t,e);}}
}
if(s.localSnap&&S===s){m=s.localSnap;s.localSnap=null;try{mpMsg(m);}catch(e){netErr('snap',e);}}
}
function hostSnap(s){
var he=s.he,m=he.snap(),k,c,buf,v;
s.localSnap=m;
s.tSnapLast=performance.now();
var any=false;for(k in s.peers)if(s.peers[k].up){any=true;break;}
if(!any)return;
s.seq=(s.seq+1)&65535;
buf=netEncSnap(m,s.seq,0);v=new DataView(buf);
for(k in s.peers){
c=s.peers[k];if(!c.up)continue;
v.setUint16(3,c.rseq,true);
netSendU(c,buf);
}
}
// called after every action the host processes: push the resulting events and an immediate snapshot out right away
function hostAfter(s,urgent){
if(S!==s)return;
netFlushPeers(s);
if(urgent&&performance.now()-s.tSnapLast>=4){hostSnap(s);}
if(!s.fl){s.fl=true;setTimeout(function(){s.fl=false;netFlushLocal();},0);}
}
function hostPulse(s,t){
var he=s.he;
he.input(s.me,netCur(),Date.now());
if(t-s.tTick>=33){s.tTick=(t-s.tTick>200)?t:s.tTick+33;he.tick();}
netFlushPeers(s);
var iv=he.g.ph==='lobby'?200:(he.count>6?33:25);
if(t-s.tSnap>=iv){s.tSnap=(t-s.tSnap>iv*4)?t:s.tSnap+iv;hostSnap(s);}
if(t-s.tMaint>=500){
s.tMaint=t;
var k,c;
for(k in s.peers){
c=s.peers[k];
if(c.up&&(t-c.lastRx>5000||c.over))hostDown(s,c,'silent');
else if(!c.up&&Date.now()-c.t0>25000){hostKill(s,c,true);}
}
}
netFlushLocal();
}
// =====================================================================================================================
// GUEST
// =====================================================================================================================
function guestStart(){
if(typeof RTCPeerConnection==='undefined'){mpJoining=false;mpFail('This browser has no WebRTC support');return;}
var s=S={host:false,lid:mpLid,tok:netRand(),gid:'g'+netRand(),since:0,att:0,conn:null,up:false,ready:false,recov:false,gq:[],gqP:false,candQ:[],polling:false,pollFail:0,lastRx:performance.now(),lastEv:0,hold:null,holdEs:0,holdAt:0,lastSeq:-1,lastRound:0,tries:0,seqN:0,tIn:0,tPing:0,tFlush:0,attT:0,busy:false,dead:false,t0:Date.now()};
netTickOn();
netIce();
guestAttempt(s);
}
function guestAttempt(s){
if(S!==s)return;
s.att++;s.tries++;s.up=false;s.candQ=[];s.lastEv=0;s.hold=null;s.lastSeq=-1;
if(s.conn){var oc=s.conn;s.conn=null;netClosePeer(oc);}
clearTimeout(s.attT);
netSig(s,'H','hello',{name:ME.name,tok:s.tok,att:s.att,tries:s.tries,lr:s.lastRound});
var lim=s.ready?8000:11000;
s.attT=setTimeout(function(){
if(S!==s||s.up)return;
if(s.tries>=(s.ready?4:3)){
mpFail(s.ready?'Lost the connection to the host':'Could not connect to the host. A firewall or network may be blocking peer-to-peer connections.');
return;
}
guestAttempt(s);
},lim);
guestPoll(s);
}
function guestPoll(s){
if(S!==s||s.polling||s.up)return;
s.polling=true;
mpPost({a:'poll',lid:s.lid,me:s.gid,since:s.since,wait:2500},9000).then(function(r){
s.polling=false;if(S!==s)return;
if(r&&r.err){
if(r.err==='closed'){mpFail('The lobby was closed');return;}
throw new Error(r.err);
}
s.pollFail=0;
if(r.last>s.since)s.since=r.last;
var ms=r.msgs||[],i;
for(i=0;i<ms.length;i++){try{guestSig(s,ms[i]);}catch(e){netErr('sig',e);}}
if(!s.up)setTimeout(function(){guestPoll(s);},0);
}).catch(function(){
s.polling=false;if(S!==s)return;
s.pollFail++;
if(!s.up)setTimeout(function(){guestPoll(s);},Math.min(2500,250*s.pollFail));
});
}
function guestSig(s,m){
var d=m.d;
if(m.k==='deny'){mpFail(d==='full'?'Lobby is full!':(d==='started'?'This match has already started!':'The host refused the connection'));return;}
if(!d||typeof d!=='object')return;
if((d.att|0)!==s.att)return;
if(m.k==='offer')guestOffer(s,d);
else if(m.k==='ice'){
var cs=d.c||[],c=s.conn,i;
for(i=0;i<cs.length;i++){
if(c&&c.remoteSet)c.pc.addIceCandidate(cs[i]).catch(function(){});
else s.candQ.push(cs[i]);
}
}
}
function guestOffer(s,d){
if(!d.sdp||s.conn)return;
var att=s.att;
netIce().then(function(ice){
if(S!==s||s.att!==att||s.up||s.conn)return;
var c=s.conn={att:att,pc:null,r:null,u:null,remoteSet:false,ic:[],icT:0,dT:0,ro:false,uo:false,closed:false};
var pc=c.pc=netNewPC(ice);
c.r=pc.createDataChannel('r',{negotiated:true,id:0,ordered:true});
c.u=pc.createDataChannel('u',{negotiated:true,id:1,ordered:false,maxRetransmits:0});
c.r.binaryType='arraybuffer';c.u.binaryType='arraybuffer';
pc.onicecandidate=function(e){if(e.candidate)netIceOut(s,'H',c,e.candidate);};
c.r.onopen=function(){c.ro=true;guestOpen(s,c);};
c.u.onopen=function(){c.uo=true;guestOpen(s,c);};
c.r.onmessage=function(e){guestRel(s,c,e.data);};
c.u.onmessage=function(e){guestUnrel(s,c,e.data);};
c.r.onclose=function(){guestLost(s,c,'closed');};
pc.onconnectionstatechange=function(){
var st=pc.connectionState;
if(st==='failed'||st==='closed')guestLost(s,c,st);
else if(st==='disconnected'){clearTimeout(c.dT);c.dT=setTimeout(function(){if(pc.connectionState==='disconnected')guestLost(s,c,'disconnected');},4000);}
};
pc.setRemoteDescription(d.sdp).then(function(){
c.remoteSet=true;
var q=s.candQ;s.candQ=[];
for(var i=0;i<q.length;i++)pc.addIceCandidate(q[i]).catch(function(){});
return pc.createAnswer();
}).then(function(a){return pc.setLocalDescription(a);}).then(function(){
netSig(s,'H','answer',{sdp:pc.localDescription,att:att});
}).catch(function(e){netErr('answer',e);});
}).catch(function(e){netErr('offer',e);});
}
function guestOpen(s,c){
if(S!==s||s.conn!==c||s.up||!c.ro||!c.uo)return;
s.up=true;s.lastRx=performance.now();
clearTimeout(s.attT);
// the host answers on the reliable channel with {t:'joined'}; the session only counts as established once that arrives
s.attT=setTimeout(function(){if(S!==s||s.conn!==c||c.joined)return;guestLost(s,c,'no welcome');},6000);
}
function guestLost(s,c,why){
if(S!==s||s.conn!==c||c.closed)return;
s.up=false;
if(s.ready&&!s.recov){
s.recov=true;mpRecon=true;
if(inLobby&&!MP)lbStatus.textContent='RECONNECTING...';
s.tries=0;
}
netClosePeer(c);s.conn=null;
guestAttempt(s);
}
function guestFlush(s){
if(S!==s||!s.gq.length)return;
var c=s.conn,now=Date.now(),q=s.gq,i;
if(!c||!s.up||!s.ready||!c.r||c.r.readyState!=='open')return;
for(i=q.length-1;i>=0;i--)if(now-q[i].at>2500)q.splice(i,1);
if(!q.length)return;
s.gq=[];
try{c.r.send(JSON.stringify(q));}catch(e){}
}
function guestRel(s,c,data){
if(S!==s||s.conn!==c||typeof data!=='string')return;
s.lastRx=performance.now();
var arr;try{arr=JSON.parse(data);}catch(e){return;}
if(!Array.isArray(arr))arr=[arr];
var i,m;
for(i=0;i<arr.length;i++){
if(S!==s)return;
m=arr[i];if(!m)continue;
try{guestMsg(s,m);}catch(e){netErr('msg '+m.t,e);}
if(S!==s)return;
s.lastEv=(s.lastEv+1)&65535;
}
guestDeliver(s);
}
function guestMsg(s,m){
switch(m.t){
case 'joined':
clearTimeout(s.attT);if(s.conn)s.conn.joined=true;
if(!m.re){
myId=m.id;ME.team=m.team;inLobby=true;mpJoining=false;mpSent=0;mpLost=0;mpRtt=0.1;mpEnd=false;mpEk='';mpEcoSig='';mpDefFlag=0;
lbStatus.style.color='#ffd36b';lbStatus.textContent='CONNECTED';
}
s.ready=true;s.recov=false;mpRecon=false;s.tries=0;if(s.conn)s.conn.joined=true;
break;
case 'closed':mpFail('The lobby was closed');break;
case 'round':s.lastRound=m.n|0;mpMsg(m);break;
default:mpMsg(m);
}
}
function guestUnrel(s,c,data){
if(S!==s||s.conn!==c||!(data instanceof ArrayBuffer)||data.byteLength<1)return;
s.lastRx=performance.now();
var v=new DataView(data),t=v.getUint8(0);
if(t===2){
if(data.byteLength<59||!s.ready)return;
var d=netDecSnap(v),gap;
if(s.lastSeq>=0){
gap=(d.seq-s.lastSeq)&65535;
if(gap===0||gap>=32768)return;
if(gap<2000){mpSent+=gap;mpLost+=gap-1;if(mpSent>=200){mpSent/=2;mpLost/=2;}}
}
s.lastSeq=d.seq;
s.hold=d.m;s.holdEs=d.es;s.holdAt=performance.now();
guestDeliver(s);
}else if(t===4){if(data.byteLength>=4)mpMsg({t:'shot',id:v.getUint16(1,true),wk:v.getUint8(3)});}
else if(t===5){if(data.byteLength>=3)mpMsg({t:'scope',id:v.getUint16(1,true)});}
else if(t===9){if(data.byteLength>=4)mpMsg({t:'rl',id:v.getUint16(1,true),wk:v.getUint8(3)});}
else if(t===8){
var rtt=Math.max(0,(performance.now()-v.getFloat64(1,true))/1000);
mpRtt=mpRtt?mpRtt+(rtt-mpRtt)*0.25:rtt;
}
}
// a snapshot is only applied once every reliable event the host had already sent when it made that snapshot has been processed
function guestDeliver(s){
if(S!==s||!s.hold)return;
if(netEvLt(s.lastEv,s.holdEs)&&performance.now()-s.holdAt<350)return;
var m=s.hold;s.hold=null;
try{mpMsg(m);}catch(e){netErr('snap',e);}
}
function guestPulse(s,t){
if(s.up&&s.ready&&s.conn&&s.conn.u&&s.conn.u.readyState==='open'){
var iv=(MP&&playing)?20:200;
if(t-s.tIn>=iv){
s.tIn=(t-s.tIn>iv*4)?t:s.tIn+iv;
netSendU(s.conn,netEncIn(netCur(),s.seqN=(s.seqN+1)&65535));
}
if(t-s.tPing>=250){
s.tPing=t;
var b=new ArrayBuffer(11),v=new DataView(b);
v.setUint8(0,7);v.setFloat64(1,t,true);v.setUint16(9,Math.min(65535,Math.round(mpRtt*1000)),true);
netSendU(s.conn,b);
}
guestFlush(s);
}
if(s.hold)guestDeliver(s);
if(s.up&&s.conn&&t-s.lastRx>3500)guestLost(s,s.conn,'silent');
}
// =====================================================================================================================
// LIFECYCLE
// =====================================================================================================================
function netCloseLobby(lid){
if(!lid)return;
var body=JSON.stringify({a:'close',lid:lid,cid:mpCid});
try{if(navigator.sendBeacon&&navigator.sendBeacon(mpUrl(),body))return;}catch(e){}
try{fetch(mpUrl(),{method:'POST',headers:{'Content-Type':'text/plain'},body:body,keepalive:true}).catch(function(){});}catch(e){}
}
function netStop(){
var s=S;if(!s)return;
S=null;s.dead=true;
clearTimeout(s.attT);
var k,c;
if(s.host){
for(k in s.peers){
c=s.peers[k];
if(c.up){c.q.push({t:'closed'});netFlush(c);}
(function(cc){setTimeout(function(){netClosePeer(cc);},900);})(c);
}
netCloseLobby(s.lid);
}else{
c=s.conn;
if(c&&c.r&&c.r.readyState==='open'){try{c.r.send(JSON.stringify([{t:'bye'}]));}catch(e){}}
if(c)setTimeout(function(){netClosePeer(c);},300);
}
netTickOff();
}
if(!window.__ssNetBound){window.__ssNetBound=1;
window.addEventListener('pagehide',function(){netStop();});
window.addEventListener('online',function(){var s=S;if(s&&!s.host&&s.ready&&!s.up&&!s.dead)guestAttempt(s);});
}
function mpOpen(){
if(mpJoining)return;
mpJoining=true;netStop();mpRecon=false;mpEnd=false;
modePanel.style.display='none';lobbyPanel.style.display='flex';
lbA.innerHTML='';lbD.innerHTML='';lbStatus.style.color='#ffd36b';lbStatus.textContent='CONNECTING...';
if(!mpLid){mpJoining=false;mpFail('No lobby selected');return;}
if(typeof RTCPeerConnection==='undefined'){mpJoining=false;mpFail('This browser has no WebRTC support');return;}
if(mpHostLid&&mpHostLid===mpLid)hostStart();else guestStart();
}
function mpReset(){
mpJoining=false;mpRecon=false;
MP=false;inLobby=false;myId=0;mpDef=false;mpDefFlag=0;
var hl=mpHostLid;
if(S)netStop();else if(hl)netCloseLobby(hl);
mpHostLid='';
for(var k=0;k<bots.length;k++){var b=bots[k];b.remote=false;b.absent=false;b.nid=0;b.vis=false;b.tx=null;b.jy=0;b.pl=false;b.ln=0;b.tln=0;b.cr=0;}
shuffleBotNames();
}
function mpFail(msg){
mpRecon=false;
var was=MP||playing;
mpReset();
lobbyPanel.style.display='none';
if(was){inMatch=false;showMenu();newMatch();}
mainPanel.style.display='none';lobListPanel.style.display='none';clearInterval(llTimer);modePanel.classList.add('errmode');modePanel.style.display='flex';modeMsg.textContent=String(msg).toUpperCase();
}
var mpLobbyCnt=0;
function mpBackToLobby(){
if(!MP)return;
MP=false;inMatch=false;inLobby=true;
showMenu();
mainPanel.style.display='none';modePanel.style.display='none';lobbyPanel.style.display='flex';
for(var k=0;k<bots.length;k++){var b=bots[k];b.remote=false;b.absent=true;b.dead=true;b.nid=0;}
lbStatus.style.color='#ffd36b';lbStatus.textContent='CONNECTED';
mpNeedLb=true;
}
function mpEnterGame(){
MP=true;inLobby=false;inMatch=true;
for(var k=0;k<bots.length;k++){var b=bots[k];b.remote=false;b.absent=true;b.dead=true;b.nid=0;}
lobbyPanel.style.display='none';audio();startGame();
}
// the server owns the economy: money, loadout, grenade offers and teammates' money arrive with every sync response
function mpHitAck(a){var i,k,e,now=Date.now();for(i=0;i<a.length;i++){e=null;for(k=0;k<bots.length;k++)if(bots[k].remote&&bots[k].nid===a[i][0]){e=bots[k];break;}if(!e||e.absent)continue;if(a[i][1]<e.hp)e.hp=a[i][1];if(a[i][1]<=0&&!e.dead&&!e.predK){mpKill({k:myId,v:e.nid,h:0});e.predK=now;}}}
function mpEco(m){mpEk=m.k||'';
var prev=(ME.pri||[]).concat([ME.sec]);
ME.mo=m.mo;ME.pri=m.pri||[];ME.sec=m.sec;ME.kev=!!m.kev;ME.grs=m.grs||[];ME.offer=m.off||[];
ME.pri.concat([ME.sec]).forEach(function(w){if(prev.indexOf(w)<0){fillWeapon(w);if(playing&&pAlive&&phase==='freeze')switchTo(w);}});
ecoSyncME(false);
if(m.tm){bots.forEach(function(bb){if(bb.nid!==undefined&&m.tm[bb.nid]!==undefined)bb.mo=m.tm[bb.nid];});}
if(buyOpen){var sg=m.mo+'|'+(m.pri||[])+'|'+m.sec+'|'+(m.kev?1:0)+'|'+(m.grs||[])+'|'+(m.off||[]);if(sg!==mpEcoSig){mpEcoSig=sg;renderBuy();}}
}
var mpTeamOk=false,mpEcoSig='',mpEk='';
function mpStartRound(m){
var k,b,sp;
mpTeamOk=true;mpSync(m.players);mpTeamOk=false;
score=m.sc;rounds=m.n-1;swapped=!!m.sw;
clearDecals();feed=[];specB=null;scoped=false;scopeA=0;pNoise=0;rescopeT=0;shk=0;scopeLock=0;rk=0;leanTog=0;ME.hit2=null;bots.forEach(function(b){b.rk=0;});
phase='freeze';phT=FREEZE_T;roundT=ROUND_T;pProg=0;boom=0;
bomb={state:'carried',carrier:mpEnt(m.car),x:0,z:0,site:-1,timer:0,dprog:0,dflag:false,defusing:false,defuser:null,fetch:null,bt:0,dkit:false};
var kid=m.kit||0;kit={state:kid?'carried':'none',holder:mpEnt(kid),x:0,z:0,fetch:null};ME.kit=(kid===myId);
bots.forEach(function(bb){if(bb.remote){bb.kit=(bb.nid===kid);}bb.blind=0;});
ecoSyncME(true);gIdx=0;gType=ME.grs.length?ME.grs[0]:-1;ME.gren=gType;gHold=false;gAnim=-1;gReq=0;gSpawned=false;nades.length=0;clouds.length=0;fires.length=0;blasts.length=0;gpuf.length=0;SHELLS.length=0;selfSnd={};ringR=0;ringA=0;flashT=0;smokeFog=0;fireBurn=0;
WP.forEach(function(w){w.ammo=w.mag||0;w.res=(w.mag||0)*(w.k===7?3:2);w.rdy=0;});
sp=m.spawns[myId];
if(sp){
px=sp[0];pz=sp[1];yaw=sp[2];pitch=0;jz=0;vz=0;onGround=true;ph=100;pAlive=true;pvx=0;pvz=0;leanA=0;
cur=lastIn[1];reloading=false;bsLeft=0;punchP=0;punchY=0;mouseDown=false;switchT=0;swingT=1;stabT=0;cd=0.25;
}else{pAlive=false;ph=0;}
for(k=0;k<bots.length;k++){
b=bots[k];if(!b.remote||b.absent)continue;
sp=m.spawns[b.nid];
if(sp){b.sn=[];b.lts=0;b.rc=null;b.offS=undefined;b.rsT=Date.now();b.spx=sp[0];b.spz=sp[1];b.x=b.tx=sp[0];b.z=b.tz=sp[1];b.yaw=b.tyaw=sp[2];b.dead=false;b.predK=0;b.ph=null;b.fall=0;b.hp=100;b.jy=0;b.hurt=0;b.flash=0;b.ln=0;b.tln=0;b.cr=0;}
else b.dead=true;
}
setBanner('ROUND '+m.n,(m.sw?'Sides switched - ':'')+'You are '+(ME.team===0?'an Attacker':'a Defender')+(bomb.carrier===ME?' - you carry the bomb':'')+(ME.kit?' - you have the defuse kit':''),FREEZE_T);
if(score[0]>=12&&score[1]>=12)setBanner('SUDDEN DEATH','One round decides the match',FREEZE_T);
else if(score[0]>=12||score[1]>=12){setBanner('MATCH POINT',(score[ME.team]>=12?'Your team':'The enemy team')+' is on match point',FREEZE_T);snd('rdalert');}else if(m.n===HALF_AT){setBanner('LAST ROUND OF THE HALF','Sides switch after this round',FREEZE_T);snd('rdalert');}
banner.intro=true;
}
var mpEnd=false;
function mpSnap(m){
var b=m.b,k,r,e,ph0=phase,psc=score;mpNP=m.p.length;
phase=m.ph;phT=m.pt;roundT=m.rt;score=m.sc;rounds=m.rn;
if(phase==='end'&&ph0==='live'&&!mpEnd){var mw=(m.sc[0]>psc[0])?0:((m.sc[1]>psc[1])?1:-1);if(mw>=0){mpEnd=true;endFx(mw,m.sc,(mw===0?'Attackers':'Defenders')+' win',false);}}
if(phase!=='end')mpEnd=false;
if(MP&&playing){if(m.ph==='lobby'){if(++mpLobbyCnt>=3){mpLobbyCnt=0;mpBackToLobby();return;}}else mpLobbyCnt=0;}
if(ph0==='freeze'&&phase==='live'&&playing){if(banner.intro)banner.a='GO!';else setBanner('GO!','',1);snd('go');}
if(b.s==='planted')bomb.pd=0;
if(bomb.pd&&b.s==='carried'&&Date.now()-bomb.pd<2000){}
else{bomb.pd=0;var pst0=bomb.state;bomb.state=b.s;bomb.x=b.x;bomb.z=b.z;bomb.y=(b.s==='dropped'&&b.y>0)?nadeFloor(b.x,b.z,b.y+0.05):hAt(b.x,b.z);bomb.site=b.si;if(b.s==='planted'&&pst0==='planted'&&Math.abs(bomb.timer-b.tm)<0.5)bomb.timer+=(b.tm-bomb.timer)*0.15;else bomb.timer=b.tm;bomb.dprog=b.dp;var wasDf=bomb.defusing;bomb.defusing=!!b.df;bomb.dby=b.dby||0;bomb.dkit=!!b.dk;bomb.carrier=b.c?mpEnt(b.c):null;}
if(m.k){kit.state=m.k.s;kit.x=m.k.x;kit.z=m.k.z;kit.y=(m.k.s==='dropped'&&m.k.y>0)?nadeFloor(m.k.x,m.k.z,m.k.y+0.05):0;var kh2=(m.k.s==='carried'&&m.k.c)?mpEnt(m.k.c):null;kit.holder=kh2;ME.kit=(kh2===ME);bots.forEach(function(bb){if(bb.remote)bb.kit=(kh2===bb);});}
for(k=0;k<m.p.length;k++){
r=m.p[k];
if(r[0]===myId){
ME.kills=r[10];ME.deaths=r[11];ME.assists=r[12];
if(pAlive&&r[9]){if(r[8]<ph-0.5){dmgT=0.5;pProg=0;hurtSnd();}ph=r[8];}
else if(pAlive&&!r[9]&&(phase==='live'||phase==='end')){pAlive=false;ph=0;mouseDown=false;pProg=0;specB=null;scoped=false;busy=false;}
continue;
}
e=mpEnt(r[0]);if(!e){mpNeedLb=true;continue;}
var nt=Date.now(),rts=r[17]||0;if(!e.sn)e.sn=[];
if(rts>0){var eo=nt-rts;if(e.off===undefined||eo<e.off)e.off=eo;else e.off+=(eo-e.off)*0.02;}
if(rts>0?(rts>e.lts||e.lts-rts>10000):true){
var skipS=(e.rsT&&nt-e.rsT<700&&Math.hypot(r[1]-e.spx,r[2]-e.spz)>5);
if(!skipS){
if(rts>0){if(e.offS===undefined)e.offS=e.off;else e.offS+=Math.max(-0.5,Math.min(0.5,e.off-e.offS));}
var st=rts>0?rts+e.offS:nt,sn=e.sn,ln2=sn.length?sn[sn.length-1]:null;
if(ln2&&st<=ln2.t)st=ln2.t+1;
if(ln2){var gp=(st-ln2.t)/1000;if(gp<1)e.gap+=(gp-e.gap)*0.15;}
var ex=Math.max(0,(nt-st)/1000);e.jm+=(ex-e.jm)*0.1;e.jd+=(Math.abs(ex-e.jm)-e.jd)*0.1;e.jit=e.jm+2*e.jd;
sn.push({t:st,x:r[1],z:r[2],y:r[3],yaw:r[4],mv:r[7]?1:0,hv:(r.length>20?1:0),qx:r[18]||0,qz:r[19]||0,qy:r[20]||0});
if(sn.length>40)sn.shift();
e.lts=rts;
}}
e.tyaw=r[4];e.jy0=r[3];e.wk=r[6];e.mv=!!r[7];e.sil=(r[7]===2);e.hp=r[8];e.pl=!!r[14];e.tln=r[15]||0;e.cr=r[16]?1:0;
e.kills=r[10];e.deaths=r[11];e.assists=r[12];
if((!r[9]||r[8]<=0)&&!e.dead){e.dead=true;e.fall=0;}
if(e.predK){var pka=Date.now()-e.predK;if(r[9]&&r[8]>0&&e.dead&&pka>3500){e.dead=false;e.predK=0;e.fall=0;}else if(pka>6000)e.predK=0;}
}
}
function mpBot(b,dt){
if(b.absent){b.dead=true;return;}
if(b.blind>0)b.blind-=dt;if(b.flash>0)b.flash-=dt;if(b.hurt>0)b.hurt-=dt;b.kick*=Math.exp(-dt*16);if(b.rld>0)b.rld-=dt;if(b.rld>0&&(b.dead||(b.wk|0)!==(b.rldK|0)))b.rld=0;
if(!b.dead)b.dAge=0;if(b.dead){b.dAge=(b.dAge||0)+dt;b.fall=Math.min(1,b.fall+dt*2.5);b.moving=false;return;}
var s=b.sn,n=s?s.length:0,ox=b.x,oz=b.z;
if(n){
var tB=clamp((b.jd||0.02)*2200+(b.gap||0.1)*1000+8,28,300)+(b.boost||0);
var latest=s[n-1].t,nowM=Date.now();
if(b.rc===null||b.rc===undefined||!isFinite(b.rc)){b.rc=latest-tB;b.rate=1;}
var buf=latest-b.rc;
if(buf>1500||buf<-500){b.rc=latest-tB;buf=tB;}
if(buf<0&&nowM-(b.bT||0)>250){b.boost=Math.min(150,(b.boost||0)+25);b.bT=nowM;}
b.boost=Math.max(0,(b.boost||0)-dt*8);
var trt=buf<8?0.4:clamp(1+(buf-tB)/400,0.85,1.5);
b.rate+=(trt-b.rate)*Math.min(1,dt*8);
b.rc+=dt*1000*b.rate;
if(b.rc>latest+100)b.rc=latest+100;
var rt=b.rc;
while(s.length>3&&s[1].t<=rt)s.shift();
n=s.length;
var tx,tz,ty,tyw,a=s[0],c=s[n-1];
if(rt<=a.t||n===1){tx=a.x;tz=a.z;ty=a.y;tyw=a.yaw;}
else if(rt>=c.t){
var pv=s[n-2],gp=(c.t-pv.t)/1000,ee=Math.min((rt-c.t)/1000,0.35),dm=0.12*(1-Math.exp(-ee/0.12));
tx=c.x;tz=c.z;ty=c.y;tyw=c.yaw;
if(c.hv){tx+=c.qx*dm;tz+=c.qz*dm;if(c.y>0.01||c.qy!==0){ty=c.y+c.qy*ee-7*ee*ee;if(ty<0)ty=0;}}
else if(c.mv&&gp>0.01&&gp<0.5){var vx=(c.x-pv.x)/gp,vz=(c.z-pv.z)/gp,vs=Math.hypot(vx,vz);if(vs>9){vx*=9/vs;vz*=9/vs;}tx+=vx*dm;tz+=vz*dm;}
}else{
var q=1;while(q<n-1&&s[q].t<rt)q++;
var s0=s[q-1],s1=s[q],f=(rt-s0.t)/Math.max(1,s1.t-s0.t);f=f<0?0:(f>1?1:f);
var dS=(s1.t-s0.t)/1000;
if(s0.hv&&s1.hv&&dS>0.004&&dS<0.3){
var f2=f*f,f3=f2*f,h00=2*f3-3*f2+1,h10=f3-2*f2+f,h01=3*f2-2*f3,h11=f3-f2;
tx=h00*s0.x+h10*dS*s0.qx+h01*s1.x+h11*dS*s1.qx;tz=h00*s0.z+h10*dS*s0.qz+h01*s1.z+h11*dS*s1.qz;ty=h00*s0.y+h10*dS*s0.qy+h01*s1.y+h11*dS*s1.qy;
var bx0=Math.min(s0.x,s1.x)-0.12,bx1=Math.max(s0.x,s1.x)+0.12,bz0=Math.min(s0.z,s1.z)-0.12,bz1=Math.max(s0.z,s1.z)+0.12;
tx=tx<bx0?bx0:(tx>bx1?bx1:tx);tz=tz<bz0?bz0:(tz>bz1?bz1:tz);
var by1=Math.max(s0.y,s1.y)+0.1;ty=ty<0?0:(ty>by1?by1:ty);
}else{tx=s0.x+(s1.x-s0.x)*f;tz=s0.z+(s1.z-s0.z)*f;ty=s0.y+(s1.y-s0.y)*f;}
tyw=s0.yaw+wrap(s1.yaw-s0.yaw)*f;
}
if(Math.hypot(tx-b.x,tz-b.z)>6){b.x=tx;b.z=tz;b.jy=ty;b.yaw=tyw;}
else{var k=Math.min(1,dt*60),ky=Math.min(1,dt*90);b.x+=(tx-b.x)*k;b.z+=(tz-b.z)*k;var jpy=b.jy||0;b.jy=jpy+(ty-jpy)*ky;b.yaw+=wrap(tyw-b.yaw)*k;
// other players' jumps are heard too (every hop of a bunnyhop)
if(Math.abs(b.jy-jpy)<0.004){if(b.jgr===false){var ldm=Math.hypot(vX-b.x,vZ-b.z),lv2=clamp(1-ldm/37.044,0,1);lv2=lv2*lv2*(los(vX,vZ,b.x,b.z)?1:0.6);if(lv2>0.03){curPan=clamp(Math.sin(Math.atan2(b.x-vX,-(b.z-vZ))-vYaw),-1,1);snd('land',null,Math.min(1,lv2*1.1));curPan=0;}}b.jgr=true;}else if(b.jgr&&dt>0&&(b.jy-jpy)/dt>2.6){b.jgr=false;var jdm=Math.hypot(vX-b.x,vZ-b.z),jv=clamp(1-jdm/35.28,0,1)*(los(vX,vZ,b.x,b.z)?1:0.6);if(jv>0.06){curPan=clamp(Math.sin(Math.atan2(b.x-vX,-(b.z-vZ))-vYaw),-1,1);snd('jump');curPan=0;}}}
}
b.ln=(b.ln||0)+((b.tln||0)-(b.ln||0))*Math.min(1,dt*10);
var spd=dt>0?Math.hypot(b.x-ox,b.z-oz)/dt:0;b.mvS=(b.mvS||0)+(spd-(b.mvS||0))*Math.min(1,dt*10);
b.moving=b.mvS>0.7&&(b.jy||0)<0.3;
if(b.moving){var wr2=clamp(b.mvS/3.8,0.5,1.8);b.walk+=dt*8*wr2;b.stp=(b.stp||0)+dt*wr2;if(b.stp>0.42){b.stp=0;botStep(b);}}
if(b.pl)bombTick(0,b.x,b.z,dt);
b.vis=true;
}
function mpRoundLocal(dt){
if(banner.t>0)banner.t-=dt;
if(boom>0)boom-=dt*0.8;
if(bomb.exploded)bomb.et=(bomb.et||0)+dt;
if(bomb.state==='planted'){
if(bomb.state==='planted'&&(bomb.pd||phase!=='freeze'))bomb.timer=Math.max(0,bomb.timer-dt);
bombBeepStep(dt);
if(bomb.defusing||mpDef)bombTick(1,bomb.x,bomb.z,dt);
}
var d=!!bomb.dflag;bomb.dflag=false;
if(d!==mpDef){mpDef=d;netSend({t:'def',on:d?1:0});}
if(d&&phase==='live'&&bomb.state==='planted'&&!bomb.pd){var dn=ME.kit?DEFKIT_T:DEFUSE_T;mpDL=Math.min(dn,mpDL+dt);mpDfT-=dt;if(mpDL>=dn&&mpDfT<=0){mpDfT=0.3;netSend({t:'dfc'});}}else{mpDL=0;mpDfT=0;}
mpPick-=dt;
if(bomb.state==='dropped'&&ME.team===0&&pAlive&&phase==='live'&&mpPick<=0&&Math.hypot(px-bomb.x,pz-bomb.z)<1.6&&Math.abs(jz-(bomb.y||0))<1.3){mpPick=0.4;netSend({t:'pick'});}
if(kit.state==='dropped'&&ME.team===1&&pAlive&&phase==='live'&&mpPick<=0&&Math.hypot(px-kit.x,pz-kit.z)<1.6&&Math.abs(jz-(kit.y||0))<1.3){mpPick=0.4;netSend({t:'pick'});}
}
function mpKill(m){
var K=mpEnt(m.k),V=mpEnt(m.v);
if(!V)return;
if(V!==ME&&V.predK){V.predK=0;if(m.k===myId)return;}
V.blind=0;if(V===ME){gHold=false;gAnim=-1;gReq=0;flashT=0;}
feed.push({t:4,txt:(K?K.name:'Bomb')+'  >  '+V.name});if(feed.length>5)feed.shift();
if(V===ME){if(pAlive){snd('hurt');}pAlive=false;ph=0;killedBy=K?K.name:'THE BOMB';mouseDown=false;pProg=0;specB=null;scoped=false;busy=false;}
else{V.dead=true;V.fall=0;}
if(K===ME&&V!==ME&&V.team!==ME.team){rk++;snd('kill',null,rk);if(rk>=5)setBanner('ACE','Five kills this round',2.5);}
else if(K&&K!==ME&&K!==V&&V.team!==K.team)K.rk=(K.rk||0)+1;
}
function mpMatchOver(m){
var mine=(m.win===ME.team),txt=m.win<0?'MATCH ENDED':(mine?'VICTORY':'DEFEAT');
var extra=m.win<0?(m.why||''):((m.win===0?'Attackers':'Defenders')+' won '+Math.max(m.sc[0],m.sc[1])+' - '+Math.min(m.sc[0],m.sc[1]));
resultEl.innerHTML=String(txt).toUpperCase()+'<span>'+String(extra).toUpperCase()+'</span><span>YOU: '+ME.kills+' KILLS / '+ME.deaths+' DEATHS / '+ME.assists+' ASSISTS</span>';
resultEl.style.display='block';
var was=MP;
mpReset();inMatch=false;
if(was)showMenu();
newMatch();
mainPanel.style.display='none';lobbyPanel.style.display='none';modePanel.classList.remove('errmode');modePanel.style.display='flex';modeMsg.textContent='';
}
function mpMsg(m){
var e,dm,dv;
switch(m.t){
case 'lobby':if(!MP&&!inLobby)break;mpSync(m.players);if(!MP)lbRender(m);break;
case 'round':if(!MP)mpEnterGame();mpStartRound(m);break;
case 's':if(MP)mpSnap(m);break;
case 'kill':if(MP)mpKill(m);break;
case 'ha':if(MP)mpHitAck(m.a);break;
case 'left':if(MP&&m.n){feed.push({t:4,txt:String(m.n)+' disconnected.'});if(feed.length>5)feed.shift();}break;
case 'eco':mpEco(m);break;
case 'planted':if(MP){var pdw=bomb.pd;bomb.pd=0;bomb.site=m.site;if(!pdw){setBanner('BOMB PLANTED','',2.5);snd('plant');}}break;
case 'boom':if(MP){boom=1.4;snd('boom');bombFx();bomb.exploded=true;bomb.et=0;}break;
case 'end':if(MP){var sndE=!mpEnd;mpEnd=true;phase='end';score=m.sc;endFx(m.win,m.sc,(m.win===0?'Attackers':'Defenders')+' win - '+m.why,!sndE);}break;
case 'shot':
if(MP){e=mpEnt(m.id);if(e&&e!==ME){var kw=WP[m.wk]||WP[0];e.kick=1;e.wk=m.wk;if(!kw.knife){e.flash=0.05;bSmoke(e);mpTracer(e,m.wk);}
shotHear(e.x,e.z,kw);}}
break;
case 'gr':
if(MP&&m.id!==myId){e=mpEnt(m.id);nadeThrow(m.k|0,+m.x,+m.y,+m.z,+m.vx,+m.vy,+m.vz,nadeFuse(m.k|0,m.f===1),e||null,false);var rn=nades[nades.length-1];if(rn){var lat=Math.min(0.3,Math.max(0,mpRtt*0.5)),stp=Math.floor(lat*0.85/0.008333),qq;rn.ft=lat;rn.t=lat*0.85;for(qq=0;qq<stp;qq++)nadeStep(rn,0.008333);}nadeSnd('gthrow',+m.x,+m.z,90);}
break;
case 'scope':
if(MP){e=mpEnt(m.id);if(e&&e!==ME&&!e.dead)scopeHear(e.x,e.z);}
break;
case 'rl':
if(MP){e=mpEnt(m.id);if(e&&e!==ME&&!e.dead){rlSnd(e,WP[m.wk]||WP[0]);e.rld=(WP[m.wk]||WP[0]).rl||2;e.rldK=(WP[m.wk]?m.wk:0);}}
break;
case 'match':mpMatchOver(m);break;
}
}
function drawTags(){
if(!lastVP)return;
hx.textAlign='center';hx.font='bold 11.05px '+FONT;hx.globalAlpha=0.56; // name tags: 20% less opaque (0.7 -> 0.56) and 15% smaller (13px -> 11.05px)
for(var k=0;k<bots.length;k++){
var b=bots[k];if(b.absent||b.dead||b.team!==ME.team)continue;
var V=lastVP,x=b.x+(b.ln||0)*Math.cos(b.yaw)*0.4,y=2.05*(b.cr?0.8:1),z=b.z+(b.ln||0)*Math.sin(b.yaw)*0.4;
var qx=V[0]*x+V[4]*y+V[8]*z+V[12],qy=V[1]*x+V[5]*y+V[9]*z+V[13],qw=V[3]*x+V[7]*y+V[11]*z+V[15];
if(qw<=0.2)continue;
var sx=(qx/qw*0.5+0.5)*W,sy=(1-(qy/qw*0.5+0.5))*H;
hx.fillStyle='rgba(0,0,0,0.55)';hx.fillText(b.name,sx+0.85,sy+0.85);
hx.fillStyle=ME.team===0?CATK:CDEF;hx.fillText(b.name,sx,sy);
}
hx.globalAlpha=1;
}
var SCAM=COB?MAPD.scam:[[58,19],[6,19]];
function siteCam(){return !pAlive&&bomb.site>=0&&(bomb.state==='planted'||!!bomb.exploded)&&aliveCount(ME.team)===0;}
function roundLabel(){if(score[0]>=12&&score[1]>=12)return 'SUDDEN DEATH';if(score[0]>=12||score[1]>=12)return 'MATCH POINT';if(rounds+1===HALF_AT)return 'LAST ROUND OF THE HALF';return 'ROUND '+(rounds+1)+' - FIRST TO '+WIN_ROUNDS;}
var hudSb=null,spEqB=null,spEqW,spEqT=1;
function drawHudSafe(){
var sb=(playing&&!pAlive&&!siteCam())?specB:null;hudSb=sb;
if(sb){
var sph=ph,sc2=cur,sl=lastIn,wq=WP[sb.wk],sa=wq.ammo,sr=wq.res;
var smo=ME.mo,skv=ME.kev;ME.mo=sb.mo||0;ME.kev=!!sb.kev;ph=sb.hp;cur=sb.wk;var ws=wq.s,p1=null,p2=null,ik;if(sb.inv)for(ik in sb.inv){if(WP[+ik]&&WP[+ik].s===1)p1=+ik;else if(WP[+ik]&&WP[+ik].s===2)p2=+ik;}
lastIn={1:ws===1?sb.wk:(p1!==null?p1:0),2:ws===2?sb.wk:(p2!==null?p2:2),3:4};
var siv=(!MP&&sb.inv&&sb.inv[sb.wk])?sb.inv[sb.wk]:null;wq.ammo=siv?siv.am:Math.max(0,Math.ceil((sb.am===undefined?30:sb.am)/30*wq.mag));wq.res=siv?siv.res:wq.mag*(wq.k===7?3:2);
drawHud();
ME.mo=smo;ME.kev=skv;ph=sph;cur=sc2;lastIn=sl;wq.ammo=sa;wq.res=sr;
}else drawHud();
if(playing&&pAlive&&!WP[cur].knife&&scopeA<0.5){var wc=WP[cur],msg=wc.ammo===0&&wc.res===0?'NO AMMO':((wc.ammo<=Math.floor(wc.mag*0.25)&&wc.res>0&&!reloading)?'RELOAD  [R]':'');if(msg){hx.textAlign='center';hx.font='bold 15px '+FONT;hx.fillStyle=(wc.ammo===0&&wc.res===0)?'#ff5a4a':'#ffd36b';hx.fillText(msg,W/2,H*0.66);}}
if(playing&&pAlive)drawTags();
if(playing&&perfOn){var pl=['FPS: '+perfFps],py0;if(MP){pl.push('PING: '+((S&&S.host)?'HOST':Math.round(mpRtt*1000)+' ms'));pl.push('PACKET LOSS: '+(mpSent>0?Math.min(100,Math.round(mpLost/mpSent*100)):0)+'%');}hx.save();hx.textAlign='right';hx.textBaseline='alphabetic';hx.font='11px '+FONT;for(py0=0;py0<pl.length;py0++){hx.fillStyle='rgba(0,0,0,0.6)';hx.fillText(pl[py0],W-9,17+py0*14);hx.fillStyle='#ffffff';hx.fillText(pl[py0],W-10,16+py0*14);}hx.restore();}
if(mpRecon&&MP&&playing){hx.save();hx.textAlign='center';hx.font='bold 18px '+FONT;hx.fillStyle='#ffd36b';hx.fillText('RECONNECTING...',W/2,64);hx.restore();}
if(playing&&!buyOpen&&document.pointerLockElement!==cv){hx.textAlign='center';hx.font='bold 16px '+FONT;hx.fillStyle='#ffd36b';hx.fillText('CLICK TO CAPTURE THE MOUSE',W/2,H*0.62);}
}
var greyV='';
// before a round starts the 3D view starts fully greyscale and gradually fades into colour across the freeze period,
// reaching full colour smoothly right as the round begins
function updGrey(){var v='';if(playing&&phase==='freeze'){var g=clamp(phT/3,0,1);if(phT<=0.02)g=0;if(g>0.002)v='grayscale('+g.toFixed(3)+')';}if(v!==greyV){greyV=v;cv.style.filter=v;}}
var cdLast=99;
function cdTick(){if(!playing||phase!=='freeze'){cdLast=99;return;}var c=Math.ceil(phT);if(c>3){cdLast=99;return;}if(c>=1&&c<cdLast){cdLast=c;snd('cdtick',c===1?1:0,1);}}
var frameErrT=0;
function frameErr(e,w){var m=String(e&&e.message||e);if(!frameErrT){frameErrT=1;try{console.error(w,e);}catch(x){}}
try{hx.save();hx.fillStyle='rgba(0,0,0,0.85)';hx.fillRect(0,0,W,44);hx.fillStyle='#ff6b6b';hx.font='13px monospace';hx.textAlign='left';hx.textBaseline='alphabetic';hx.fillText('ERROR in '+w+': '+m,10,18);hx.fillText(String((e&&e.stack)||'').split('\n')[1]||'',10,36);hx.restore();}catch(x){}}
function frame(now){
requestAnimationFrame(frame);
if(ssIdle){if(ssWarm<=0){last=now;return;}ssWarm--;} // hidden standby map: only a few warm-up frames, then it sleeps until it is swapped in
var rdt=Math.max(0,(now-last)/1000),dt=Math.min(0.05,rdt);last=now;gt+=dt;perfN++;perfT+=rdt;if(perfT>=0.5){perfFps=Math.round(perfN/perfT);perfN=0;perfT=0;}
// slow systems: when a frame took longer than 50ms the simulation catches up in several small steps (up to 150ms) instead of running in slow motion, so the game stays real-time and input feels immediate
try{if(playing){applyMouse();var rem=Math.min(0.15,rdt),sd;do{sd=Math.min(0.05,rem);rem-=sd;update(sd);updateBots(sd);updateSpots(sd);roundLogic(sd);}while(rem>0.0005&&playing);}
else{mY+=dt*0.15;menuPhys();smokeFog=0;fireBurn=0;}
updSmoke(dt);if(playing){updFX(dt);capWatch(dt);updBombSeen(dt);}
mpTick(dt);}catch(e){frameErr(e,'update');}
try{updGrey();cdTick();render();flashUI();}catch(e){frameErr(e,'render');}
try{drawHudSafe();if(playing&&K.Tab)drawBoard();}catch(e){frameErr(e,'hud');}
}
// ===== standby map: both maps are built at start. This page builds the other map in a hidden iframe; choosing that map swaps to it instantly (no reload, no rebuild) =====
// menu background only (purely visual): the map being left records where every background animation is, and the map taking over sets its own copies to those exact positions, so the background looks identical across a swap
var ssBgSnapD=null;
function ssBgSnap(){try{var bg=document.getElementById('menuBg');if(!bg||!bg.getAnimations)return null;return{t:Date.now(),a:bg.getAnimations({subtree:true}).map(function(x){return +x.currentTime||0;})};}catch(e){return null;}}
function ssBgApply(){try{var sn=ssBgSnapD;if(!sn)return;var bg=document.getElementById('menuBg');if(!bg||!bg.getAnimations)return;var l=bg.getAnimations({subtree:true});if(l.length!==sn.a.length)return;var el=Date.now()-sn.t;l.forEach(function(x,i){try{if(x.playbackRate===1)x.currentTime=sn.a[i]+el;}catch(e){}});}catch(e){}}
function ssView(on){try{var fe=ssSB?window.frameElement:null;if(fe){fe.style.visibility=on?'visible':'hidden';fe.style.pointerEvents=on?'auto':'none';}else{var wp=document.getElementById('wrap');if(wp)wp.style.visibility=on?'visible':'hidden';}}catch(e){}}
function ssPeer(map){try{var p=ssSB?window.parent.__ss:(ssFrame&&ssFrame.contentWindow?ssFrame.contentWindow.__ss:null);return(p&&p.ready&&p.map===map)?p:null;}catch(e){return null;}}
function ssMapSel(){var a=document.getElementById('mapSel'),b=document.getElementById('llMap');if(a)a.value=MAPID;if(b)b.value=MAPID;}
// settings (sensitivity, volume, crosshair, ...) are shared through localStorage; the sleeping map re-reads them when it wakes up
function ssSyncSettings(){
try{var v=parseFloat(localStorage.getItem('dd_sens'));if(v>0&&v!==sens){sensRange.value=v;sensRange.dispatchEvent(new Event('input'));}}catch(e){}
try{var u=parseFloat(localStorage.getItem('dd_vol'));if(u>=0&&u<=1&&u!==masterVol){volRange.value=u;volRange.dispatchEvent(new Event('input'));}}catch(e){}
try{if((localStorage.getItem('dd_lean')==='1')!==leanToggle)leanBtn.onclick();}catch(e){}
try{if((localStorage.getItem('dd_perf')==='1')!==perfOn)perfBtn.onclick();}catch(e){}
try{var rr0=parseInt(localStorage.getItem('dd_res'),10);if(rr0>=1&&rr0<=100&&rr0!==res3){resRange.value=rr0;resRange.dispatchEvent(new Event('input'));}}catch(e){}
try{var sn=localStorage.getItem('dd_name');if(sn)nameInput.value=sn;}catch(e){}
try{var xs=JSON.parse(localStorage.getItem('dd_xh'));if(xs&&xs.v===2){
[['len','xhLen'],['th','xhTh'],['gap','xhGap'],['dsz','xhDsz']].forEach(function(q){var el=document.getElementById(q[1]),n=xs[q[0]];if(el&&typeof n==='number'&&n!==XH[q[0]]){el.value=n;el.dispatchEvent(new Event('input'));}});
[['dot','xhDot'],['out','xhOut'],['fe','xhFe'],['me','xhMe']].forEach(function(q){var el=document.getElementById(q[1]),n=xs[q[0]]?1:0;if(el&&n!==XH[q[0]]){el.checked=!!n;el.dispatchEvent(new Event('change'));}});
if(typeof xs.col==='number'&&xs.col!==XH.col){var cb=document.getElementById('xhCols').children[xs.col];if(cb)cb.click();}
}}catch(e){}
}
function ssDeactivate(){
try{if(document.pointerLockElement&&document.exitPointerLock)document.exitPointerLock();}catch(e){}
try{if((document.fullscreenElement||document.webkitFullscreenElement)&&document.exitFullscreen)document.exitFullscreen();}catch(e){}
try{lobClose();}catch(e){}
try{if(MP||mpJoining||inLobby||mpHostLid||S)mpReset();}catch(e){}
try{var lp=document.getElementById('lobListPanel');resultEl.style.display='none';setPanel.style.display='none';namePanel.style.display='none';sidePanel.style.display='none';modePanel.classList.remove('errmode');modePanel.style.display='none';if(lp)lp.style.display='none';lobbyPanel.style.display='none';mainPanel.style.display='flex';}catch(e){}
ssMapSel();ssIdle=true;ssWarm=0;ssView(false);
}
function ssActivate(rs,my,snap){
ssBgSnapD=snap||null;if(typeof my==='number'&&isFinite(my))mY=my;ssBgApply();
ssIdle=false;ssWarm=0;ssView(true);ssMapSel();
try{requestAnimationFrame(ssBgApply);requestAnimationFrame(function(){requestAnimationFrame(ssBgApply);});}catch(e){}
try{window.focus();}catch(e){}
try{fit();}catch(e){}
try{last=performance.now();}catch(e){}
ssSyncSettings();
ssApplyResume(rs);
}
function ssSwap(map,resume){
var p=ssPeer(map);if(!p)return false;
try{sessionStorage.setItem('ss_map',map);}catch(e){}
var sn=ssBgSnap();
ssDeactivate();
try{p.activate(resume,mY,sn);}catch(e){ssIdle=false;ssView(true);return false;}
return true;
}
function ssCoverOff(){try{var m=document.getElementById('menu');if(m)m.classList.remove('ldg');}catch(e){}} // start-up finished: the header slides to its place and the buttons fade in
function ssCoverWait(){if(!ssFrame){ssCoverOff();return;}var n=0,iv=setInterval(function(){n++;if(ssPeer(MAPID==='de_cobble'?'de_dune':'de_cobble')||n>250){clearInterval(iv);ssCoverOff();}},60);}
function ssStartStandby(){
if(ssSB||ssFrame)return;
try{var other=MAPID==='de_cobble'?'de_dune':'de_cobble',f=document.createElement('iframe');
f.setAttribute('allow','autoplay; fullscreen; pointer-lock; gamepad');f.setAttribute('allowfullscreen','');f.setAttribute('aria-hidden','true');f.tabIndex=-1;
f.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;border:0;margin:0;padding:0;background:#000;z-index:2147483000;visibility:hidden;pointer-events:none';
f.src=location.pathname+'?ssmap='+other;ssFrame=f;document.body.appendChild(f);}catch(e){ssFrame=null;}
}
function ssApplyResume(rs){
function rsOff(){var e=document.getElementById('rsHide');if(e&&e.parentNode)e.parentNode.removeChild(e);}
if(!rs||!rs.m){rsOff();return;}
ME.name=String(rs.nick||'Player').slice(0,14);resultEl.style.display='none';mainPanel.style.display='none';
if(rs.m==='bots'){sidePanel.style.display='flex';rsOff();return;}
if(rs.m==='join'&&rs.lid){mpLid=String(rs.lid);mpOpen();rsOff();return;}
if(rs.m==='create'&&rs.name){modePanel.style.display='none';lobbyPanel.style.display='flex';lbA.innerHTML='';lbD.innerHTML='';lbStatus.style.color='#ffd36b';lbStatus.textContent='CONNECTING...';mpPost({a:'create',name:rs.name,cid:mpCid,map:MAPID}).then(function(r){if(r&&r.lid){mpLid=r.lid;mpOpen();}else mpFail(String((r&&r.err)||'COULD NOT CREATE LOBBY'));}).catch(function(){mpFail('COULD NOT REACH THE SERVER');});}
rsOff();
}
(function resumeAfterReload(){var rs=null;if(!ssSB){try{var raw=sessionStorage.getItem('ss_resume');if(raw){sessionStorage.removeItem('ss_resume');rs=JSON.parse(raw);}}catch(e){}}ssApplyResume(rs);})();
newMatch();
window.__ss={map:MAPID,ready:true,activate:ssActivate,deactivate:ssDeactivate};
if(!ssSB){ssStartStandby();ssCoverWait();} // the other map starts building right away, together with this one, while the centered header is showing
requestAnimationFrame(frame);
})();
</script>
</body>
</html>
`;
