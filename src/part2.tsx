export const part2 = String
  .raw`bomb.state='carried';bomb.carrier=e;bomb.fetch=null;
if(e===ME){setBanner('','You picked up the bomb',2);snd('kitup');}
else{e.plan=sitePlan(Math.random()<0.5?0:1,true);assign(e);}
}
function pickDefuser(){
var best=null,bd=1e9;
bots.forEach(function(b){if(b.dead||b.team!==1)return;var d=Math.hypot(b.x-bomb.x,b.z-bomb.z);if(d<bd){bd=d;best=b;}});
if(kit.holder&&kit.holder!==ME&&!kit.holder.dead&&kit.holder.team===1)best=kit.holder;
bomb.defuser=best;
if(best){best.route=[[bomb.x,bomb.z]];best.path=null;best.mode=0;}
}
function plantBomb(e){if(phase!=='live')return;if(MP){if(e===ME){netSend({t:'plant'});var psi=zoneAt(px,pz);if(psi>=0&&bomb.state==='carried'){bomb.state='planted';bomb.y=hAt(px,pz);bomb.carrier=null;bomb.x=px;bomb.z=pz;bomb.site=psi;bomb.timer=BOMB_T;bomb.dprog=0;bomb.dflag=false;bomb.defusing=false;bomb.bt=0;bomb.bc=0;bomb.pd=Date.now();setBanner('BOMB PLANTED','',2.5);snd('plant');}}return;}
var x=ex(e),z=ez(e),si=zoneAt(x,z);if(si<0)si=nearestSite(x,z);
bomb.state='planted';bomb.y=hAt(x,z);bomb.carrier=null;bomb.x=x;bomb.z=z;bomb.site=si;bomb.timer=BOMB_T;bomb.dprog=0;bomb.dflag=false;bomb.defusing=false;bomb.bt=0;bomb.bc=0;
giveMoney(e,300);setBanner('BOMB PLANTED','',2.5);snd('plant');
bots.forEach(function(b){if(!b.dead)assign(b);});
pickDefuser();
}
var defEnd=false;
// the round that wins the whole match gets its own banner + fanfare for the winning team (sc = scores after this round)
function matchWon(win,sc){return win>=0&&win===ME.team&&!!sc&&sc[win]>=WIN_ROUNDS;}
function endFx(win,sc,sub,mute){bomb.post=win===0&&bomb.state==='planted'&&!bomb.exploded; // attackers won with the bomb still armed
var mw=matchWon(win,sc),mine=win===ME.team;setBanner(mw?'MATCH WON':(mine?'ROUND WON':'ROUND LOST'),mw?'YOUR TEAM WINS THE GAME '+sc[win]+' - '+sc[1-win]:sub,END_T);if(!mute)snd(mw?'matchwin':(mine?'win':'lose'));}
var BOMB_R=20; // lethal radius (world units): covers the whole bombsite plus a good stretch around it
function bombFx(){var by=(bomb.y||0)+0.3;blasts.push({x:bomb.x,y:by,z:bomb.z,age:0,life:0.9,smax:5.5,w:0});puffBurst(bomb.x,by,bomb.z,22,1,6.5,1.0,3.2,0.6,1.9);}
function bombBlast(){boom=1.4;snd('boom');bombFx();bomb.exploded=true;bomb.et=0;if(pAlive&&Math.hypot(px-bomb.x,pz-bomb.z)<BOMB_R){ph=0;try{kill(null,ME);}catch(e){pAlive=false;}killedBy='THE BOMB';}bots.forEach(function(b){if(!b.dead&&Math.hypot(b.x-bomb.x,b.z-bomb.z)<BOMB_R){try{kill(null,b);}catch(e){b.dead=true;}}});}
function endRound(win,txt){
if(phase!=='live')return;
phase='end';phT=END_T;score[win]++;rounds++;defEnd=/defused/.test(txt||'');payRound(win);
endFx(win,score,(win===0?'Attackers':'Defenders')+' win - '+txt,false);
var acN=aceName();if(acN)banner.c=acN.toUpperCase()+' GOT AN ACE';
}
function aceName(){var i;if(rk>=5)return ME.name;for(i=0;i<bots.length;i++)if(!bots[i].absent&&(bots[i].rk||0)>=5)return bots[i].name;return '';}
function swapSides(){ME.team^=1;bots.forEach(function(b){b.team^=1;});score=[score[1],score[0]];swapped=true;ecoFresh=true;ws=[0,0];ls=[0,0];}
// ===================== ECONOMY / BUY SYSTEM =====================
var BUY_CAT=['SNIPER RIFLE','RIFLE','SMG','SHOTGUN','PISTOL','GRENADE','ARMOR'];
var GPRICE=[200,300,300,400];
var BUY=[
{id:'awm',n:'AWM',c:0,p:4800,w:5},{id:'akm',n:'AKM',c:1,p:2900,w:0},{id:'hk',n:'HK416-S',c:1,p:2700,w:1},{id:'famas',n:'FAMAS',c:1,p:2200,w:9},
{id:'mp7',n:'MP7',c:2,p:1600,w:6},{id:'mp9',n:'MP9-S',c:2,p:1300,w:8},{id:'b686',n:'BERETTA 686',c:3,p:1400,w:7},
{id:'b92',n:'BERETTA 92FS',c:4,p:0,w:2},{id:'glock',n:'GLOCK-18C',c:4,p:500,w:3},{id:'deagle',n:'DESERT EAGLE',c:4,p:800,w:10},
{id:'gr0',n:'FLASHBANG',c:5,p:200,g:0},{id:'gr1',n:'SMOKE GRENADE',c:5,p:300,g:1},{id:'gr2',n:'HE GRENADE',c:5,p:300,g:2},{id:'gr3',n:'MOLOTOV',c:5,p:400,g:3},
{id:'kev',n:'KEVLAR',c:6,p:800,k:1}];
var botBuyT=0,ecoFresh=true,ws=[0,0],ls=[0,0],buyOpen=false,buyCat=1,buyEl=null,buyHov=null,gIdx=0;
function ecoReset(e){e.pri=[];e.sec=2;e.kev=false;e.grs=[];}
function ecoOffer(){var a=(Math.random()*4)|0,b=(a+1+((Math.random()*3)|0))%4;return [a,b];}
function buyById(id){for(var i=0;i<BUY.length;i++)if(BUY[i].id===id)return BUY[i];return null;}
// returns '' when the purchase is allowed, otherwise the reason (same rules for the player, the bots and the server)
// in multiplayer a team with only one player on it is exempt from the bomb/defuser-carrier grenade rule
function soloTeam(e){return !!MP&&[ME].concat(bots).filter(function(x){return !x.absent&&x.team===e.team;}).length<2;}
function ecoCan(e,it,offer){
if(!it)return 'UNKNOWN ITEM';
// what you already own is checked FIRST, so an owned weapon / kevlar / grenade is always shown as owned in the buy menu even when you can no longer afford its price
if(it.w!==undefined){if(it.c<=3){if(e.pri.indexOf(it.w)>=0)return 'ALREADY OWNED';}else if(e.sec===it.w)return 'ALREADY OWNED';}
else if(it.g!==undefined){if(e.grs.indexOf(it.g)>=0)return 'ALREADY OWNED';}
else if(it.k){if(e.kev)return 'ALREADY EQUIPPED';}
if(it.g!==undefined&&e!==ME)return 'BOTS CANNOT BUY GRENADES';
if(it.p>(e.mo||0))return 'NOT ENOUGH MONEY';
if(it.w!==undefined){
if(it.c<=3){if(e.pri.length>=2)return 'PRIMARY SLOTS FULL';}
}else if(it.g!==undefined){
if((e===bomb.carrier||e.kit)&&!soloTeam(e))return 'BOMB / DEFUSER CARRIERS CANNOT BUY GRENADES';
if(!offer||offer.indexOf(it.g)<0)return 'NOT AVAILABLE THIS ROUND';
if(e.grs.length>=2)return 'GRENADE SLOTS FULL';
}
return '';
}
function ecoApply(e,it){
if(it.g!==undefined&&e!==ME)return;
e.mo=Math.max(0,(e.mo||0)-it.p);
if(it.w!==undefined){if(it.c<=3)e.pri.push(it.w);else e.sec=it.w;}
else if(it.g!==undefined)e.grs.push(it.g);
else if(it.k)e.kev=true;
}
function fillWeapon(w){var W=WP[w];W.ammo=W.mag||0;W.res=(W.mag||0)*(W.k===7?3:2);}
function botEquip(b){
var list=b.pri.concat([b.sec]),k;b.inv=b.inv||{};
list.forEach(function(w){var W=WP[w];b.inv[w]={am:W.mag,res:W.mag*(W.k===7?3:2)};});
for(k in b.inv)if(list.indexOf(+k)<0)delete b.inv[k];
b.wk=b.pri.length?b.pri[0]:b.sec;b.lwk=b.wk;b.rldK=undefined;b.gren=-1;
}
function botTry(b,id){if(id==='awm')return false;var it=buyById(id);if(!it||it.g!==undefined||ecoCan(b,it,null))return false;ecoApply(b,it);return true;}
function botBuy(b){
var res=b.kev?0:800,prefs=['akm','hk','famas','mp7','mp9','b686'],i,it;
if(Math.random()<0.4)prefs.unshift(prefs.splice(2,1)[0]);else if(Math.random()<0.3)prefs.unshift(prefs.splice(4,1)[0]);
if(b.pri.length<1){
for(i=0;i<prefs.length;i++){it=buyById(prefs[i]);if(it.p+res<=b.mo&&botTry(b,it.id))break;}
if(!b.pri.length&&b.mo>=1300&&b.mo<2000+res){/* nothing affordable with the reserve: spend it on the cheapest weapon */botTry(b,b.mo>=1600?'mp7':(b.mo>=1400?'b686':'mp9'));}
}
if(!b.kev&&b.mo>=800)botTry(b,'kev');
if(b.sec===2&&b.mo>=800&&(!b.pri.length||Math.random()<0.4))botTry(b,'deagle');
if(b.sec===2&&b.mo>=500&&(!b.pri.length||Math.random()<0.3))botTry(b,'glock');
}
function ecoStart(){
var all=[ME].concat(bots),fresh=ecoFresh;ecoFresh=false;
all.forEach(function(e){
var dead=(e===ME)?!pAlive:e.dead;
if(fresh){e.mo=800;ecoReset(e);}else{if(e.mo===undefined)e.mo=800;if(dead||e.pri===undefined)ecoReset(e);}
});
bots.forEach(function(b){b.grs=[];b.gren=-1;botEquip(b);});
botBuyT=2;                                  // bots wait 2 seconds into the pre-round phase before they buy
}
function botBuyAll(){botBuyT=0;bots.forEach(function(b){botBuy(b);botEquip(b);});}
function ecoSyncME(fillAll){
SLOTS[1]=ME.pri.slice();SLOTS[2]=[ME.sec];
lastIn[2]=ME.sec;lastIn[1]=ME.pri.length?(ME.pri.indexOf(lastIn[1])>=0?lastIn[1]:ME.pri[0]):ME.sec;
if(fillAll){ME.pri.concat([ME.sec]).forEach(fillWeapon);cur=lastIn[1];}
if(ME.pri.indexOf(cur)<0&&cur!==ME.sec&&!WP[cur].knife&&WP[cur].gr===undefined){cur=ME.pri.length?ME.pri[0]:ME.sec;}
if(ME.grs.length&&gType<0){gType=ME.grs[0];ME.gren=gType;}else if(!ME.grs.length){gType=-1;ME.gren=-1;gHold=false;}
}
function payRound(win){
ws[win]++;ls[win]=0;ws[1-win]=0;ls[1-win]++;
var wr=1800+Math.min(ws[win]-1,2)*200,lr=1200+Math.min(ls[1-win]-1,2)*200;
[ME].concat(bots).forEach(function(e){var alive=(e===ME)?pAlive:!e.dead;if(e.team===0&&win!==0&&alive&&!defEnd){e.dfBonus=0;return;}e.mo=Math.min(9000,(e.mo||0)+(e.team===win?wr:lr)+(e.dfBonus||0));e.dfBonus=0;});
}
function giveMoney(e,n){e.mo=Math.min(9000,(e.mo||0)+n);}
// ---- buy menu (DOM) ----
function buyReason(it){return ecoCan(ME,it,ME.offer||[]);}
function buyItems(){return BUY.filter(function(it){return it.c===buyCat&&(it.g===undefined||(ME.offer||[]).indexOf(it.g)>=0);});}
function drawIcon(cv2,id){
var g=cv2.getContext('2d'),W=cv2.width,H=cv2.height;g.clearRect(0,0,W,H);
var s=Math.min(W/128,H/50),ox=(W-120*s)/2,oy=(H-44*s)/2,GC='#e1ad36',BG='#2c2e31';
function P(a){g.beginPath();g.moveTo(ox+a[0][0]*s,oy+a[0][1]*s);for(var i=1;i<a.length;i++)g.lineTo(ox+a[i][0]*s,oy+a[i][1]*s);g.closePath();g.fill();}
function R(x0,y0,x1,y1){P([[x0,y0],[x1,y0],[x1,y1],[x0,y1]]);}
function C(x,y,r){g.beginPath();g.arc(ox+x*s,oy+y*s,r*s,0,6.2832);g.fill();}
function L(x0,y0,x1,y1,w){g.beginPath();g.lineWidth=w*s;g.moveTo(ox+x0*s,oy+y0*s);g.lineTo(ox+x1*s,oy+y1*s);g.stroke();}
g.fillStyle=GC;g.strokeStyle=GC;g.lineCap='round';g.lineJoin='round';
if(id==='akm'){R(2,14,36,17);R(6,11,9,14);R(30,12,64,19);P([[62,11],[92,11],[94,20],[62,20]]);P([[66,20],[76,20],[81,33],[85,41],[77,42],[69,35]]);P([[86,20],[93,20],[97,33],[90,34]]);P([[93,12],[118,15],[118,28],[106,29],[93,21]]);}
else if(id==='hk'){R(0,13,26,19);R(26,12,60,19);R(26,10,60,12);P([[58,9],[90,9],[90,20],[58,20]]);P([[64,20],[73,20],[73,36],[65,36]]);P([[82,20],[89,20],[92,32],[86,32]]);P([[90,13],[117,15],[118,26],[104,26],[90,22]]);R(40,7,46,10);R(76,7,84,9);}
else if(id==='awm'){R(0,17,62,20);R(0,15,9,22);R(38,8,68,13);R(44,13,46,17);R(60,13,62,17);P([[60,14],[94,14],[94,23],[60,23]]);P([[94,14],[118,18],[118,35],[105,35],[99,25],[94,25]]);R(70,23,80,30);L(24,20,17,36,2);L(28,20,35,36,2);}
else if(id==='mp7'){R(2,15,28,18);R(26,11,72,22);R(30,9,66,11);R(46,6,54,9);P([[48,22],[58,22],[59,41],[50,41]]);P([[62,22],[70,22],[74,36],[66,37]]);R(72,13,100,15);R(72,19,100,21);R(98,12,102,28);}
else if(id==='b686'){R(2,12,72,15.5);R(2,16.5,72,20);R(2,15.5,72,16.5);P([[36,20],[68,20],[68,26],[36,26]]);P([[70,10],[88,10],[88,24],[70,24]]);L(78,24,78,30,1.8);L(78,30,86,30,1.8);P([[88,12],[118,17],[118,33],[104,33],[96,24],[88,24]]);}
else if(id==='b92'){P([[10,11],[16,9],[88,9],[88,17],[10,17]]);P([[22,17],[82,17],[82,22],[22,22]]);P([[62,22],[82,22],[76,41],[58,41]]);L(50,22,50,29,2);L(50,29,60,29,2);R(86,8,90,13);}
else if(id==='glock'){R(14,8,86,17);P([[20,17],[84,17],[84,22],[20,22]]);P([[64,22],[84,22],[80,42],[62,42]]);L(50,22,50,30,2);L(50,30,60,30,2);R(84,8,88,12);g.fillStyle=BG;R(18,8,22,11);R(25,8,29,11);R(32,8,36,11);}
else if(id==='mp9'){R(0,13,34,22);g.fillStyle=BG;R(10,13,11,22);R(20,13,21,22);R(30,13,31,22);g.fillStyle=GC;R(32,11,76,23);R(34,8,70,11);R(50,5,58,8);P([[62,23],[72,23],[76,40],[66,41]]);L(52,23,52,29,2);L(52,29,62,29,2);P([[40,23],[47,23],[47,32],[40,32]]);R(76,13,102,15);R(76,19,102,21);R(100,10,105,28);g.fillStyle=BG;R(38,13,40,19);R(44,13,46,19);R(50,13,52,19);}
else if(id==='famas'){R(0,16,12,21);R(8,13,36,23);R(34,10,112,26);R(38,4,100,8);R(38,8,44,10);R(94,8,100,10);R(96,1,100,4);R(110,11,118,28);P([[58,26],[68,26],[70,40],[61,40]]);P([[76,26],[88,26],[91,42],[80,42]]);L(48,26,48,32,2);L(48,32,58,32,2);g.fillStyle=BG;R(42,5,92,7);R(60,13,64,17);}
else if(id==='deagle'){P([[6,8],[14,6],[94,6],[94,19],[6,19]]);R(14,19,94,24);P([[68,24],[92,24],[86,43],[63,43]]);L(52,24,52,32,2);L(52,32,66,32,2);R(0,11,6,16);R(88,3,92,6);g.fillStyle=BG;R(24,6,28,9);R(34,6,38,9);R(44,6,48,9);R(54,6,58,9);R(64,6,68,9);R(78,9,80,17);R(82,9,84,17);}
else if(id==='kev'){P([[34,4],[48,4],[52,10],[68,10],[72,4],[86,4],[96,14],[90,40],[30,40],[24,14]]);g.strokeStyle=BG;L(60,14,60,40,1.6);L(32,27,88,27,1.6);L(34,33,86,33,1.2);}
else if(id==='gr0'){R(46,13,74,40);R(48,8,72,13);P([[72,10],[80,12],[80,38],[74,38]]);g.lineWidth=2*s;g.beginPath();g.arc(ox+42*s,oy+7*s,4*s,0,6.2832);g.stroke();g.strokeStyle=BG;L(46,22,74,22,1.4);L(46,30,74,30,1.4);}
else if(id==='gr1'){R(48,14,72,41);C(60,14,12);R(54,3,66,8);P([[66,5],[78,8],[76,12],[66,10]]);g.strokeStyle=BG;L(48,22,72,22,1.6);L(48,32,72,32,1.6);}
else if(id==='gr2'){C(60,26,15);R(56,7,64,13);P([[64,9],[80,12],[78,16],[64,13]]);g.lineWidth=2*s;g.beginPath();g.arc(ox+48*s,oy+8*s,4*s,0,6.2832);g.stroke();g.strokeStyle=BG;L(46,22,74,22,1.2);L(46,30,74,30,1.2);L(60,12,60,40,1.2);}
else if(id==='gr3'){P([[54,12],[66,12],[66,18],[76,26],[76,41],[44,41],[44,26],[54,18]]);P([[60,1],[65,8],[63,12],[57,12],[55,6]]);g.strokeStyle=BG;L(44,30,76,30,1.6);L(44,36,76,36,1.2);}
}
function buildBuy(){
if(buyEl)return;
var st=document.createElement('style');
st.textContent='#buyM{position:absolute;left:0;top:0;width:100%;height:100%;display:none;align-items:center;justify-content:center;background:rgba(4,5,7,.55);z-index:25;font-family:"Bahnschrift","Segoe UI Semibold","Roboto Condensed",Arial,sans-serif;color:#e8e9eb;user-select:none}'
+'#buyM .bp{max-height:96vh;overflow-y:auto;box-sizing:border-box;width:min(96%,1020px);padding:14px 16px 10px;background:rgba(22,23,25,.94);border:1px solid #3c3e41;border-radius:4px;box-shadow:0 12px 44px rgba(0,0,0,.65)}'
+'#buyM .bh{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}#buyM .bt{font-size:13px;letter-spacing:2px;color:#9b9ea3}#buyM .bm{font-size:26px;font-weight:bold;color:#7dff9a}'
+'#buyM .bcols{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}#buyM .bch{font-size:17px;font-weight:bold;color:#fff;margin-bottom:8px;white-space:nowrap}#buyM .bch i{font-style:normal;color:#9b9ea3;font-weight:normal;font-size:13px;margin-right:8px}'
+'#buyM .bcard{position:relative;height:78px;margin-bottom:8px;background:linear-gradient(180deg,#36383c,#26282b);border:1px solid #4d4f53;border-radius:3px;cursor:pointer;overflow:hidden}'
+'#buyM .bcard:hover{border-color:#fff}#buyM .bcard.own{border-color:#7dff9a}#buyM .bcard.no{opacity:.5;cursor:not-allowed}#buyM .bcard.no:hover{border-color:#4d4f53}'
+'#buyM .bcard canvas{position:absolute;left:8px;right:8px;top:16px;width:calc(100% - 16px);height:46px}'
+'#buyM .bnum{position:absolute;left:7px;top:4px;font-size:12px;color:#9b9ea3}#buyM .bnm{position:absolute;right:8px;top:4px;font-size:12px;color:#d3d5d8;letter-spacing:.5px;text-align:right}'
+'#buyM .bpr{position:absolute;right:8px;bottom:4px;font-size:13px;font-weight:bold;color:#b9bcc1}#buyM .bcard.no .bpr{color:#ff7b6b}#buyM .bcard.own .bpr{color:#7dff9a}'
+'#buyM .bf{margin-top:2px;padding-top:6px;font-size:12px;color:#ffb82e;letter-spacing:1px;text-align:center;display:none}';
document.head.appendChild(st);
buyEl=document.createElement('div');buyEl.id='buyM';
buyEl.innerHTML='<div class="bp"><div class="bh"><div class="bt">BUY MENU   -   <span id="buyT"></span></div><div class="bm" id="buyMo"></div></div><div class="bcols" id="buyCols"></div><div class="bf" id="buyF"></div></div>';
document.getElementById('stage').appendChild(buyEl);
buyEl.addEventListener('mousedown',function(e){e.stopPropagation();});
buyEl.addEventListener('contextmenu',function(e){e.preventDefault();});
}
var BUY_DESC={akm:'HIGH DAMAGE ASSAULT RIFLE',hk:'ACCURATE, FAST FIRING RIFLE',awm:'BOLT-ACTION SNIPER RIFLE',mp7:'FAST SMG, BEST AT CLOSE RANGE',b686:'DOUBLE-BARREL SHOTGUN, 5 PELLETS PER SHOT',b92:'STANDARD ISSUE PISTOL',glock:'BURST-FIRE PISTOL',mp9:'SUPPRESSED SMG, VERY HIGH FIRE RATE',famas:'FULL-AUTO BULLPUP RIFLE',deagle:'HAND CANNON: 2 BODY SHOTS, 1 HEADSHOT',kev:'TAKE NORMAL DAMAGE INSTEAD OF +2%',gr0:'BLINDS PLAYERS AND BOTS IN VIEW',gr1:'BLOCKS VISION FOR 14 SECONDS',gr2:'HIGH EXPLOSIVE DAMAGE IN A RADIUS',gr3:'FIRE ON THE GROUND, DAMAGE OVER TIME'};
function buyInfo(){var el=document.getElementById('buyF');if(!el)return;var c=((bomb&&bomb.carrier===ME)||ME.kit)&&!soloTeam(ME);el.innerHTML=(c?'PLAYERS CARRYING THE BOMB OR DEFUSER CANNOT PURCHASE GRENADES<br>':'')+'NO REFUNDS  -  YOU CAN BUY A MAXIMUM OF 2 PRIMARY WEAPONS';el.style.display='block';}
function renderBuy(){
if(!buyEl)return;
var cols=document.getElementById('buyCols'),offer=ME.offer||[];
var defs=[['Equipment',['kev']],['Pistols',['b92','glock','deagle']],['Mid-Tier',['mp9','b686','mp7']],['Primary',['famas','hk','akm','awm']],['Grenades',BUY.filter(function(it){return it.g!==undefined&&offer.indexOf(it.g)>=0;}).map(function(it){return it.id;})]];
cols.innerHTML='';
defs.forEach(function(df,ci){
var col=document.createElement('div'),h=document.createElement('div');h.className='bch';h.innerHTML='<i>'+(ci+1)+'</i>'+df[0];col.appendChild(h);
df[1].forEach(function(id,ii){
var it=buyById(id);if(!it)return;
var why=buyReason(it),owned=(why==='ALREADY OWNED'||why==='ALREADY EQUIPPED'),d=document.createElement('div');
d.className='bcard'+(owned?' own':(why?' no':''));
d.innerHTML='<span class="bnum">'+(ii+1)+'</span><span class="bnm">'+it.n+'</span><canvas width="300" height="92"></canvas><span class="bpr">'+(it.p?'$'+it.p:'FREE')+'</span>';
drawIcon(d.querySelector('canvas'),it.id);

d.onclick=function(){buyClick(it);};
col.appendChild(d);
});
cols.appendChild(col);
});
buyInfo();
document.getElementById('buyMo').textContent='$'+(ME.mo||0);
document.getElementById('buyT').textContent='BUY TIME  '+Math.max(0,Math.ceil(phT))+'s';
}
function buyClick(it){
if(!buyOpen)return;
var why=buyReason(it);if(why){snd('empty');return;}
if(MP){try{snd('buy');}catch(e){}netSend({t:'buy',id:it.id});return;}
ecoApply(ME,it);try{buyEquipME(it);}catch(e){try{ecoSyncME(false);}catch(e2){}}try{snd('buy');}catch(e){}renderBuy();
}
function buyEquipME(it){
if(it.w!==undefined){var oc=cur,lost=(ME.pri.indexOf(oc)<0&&oc!==ME.sec&&!WP[oc].knife&&WP[oc].gr===undefined);fillWeapon(it.w);ecoSyncME(false);if(lost)cur=oc;var pri=it.c<=3,hadPri=pri?(ME.pri.length>1):(ME.pri.length>0);if(pri){if(!hadPri)lastIn[1]=it.w;}else lastIn[2]=it.w;var ownedCur=ME.pri.indexOf(cur)>=0||ME.sec===cur||WP[cur].knife;if(!hadPri||!ownedCur)switchTo(it.w);if(lost&&cur!==it.w)cur=it.w;}
else ecoSyncME(false);
}
function openBuy(){if(!playing||!pAlive||phase!=='freeze'||buyOpen||gAnim>=0)return;buyOpen=true;K={};mouseDown=false;gHold=false;if(document.pointerLockElement)document.exitPointerLock();buildBuy();renderBuy();buyEl.style.display='flex';}
function closeBuy(){if(!buyOpen)return;buyOpen=false;if(buyEl)buyEl.style.display='none';if(playing)tryLock();}
function buyTick(){if(buyOpen){if(phase!=='freeze'||!pAlive||!playing)closeBuy();else{document.getElementById('buyMo').textContent='$'+(ME.mo||0);document.getElementById('buyT').textContent='BUY TIME  '+Math.max(0,Math.ceil(phT))+'s';}}}
function startRound(){
clearDecals();feed=[];specB=null;scoped=false;scopeA=0;pNoise=0;rescopeT=0;shk=0;scopeLock=0;rk=0;leanTog=0;ME.hit2=null;bots.forEach(function(b){b.hit2=null;b.rk=0;});
phase='freeze';phT=FREEZE_T;roundT=ROUND_T;pProg=0;boom=0;
ecoStart();
bomb={state:'carried',carrier:null,x:0,z:0,site:-1,timer:0,dprog:0,dflag:false,defusing:false,defuser:null,fetch:null,bt:0};
var all=[ME].concat(bots),ai=0,di=0,atk=[],zi=0;
var ZS=COB?[[0,2,0,2,1],[0,0,2,2,1],[0,2,0,2,0],[0,0,2,2,2],[0,2,2,0,1],[0,0,0,2,2]]:[[0,2,0,2,1],[0,0,0,2,1],[0,2,2,2,1],[0,2,1,1,1],[0,0,2,2,2],[1,1,0,2,0]],zones=ZS[(Math.random()*ZS.length)|0].slice().sort(function(){return Math.random()-0.5;});
all.forEach(function(e){
var sp=e.team===0?ATK_SP[ai++]:DEF_SP[di++],yw=e.team===0?MAP_ATK_YAW:MAP_DEF_YAW;
if(e===ME){
px=sp[0];pz=sp[1];yaw=yw;pitch=0;jz=hAt(px,pz);vz=0;onGround=true;ph=100;pAlive=true;pvx=0;pvz=0;leanA=0;
WP.forEach(function(w){w.ammo=w.mag||0;w.res=(w.mag||0)*(w.k===7?3:2);});
ecoSyncME(true);reloading=false;bsLeft=0;punchP=0;punchY=0;mouseDown=false;switchT=0;swingT=1;stabT=0;WP.forEach(function(w){w.rdy=0;});cd=0.25;
}else{
e.x=sp[0];e.z=sp[1];e.jy=hAt(sp[0],sp[1]);e.yaw=yw;e.hp=100;e.dead=false;e.fall=0;e.tgt=null;e.vis=false;e.path=null;e.route=[];e.mode=0;
e.react=0;e.lost=0;e.burst=0;e.bn=0;e.am=30;e.rld=0;e.fcd=0.5;e.stT=0;e.strafe=1;e.shootLock=0;e.moving=false;e.spot=0;e.prog=0;e.plan=null;e.face=null;e.faceT=0;e.ls=null;e.hurt=0;e.flash=0;e.kick=0;e.pt=Math.random()*0.15;
botEquip(e);
}
if(e.team===0)atk.push(e);
});
var car=atk[(Math.random()*atk.length)|0];
bomb.carrier=car;if(car.kev)car.kevRef=1;car.kev=true;
var allE=[ME].concat(bots),defs=allE.filter(function(e){return e.team===1;}),kh=defs.length?defs[(Math.random()*defs.length)|0]:null;
allE.forEach(function(e){e.kit=false;e.blind=0;});
if(kh){kh.kit=true;if(kh.kev)kh.kevRef=1;kh.kev=true;kit={state:'carried',holder:kh,x:0,z:0,fetch:null};}else kit={state:'none',holder:null,x:0,z:0,fetch:null};
allE.forEach(function(e){if(e.kevRef){e.kevRef=0;e.mo=Math.min(9000,(e.mo||0)+50);}});
allE.forEach(function(e){if((e.kit||e===car)&&e.grs&&e.grs.length){e.grs.length=0;e.mo=Math.min(9000,(e.mo||0)+50);}});
allE.forEach(function(e){e.gren=-1;});ME.offer=ecoOffer();gType=ME.grs.length?ME.grs[0]:-1;ME.gren=gType;gIdx=0;gHold=false;gAnim=-1;gReq=0;gSpawned=false;nades.length=0;clouds.length=0;fires.length=0;blasts.length=0;gpuf.length=0;SHELLS.length=0;selfSnd={};ringR=0;ringA=0;flashT=0;smokeFog=0;fireBurn=0;fireDmgT=0.5;
var pri=Math.random()<0.5?0:1;strat=(Math.random()*5)|0;var sc3=0;
atk.forEach(function(e){if(e===ME)return;var si=strat===0?0:(strat===1?1:(strat===2?((sc3++)%2):(e===car?pri:(Math.random()<0.65?pri:1-pri))));e.plan=sitePlan(si,e===car);});
bots.forEach(function(b){
if(b.team===1){var h=HOLD[zones[zi++%zones.length]];b.plan={spot:cp(h[(Math.random()*h.length)|0]),hold:h};}
});
bots.forEach(function(b){assign(b);});
setBanner('ROUND '+(rounds+1),(swapped?'Sides switched - ':'')+'You are '+(ME.team===0?'an Attacker':'a Defender')+(car===ME?' - you carry the bomb':'')+(ME.kit?' - you have the defuse kit':''),FREEZE_T);if(score[0]>=12&&score[1]>=12)setBanner('SUDDEN DEATH','One round decides the match',FREEZE_T);else if(score[0]>=12||score[1]>=12){setBanner('MATCH POINT',(score[ME.team]>=12?'Your team':'The enemy team')+' is on match point',FREEZE_T);snd('rdalert');}else if(rounds+1===HALF_AT){setBanner('LAST ROUND OF THE HALF','Sides switch after this round',FREEZE_T);snd('rdalert');}banner.intro=true;
swapped=false;
}
function newMatch(){
ecoFresh=true;ws=[0,0];ls=[0,0];
score=[0,0];rounds=0;swapped=false;ME.team=startSide;ME.kills=0;ME.deaths=0;ME.assists=0;
bots.forEach(function(b,i){b.team=startSide===0?(i<4?0:1):(i<5?0:1);b.kills=0;b.deaths=0;b.assists=0;});
shuffleBotNames();
startRound();
}
function endMatch(){
var wn=score[0]>score[1]?0:1,mine=(wn===ME.team);
resultEl.innerHTML=(mine?'VICTORY':'DEFEAT')+'<span>'+(wn===0?'ATTACKERS':'DEFENDERS')+' WON THE MATCH '+score[wn]+' - '+score[1-wn]+'</span><span>YOU: '+ME.kills+' KILLS / '+ME.deaths+' DEATHS</span>';
resultEl.style.display='block';
inMatch=false;showMenu();newMatch();
}
function roundLogic(dt){if(MP){mpRoundLocal(dt);return;}
if(banner.t>0)banner.t-=dt;
if(boom>0)boom-=dt*0.8;if(bomb.exploded)bomb.et=(bomb.et||0)+dt;
if(phase==='freeze'){phT-=dt;if(botBuyT>0){botBuyT-=dt;if(botBuyT<=0)botBuyAll();}if(phT<=0){if(botBuyT>0)botBuyAll();phase='live';banner.a='GO!';snd('go');}return;}
if(phase==='end'){
if(bomb.post&&!bomb.exploded){bombBeepStep(dt);bomb.timer-=dt;if(bomb.timer<=0)bombBlast();}
phT-=dt;
if(phT<=0){
if(Math.max(score[0],score[1])>=WIN_ROUNDS){endMatch();return;}
if(rounds===HALF_AT||rounds>=2*HALF_AT)swapSides();
startRound();
}
return;
}
roundT-=dt;
if(bomb.state==='dropped'){
if(pAlive&&ME.team===0&&Math.hypot(px-bomb.x,pz-bomb.z)<1.4&&Math.abs(jz-(bomb.y||0))<1.3)giveBomb(ME);
else{
fetchT-=dt;
if(!bomb.fetch||bomb.fetch.dead){
var best=null,bd=1e9;
bots.forEach(function(b){if(b.dead||b.team!==0)return;var d=Math.hypot(b.x-bomb.x,b.z-bomb.z);if(d<bd){bd=d;best=b;}});
bomb.fetch=best;if(best)assign(best);
}
if(bomb.fetch&&Math.hypot(bomb.fetch.x-bomb.x,bomb.fetch.z-bomb.z)<((bomb.y||0)>0?2.6:1.4))giveBomb(bomb.fetch);
}
}
if(bomb.state==='planted'){
bombBeepStep(dt);
bomb.timer-=dt;
if(bomb.dwt>0)bomb.dwt-=dt;if(!(bomb.dwt>0))bomb.dwho=null;
if(bomb.dflag){bomb.dprog+=dt;bombTick(1,bomb.x,bomb.z,dt);}else bomb.dprog=0;
bomb.defusing=bomb.dflag;bomb.dflag=false;
if(!bomb.defuser||bomb.defuser.dead)pickDefuser();
if(bomb.timer<=0){bombBlast();endRound(0,'the bomb detonated');return;}
if(bomb.dprog>=(bomb.dkit?DEFKIT_T:DEFUSE_T)){var dfE=bomb.dwho||bomb.defuser;if(dfE)dfE.dfBonus=300;endRound(1,'the bomb was defused');return;}
}
if(kit.state==='dropped'){
if(pAlive&&ME.team===1&&!ME.kit&&Math.hypot(px-kit.x,pz-kit.z)<1.4&&Math.abs(jz-(kit.y||0))<1.3)giveKit(ME);
else{
if(!kit.fetch||kit.fetch.dead||kit.fetch.kit){var kb=null,kd=1e9;bots.forEach(function(b){if(b.dead||b.team!==1||b.kit)return;var d=Math.hypot(b.x-kit.x,b.z-kit.z);if(d<kd){kd=d;kb=b;}});kit.fetch=kb;if(kb)assign(kb);}
if(kit.fetch&&Math.hypot(kit.fetch.x-kit.x,kit.fetch.z-kit.z)<((kit.y||0)>0?2.6:1.4))giveKit(kit.fetch);
}
}
var aa=aliveCount(0),da=aliveCount(1);
if(da===0){endRound(0,'Defenders eliminated');return;}
if(aa===0&&bomb.state!=='planted'){endRound(1,'Attackers eliminated');return;}
if(roundT<=0&&bomb.state!=='planted'){endRound(1,'time ran out');return;}
}
function giveKit(e){kit.state='carried';kit.holder=e;kit.fetch=null;e.kit=true;if(e===ME){setBanner('','You picked up the defuse kit',2);snd('kitup');}}
function kill(src,victim){
if(!MP&&victim!==ME&&src&&src!==victim&&src.team!==victim.team)alertAllies(victim,src);
var vx=ex(victim),vz=ez(victim),vy=(victim===ME)?nadeFloor(vx,vz,jz+0.05):0,k;if(victim.hit2){for(var hk in victim.hit2){var ht=victim.hit2[hk];if(ht!==src&&ht.team!==victim.team)ht.assists=(ht.assists||0)+1;}victim.hit2=null;}
if(victim===ME){pAlive=false;killedBy=src?(src===ME?'YOURSELF':src.name):'';mouseDown=false;pProg=0;specB=null;scoped=false;gHold=false;gAnim=-1;gReq=0;flashT=0;}
else{victim.dead=true;victim.fall=0;victim.tgt=null;victim.path=null;victim.route=[];}
victim.deaths++;victim.blind=0;
if(victim.kit){victim.kit=false;kit.state='dropped';kit.holder=null;kit.x=vx;kit.z=vz;kit.y=vy;kit.fetch=null;}
if(src&&src!==victim)src.kills++;if(!MP&&src&&src!==victim&&victim.team!==src.team)giveMoney(src,((src===ME?(!gHold&&WP[cur]&&WP[cur].knife):(WP[src.wk|0]&&WP[src.wk|0].knife)))?750:200);if(src&&src!==ME&&src!==victim&&victim.team!==src.team)src.rk=(src.rk||0)+1;if(phase==='end'&&src&&src.rk>=5)banner.c=String(src.name).toUpperCase()+' GOT AN ACE';if(src===ME&&victim!==ME&&victim.team!==ME.team){rk++;snd('kill',null,rk);if(rk>=5){if(phase==='end')banner.c=String(ME.name).toUpperCase()+' GOT AN ACE';else setBanner('ACE','Five kills this round',2.5);}}
feed.push({t:4,txt:(src&&src!==victim?src.name:(src?victim.name:'BOMB'))+'  >  '+victim.name});if(feed.length>5)feed.shift();
if(bomb.state==='carried'&&bomb.carrier===victim){bomb.state='dropped';bomb.carrier=null;bomb.x=vx;bomb.z=vz;bomb.y=vy;bomb.fetch=null;}
if(src&&src!==victim&&src.team!==victim.team){
for(k=0;k<bots.length;k++){
var a=bots[k];if(a.dead||a.team!==victim.team||a.tgt||bomb.carrier===a)continue;
if(Math.hypot(a.x-vx,a.z-vz)<32&&Math.random()<0.8){a.mode=2;a.ls={x:ex(src),z:ez(src)};a.route=[];goTo(a,ex(src)+(Math.random()-0.5)*4,ez(src)+(Math.random()-0.5)*4);}
}
}
}
function mpPredict(e,amt){
if(e.dead||phase!=='live')return;
var now=Date.now(),w=Math.max(120,mpRtt*900),pend=0,i,cap=(hitHead?WP[cur].hd:(WP[cur].knife?stabDmg:WP[cur].dmg))||amt;
amt=Math.round(Math.min(amt,cap)*10)/10;
e.ph=(e.ph||[]).filter(function(x){return now-x[0]<w;});
for(i=0;i<e.ph.length;i++)pend+=e.ph[i][1];
e.ph.push([now,amt]);
if(e.hp-pend-amt<=0){mpKill({k:myId,v:e.nid,h:hitHead?1:0});e.predK=now;}
}
function damage(e,amt,src){if(phase==='end')return; // post-round: only the bomb blast (which uses kill) can hurt
if(!MP&&!e.kev)amt*=1.02;if(MP){if(src===ME&&e!==ME&&e.remote){netSend({t:'hit',id:e.nid,dmg:Math.round(amt*10)/10,h:hitHead?1:0,w:cur});mpPredict(e,amt);}return;}if(src&&src!==e&&src.team!==e.team&&!isDead(e)){(e.hit2||(e.hit2={}))[src===ME?'m':src.id]=src;}
if(e===ME){if(!pAlive)return;ph-=amt;if(ph<=50&&ME.kev)ME.kev=false;dmgT=0.5;pProg=0;hurtSnd();if(ph<=0){ph=0;kill(src,ME);}}
else{
if(e.dead)return;e.hp-=amt;if(e.hp<=50&&e.kev)e.kev=false;e.hurt=0.12;
if(src&&src!==e&&src.team!==e.team){
// react to being shot: snap toward the attacker (even if busy with another target when the attacker is closer), call allies and dodge sideways
var shd=Math.hypot(ex(src)-e.x,ez(src)-e.z);
if(!e.tgt||isDead(e.tgt)||!e.vis||shd<Math.hypot(ex(e.tgt)-e.x,ez(e.tgt)-e.z)*0.8){if(e.tgt!==src){e.tgt=src;e.ah=Math.random()<0.22;alertAllies(e,src);}e.vis=false;e.ls={x:ex(src),z:ez(src)};e.react=0.066*1.25*1.3*1.3*1.2*1.085*1.05;e.vgr=0.9+Math.random()*0.5;e.lost=0;if(!((e.burst||0)>0)){e.path=null;e.route=[];}}
e.strafe=Math.random()<0.5?-1:1;e.stT=0.6+Math.random()*0.5;
}
if(e.hp<=0)kill(src,e);
}
}
var PENR={1:1.0,2:0.35,3:0.3,4:0.6};
function knifeMv(){for(var i=0;i<WP.length;i++)if(WP[i].knife)return WP[i].mv||1;return 1.1;}
function cellH(g){return g===1?WH:(g===2?CH:LOWH);}
function rayPen(o,d,pen){
var segs=[],holes=[],open=true,a=0,mul=1,cost=0,stop=1e9,cx=Math.floor(o[0]/CS),cz=Math.floor(o[2]/CS),sx=d[0]>0?1:-1,sz=d[2]>0?1:-1;
var tdx=d[0]!==0?CS/Math.abs(d[0]):1e30,tdz=d[2]!==0?CS/Math.abs(d[2]):1e30;
var tmx=d[0]!==0?((d[0]>0?(cx+1)*CS-o[0]:o[0]-cx*CS)/Math.abs(d[0])):1e30;
var tmz=d[2]!==0?((d[2]>0?(cz+1)*CS-o[2]:o[2]-cz*CS)/Math.abs(d[2])):1e30;
var tg=d[1]<-1e-6?-o[1]/d[1]:1e30,tin=0,nin=[0,1,0],done=false;
for(var n=0;n<300&&!done;n++){
if(cx<0||cz<0||cx>=N||cz>=N)break;
var tout=Math.min(tmx,tmz),lastc=false;
if(tg<=tout){tout=tg;lastc=true;}
var g=G[cz*N+cx],fhp=HT[cz*N+cx]*HQ,g0p=g,ts=-1,te=-1;if(!g&&fhp>0)g=1;
if(g){
var H=(g0p?cellH(g)+(g===1?0:fhp):fhp),yi=o[1]+d[1]*tin;ts=tin;te=tout;
if(d[1]>1e-9){if(yi>H)ts=-1;else te=Math.min(tout,tin+(H-yi)/d[1]);}
else if(d[1]<-1e-9){var yo=o[1]+d[1]*tout;if(yo>H)ts=-1;else ts=Math.max(tin,tin+(H-yi)/d[1]);}
else if(yi>H)ts=-1;
if(ts>=0&&te-ts<1e-6)ts=-1;
}
if(ts<0){
if(!open){open=true;a=tin;mul=0.5;}
}else{
if(ts>tin+1e-6&&!open){open=true;a=tin;mul=0.5;}
if(open){segs.push([a,ts,mul]);open=false;holes.push([ts,ts>tin+1e-6?[0,1,0]:nin]);}
cost+=(te-ts)*(PENR[g]||1);
if(cost>pen){stop=segs.length?segs[segs.length-1][1]:ts;done=true;break;}
if(te<tout-1e-6){open=true;a=te;mul=0.5;}
}
if(lastc){
if(open){segs.push([a,tout,mul]);open=false;holes.push([tout,[0,1,0]]);}
stop=segs.length?segs[segs.length-1][1]:tout;done=true;break;
}
if(tmx<tmz){tin=tmx;tmx+=tdx;cx+=sx;nin=[-sx,0,0];}else{tin=tmz;tmz+=tdz;cz+=sz;nin=[0,0,-sz];}
}
if(!done&&open){segs.push([a,1e9,mul]);stop=1e9;}
else if(!done&&!open){stop=segs.length?segs[segs.length-1][1]:0;}
return {segs:segs,stop:stop,holes:holes};
}
var FALL=null,pelSnd=false,pelMode=false;
function fallMul(t){var f=FALL,u=(t-f[0])/(f[1]-f[0]);return u<=0?1:(u>=1?f[2]:1-u*(1-f[2]));}
// bullet-hole position: the wall-top cornice, battlements and tower rims stick out past the wall face, so holes there sit further out or they end up hidden inside the mesh
function decPos(o,d,t,n){var y=o[1]+d[1]*t,k=0.012;return [o[0]+d[0]*t+n[0]*k,y+n[1]*k,o[2]+d[2]*t+n[2]*k];}
// bullet tracers (every weapon except the HK416-S, for players and bots): a bright streak that flies from the muzzle to where the bullet ended
var TRC=[],TRCAM=[0,0,0],trcPend=false;
// fixes a tracer's start point (the barrel tip) and aims it from there at the point where the bullet ended
function trcSet(q,mx,my,mz){var vx=q.ex-mx,vy=q.ey-my,vz=q.ez-mz,l=Math.sqrt(vx*vx+vy*vy+vz*vz);if(l<1.2){q.dead=1;q.pend=false;return;}
q.sx=mx;q.sy=my;q.sz=mz;q.dx=vx/l;q.dy=vy/l;q.dz=vz/l;q.T=l;q.len=Math.min(2.2,l*0.5);q.life=l/q.sp+0.06;q.t0=gt;q.pend=false;}
// the player's own tracers wait for the viewmodel to be drawn, so they start exactly at the barrel tip of the gun on screen (recoil, kick and lean included)
function trcResolveAll(mx,my,mz){for(var i=0;i<TRC.length;i++)if(TRC[i].pend)trcSet(TRC[i],mx,my,mz);trcPend=false;}
// bullet tracers (every weapon except the HK416-S, MP9-S and knife, for players and bots): a soft, short, translucent streak from the barrel to where the bullet ended
function addTracer(src,o,d,t,w0){var wi=w0!==undefined?w0:(src===ME?cur:(src.wk|0));if(wi===1||wi===8||!WP[wi]||WP[wi].knife)return;
if(!(t<1e8))t=90;t=Math.min(t,120);
var q={ex:o[0]+d[0]*t,ey:o[1]+d[1]*t,ez:o[2]+d[2]*t,sx:0,sy:0,sz:0,dx:0,dy:0,dz:1,T:t,len:1,t0:gt,sp:300,life:1,pend:false};
if(src===ME){q.pend=true;q.sx=o[0]+Math.cos(yaw)*0.2+d[0]*0.6;q.sy=o[1]-0.2+d[1]*0.6;q.sz=o[2]+Math.sin(yaw)*0.2+d[2]*0.6;trcPend=true;}
else{var bz=BOTMZ[wi],bh=BOTMH[wi];if(bz===undefined)return;var yw=src.yaw!==undefined?src.yaw:(src.tyaw||0),ln=(src.ln||0)*0.1;
trcSet(q,src.x+Math.sin(yw)*bz+Math.cos(yw)*ln,bh*(src.cr?0.8:1)+(src.jy||0),src.z-Math.cos(yw)*bz+Math.sin(yw)*ln);if(q.dead)return;}
if(TRC.length>48)TRC.shift();TRC.push(q);}
// multiplayer: other players' shots get the same tracer (their aim pitch is not sent, so it flies along their facing direction until it hits a wall)
function mpTracer(e,wk){var yw=e.yaw!==undefined?e.yaw:(e.tyaw||0),d=[Math.sin(yw),0,-Math.cos(yw)],o=[e.x,1.5+(e.jy||0),e.z];rayGrid(o,d);addTracer(e,o,d,RT,wk);}
function castShot(src,o,d,dmg,pen){
var segs=null,best,nrm,holes=null,he=null,hd=false,hm=1,k;
if(pen>0){var R=rayPen(o,d,pen);segs=R.segs;best=R.stop;holes=R.holes;nrm=[0,1,0];
// thin wooden door: penetrates like a box (same cost per unit as crates, halves the damage behind it) or stops the bullet when it is too weak
var tdv=rayDoorIv(o,d);if(tdv&&tdv[0]<best){var dta=tdv[0],dtb=tdv[1],dsg=[],dho=[],ds0,dh0;
if((dtb-dta)*0.35>pen){for(k=0;k<segs.length;k++){ds0=segs[k];if(ds0[0]<dta)dsg.push([ds0[0],Math.min(ds0[1],dta),ds0[2]]);}for(k=0;k<holes.length;k++)if(holes[k][0]<dta)dho.push(holes[k]);dho.push([dta,tdv[2]]);segs=dsg;holes=dho;best=dta;}
else{for(k=0;k<segs.length;k++){ds0=segs[k];if(ds0[1]<=dta)dsg.push(ds0);else if(ds0[0]>=dtb)dsg.push([ds0[0],ds0[1],ds0[2]*0.5]);else{if(ds0[0]<dta)dsg.push([ds0[0],dta,ds0[2]]);if(ds0[1]>dtb)dsg.push([dtb,ds0[1],ds0[2]*0.5]);}}
for(k=0;k<holes.length;k++)dho.push(holes[k]);dho.push([dta,tdv[2]]);dho.push([dtb,tdv[3]]);dho.sort(function(p,q){return p[0]-q[0];});segs=dsg;holes=dho;}}var tpl=rayPil(o,d);if(tpl<best){var hh=[];for(k=0;k<holes.length;k++)if(holes[k][0]<tpl)hh.push(holes[k]);hh.push([tpl,PN]);holes=hh;best=tpl;}
var tcl=rayCeil(o,d,best);if(tcl<best){var hh2=[];for(k=0;k<holes.length;k++)if(holes[k][0]<tcl)hh2.push(holes[k]);hh2.push([tcl,CN]);holes=hh2;best=tcl;}
var tw2=rayWT(o,d,best);if(tw2<best){var hh3=[];for(k=0;k<holes.length;k++)if(holes[k][0]<tw2)hh3.push(holes[k]);hh3.push([tw2,WTN]);holes=hh3;best=tw2;}}else{rayGrid(o,d);best=RT;nrm=RN;}
function om(t){if(!segs)return 1;for(var i=0;i<segs.length;i++)if(t>=segs[i][0]&&t<=segs[i][1])return segs[i][2];return 0;}
var ht=best,m1,r,hl=[];
for(k=0;k<bots.length;k++){var b=bots[k];if(b===src||b.dead||b.team===src.team)continue;r=rayDummy([o[0],o[1]-(b.jy||0),o[2]],d,b.x,b.z,(b.ln||0)*Math.cos(b.yaw)*0.46,(b.ln||0)*Math.sin(b.yaw)*0.46,b.cr?0.8:1);if(r.t<best){m1=om(r.t);if(m1)hl.push({e:b,t:r.t,h:r.h,m:m1});}}
if(src!==ME&&pAlive&&src.team!==ME.team){var r2=rayMe(o,d);if(r2.t<best){m1=om(r2.t);if(m1)hl.push({e:ME,t:r2.t,h:r2.h,m:m1});}}
hl.sort(function(a,b){return a.t-b.t;});
if(hl.length){he=hl[0].e;ht=hl[0].t;hd=hl[0].h;}
if(he){
if(src===ME&&phase!=='end'){hit=0.16;hitHead=hd;if(!pelSnd){snd(hd?'head':'hit');if(hd)snd('gush');if(pelMode)pelSnd=true;}}
if(hd&&phase!=='end'){if(he===ME&&src!==ME)snd('gush',null,0.6);var hpx=o[0]+d[0]*ht,hpy=o[1]+d[1]*ht,hpz=o[2]+d[2]*ht;puffBurst(hpx,hpy,hpz,6,2,1.5,0.04,0.17,0.8,0.5);puffBurst(hpx,hpy,hpz,3,2,0.7,0.07,0.22,0.6,0.6);}
var cf=pen>=6?1:0.75,hi,hq;
for(hi=0;hi<hl.length&&hi<3;hi++){hq=hl[hi];if(src===ME)hitHead=hq.h;if(!hq.h&&hq.e!==ME&&phase!=='end'){var bpx=o[0]+d[0]*hq.t,bpy=o[1]+d[1]*hq.t,bpz=o[2]+d[2]*hq.t;puffBurst(bpx,bpy,bpz,3,2,1,0.03,0.11,0.8,0.45);puffBurst(bpx,bpy,bpz,1,2,0.5,0.05,0.14,0.6,0.5);}
damage(hq.e,((hq.h&&src===ME)?hdDmg:dmg*(hq.h?3:1))*hq.m*(hi?cf:1)*(FALL?fallMul(hq.t):1),src);}
if(src===ME)hitHead=hd;
}
addTracer(src,o,d,he?ht:best);
if(holes){
for(k=0;k<holes.length&&k<4;k++){var ht2=holes[k][0];if(he&&ht2>ht)break;if(ht2>0&&ht2<1e8){var hn=holes[k][1];addDecal(decPos(o,d,ht2,hn),hn);}}
}else if(!he&&best<1e8&&best>0){
addDecal(decPos(o,d,best,nrm),nrm);
}
}
function scopeNoise(){if(MP){netSend({t:'scp'});return;}noise(px,pz,7,ME);}
function scopeHear(x,z){
var dm=Math.hypot(vX-x,vZ-z),dv=clamp(1-dm/14,0,1);dv=dv*dv*0.8*(los(vX,vZ,x,z)?1:0.4);
if(dv>0.02){curPan=clamp(Math.sin(Math.atan2(x-vX,-(z-vZ))-vYaw),-1,1);snd('scope',null,dv);curPan=0;}
}
var SHOT_R=[53,23,33,31,10,68,30,62,21,47,52];
function shotHear(x,z,w){
if(!w)return;
var R=SHOT_R[w.k===undefined?0:w.k];if(!(R>0))return;
var dm=Math.hypot(vX-x,vZ-z),dv=clamp(1-dm/R,0,1);
if(w.knife){dv=Math.min(1,Math.pow(dv,0.8)*1.3*(los(vX,vZ,x,z)?1:0.5));if(dv>0.03){curPan=clamp(Math.sin(Math.atan2(x-vX,-(z-vZ))-vYaw),-1,1);snd('swing',null,dv);curPan=0;}return;}
dv=Math.pow(dv,1.5)*(los(vX,vZ,x,z)?1:0.5);
if(dv>0.004){curPan=clamp(Math.sin(Math.atan2(x-vX,-(z-vZ))-vYaw),-1,1);snd('shot',w,dv);curPan=0;}
}
function noise(x,z,r,src){if(MP)return;
// distance- and wall-aware hearing: close or unobstructed sounds are almost always noticed, muffled/far ones rarely; bots turn toward the sound first, then go and check it (creeping when close)
for(var k=0;k<bots.length;k++){
var b=bots[k];if(b===src||b.dead||b.tgt||b.team===src.team)continue;
if(bomb.carrier===b)continue;
if(b.team===0&&bomb.state==='planted')continue;
var dn=Math.hypot(b.x-x,b.z-z),rr=r*1.15;if(dn>=rr)continue;
var pr=clamp((1-dn/rr)*1.7*(los(b.x,b.z,x,z)?1:0.65),0.08,0.95);if(b.team===1&&bomb.state!=='planted')pr*=0.45;
if(Math.random()>=pr)continue;
b.look={x:x,z:z,t:1+Math.random()*0.8};b.heard=4;
b.mode=2;b.ls={x:x,z:z};b.route=[];goTo(b,x+(Math.random()-0.5)*5,z+(Math.random()-0.5)*5);
}
}
function alertAllies(b,e){
for(var k=0;k<bots.length;k++){
var a=bots[k];if(a===b||a.dead||a.team!==b.team||a.tgt||bomb.carrier===a)continue;
if(Math.hypot(a.x-b.x,a.z-b.z)<26&&Math.random()<0.7){a.mode=2;a.ls={x:ex(e),z:ez(e)};a.route=[];goTo(a,ex(e)+(Math.random()-0.5)*4,ez(e)+(Math.random()-0.5)*4);}
}
}
function hear(b){
if(pNoise>0&&pAlive&&!b.tgt&&b.mode!==2&&b.team!==ME.team&&bomb.carrier!==b&&Math.hypot(b.x-px,b.z-pz)<pNoise&&Math.random()<0.5){
b.look={x:px,z:pz,t:1+Math.random()*0.8};b.heard=4;b.mode=2;b.ls={x:px,z:pz};b.route=[];goTo(b,px,pz);
}
}
function turn(b,want,dt,mult){
var diff=wrap(want-b.yaw),m=mult||1,vmax=4.5*m*1.35,vt=clamp(diff*5.5*m,-vmax,vmax);
b.yv=b.yv||0;b.yv+=(vt-b.yv)*Math.min(1,dt*(9+m*3));
b.yaw+=b.yv*dt;
}
// true when a living player/bot is right next to this bot: a bot held up by a body just waits, it is never snapped sideways by the stuck fix
function bodyNear(b){var i,o;if(pAlive&&b!==ME&&Math.hypot(b.x-px,b.z-pz)<0.9)return true;for(i=0;i<bots.length;i++){o=bots[i];if(o!==b&&!isDead(o)&&!o.absent&&Math.hypot(b.x-o.x,b.z-o.z)<0.9)return true;}return false;}
function follow(b,dt,spd,face){
var p=b.path;if(!p)return false;
while(!(b.nos>0)&&b.pi<p.length-1&&clearLine(b.x,b.z,p[b.pi+1][0],p[b.pi+1][1]))b.pi++;
var w=p[b.pi],dx=w[0]-b.x,dz=w[1]-b.z,d=Math.sqrt(dx*dx+dz*dz);
if(d<0.5){if(b.pi>=p.length-1){b.path=null;return false;}b.pi++;return true;}
var ux=dx/d,uz=dz/d,kb=Math.min(1,dt*9);
b.hx=b.hx===undefined?ux:b.hx+(ux-b.hx)*kb;b.hz=b.hz===undefined?uz:b.hz+(uz-b.hz)*kb;
var hl=Math.sqrt(b.hx*b.hx+b.hz*b.hz)||1,wx=b.hx/hl,wz=b.hz/hl;
// same ground movement model as the player: friction, then acceleration toward the wish direction, capped at the weapon-scaled speed
var pvx=b.pvx||0,pvz=b.pvz||0,sp0=Math.sqrt(pvx*pvx+pvz*pvz);
if(sp0>0.001){var fk=(pvx*wx+pvz*wz)>0?5.2:6.24,ns=Math.max(0,sp0-Math.max(sp0,1.3)*fk*dt);pvx*=ns/sp0;pvz*=ns/sp0;}
var cv=pvx*wx+pvz*wz,ad=spd-cv;if(ad>0){var ac=Math.min(ad,Math.max(5.5*spd,13.5)*dt);pvx+=wx*ac;pvz+=wz*ac;}
var sq=Math.sqrt(pvx*pvx+pvz*pvz);if(sq>spd){pvx*=spd/sq;pvz*=spd/sq;sq=spd;}
var s=Math.min(d+0.3,sq*dt),mk=sq>0.0001?s/(sq*dt):0;b.fv=sq;
if(fires.length&&fireAt(b.x+b.hx/hl*0.8,b.z+b.hz/hl*0.8,0.3)&&!fireAt(b.x,b.z,0.6)){b.fv=0;b.pvx=0;b.pvz=0;return false;}
b.pvx=pvx;b.pvz=pvz;var fx0=b.x,fz0=b.z;mv(b,pvx*dt*mk,pvz*dt*mk);
if(face)turn(b,Math.atan2(b.hx,-b.hz),dt,1.5);
b.stuck+=dt;
if(b.stuck>0.8){if(Math.hypot(b.x-b.sx,b.z-b.sz)<0.4){b.nos=2;if(!bodyNear(b)){b.x+=((Math.floor(b.x/CS)+0.5)*CS-b.x)*0.6;b.z+=((Math.floor(b.z/CS)+0.5)*CS-b.z)*0.6;}var pe=p[p.length-1];goTo(b,pe[0],pe[1]);}b.sx=b.x;b.sz=b.z;b.stuck=0;}
return (Math.abs(b.x-fx0)+Math.abs(b.z-fz0))>s*0.25; // a bot held up by a wall or body is not 'moving': no walk animation, no footsteps
}
var INTEL=[null,null];
// team tactics: when a bot spots an enemy the whole team learns where; free teammates far away rotate there through a wide flank route and pre-aim the spot (never while the bomb is planted - assign() handles that)
function teamIntel(b){var it=INTEL[b.team];if(!it||gt-it.t>10||b.tgt||b.intelSeen===it.t||bomb.carrier===b||bomb.state==='planted')return;b.intelSeen=it.t;
if(Math.hypot(it.x-b.x,it.z-b.z)>16&&Math.random()<0.55){b.mode=2;b.ls={x:it.x,z:it.z};b.route=flankVia(b,it.x,it.z);b.path=null;b.look={x:it.x,z:it.z,t:1};}}
// attackers react to an ongoing defuse: they turn toward the bomb, take the defuser as their target and run in to stop it (any bot that is not already fighting a visible enemy, even one holding or hiding)
function defuseReact(b){
if(b.team!==0||bomb.state!=='planted'||!bomb.defusing||b.vis)return;
var dm=Math.hypot(bomb.x-b.x,bomb.z-b.z);if(dm>48&&!(bomb.dprog>2))return;
if(gt-(b.dfT||-9)<1.2)return;b.dfT=gt;
var df=bomb.dwho;b.heard=0;b.look={x:bomb.x,z:bomb.z,t:1.2};
if(df&&!isDead(df)&&df.team!==b.team){if(b.tgt!==df){b.tgt=df;b.react=(0.1+Math.random()*0.1)*1.1*1.25*1.3*1.3*1.2*1.085*1.05;}b.ls={x:ex(df),z:ez(df)};}
else{b.ls={x:bomb.x,z:bomb.z};}
b.vgr=0;b.mode=2;b.route=[];b.path=null;b.repath=0;if(dm>2.5)goTo(b,b.ls.x+(Math.random()-0.5)*3,b.ls.z+(Math.random()-0.5)*3);
}
function perceive(b){
var best=null,bd=1e9,list=[ME].concat(bots),fx=Math.sin(b.yaw),fz=-Math.cos(b.yaw);
for(var k=0;k<list.length;k++){
var e=list[k];if(e===b||e.team===b.team||isDead(e))continue;
var dx=ex(e)-b.x,dz=ez(e)-b.z,d=Math.sqrt(dx*dx+dz*dz);
if(d>60)continue;
if(d>4&&(dx*fx+dz*fz)/d<0.05)continue;
if(!los(b.x,b.z,ex(e),ez(e),1.55+(b.jy||0),e===ME?eyeY()-0.1:1.5+(e.jy||0),true))continue;
if(d<bd){bd=d;best=e;}
}
if(best){
if(b.tgt!==best){b.tgt=best;b.ah=Math.random()<0.22;b.react=(0.27+Math.random()*0.22)*b.sk*1.1*1.25*1.3*1.3*1.2*1.085*1.05;alertAllies(b,best);INTEL[b.team]={x:ex(best),z:ez(best),t:gt};}
else if(b.lost>0.5)b.react=Math.max(b.react,0.165*1.25*1.3*1.3*1.2*1.085*1.05);
b.vis=true;b.miss=0;b.lost=0;b.ls={x:ex(best),z:ez(best)};
}else{
b.miss=(b.miss||0)+1;
if(!(b.vis&&b.miss<3)){if(b.vis)b.vgr=0.5+Math.random()*0.6;b.vis=false;}
if(b.tgt&&!b.vis){b.lost+=0.11;if(b.lost>3){var ls0=b.ls;b.tgt=null;b.path=null;assign(b);if(ls0&&bomb.state!=='planted'&&bomb.carrier!==b&&Math.random()<0.6){b.mode=2;b.ls=ls0;b.route=flankVia(b,ls0.x,ls0.z).concat(b.route);}}}
}
}
function botInv(b){
var k=b.wk|0;if(!b.inv)b.inv={};
if(!b.inv[k]){var w=WP[k]||WP[0];b.inv[k]={am:w.mag||30,res:(w.mag||30)*2};}
return b.inv[k];
}
function botAmmoCheck(b){
var iv=botInv(b),ks=Object.keys(b.inv),i,k;
if(iv.am>0)return;
for(i=0;i<ks.length;i++){k=+ks[i];if(k!==b.wk&&b.inv[k].am>0){b.wk=k;b.rld=0.5;b.rldK=undefined;return;}}
if(iv.res>0){b.rld=WP[b.wk].rl||2;b.rldK=b.wk;rlSnd(b,WP[b.wk]);return;}
for(i=0;i<ks.length;i++){k=+ks[i];if(k!==b.wk&&b.inv[k].res>0){b.wk=k;b.rld=0.5;b.rldK=undefined;return;}}
}
function botAmmoStep(b){
if(MP)return;
var iv=botInv(b),w=WP[b.wk|0]||WP[0],mg=w.mag||30;
if(b.rldK!==undefined&&!(b.rld>0)){
if(b.rldK===b.wk){var nd=mg-iv.am,tk=Math.min(nd,iv.res);iv.am+=tk;iv.res-=tk;}
b.rldK=undefined;
}
if(!(b.rld>0)&&b.rldK===undefined){
if(iv.am<=0)botAmmoCheck(b);
else if(!b.tgt&&iv.am<mg*0.5&&iv.res>0){b.rld=w.rl||2;b.rldK=b.wk;rlSnd(b,w);}
}
}
// ---- inaccuracy presets (aim spread per shot, radians). state order: 0 standing still, 1 crouching still, 2 crouching moving, 3 walking (shift), 4 moving, 5 jump in place, 6 jumping while moving, 7 crouch jump, 8 crouching jumping while moving. indexed by weapon k (AWM k5 has its own scoped preset in fire()/botFire()).
// AKM is the reference; HK416-S slightly better than AKM; MP7 slightly better than HK416-S; BERETTA 92FS and GLOCK-18C slightly better than MP7; DESERT EAGLE slightly worse than AKM; FAMAS = AKM, MP9-S = AKM, BERETTA 686 = AKM
var INAC_BASE=[0,0,0.0106,0.0301,0.0532,0.0720,0.0749,0.0532,0.0667],INAC_SC={0:1,1:0.95,2:0.85,3:0.85,6:0.9,7:1,8:1,9:1,10:1.05};
function inacOf(k,st){var m=INAC_SC[k];if(m===undefined)m=1;return INAC_BASE[st]*m;}
// bots move exactly like players: same run / walk (shift) speeds, scaled by the weapon's movement multiplier (player: 4.938 / 2.901952 * mv * 0.935)
function botSpd(b,walk){var w=WP[b.wk|0]||WP[0];return (walk?2.901952:4.938)*(w.mv||1)*((w.scope&&b.tgt&&!isDead(b.tgt)&&!(b.rld>0)&&gt-(b.lsh||-9)>1.0)?(0.98*0.9775*0.975*0.965*0.945*0.8975*0.975*0.905*0.95/0.9801/0.9875/0.9925/0.9975/0.9975/0.97/0.99/0.99):1)*0.935;}
function botFire(b,t,d){
var rifle=b.wk<2||b.wk===9,o=[b.x,1.5+(b.jy||0),b.z],L=Math.max(1,d||Math.hypot(ex(t)-b.x,ez(t)-b.z)),w0=WP[b.wk|0]||WP[0];
// same recoil pattern, recoil multipliers and movement spread as the player's weapons; bots take the full recoil, exactly like the player
if(gt-(b.lastShot||-9)>0.35)b.spray=0;
var pt0=RECOIL[w0.k]||RECOIL[0],si=b.spray||0,pk=pt0[si<pt0.length?si:Math.max(0,pt0.length-8)+((si-pt0.length)%Math.min(8,pt0.length))];
var bspd=b.moving?botSpd(b,!!b.wlk):0,bcr=!!b.cr,bwk=!!b.wlk&&bspd>0.5,brun=bspd>0.9&&!bcr&&!bwk,runSp=0.018+Math.min(1,bspd/5)*0.03;
var rm=(brun?1.25:((bcr&&w0.k!==5)?0.99:(bwk?1.1875:((bcr&&bspd<=0.9)?0.88:1))))*([1.96,1.68,1.3,1.932,1,1,1.7,1.45,1.7,1.68,1.3][w0.k]||1)*([1.3,1.3,1.3,1.3,1,1.2,1.4,1.6,1.4,1.3,1.3][w0.k]||1)*([1,1,1.2,1,1,1.7,1.3,1.175,1.3,1,1.2][w0.k]||1)*(w0.rcm||1)*((w0.mrc&&(brun||bwk))?w0.mrc:1);
var py0=b.pY||0,pp0=b.pP||0; // bots take the full recoil (pattern x every multiplier, same as the player); no skill-based recoil compensation any more
b.pP=Math.min(0.7,pp0+pk[1]*rm);b.pY=Math.max(-0.4,Math.min(0.4,py0+pk[0]*rm));b.spray=si+1;b.lastShot=gt;
var bsp=inacOf(w0.k,bcr?(bspd>0.5?2:1):(bwk?3:(brun?4:0))); // same per-weapon presets (INAC) as the player; bots never jump
if(w0.scope)bsp=(b.moving&&!bcr)?(bwk?0.108:0.144):0; // AWM preset: still/crouch still/crouch moving 0, walking 0.108, moving 0.144
var e=(0.006+L*0.0003)*b.sk;
var ay=b.yaw+py0+(Math.random()+Math.random()-1)*e+(Math.random()*2-1)*bsp,ap=(b.pit||0)+pp0+(Math.random()+Math.random()-1)*e*0.7+(Math.random()*2-1)*bsp;
var cpp=Math.cos(ap),dir=[Math.sin(ay)*cpp,Math.sin(ap),-Math.cos(ay)*cpp];
b.flash=0.05;b.kick=1;b.lsh=gt;bSmoke(b);botInv(b).am--;
shotHear(b.x,b.z,WP[b.wk|0]||BW);
noise(b.x,b.z,26,b);
var wbk=b.wk|0;
b.prog=0;if(bomb.defuser===b)bomb.dprog=0; // shooting cancels any plant/defuse in progress
if(wbk===7){FALL=WP[7].fall;for(var bp=0;bp<3;bp++){var bpr=Math.sqrt(Math.random())*0.064616,bth=Math.random()*6.2832,ay2=ay+Math.cos(bth)*bpr,ap2=ap+Math.sin(bth)*bpr,cp2=Math.cos(ap2);castShot(b,o,[Math.sin(ay2)*cp2,Math.sin(ap2),-Math.cos(ay2)*cp2],14);}FALL=null;}
else{FALL=(wbk===1||wbk===2||wbk===3||wbk===9)?WP[wbk].fall:null;castShot(b,o,dir,wbk===8?9.7:(wbk===9?13.775:(wbk===10?45:(wbk===6?10.5:(rifle?15:12)))),wbk===10?6:0);FALL=null;}
var bw=WP[b.wk|0]||WP[0],di=bw.dl||0.1;
if(b.burst<=0){
if(bw.burst)b.burst=bw.burst;                       // Glock-18C: one trigger event starts exactly three shots
else if(bw.scope||b.wk===5)b.burst=1;               // AWM: one bolt-action shot at a time
else if(bw.auto)b.burst=L>32?2+((Math.random()*3)|0):(L<10?5+((Math.random()*5)|0):3+((Math.random()*4)|0));    // automatic weapons: short controlled bursts
else b.burst=1;                                      // semi-automatic weapons: one shot per trigger event
b.bn=0;}
b.bn++;b.burst--;
if(b.burst>0){
  b.fcd=di;                                         // continue the current burst at the weapon's configured interval
  b.shootLock=di+0.035;                             // keep the bot planted between burst rounds
}else if(bw.burst){
  b.fcd=bw.bcd||0.15;                                // match the player's burst reset delay
  b.shootLock=0;                                    // movement may resume after the third bullet
}else if(bw.auto){
  b.fcd=di;                                          // same fire rate as a player holding the trigger
  b.shootLock=di+0.035;
}else{
  b.fcd=di;                                          // same fire delay as a player's weapon
  b.shootLock=di+0.035;
}
}
function scan(b,dt){
b.faceT-=dt;
if(!b.face||b.faceT<=0){
var base=b.team===0?[32,8]:[32,46];
b.face=[base[0]+(Math.random()-0.5)*36,base[1]+(Math.random()-0.5)*16];
b.faceT=1.2+Math.random()*2.2;
}
turn(b,Math.atan2(b.face[0]-b.x,-(b.face[1]-b.z)),dt,0.6);
}
function idleAct(b,dt){if(b.team===1&&bomb.state!=='planted'&&b.plan&&b.plan.hold){b.hw=(b.hw||0)+dt;if(b.hw>(b.hwt||3)){b.hw=0;b.hwt=3+Math.random()*3;b.route=[cp(b.plan.hold[(Math.random()*b.plan.hold.length)|0])];}}
scan(b,dt);
if(bomb.state==='carried'&&bomb.carrier===b){
var si=zoneAt(b.x,b.z);
if(si>=0){b.prog+=dt;bombTick(0,b.x,b.z,dt);if(b.prog>=PLANT_T){b.prog=0;plantBomb(b);}}
else{b.prog=0;var ns=nearestSite(b.x,b.z);b.route=[[SITES[ns].x,SITES[ns].z]];}
return;
}
b.prog=0;
if(b.team===1&&bomb.state==='planted'&&bomb.defuser===b){
if(Math.hypot(b.x-bomb.x,b.z-bomb.z)<2.2){if(defOk(b)){defSet(b);bomb.dflag=true;bomb.dkit=!!b.kit;}}
else b.route=[[bomb.x,bomb.z]];
}
}
function botBlind(b,dt){
b.blind-=dt;b.vis=false;b.react=Math.max(b.react||0,0.33);
if(fireFlee(b,dt))return;
var moved=false;
if(!b.path&&b.route&&b.route.length)startLeg(b);
if(b.path)moved=follow(b,dt,botSpd(b,true),false);else b.yaw+=Math.sin(gt*3+b.id)*dt*0.9;
if(!moved){b.fv=0;b.pvx=0;b.pvz=0;b.hx=undefined;}
b.moving=moved;if(moved){b.walk+=dt*8;b.stp=(b.stp||0)+dt;if(b.stp>0.5){b.stp=0;botStep(b);}}
}
function fireFlee(b,dt){
var f=fires.length?fireAt(b.x,b.z,0.5):null;
if(!f){if(b.fleeing){b.fleeing=false;b.path=null;assign(b);}return false;}
b.fleeing=true;b.path=null;b.vis=false;
var dx=b.x-f.x,dz=b.z-f.z,d=Math.hypot(dx,dz);if(d<0.05){dx=Math.cos(b.id);dz=Math.sin(b.id);}
var ang=Math.atan2(dz,dx),best=null,i,cand=[0,0.5,-0.5,1.0,-1.0,1.6,-1.6,2.2,-2.2];
for(i=0;i<cand.length;i++){var a2=ang+cand[i],cx=b.x+Math.cos(a2)*0.7,cz=b.z+Math.sin(a2)*0.7;if(!blk(cx,cz,0.34)){best=a2;break;}}
if(best===null)best=ang;
mv(b,Math.cos(best)*botSpd(b,false)*dt,Math.sin(best)*botSpd(b,false)*dt);
turn(b,Math.atan2(Math.cos(best),-Math.sin(best)),dt,2.2);
b.moving=true;b.walk+=dt*10;b.stp=(b.stp||0)+dt;if(b.stp>0.4){b.stp=0;botStep(b);}
return true;
}
`;
