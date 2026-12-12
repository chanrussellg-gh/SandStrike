export const part1 = String.raw`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>SandStrike</title>
<link rel="icon" type="image/png" href="data:image/png;base64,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">
<link rel="apple-touch-icon" href="data:image/png;base64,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">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:100%;height:100%;background:#000;overflow:hidden;font-family:"Trebuchet MS",Verdana,sans-serif;user-select:none;-webkit-user-select:none}
#wrap{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#000}
#stage{position:relative;width:1280px;height:720px}
#stage canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block}
#hud,#xh{pointer-events:none}
#flashov{position:absolute;left:0;top:0;width:100%;height:100%;background:#fff;opacity:0;pointer-events:none;z-index:5;display:none}
#menu{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#140f2b;z-index:10}
#menuBg{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none;background:linear-gradient(180deg,#0e1420 0%,#1f2735 38%,#4a4032 68%,#a58a5c 100%);box-shadow:inset 0 0 240px rgba(0,0,0,.75)}
#menuBg i,#menuBg span,#menuBg b{position:absolute;display:block}
#menuBg .grid{inset:0;background-image:linear-gradient(rgba(255,184,46,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,184,46,.07) 1px,transparent 1px);background-size:64px 64px;animation:mbGrid 8s linear infinite}
#menuBg .reticle{width:560px;height:560px;left:calc(50% - 280px);top:calc(50% - 300px);border:2px solid rgba(255,184,46,.3);border-radius:50%;background:linear-gradient(rgba(255,184,46,.2),rgba(255,184,46,.2)) center/1px 100% no-repeat,linear-gradient(rgba(255,184,46,.2),rgba(255,184,46,.2)) center/100% 1px no-repeat;animation:mbPulse 3.5s ease-in-out infinite alternate}
#menuBg .reticle b{inset:90px;border:2px dashed rgba(255,184,46,.3);border-radius:50%;animation:mbSpin 40s linear infinite}
#menuBg .radar{width:200px;height:200px;left:70px;top:70px;border-radius:50%;border:2px solid rgba(125,255,154,.4);background:radial-gradient(circle at 68% 34%,#7dff9a 3px,transparent 4px),radial-gradient(circle at 36% 66%,#7dff9a 3px,transparent 4px),radial-gradient(circle,transparent 32%,rgba(125,255,154,.2) 33%,transparent 34%,transparent 65%,rgba(125,255,154,.2) 66%,transparent 67%),linear-gradient(rgba(125,255,154,.2),rgba(125,255,154,.2)) center/1px 100% no-repeat,linear-gradient(rgba(125,255,154,.2),rgba(125,255,154,.2)) center/100% 1px no-repeat,rgba(10,30,20,.35)}
#menuBg .radar b{inset:0;border-radius:50%;background:conic-gradient(from 0deg,rgba(125,255,154,.45),rgba(125,255,154,0) 70deg,rgba(125,255,154,0));animation:mbSpin 4s linear infinite}
#menuBg .far,#menuBg .near{left:0;width:100%;background-repeat:repeat-x;background-position:0 100%}
#menuBg .far{bottom:0;height:300px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 320'%3E%3Cg fill='%232a2f3a'%3E%3Cpath d='M0 320V250H70V215H150V245H230V225H300V320Z'/%3E%3Cpath d='M360 320V240H440A40 40 0 0 1 520 240V320Z'/%3E%3Crect x='560' y='170' width='14' height='150'/%3E%3Cpath d='M556 170L567 150L578 170Z'/%3E%3Cpath d='M620 320V235H700V205H790V240H870V320Z'/%3E%3Cpath d='M920 320V250H980V220H1060V250H1140V320Z'/%3E%3C/g%3E%3C/svg%3E");background-size:1200px 300px;opacity:.9;animation:mbFar 120s linear infinite}
#menuBg .near{bottom:0;height:320px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 320'%3E%3Cg fill='%2310151d' stroke='%2310151d'%3E%3Cpath stroke='none' d='M40 320V150H340V320H250V220A60 60 0 0 0 130 220V320Z'/%3E%3Crect stroke='none' x='400' y='270' width='70' height='50'/%3E%3Crect stroke='none' x='412' y='226' width='48' height='44'/%3E%3Crect stroke='none' x='480' y='284' width='50' height='36'/%3E%3Cpath fill='none' stroke-width='9' d='M640 320Q655 230 632 150'/%3E%3Cpath fill='none' stroke-width='7' d='M632 150Q580 118 540 156M632 150Q604 96 560 98M632 150Q652 92 704 104M632 150Q694 128 736 168'/%3E%3Cpath stroke='none' d='M800 320V190H1130V320H1040V250A45 45 0 0 0 950 250V320Z'/%3E%3Crect stroke='none' x='830' y='160' width='40' height='30'/%3E%3Crect stroke='none' x='1090' y='170' width='40' height='20'/%3E%3C/g%3E%3C/svg%3E");background-size:1200px 320px;animation:mbNear 55s linear infinite}
#menuBg .tr{left:0;width:260px;height:2px;background:linear-gradient(90deg,transparent,#ffd36b,#fff);opacity:0;animation:mbTr 6s linear infinite}
#menuBg .t1{top:28%}#menuBg .t2{top:46%;animation-duration:7.5s;animation-delay:2s}#menuBg .t3{top:62%;animation-duration:9s;animation-delay:4.5s}
#menuBg .dust{inset:0;background-image:radial-gradient(2px 2px at 20px 30px,rgba(255,225,170,.8),transparent),radial-gradient(1.5px 1.5px at 90px 70px,rgba(255,225,170,.55),transparent),radial-gradient(2px 2px at 130px 105px,rgba(255,240,200,.65),transparent);background-size:160px 120px;animation:mbSand 12s linear infinite}
#menuBg .scan{inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.13) 0 1px,transparent 1px 3px)}
#menuBg .site{width:64px;height:64px;line-height:60px;text-align:center;font:bold 28px 'Trebuchet MS',Verdana,sans-serif;color:rgba(255,184,46,.6);border:2px dashed rgba(255,184,46,.5);animation:mbPulse 3s ease-in-out infinite alternate}
#menuBg .sa{left:12%;bottom:34%}#menuBg .sb{right:12%;bottom:38%}
#menuBg .k{width:46px;height:46px;border:3px solid rgba(255,184,46,.55)}
#menuBg .k1{left:24px;top:24px;border-right:0;border-bottom:0}#menuBg .k2{right:24px;top:24px;border-left:0;border-bottom:0}#menuBg .k3{left:24px;bottom:24px;border-right:0;border-top:0}#menuBg .k4{right:24px;bottom:24px;border-left:0;border-top:0}
@media(max-width:900px){#menuBg .radar,#menuBg .reticle{display:none}}
@keyframes mbGrid{to{background-position:0 64px,64px 0}}
@keyframes mbPulse{from{opacity:.55;transform:scale(.98)}to{opacity:1;transform:scale(1.03)}}
@keyframes mbSpin{to{transform:rotate(360deg)}}
@keyframes mbFar{to{background-position:-1200px 100%}}
@keyframes mbNear{to{background-position:-1200px 100%}}
@keyframes mbTr{0%{transform:translateX(-300px) rotate(-5deg);opacity:0}3%{opacity:1}14%{transform:translateX(110vw) rotate(-5deg);opacity:0}100%{transform:translateX(110vw) rotate(-5deg);opacity:0}}
@keyframes mbSand{to{background-position:-640px 240px}}
#leaveBtn,#leaveYes{background:#c43a3a}#leaveNo{background:#3a7bd5}#confirmPanel{display:none}#confirmPanel label{color:#fff;font-size:24px;letter-spacing:2px;margin-bottom:10px;text-transform:uppercase}
h1{text-align:center;line-height:1.02;font-size:clamp(38px,9vw,104px);letter-spacing:3px;margin-bottom:34px}
h1 .a{display:block;color:#ffb82e;text-shadow:0 4px 0 #b8481a,0 8px 0 #6d1f0b,0 16px 26px rgba(0,0,0,.6)}
h1 .b{display:block;color:#ff4d5e;text-shadow:0 4px 0 #a3182f,0 8px 0 #5c0c1a,0 16px 26px rgba(0,0,0,.6)}
#sub{text-align:center;color:#ffd98a;font-size:22px;font-weight:bold;letter-spacing:3px;margin:-16px 0 28px;text-shadow:0 2px 0 rgba(0,0,0,.7)}
#result{display:none;text-align:center;color:#fff;font-size:26px;font-weight:bold;letter-spacing:2px;margin-bottom:22px;padding:14px 30px;border-radius:10px;background:rgba(0,0,0,.55);border:2px solid #ffb82e;line-height:1.5}
#result span{display:block;font-size:17px;font-weight:normal;color:#ffd98a;letter-spacing:1px;text-transform:uppercase}
.panel{display:flex;flex-direction:column;align-items:center}
.btn{width:290px;padding:15px 0;margin:9px;font-size:24px;font-weight:bold;letter-spacing:3px;text-transform:uppercase;color:#fff;border:0;border-radius:8px;cursor:pointer;box-shadow:0 6px 0 rgba(0,0,0,.45);transition:transform .08s,filter .08s;font-family:inherit}
.btn:hover{transform:translateY(-2px);filter:brightness(1.15)}
.btn:active{transform:translateY(3px);box-shadow:0 2px 0 rgba(0,0,0,.45)}
#playBtn{background:#2fbf5b}
#setBtn{background:#3a7bd5}
#backBtn{display:none;background:#e0803a;width:270px;padding:11px 0;font-size:21px;margin:14px 0 0;box-shadow:0 5px 0 rgba(0,0,0,.45)}
#setPanel[style*="display: flex"]+#backBtn{display:block}
#setPanel{display:none;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.2);border-radius:12px;padding:16px 30px;min-width:330px;max-height:min(430px,calc(100vh - 290px));min-height:200px;overflow-y:auto}
#setPanel .btn{width:270px;padding:11px 0;margin:6px 9px;font-size:21px;box-shadow:0 5px 0 rgba(0,0,0,.45)}
#xhPrev{box-sizing:content-box;background:#222a38;border:2px solid rgba(255,255,255,.2);border-radius:8px;margin:5px 0}
.xrow{display:grid;grid-template-columns:104px 1fr 26px;align-items:center;column-gap:12px;width:320px;margin:4px 0;color:#fff;font-size:15px;letter-spacing:1px}
.xrow input[type=range]{width:100%;margin:0;accent-color:#ffb82e;cursor:pointer}
.xrow input[type=checkbox]{width:20px;height:20px;margin:0;accent-color:#ffb82e;cursor:pointer;justify-self:start}
.xrow b{color:#ffb82e;text-align:right}
.xrow.off{opacity:.4}
#xhCols{display:flex;gap:7px;margin:8px 0 2px}
.xsw{width:24px;height:24px;border-radius:50%;border:2px solid rgba(255,255,255,.35);cursor:pointer;padding:0}
.xsw.on{border-color:#fff;box-shadow:0 0 0 2px #ffb82e}
#setPanel label{color:#fff;font-size:18px;margin-bottom:8px;letter-spacing:1px}
#sensVal{color:#ffb82e;font-weight:bold;font-size:24px;margin:4px 0 10px}
#sensRange{width:300px;accent-color:#ffb82e;cursor:pointer}
#volVal,#resVal{color:#ffb82e;font-weight:bold;font-size:24px;margin:4px 0 10px}
#volRange{width:300px;accent-color:#ffb82e;cursor:pointer}
#nameInput{width:290px;padding:12px;font-size:20px;border-radius:8px;border:2px solid #ffb82e;background:#10151f;color:#fff;text-align:center;margin:9px;font-family:inherit}
#namePanel,#sidePanel,#modePanel,#lobbyPanel,#lobListPanel{display:none}#modePanel.errmode label,#modePanel.errmode #modeBots,#modePanel.errmode #modeMp{display:none}#lobListPanel.creating #llList,#lobListPanel.creating #llNew,#lobListPanel.creating #llJoin{display:none}
#modePanel label,#lobbyPanel label,#lobListPanel label{color:#fff;font-size:20px;letter-spacing:1px;margin-bottom:6px;text-transform:uppercase}
#modeMsg{color:#fff;font-size:20px;letter-spacing:1px;text-transform:uppercase;margin:4px 0;min-height:24px;text-align:center}
#modeBots{background:#2fbf5b}#modeMp{background:#3a7bd5}
.btn:disabled{background:#4b4f58!important;color:#8d929c;cursor:not-allowed;opacity:.6}
#llList{width:400px;max-width:90vw;height:230px;overflow-y:auto;margin:6px 0 10px;padding:8px;box-sizing:border-box;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.18);border-radius:10px}.llr{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 12px;margin-bottom:5px;background:rgba(255,255,255,.07);border:2px solid transparent;border-radius:6px;cursor:pointer;color:#fff;font-size:18px;letter-spacing:1px;text-transform:uppercase}.llr:hover{background:rgba(255,255,255,.13)}.llr.sel{border-color:#ffb82e;background:rgba(255,184,46,.18)}.llr small{color:#fff;font-size:16px;white-space:nowrap}
#llCreate{display:none;flex-direction:column;align-items:center;width:100%;margin:4px 0}#llName{width:290px;padding:12px;font-size:20px;border-radius:8px;border:2px solid #ffb82e;background:#10151f;color:#fff;text-align:center;margin:9px;font-family:inherit}#llMsg{color:#fff;text-align:center;min-height:24px;font-size:20px;letter-spacing:1px;text-transform:uppercase}
#lbStatus{color:#fff;font-size:20px;letter-spacing:1px;margin:6px 0 10px;text-align:center;text-transform:uppercase}
#lbCols{display:flex;gap:18px;margin-bottom:8px}.mapsel{width:290px;padding:10px;font-size:20px;border-radius:8px;border:2px solid #ffb82e;background:#10151f;color:#fff;text-align:center;margin:6px 0 10px;font-family:inherit;cursor:pointer}#lbMap{color:#ffb82e;font-size:18px;letter-spacing:2px;text-align:center}#lbCount{color:#ffd36b;font-size:64px;font-weight:bold;text-align:center;min-height:70px;line-height:70px}#lbCount:empty{display:none}#lbStart:disabled{background:#6b6f78!important;color:#c9ccd2;cursor:not-allowed;opacity:.85}
.lbc{min-width:200px;min-height:140px;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.18);border-radius:10px;padding:10px 14px;color:#fff;font-size:20px;letter-spacing:1px;text-transform:uppercase}
.lbc b{display:block;margin-bottom:6px;letter-spacing:1px;color:#fff}
.lbc .me{color:#fff;font-weight:bold}
#namePanel label,#sidePanel label{color:#fff;font-size:20px;letter-spacing:1px;margin-bottom:6px;text-transform:uppercase}
#nameOk{background:#2fbf5b}#sideAtk{background:#d9822b}#sideDef{background:#2f6fc4}#leanBtn{background:#6a4bc4;width:200px;margin-top:6px}
#tips{position:absolute;bottom:18px;left:0;right:0;text-align:center;color:#c8d3ea;font-size:14px;letter-spacing:1px;padding:0 12px;line-height:1.6;text-transform:uppercase}
/* start-up: a solid gradient cover (the menu's two main colors: night blue to desert sand) hides the menu while both maps load, with the header centered on top of it.
   When loading finishes the cover fades out to reveal the full menu, the header glides up to its place and the buttons fade in */
#menuCover{position:absolute;inset:0;z-index:0;pointer-events:none;opacity:0;background:linear-gradient(180deg,#0e1420 0%,#a58a5c 100%);transition:opacity 1.1s ease .05s}
#menu h1,#menu #sub{position:relative;z-index:1;transition:transform 1.1s cubic-bezier(.65,0,.25,1)}
#menu>*:not(#menuBg):not(#menuCover):not(h1):not(#sub){transition:opacity .7s ease .55s}
#menu.ldg #menuCover{opacity:1;transition:none}
#menu.ldg h1,#menu.ldg #sub{transform:translateY(var(--ldy,0px));transition:none}
#menu.ldg>*:not(#menuBg):not(#menuCover):not(h1):not(#sub){opacity:0;pointer-events:none;transition:none}
</style>
</head>
<body>
<div id="wrap"><div id="stage"><canvas id="game"></canvas><canvas id="hud"></canvas><canvas id="xh"></canvas><div id="flashov"></div></div></div>
<div id="menu" class="ldg">
<div id="menuCover"></div>
<div id="menuBg"><i class="grid"></i><i class="reticle"><b></b></i><i class="radar"><b></b></i><i class="far"></i><i class="near"></i><i class="tr t1"></i><i class="tr t2"></i><i class="tr t3"></i><i class="dust"></i><i class="scan"></i><span class="site sa">A</span><span class="site sb">B</span><i class="k k1"></i><i class="k k2"></i><i class="k k3"></i><i class="k k4"></i></div>
<h1><span class="a" style="display:inline">Sand</span><span class="b" style="display:inline">Strike</span></h1>
<div id="sub">Holst Studios © 2026</div>
<div id="result"></div>
<div class="panel" id="mainPanel">
<button class="btn" id="playBtn">PLAY</button>
<button class="btn" id="setBtn">SETTINGS</button>
<button class="btn" id="leaveBtn" style="display:none">LEAVE MATCH</button>
</div>
<div class="panel" id="confirmPanel"><label>Leave the match?</label><button class="btn" id="leaveYes">YES</button><button class="btn" id="leaveNo">NO</button></div>
<div class="panel" id="setPanel">
<label for="sensRange">MOUSE SENSITIVITY</label>
<div id="sensVal">1.00</div>
<input type="range" id="sensRange" min="0.1" max="5" step="0.05" value="1">
<label for="volRange" style="margin-top:22px">VOLUME</label>
<div id="volVal">70%</div>
<input type="range" id="volRange" min="0" max="1" step="0.01" value="0.7">
<label for="resRange" style="margin-top:22px">3D RESOLUTION</label>
<div id="resVal">100%</div>
<input type="range" id="resRange" min="1" max="100" step="1" value="100">
<label style="margin-top:22px">LEAN MODE</label>
<button class="btn" id="leanBtn">HOLD</button>
<label style="margin-top:14px">PERFORMANCE STATISTICS</label>
<button class="btn" id="perfBtn" style="background:#6a4bc4;width:200px;margin-top:6px">OFF</button>
<label style="margin-top:14px">CROSSHAIR</label>
<canvas id="xhPrev" width="90" height="90"></canvas>
<div class="xrow"><span>LENGTH</span><input type="range" id="xhLen" min="0" max="5" step="0.5" value="2.5"><b id="xhLenV">2.5</b></div>
<div class="xrow"><span>THICKNESS</span><input type="range" id="xhTh" min="0" max="5" step="0.5" value="1"><b id="xhThV">1</b></div>
<div class="xrow"><span>GAP</span><input type="range" id="xhGap" min="0" max="5" step="0.5" value="2"><b id="xhGapV">2</b></div>
<div class="xrow"><span>DOT</span><input type="checkbox" id="xhDot" checked><b></b></div>
<div class="xrow" id="xhDszRow"><span>DOT SIZE</span><input type="range" id="xhDsz" min="0" max="5" step="0.5" value="1"><b id="xhDszV">1</b></div>
<div class="xrow"><span>OUTLINE</span><input type="checkbox" id="xhOut" checked><b></b></div>
<div class="xrow"><span>FIRING ERROR</span><input type="checkbox" id="xhFe"><b></b></div>
<div class="xrow"><span>MOVEMENT ERROR</span><input type="checkbox" id="xhMe"><b></b></div>
<div id="xhCols"></div>
</div>
<button class="btn" id="backBtn">BACK</button>
<div class="panel" id="namePanel"><label for="nameInput">Enter Username</label><input type="text" id="nameInput" maxlength="14" placeholder="Player" autocomplete="off"><button class="btn" id="nameOk">CONTINUE</button><button class="btn" id="nameBack" style="background:#e0803a">BACK</button></div>
<div class="panel" id="sidePanel"><label>Select Map</label><select id="mapSel" class="mapsel"><option value="de_dune">de_dune</option><option value="de_cobble">de_cobble</option></select><label>Select Side</label><button class="btn" id="sideAtk">ATTACKERS</button><button class="btn" id="sideDef">DEFENDERS</button><button class="btn" id="sideBack" style="background:#e0803a">BACK</button></div>
<div class="panel" id="modePanel"><label>Select Game Mode</label><div id="modeMsg"></div><button class="btn" id="modeBots">BOTS</button><button class="btn" id="modeMp">MULTIPLAYER</button><button class="btn" id="modeBack" style="background:#e0803a">BACK</button></div>
<div class="panel" id="lobListPanel"><label>MULTIPLAYER LOBBIES</label><div id="llMsg"></div><div id="llList"></div><div id="llCreate"><label for="llName">Lobby Name</label><input id="llName" maxlength="20" placeholder="Lobby" autocomplete="off"><label for="llMap">Map</label><select id="llMap" class="mapsel"><option value="de_dune">de_dune</option><option value="de_cobble">de_cobble</option></select><button class="btn" id="llDo" style="background:#2fbf5b">CREATE LOBBY</button></div><button class="btn" id="llNew" style="background:#2fbf5b">CREATE LOBBY</button><button class="btn" id="llJoin" style="background:#3a7bd5" disabled>JOIN LOBBY</button><button class="btn" id="llBack" style="background:#e0803a">BACK</button></div>
<div class="panel" id="lobbyPanel"><label>MULTIPLAYER LOBBY</label><div id="lbMap"></div><div id="lbStatus"></div><div id="lbCount"></div><div id="lbCols"><div id="lbA" class="lbc"></div><div id="lbD" class="lbc"></div></div><button class="btn" id="lbJoinA" style="background:#d9822b">JOIN ATTACKERS</button><button class="btn" id="lbJoinD" style="background:#2f6fc4">JOIN DEFENDERS</button><button class="btn" id="lbStart" style="background:#2fbf5b" disabled>START MATCH</button><button class="btn" id="lbLeave" style="background:#e0803a">LEAVE</button></div>
</div>
<script>(function(){try{var m=document.getElementById('menu');if(/[?&]ssmap=/.test(location.search)){m.className='';return;}
function pos(){if(!m.classList.contains('ldg'))return;var h=m.querySelector('h1'),s=document.getElementById('sub');m.style.setProperty('--ldy',Math.round(m.clientHeight/2-(h.offsetTop+s.offsetTop+s.offsetHeight)/2)+'px');}
pos();window.addEventListener('resize',pos);setTimeout(function(){m.classList.remove('ldg');},15000);}catch(e){try{document.getElementById('menu').className='';}catch(x){}}})();</script>
<script>try{var rq0=sessionStorage.getItem('ss_resume');if(rq0){var rr0=JSON.parse(rq0),sm0=sessionStorage.getItem('ss_map');document.getElementById('mainPanel').style.display='none';if(rr0.m==='bots'){document.getElementById('sidePanel').style.display='flex';if(sm0)document.getElementById('mapSel').value=sm0;}else{document.getElementById('lobbyPanel').style.display='flex';var ls0=document.getElementById('lbStatus');ls0.style.color='#ffd36b';ls0.textContent='CONNECTING...';}}}catch(e){}</script>
<script>
(function(){
'use strict';
var W=1280,H=720;
// ===== map selection: the map is chosen per page load (sessionStorage 'ss_map'); switching maps reloads the page and resumes the menu =====
// ss* = standby map instance: the other map is pre-built in a hidden iframe (?ssmap=<map>) so switching maps never reloads the page
var ssQ=/[?&]ssmap=(de_dune|de_cobble)(&|$)/.exec(location.search),ssSB=!!ssQ&&window.parent!==window,ssIdle=ssSB,ssWarm=ssSB?4:0,ssFrame=null,MAPID='de_dune';try{var mq=ssSB?ssQ[1]:sessionStorage.getItem('ss_map');if(mq==='de_cobble')MAPID=mq;}catch(e){}
var COB=MAPID==='de_cobble',llMaps={},mapFix=false;
function mapSwitch(map,resume){if(ssSwap(map,resume))return;try{sessionStorage.setItem('ss_map',map);if(resume)sessionStorage.setItem('ss_resume',JSON.stringify(resume));}catch(e){}try{if(ssSB){window.parent.location.reload();return;}}catch(e){}location.reload();}
(function(){var a=document.getElementById('mapSel'),b=document.getElementById('llMap');if(a){a.value=MAPID;a.onchange=function(){if(a.value!==MAPID)mapSwitch(a.value,{m:'bots',nick:ME.name});};}if(b)b.value=MAPID;})();
var stage=document.getElementById('stage'),cv=document.getElementById('game'),hud=document.getElementById('hud'),xh=document.getElementById('xh'),xhx=xh.getContext('2d'),xhPrevFn=null,xhDirty=false,xhNeed=true,xhS=1;
cv.width=W;cv.height=H;hud.width=W;hud.height=H;
// the 3D view and the HUD are rendered at the real screen resolution (device pixels, capped at ~1440p for speed) instead of a
// fixed 1280x720 that the browser stretches; all game/HUD coordinates stay in the 1280x720 logical space
var rsW=W,rsH=H,res3=100;try{var rv0=parseInt(localStorage.getItem('dd_res'),10);if(rv0>=1&&rv0<=100)res3=rv0;}catch(e){}
function rsz(){var d=Math.min(window.devicePixelRatio||1,2),rw=Math.round(stage.clientWidth*d),rh=Math.round(stage.clientHeight*d),k=Math.sqrt(2560*1440/Math.max(1,rw*rh));
if(k<1){rw=Math.round(rw*k);rh=Math.round(rh*k);}
rw=Math.max(W,rw);rh=Math.max(H,rh);
var q3=(res3>=1&&res3<=100?res3:100)/100,cw=Math.max(16,Math.round(rw*q3)),chh=Math.max(16,Math.round(rh*q3));
if(cv.width!==cw||cv.height!==chh){cv.width=cw;cv.height=chh;}
if(hud.width!==rw||hud.height!==rh){hud.width=rw;hud.height=rh;}
rsW=rw;rsH=rh;}
function fit(){var s=Math.min(window.innerWidth/W,window.innerHeight/H);stage.style.width=Math.floor(W*s)+'px';stage.style.height=Math.floor(H*s)+'px';onFit();}
function xhUpd(){if(!document.fullscreenElement&&!document.webkitFullscreenElement&&!(typeof playing!=='undefined'&&playing))xhS=stage.clientWidth/W;}
function onFit(){xhUpd();rsz();var d=window.devicePixelRatio||1;xh.width=Math.max(1,Math.round(stage.clientWidth*d));xh.height=Math.max(1,Math.round(stage.clientHeight*d));xhDirty=false;if(xhPrevFn)xhPrevFn();}
function xhFrame(show){if(!show){if(xhDirty){xhx.clearRect(0,0,xh.width,xh.height);xhDirty=false;}return;}try{if(typeof xhErrUpd==='function'&&xhErrUpd())xhNeed=true;}catch(e){}if(xhDirty&&!xhNeed)return;xhx.clearRect(0,0,xh.width,xh.height);drawXhair(xhx,Math.floor(xh.width/2),Math.floor(xh.height/2),xhS*xh.width/stage.clientWidth,typeof xhEx==='number'?xhEx:0);xhDirty=true;xhNeed=false;}
window.addEventListener('resize',fit);fit();
var gl=cv.getContext('webgl',{antialias:true,alpha:false,depth:true,stencil:false,preserveDrawingBuffer:false,powerPreference:'high-performance'})||cv.getContext('experimental-webgl');
var hx=hud.getContext('2d');
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();},false);
cv.addEventListener('webglcontextrestored',function(){location.reload();},false);
if(!gl){document.body.innerHTML='<div style="color:#fff;padding:40px;font:20px sans-serif">WEBGL IS NOT SUPPORTED BY THIS BROWSER.</div>';return;}
var INF=String.fromCharCode(8734),PI=Math.PI;
var ROUND_T=115,FREEZE_T=12,END_T=5,PLANT_T=3.2,DEFUSE_T=8,DEFKIT_T=4,BOMB_T=35,WIN_ROUNDS=13,HALF_AT=12,PZ=5.5;
var sens=1.0;
try{var ss=parseFloat(localStorage.getItem('dd_sens'));if(ss>0)sens=ss;}catch(e){}
var menu=document.getElementById('menu'),mainPanel=document.getElementById('mainPanel'),setPanel=document.getElementById('setPanel'),resultEl=document.getElementById('result');
var sensRange=document.getElementById('sensRange'),sensVal=document.getElementById('sensVal');
sensRange.value=sens;sensVal.textContent=sens.toFixed(2);
var masterVol=0.7;try{var sv=parseFloat(localStorage.getItem('dd_vol'));if(sv>=0&&sv<=1)masterVol=sv;}catch(e){}
var volRange=document.getElementById('volRange'),volVal=document.getElementById('volVal');
volRange.value=masterVol;volVal.textContent=Math.round(masterVol*100)+'%';
var resRange=document.getElementById('resRange'),resVal=document.getElementById('resVal');resRange.value=res3;resVal.textContent=res3+'%';
resRange.addEventListener('input',function(){res3=Math.max(1,Math.min(100,Math.round(parseFloat(resRange.value))||100));resVal.textContent=res3+'%';try{localStorage.setItem('dd_res',String(res3));}catch(e){}rsz();});
volRange.addEventListener('input',function(){masterVol=parseFloat(volRange.value);volVal.textContent=Math.round(masterVol*100)+'%';try{localStorage.setItem('dd_vol',String(masterVol));}catch(e){}if(typeof BUS!=='undefined'&&BUS)BUS.gain.value=0.85*masterVol;});
sensRange.addEventListener('input',function(){sens=parseFloat(sensRange.value);sensVal.textContent=sens.toFixed(2);try{localStorage.setItem('dd_sens',String(sens));}catch(e){}});
document.getElementById('setBtn').onclick=function(){resultEl.style.display='none';mainPanel.style.display='none';setPanel.style.display='flex';};
document.getElementById('backBtn').onclick=function(){setPanel.style.display='none';mainPanel.style.display='flex';};
var XH={len:2.5,th:1,gap:2,dot:1,dsz:1,out:1,col:0,fe:0,me:0},XCOL=['#ffffff','#00ffff','#00ff00','#ffff00','#b04bff','#ff69b4','#ff9a1f','#ff2a2a'],XCN=['WHITE','CYAN','GREEN','YELLOW','PURPLE','PINK','ORANGE','RED'];
try{var xs=JSON.parse(localStorage.getItem('dd_xh'));if(xs){var xold=xs.v!==2;for(var xk in XH){var xv=xs[xk];if(typeof xv==='number'&&xv>=0&&xv<=(xk==='col'?7:5)){
if(xk==='dot'||xk==='out'||xk==='fe'||xk==='me')XH[xk]=xv?1:0;else if(xk==='col')XH[xk]=Math.round(xv);
else{if(xold){if(xk==='th')xv=xv/2;else if(xk==='dsz')xv=xv>=1?(xv+1)/2:0;else if(xk==='len')xv=xv*3/4;}XH[xk]=Math.max(0,Math.min(5,Math.round(xv*2)/2));}}}}}catch(e){}
function drawXhair(g,cx,cy,k,ex){
k=k>0?k:1;var uq=Math.max(1,Math.round(k));
var L=XH.len*2.4,T=XH.th,G=XH.gap*2,D=(XH.dot&&XH.dsz>0)?XH.dsz:0,col=XCOL[XH.col],R=[],i,r;
var Lp=XH.len>0?(Math.round(XH.len*2)+1)*uq:0,Tp=T>0?Math.max(1,Math.round(T*k*1.6)):0,Gp=Math.round(XH.gap*2)*uq+Math.max(0,Math.round(ex||0)),Dp=D>0?Math.max(1,Math.round(D*k*1.6)):0,Op=XH.out?Math.max(1,Math.round(k)):0;
cx=Math.round(cx);cy=Math.round(cy);
var B=Tp>0?Tp:Dp,a=Math.floor(B/2),x0=cx-a,y0=cy-a,x1=x0+Tp,y1=y0+Tp;
if(Lp>0&&Tp>0){R.push([x0-Gp-Lp,y0,Lp,Tp]);R.push([x1+Gp,y0,Lp,Tp]);R.push([x0,y0-Gp-Lp,Tp,Lp]);R.push([x0,y1+Gp,Tp,Lp]);}
var DR=null;if(Dp>0){var dx=Tp>0?x0+Math.floor((Tp-Dp)/2):cx-Math.floor(Dp/2),dy=Tp>0?y0+Math.floor((Tp-Dp)/2):cy-Math.floor(Dp/2);DR=[dx,dy,Dp,Dp];}
for(i=0;i<R.length;i++){r=R[i];if(Op>0){g.fillStyle='rgba(0,0,0,0.9)';g.fillRect(r[0]-Op,r[1]-Op,r[2]+Op*2,r[3]+Op*2);}g.fillStyle=col;g.fillRect(r[0],r[1],r[2],r[3]);}
if(DR){if(Op>0){g.fillStyle='rgba(0,0,0,0.9)';g.fillRect(DR[0]-Op,DR[1]-Op,DR[2]+Op*2,DR[3]+Op*2);}g.fillStyle=col;g.fillRect(DR[0],DR[1],DR[2],DR[3]);}
}
(function(){
var pv=document.getElementById('xhPrev'),pg=pv.getContext('2d'),ids=[['len','xhLen','xhLenV'],['th','xhTh','xhThV'],['gap','xhGap','xhGapV'],['dsz','xhDsz','xhDszV']],cols=document.getElementById('xhCols'),sw=[];
function dotUI(){var on=!!XH.dot,r=document.getElementById('xhDszRow');document.getElementById('xhDsz').disabled=!on;r.className='xrow'+(on?'':' off');}
// the preview is the reference: the game draws the crosshair at exactly the same size (xhS = scale the menu preview used)
function prev(){xhNeed=true;xhUpd();var d=window.devicePixelRatio||1,css=Math.max(90,Math.ceil(64*xhS)),px=Math.max(1,Math.round(css*d)),k=xhS*px/css;if(pv.width!==px)pv.width=px;if(pv.height!==px)pv.height=px;pv.style.width=css+'px';pv.style.height=css+'px';pg.clearRect(0,0,px,px);drawXhair(pg,Math.floor(px/2),Math.floor(px/2),k);}
xhPrevFn=prev;
function save(){try{var o={v:2},k;for(k in XH)o[k]=XH[k];localStorage.setItem('dd_xh',JSON.stringify(o));}catch(e){}}
function mark(){for(var i=0;i<sw.length;i++)sw[i].className='xsw'+(i===XH.col?' on':'');}
ids.forEach(function(q){var el=document.getElementById(q[1]),vl=document.getElementById(q[2]);el.value=XH[q[0]];vl.textContent=XH[q[0]];
el.addEventListener('input',function(){XH[q[0]]=Math.max(0,Math.min(5,Math.round(parseFloat(el.value)*2)/2))||0;vl.textContent=XH[q[0]];save();prev();});});
['dot','out','fe','me'].forEach(function(k){var el=document.getElementById({dot:'xhDot',out:'xhOut',fe:'xhFe',me:'xhMe'}[k]);el.checked=!!XH[k];el.addEventListener('change',function(){XH[k]=el.checked?1:0;dotUI();save();prev();});});
XCOL.forEach(function(c,i){var b=document.createElement('button');b.className='xsw';b.title=XCN[i];b.style.background=c;b.addEventListener('click',function(){XH.col=i;mark();save();prev();});cols.appendChild(b);sw.push(b);});
mark();dotUI();prev();
var xsb=document.getElementById('setBtn'),xob=xsb.onclick;xsb.onclick=function(){if(xob)xob.apply(this,arguments);prev();};
})();
var modePanel=document.getElementById('modePanel'),lobbyPanel=document.getElementById('lobbyPanel'),modeMsg=document.getElementById('modeMsg'),lbStatus=document.getElementById('lbStatus'),lbA=document.getElementById('lbA'),lbD=document.getElementById('lbD');
var namePanel=document.getElementById('namePanel'),sidePanel=document.getElementById('sidePanel'),nameInput=document.getElementById('nameInput'),inMatch=false,startSide=0,leanToggle=false,leanTog=0;
try{var sn=localStorage.getItem('dd_name');if(sn)nameInput.value=sn;}catch(e){}
try{leanToggle=localStorage.getItem('dd_lean')==='1';}catch(e){}
var leanBtn=document.getElementById('leanBtn');leanBtn.textContent=leanToggle?'TOGGLE':'HOLD';
var perfOn=false;try{perfOn=localStorage.getItem('dd_perf')==='1';}catch(e){}var perfBtn=document.getElementById('perfBtn');perfBtn.textContent=perfOn?'ON':'OFF';perfBtn.onclick=function(){perfOn=!perfOn;perfBtn.textContent=perfOn?'ON':'OFF';try{localStorage.setItem('dd_perf',perfOn?'1':'0');}catch(e){}};
leanBtn.onclick=function(){leanToggle=!leanToggle;leanTog=0;leanBtn.textContent=leanToggle?'TOGGLE':'HOLD';try{localStorage.setItem('dd_lean',leanToggle?'1':'0');}catch(e){}};
document.getElementById('playBtn').onclick=function(){audio();if(inMatch){startGame();return;}resultEl.style.display='none';mainPanel.style.display='none';namePanel.style.display='flex';nameInput.focus();};
function pickName(){var v=(nameInput.value||'').trim().slice(0,14);ME.name=v||'Player';try{localStorage.setItem('dd_name',ME.name);}catch(e){}namePanel.style.display='none';modePanel.classList.remove('errmode');modePanel.style.display='flex';}
document.getElementById('nameOk').onclick=pickName;
nameInput.addEventListener('keydown',function(e){if(e.key==='Enter')pickName();});
document.getElementById('nameBack').onclick=function(){namePanel.style.display='none';mainPanel.style.display='flex';};
document.getElementById('sideBack').onclick=function(){sidePanel.style.display='none';modePanel.style.display='flex';};
function pickSide(s){startSide=s;sidePanel.style.display='none';audio();newMatch();inMatch=true;startGame();}
document.getElementById('sideAtk').onclick=function(){pickSide(0);};
document.getElementById('modeBots').onclick=function(){resultEl.style.display='none';modePanel.style.display='none';modeMsg.textContent='';sidePanel.style.display='flex';};
var llSel='',llTimer=0,llBusyL=false;
function llRender(list){var el=document.getElementById('llList');el.innerHTML='';
list.forEach(function(l){llMaps[l.lid]=l.map||'de_dune';var d=document.createElement('div');d.className='llr'+(l.lid===llSel?' sel':'');d.innerHTML='<span></span><small></small>';d.firstChild.textContent=l.name;d.lastChild.textContent=l.n+'/10 - '+(l.ph==='lobby'?'WAITING':'IN MATCH')+' - '+(l.map||'de_dune');d.onclick=function(){llSel=l.lid;document.getElementById('llJoin').disabled=false;llRender(list);};el.appendChild(d);});
if(llSel&&!list.some(function(l){return l.lid===llSel;})){llSel='';document.getElementById('llJoin').disabled=true;}}
function llRefresh(){if(llBusyL)return;llBusyL=true;mpPost({a:'lobbies'}).then(function(r){llBusyL=false;if(r&&r.lobbies&&lobListPanel.style.display==='flex'){document.getElementById('llMsg').textContent='';llRender(r.lobbies);}else if(r&&r.err)document.getElementById('llMsg').textContent=String(r.err).toUpperCase();}).catch(function(){llBusyL=false;document.getElementById('llMsg').textContent='COULD NOT REACH THE SERVER';});}
function lobOpen(){lobListPanel.classList.remove('creating');modePanel.classList.remove('errmode');modePanel.style.display='none';lobbyPanel.style.display='none';lobListPanel.style.display='flex';llSel='';document.getElementById('llJoin').disabled=true;document.getElementById('llCreate').style.display='none';document.getElementById('llMsg').textContent='';document.getElementById('llList').innerHTML='';llRefresh();clearInterval(llTimer);llTimer=setInterval(llRefresh,2500);}
function lobClose(){clearInterval(llTimer);lobListPanel.style.display='none';}
document.getElementById('modeMp').onclick=function(){resultEl.style.display='none';modeMsg.textContent='';audio();lobOpen();};
document.getElementById('llNew').onclick=function(){lobListPanel.classList.add('creating');document.getElementById('llMsg').textContent='';document.getElementById('llCreate').style.display='flex';document.getElementById('llName').focus();};
function llMake(){var nm=document.getElementById('llName').value.trim()||'Lobby',m=document.getElementById('llMsg');var cm=document.getElementById('llMap').value;if(cm!==MAPID){mapSwitch(cm,{m:'create',name:nm,nick:ME.name});return;}var b=document.getElementById('llDo');b.disabled=true;mpPost({a:'create',name:nm,cid:mpCid,map:MAPID}).then(function(r){b.disabled=false;if(r&&r.lid){mpLid=r.lid;lobClose();mpOpen();}else m.textContent=String((r&&r.err)||'COULD NOT CREATE LOBBY').toUpperCase();}).catch(function(){b.disabled=false;m.textContent='COULD NOT REACH THE SERVER';});}
document.getElementById('llDo').onclick=llMake;document.getElementById('llName').onkeydown=function(e){e.stopPropagation();if(e.key==='Enter')llMake();};
document.getElementById('llJoin').onclick=function(){if(!llSel||this.disabled)return;var lm=llMaps[llSel]||'de_dune';if(lm!==MAPID){mapSwitch(lm,{m:'join',lid:llSel,nick:ME.name});return;}mpLid=llSel;lobClose();mpOpen();};
document.getElementById('llBack').onclick=function(){if(lobListPanel.classList.contains('creating')){lobListPanel.classList.remove('creating');document.getElementById('llCreate').style.display='none';document.getElementById('llMsg').textContent='';return;}lobClose();modePanel.classList.remove('errmode');modePanel.style.display='flex';};
document.getElementById('modeBack').onclick=function(){resultEl.style.display='none';modeMsg.textContent='';if(modePanel.classList.contains('errmode')){modePanel.classList.remove('errmode');modePanel.style.display='none';lobOpen();return;}modePanel.style.display='none';namePanel.style.display='flex';};
document.getElementById('lbJoinA').onclick=function(){netSend({t:'team',team:0});};
document.getElementById('lbJoinD').onclick=function(){netSend({t:'team',team:1});};
document.getElementById('lbStart').onclick=function(){if(this.disabled)return;netSend({t:'start'});};
document.getElementById('lbLeave').onclick=function(){mpReset();lobbyPanel.style.display='none';lobOpen();};
document.getElementById('sideDef').onclick=function(){pickSide(1);};
document.addEventListener('click',function(e){var el=e.target;if(el&&el.closest&&el.closest('.btn')){audio();snd('uiClick');}});
document.addEventListener('mouseover',function(e){var el=e.target;if(el&&el.closest&&el.closest('.btn')&&!(e.relatedTarget&&el.closest('.btn').contains(e.relatedTarget)))snd('uiHover');});
var MPL=[],MPN=0,POOLON=false,MIDN=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);(function(){for(var i=0;i<4096;i++)MPL.push(new Float32Array(16));})();
function mI(){if(POOLON){var m=MPL[MPN=(MPN+1)&4095];m.set(MIDN);return m;}return new Float32Array(MIDN);}
var ID=mI();
function mM(a,b){var o=POOLON?MPL[MPN=(MPN+1)&4095]:new Float32Array(16);for(var c=0;c<4;c++)for(var r=0;r<4;r++){var s=0;for(var k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s;}return o;}
function mT(x,y,z){var m=mI();m[12]=x;m[13]=y;m[14]=z;return m;}
function mS(x,y,z){var m=mI();m[0]=x;m[5]=y;m[10]=z;return m;}
function mRX(a){var c=Math.cos(a),s=Math.sin(a),m=mI();m[5]=c;m[6]=s;m[9]=-s;m[10]=c;return m;}
function mRY(a){var c=Math.cos(a),s=Math.sin(a),m=mI();m[0]=c;m[2]=-s;m[8]=s;m[10]=c;return m;}
function mRZ(a){var c=Math.cos(a),s=Math.sin(a),m=mI();m[0]=c;m[1]=s;m[4]=-s;m[5]=c;return m;}
function mP(fov,asp,n,f){var t=1/Math.tan(fov/2),m=new Float32Array(16);m[0]=t/asp;m[5]=t;m[10]=(f+n)/(n-f);m[11]=-1;m[14]=2*f*n/(n-f);return m;}
function vdot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
function vsub(a,b){return [a[0]-b[0],a[1]-b[1],a[2]-b[2]];}
function vcross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function vnorm(a){var l=Math.sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2])||1;return [a[0]/l,a[1]/l,a[2]/l];}
function wrap(a){while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a;}
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
function cp(p){return [p[0],p[1]];}
var sd=7331;function rnd(){sd=(sd*1664525+1013904223)%4294967296;return sd/4294967296;}
function cc(c){return typeof c==='number'?[((c>>16)&255)/255,((c>>8)&255)/255,(c&255)/255]:c;}
var DK=0;
function V(m,p,n,c,k){m.push(p[0],p[1],p[2],n[0],n[1],n[2],c[0],c[1],c[2],DK||k);}
function Q(m,a,b,c,d,n,col,k){V(m,a,n,col,k);V(m,b,n,col,k);V(m,c,n,col,k);V(m,a,n,col,k);V(m,c,n,col,k);V(m,d,n,col,k);}
function Q4(m,a,b,c,d,n,ca,cb,cd,ce,k){V(m,a,n,ca,k);V(m,b,n,cb,k);V(m,c,n,cd,k);V(m,a,n,ca,k);V(m,c,n,cd,k);V(m,d,n,ce,k);}
// ===== graphics quality helpers: GQ>1 while building characters, viewmodels and weapons (smoother spheres/cylinders + beveled boxes) =====
var GQ=1;
function Bv(m,x0,y0,z0,x1,y1,z1,col,k,r){
var X=[x0,x1],Y=[y0,y1],Z=[z0,z1],XI=[x0+r,x1-r],YI=[y0+r,y1-r],ZI=[z0+r,z1-r];
function PV(ax,i,j,l){return [ax===0?X[i]:XI[i],ax===1?Y[j]:YI[j],ax===2?Z[l]:ZI[l]];}
function NV(ax,s){var n=[0,0,0];n[ax]=s?1:-1;return n;}
function FPt(ax,s,iu,iv){var q=[0,0,0],u=(ax+1)%3,v=(ax+2)%3;q[ax]=s;q[u]=iu;q[v]=iv;return PV(ax,q[0],q[1],q[2]);}
function QW(a,b,c,d,na,nb,nc,nd){
var cr=vcross(vsub(b,a),vsub(c,a)),tp;
if(vdot(cr,[na[0]+nb[0]+nc[0]+nd[0],na[1]+nb[1]+nc[1]+nd[1],na[2]+nb[2]+nc[2]+nd[2]])<0){tp=b;b=d;d=tp;tp=nb;nb=nd;nd=tp;}
V(m,a,na,col,k);V(m,b,nb,col,k);V(m,c,nc,col,k);V(m,a,na,col,k);V(m,c,nc,col,k);V(m,d,nd,col,k);
}
function QT(a,b,c,na,nb,nc){
var cr=vcross(vsub(b,a),vsub(c,a)),tp;
if(vdot(cr,[na[0]+nb[0]+nc[0],na[1]+nb[1]+nc[1],na[2]+nb[2]+nc[2]])<0){tp=b;b=c;c=tp;tp=nb;nb=nc;nc=tp;}
V(m,a,na,col,k);V(m,b,nb,col,k);V(m,c,nc,col,k);
}
var ax,bx,cx,s,sa,sb,i,j,l,n,q0,q1;
for(ax=0;ax<3;ax++)for(s=0;s<2;s++){n=NV(ax,s);QW(FPt(ax,s,0,0),FPt(ax,s,1,0),FPt(ax,s,1,1),FPt(ax,s,0,1),n,n,n,n);}
for(ax=0;ax<3;ax++)for(bx=ax+1;bx<3;bx++){
cx=3-ax-bx;
for(sa=0;sa<2;sa++)for(sb=0;sb<2;sb++){
q0=[0,0,0];q0[ax]=sa;q0[bx]=sb;q0[cx]=0;q1=[q0[0],q0[1],q0[2]];q1[cx]=1;
QW(PV(ax,q0[0],q0[1],q0[2]),PV(ax,q1[0],q1[1],q1[2]),PV(bx,q1[0],q1[1],q1[2]),PV(bx,q0[0],q0[1],q0[2]),NV(ax,sa),NV(ax,sa),NV(bx,sb),NV(bx,sb));
}}
for(i=0;i<2;i++)for(j=0;j<2;j++)for(l=0;l<2;l++)QT(PV(0,i,j,l),PV(1,i,j,l),PV(2,i,j,l),NV(0,i),NV(1,j),NV(2,l));
}
// material tags written into the per-vertex k value (0 = metal/plastic, .1 cloth, .2 skin, .3 wood, .4 leather/hair); k>=.5 keeps its old meaning
function pe(hex,k,x){return {c:rgb(hex),k:k,x:!!x};}
function tagMat(m,pal){
var cache={},i,j,p,r,g,b,key,k,ss,ts,cr;
for(i=0;i<m.length;i+=10){
if(m[i+9]!==0)continue;
r=m[i+6];g=m[i+7];b=m[i+8];key=r+'|'+g+'|'+b;k=cache[key];
if(k===undefined){
k=0;
for(j=0;j<pal.length;j++){
p=pal[j];
if(p.x){if(Math.abs(r-p.c[0])<0.003&&Math.abs(g-p.c[1])<0.003&&Math.abs(b-p.c[2])<0.003){k=p.k;break;}}
else{ss=r+g+b;ts=p.c[0]+p.c[1]+p.c[2];if(ss<0.02)continue;cr=Math.abs(r/ss-p.c[0]/ts)+Math.abs(g/ss-p.c[1]/ts)+Math.abs(b/ss-p.c[2]/ts);if(cr<0.03&&ss/ts>0.3&&ss/ts<2.3){k=p.k;break;}}
}
cache[key]=k;
}
m[i+9]=k;
}
}
var WOODX=[0x8a5a2b,0x6b4220,0x6b3f1f,0x4a3a28,0x3b2a1a,0x3d2a1a,0x2d1f13,0x4e2c14,0x5a3818];
function woodPal(){var a=[],i;for(i=0;i<WOODX.length;i++)a.push(pe(WOODX[i],0.3,1));return a;}
// ===== GLSL pieces used by the main fragment shader (kept here so the shader string in the next file stays small) =====
var GLH='float pbl(vec2 p){vec2 i=floor(p),f=fract(p)-.5;float r=h(vec3(i,1.3));vec2 o=(vec2(h(vec3(i,2.1)),h(vec3(i,3.9)))-.5)*.55;return (1.-smoothstep(.07,.2+.1*r,length(f-o)))*step(.5,r);}';
var GLM0=[
'if(vM<.5){vec3 n=normalize(vN);float kc=vM*10.;float iC=step(.5,kc)*step(kc,1.5),iS=step(1.5,kc)*step(kc,2.5),iW=step(2.5,kc)*step(kc,3.5),iH=step(3.5,kc);float iM=1.-min(1.,iC+iS+iW+iH);',
'float lum=dot(vC,vec3(.3,.59,.11));float met=iM*clamp(1.2-lum*1.3,.3,1.);float rg=iM*mix(.5,.28,met)+iC*.95+iS*.55+iW*.4+iH*.6;',
'vec3 bp=vL*46.;n=normalize(n+(vec3(vn(bp),vn(bp+7.3),vn(bp+13.7))-.5)*(.14+.2*met+.05*iC));',
'float lm=1.-smoothstep(2.,9.,dc);float gro=.5,scr=0.,wv=0.,prs=0.,wgr=.5;',
'if(lm>.02){vec3 gq=vL*170.;gro=vn(gq)*.6+vn(gq*2.1+3.3)*.4;n=normalize(n+(vec3(vn(gq+5.1),vn(gq+11.7),vn(gq+23.3))-.5)*(.01+.028*met)*lm*iM);',
'scr=(smoothstep(.76,.88,vn(vec3(vL.x*70.,vL.y*70.,vL.z*4.2)))+.6*smoothstep(.8,.9,vn(vec3(vL.x*6.,vL.y*80.,vL.z*60.))))*iM*met;',
'wv=sin(vL.x*480.+vL.y*160.)*sin(vL.z*480.-vL.y*210.)*iC;prs=(vn(vL*320.)-.5)*iS;',
'if(iW>.5)wgr=vn(vec3(vL.x*210.,vL.y*210.,vL.z*13.))*.65+vn(vec3(vL.x*520.,vL.y*520.,vL.z*30.))*.35;}',
'float hm=n.y*.5+.5;float ndr=dot(n,uSun);float nd=clamp((ndr+.18)/1.18,0.,1.);nd=mix(nd,clamp((ndr+.5)/1.5,0.,1.),clamp(iS*.7+iC*.3+iH*.3,0.,1.));',
'vec3 amb=mix(vec3(.36,.28,.21),vec3(.42,.52,.76),hm)*uSh.y;',
'vec3 al=vC*(.88+.24*fb(vL*17.));al*=1.+(gro-.5)*(.02*met+.008)*lm;al=mix(al,al*.55+vec3(.36,.37,.4),clamp(scr,0.,1.)*.04*lm);al*=1.+(wv*.006+prs*.012)*lm;al*=1.+(wgr-.5)*.12*iW*lm;',
'c=al*(amb*.95+vec3(.98,.88,.66)*nd*uSh.x);c+=vec3(.55,.14,.06)*al*iS*smoothstep(0.,.5,nd)*(1.-smoothstep(.3,.9,nd))*uSh.x*.35;',
'vec3 hv=normalize(vd+uSun);float nh=max(dot(n,hv),0.);float nv=max(dot(n,vd),0.);float fr=.04+.96*pow(1.-nv,5.);',
'float ks=iM*.06*(1.+2.5*met)+iC*.008+iS*.04+iW*.07+iH*.05;',
'c+=vec3(1.,.93,.78)*min(ggx(nh,rg),5.)*ks*nd*uSh.x*step(.001,nd);',
'c+=vec3(1.,.95,.85)*min(ggx(nh,.2),10.)*.014*(iM*met+iW*.8)*nd*uSh.x*step(.001,nd);',
'c+=skyEnv(reflect(-vd,n))*fr*(iM*(.18+.6*met)+iS*.08+iW*.22+iH*.1+iC*.015)*uSh.y;',
'c+=vec3(.5,.55,.65)*pow(1.-nv,3.)*iC*.1*uSh.y;',
'c+=vec3(.55,.7,1.)*pow(1.-nv,3.)*.1*uSh.y;c+=vec3(.2,.13,.07)*max(-n.y,0.)*.3*uSh.y;}'
].join('\n');
var GLB=[
'if(dl>.02){float uw=ax>.5?q.z:q.x;float bk=h(vec3(floor(u)+3.,floor(cy)+5.,ax));',
'tk*=mix(vec3(1.),mix(vec3(1.08,.98,.84),vec3(.93,.97,1.05),bk),(1.-mo)*.09);',
'float pit=vn(q*34.);tx*=1.-.022*smoothstep(.6,.82,pit)*(1.-mo)*dl;tx*=1.+.008*(1.-smoothstep(.15,.4,pit))*(1.-mo)*dl;',
'float ck=(1.-smoothstep(0.,.03,abs(vn(vec3(uw*1.7,q.y*1.9,ax*3.1+2.))-.5)))*smoothstep(.5,.72,vn(vec3(uw*.6,q.y*.7,ax+9.)));tx*=1.-.05*ck*dl;',
'float stn=vn(vec3(uw*6.5,q.y*.45,ax*4.+1.7));tx*=1.-.02*smoothstep(.62,.88,stn)*(.35+.65*smoothstep(0.,4.,q.y))*dl;',
'float sdr=exp(-q.y*2.4)*(.45+.55*vn(vec3(uw*2.2,q.y*3.,ax)));tk=mix(tk,vec3(1.1,.99,.77),clamp(sdr*.055,0.,.06));',
'tx*=1.+.008*smoothstep(.66,.85,vn(vec3(uw*1.1,q.y*1.4,ax*2.+5.)))*dl;}'
].join('');
var GLF=[
'if(dl>.02){float mxc=max(vC.r,max(vC.g,vC.b));float sy=smoothstep(.2,.34,(mxc-min(vC.r,min(vC.g,vC.b)))/max(mxc,.01))*dl;',
'float rpw=q.x*4.1+q.z*1.6+vn(q*.7)*5.;tx*=1.+.003*sin(rpw)*sy;',
'float pb1=pbl(q.xz*7.)*sy,pb2=pbl(q.xz*17.+9.)*sy;tk=mix(tk,vec3(.74,.7,.64),pb1*.08);tk=mix(tk,vec3(.9,.82,.7),pb2*.06);tx*=1.+.012*pb1;',
'float fck=(1.-smoothstep(0.,.03,abs(vn(vec3(q.x*.9,0.,q.z*.9))-.5)))*smoothstep(.5,.7,vn(vec3(q.x*.3,3.,q.z*.3)));tx*=1.-.04*fck*sy;',
'tk*=mix(vec3(1.),vec3(1.004,.997,.988),smoothstep(.4,.7,vn(vec3(q.x*.5,1.,q.z*.5))));',
'nb=normalize(nb+vec3(cos(rpw)*.005,0.,cos(rpw)*.002)*sy*(1.-pb1));}'
].join('');
var GLW=[
'if(dl>.02){float pid=floor((q.x+q.z)*1.4);float pcol=h(vec3(pid,7.,3.));tk*=mix(vec3(.99,.986,.982),vec3(1.01,1.003,.993),pcol);',
'tx*=.992+.016*vn(vec3(q.x*1.6,q.y*70.,q.z*1.6))*dl;',
'tx*=1.-.018*smoothstep(.42,.5,abs(fract((q.x+q.z)*1.4)-.5))*dl;',
'tk=mix(tk,vec3(1.05,1.03,.98),smoothstep(.55,.85,vn(vec3(q.x*.9,q.y*.5,q.z*.9)))*.035);}'
].join('');
var GLSP='if(an.y>.7){c+=vec3(1.,.92,.74)*step(.993,h(floor(q*vec3(240.,1.,240.))))*max(nd1,0.)*.045*sl*(1.-smoothstep(1.,4.5,dc));}';
function B(m,x0,y0,z0,x1,y1,z1,col,k){
col=cc(col);k=k||0;var t;
if(x0>x1){t=x0;x0=x1;x1=t;}if(y0>y1){t=y0;y0=y1;y1=t;}if(z0>z1){t=z0;z0=z1;z1=t;}
if(GQ>1){var mnb=Math.min(x1-x0,y1-y0,z1-z0);if(mnb>=0.009){Bv(m,x0,y0,z0,x1,y1,z1,col,k,Math.min(0.012,mnb*0.2));return;}}
var p=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]];
Q(m,p[4],p[5],p[6],p[7],[0,0,1],col,k);Q(m,p[1],p[0],p[3],p[2],[0,0,-1],col,k);
Q(m,p[5],p[1],p[2],p[6],[1,0,0],col,k);Q(m,p[0],p[4],p[7],p[3],[-1,0,0],col,k);
Q(m,p[7],p[6],p[2],p[3],[0,1,0],col,k);Q(m,p[0],p[1],p[5],p[4],[0,-1,0],col,k);
}
function pt(c,n,r){return [c[0]+n[0]*r,c[1]+n[1]*r,c[2]+n[2]*r];}
function Cy(m,a,b,r0,r1,col,sg,k){
col=cc(col);sg=Math.round((sg||10)*(GQ>1?2.1:1.5));k=k||0;
if(GQ>1){var rm=Math.max(r0,r1);if(rm<0.016&&sg>12)sg=12;if(rm<0.008&&sg>8)sg=8;if(sg>30)sg=30;}
var d=vnorm(vsub(b,a)),up=Math.abs(d[1])>0.9?[1,0,0]:[0,1,0],u=vnorm(vcross(d,up)),v=vcross(d,u),nd=[-d[0],-d[1],-d[2]];
function nr(i){var t=i/sg*6.2832,c=Math.cos(t),s=Math.sin(t);return [u[0]*c+v[0]*s,u[1]*c+v[1]*s,u[2]*c+v[2]*s];}
for(var i=0;i<sg;i++){
var n0=nr(i),n1=nr(i+1),A0=pt(a,n0,r0),A1=pt(a,n1,r0),B0=pt(b,n0,r1),B1=pt(b,n1,r1);
V(m,A0,n0,col,k);V(m,A1,n1,col,k);V(m,B1,n1,col,k);V(m,A0,n0,col,k);V(m,B1,n1,col,k);V(m,B0,n0,col,k);
V(m,a,nd,col,k);V(m,A0,nd,col,k);V(m,A1,nd,col,k);
V(m,b,d,col,k);V(m,B0,d,col,k);V(m,B1,d,col,k);
}
}
function Sp(m,cx,cy,cz,rx,ry,rz,col,k){
col=cc(col);k=k||0;var La=10,Lo=16;
if(GQ>1){var rr=Math.max(rx,ry,rz);if(rr>=0.05){La=14;Lo=24;}else if(rr>=0.022){La=10;Lo=18;}else if(rr>=0.0135){La=8;Lo=12;}else{La=6;Lo=10;}}
if(SPQ){La=SPQ;Lo=SPQ+3;}
function P(i,j){var t=i/La*PI,f=j/Lo*6.2832,s=Math.sin(t);return [s*Math.cos(f),Math.cos(t),s*Math.sin(f)];}
function pos(p){return [cx+rx*p[0],cy+ry*p[1],cz+rz*p[2]];}
function nrm(p){return [p[0]/rx,p[1]/ry,p[2]/rz];}
for(var i=0;i<La;i++)for(var j=0;j<Lo;j++){
var a=P(i,j),b=P(i,j+1),c=P(i+1,j+1),d=P(i+1,j);
V(m,pos(a),nrm(a),col,k);V(m,pos(b),nrm(b),col,k);V(m,pos(c),nrm(c),col,k);
V(m,pos(a),nrm(a),col,k);V(m,pos(c),nrm(c),col,k);V(m,pos(d),nrm(d),col,k);
}
}
// ===== smooth lofted solids: superellipse cross-sections swept along a path (rounded torsos, tapered limbs, skulls, boots, blades, leaves) =====
function sup(t,n){var c=Math.cos(t),s=Math.sin(t),e=2/n;return [c<0?-Math.pow(-c,e):Math.pow(c,e),s<0?-Math.pow(-s,e):Math.pow(s,e)];}
function loftRings(m,R,col,k,capA,capB){
col=cc(col);k=k||0;
var nr=R.length,sg=R[0].length,i,j,j1,c,p,o,t1,t2,n,i0,i1,Nn=[],cen=[],row;
function T(p0,n0,p1,n1,p2,n2){var g=vcross(vsub(p1,p0),vsub(p2,p0));
if(vdot(g,[n0[0]+n1[0]+n2[0],n0[1]+n1[1]+n2[1],n0[2]+n1[2]+n2[2]])<0){V(m,p0,n0,col,k);V(m,p2,n2,col,k);V(m,p1,n1,col,k);}else{V(m,p0,n0,col,k);V(m,p1,n1,col,k);V(m,p2,n2,col,k);}}
for(i=0;i<nr;i++){c=[0,0,0];for(j=0;j<sg;j++){c[0]+=R[i][j][0];c[1]+=R[i][j][1];c[2]+=R[i][j][2];}cen.push([c[0]/sg,c[1]/sg,c[2]/sg]);}
for(i=0;i<nr;i++){
i0=i>0?i-1:i;i1=i<nr-1?i+1:i;row=[];
for(j=0;j<sg;j++){
p=R[i][j];o=vsub(p,cen[i]);
t1=vsub(R[i][(j+1)%sg],R[i][(j+sg-1)%sg]);t2=vsub(R[i1][j],R[i0][j]);
n=vcross(t1,t2);if(vdot(n,n)<1e-14)n=o;if(vdot(n,o)<0)n=[-n[0],-n[1],-n[2]];
row.push(vnorm(n));
}
Nn.push(row);
}
for(i=0;i<nr-1;i++)for(j=0;j<sg;j++){j1=(j+1)%sg;
T(R[i][j],Nn[i][j],R[i][j1],Nn[i][j1],R[i+1][j1],Nn[i+1][j1]);
T(R[i][j],Nn[i][j],R[i+1][j1],Nn[i+1][j1],R[i+1][j],Nn[i+1][j]);
}
if(nr>1){
var nA=vnorm(vsub(cen[0],cen[1])),nB=vnorm(vsub(cen[nr-1],cen[nr-2]));
for(j=0;j<sg;j++){j1=(j+1)%sg;
if(capA)T(cen[0],nA,R[0][j],nA,R[0][j1],nA);
if(capB)T(cen[nr-1],nB,R[nr-1][j],nB,R[nr-1][j1],nB);
}
}
}
// vertical loft: S rows are [y,cx,cz,rx,rz,n] (n=2 ellipse, 3-4 rounded box)
function Lf(m,S,col,k,sg){
sg=sg||(GQ>1?20:12);var R=[],i,j,s,u,row;
for(i=0;i<S.length;i++){s=S[i];row=[];for(j=0;j<sg;j++){u=sup(j/sg*6.2832,s[5]||2.4);row.push([s[1]+s[3]*u[0],s[0],s[2]+s[4]*u[1]]);}R.push(row);}
loftRings(m,R,col,k,true,true);
}
// path loft: P points, S rows [rw,rd,n,ox,oy] (rw = width along the horizontal side axis, rd = thickness along the other axis)
function Lp(m,P,S,col,k,sg){
sg=sg||(GQ>1?16:10);var R=[],i,j,t,up,u,v,s,q,nP=P.length,row,ox,oy,a,b;
for(i=0;i<nP;i++){
t=vnorm(vsub(P[Math.min(nP-1,i+1)],P[Math.max(0,i-1)]));
up=Math.abs(t[1])<0.9?[0,1,0]:[0,0,-1];u=vnorm(vcross(t,up));v=vcross(u,t);
s=S[i];ox=s[3]||0;oy=s[4]||0;row=[];
for(j=0;j<sg;j++){q=sup(j/sg*6.2832,s[2]||2.4);a=ox+s[0]*q[0];b=oy+s[1]*q[1];
row.push([P[i][0]+u[0]*a+v[0]*b,P[i][1]+u[1]*a+v[1]*b,P[i][2]+u[2]*a+v[2]*b]);}
R.push(row);
}
loftRings(m,R,col,k,true,true);
}
// straight limb loft a->b: S rows are [t,rw,rd,n,ox,oy]
function Lc(m,a,b,S,col,k,sg){
var P=[],T=[],i,t;
for(i=0;i<S.length;i++){t=S[i][0];P.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]);T.push([S[i][1],S[i][2],S[i][3],S[i][4],S[i][5]]);}
Lp(m,P,T,col,k,sg);
}
var SPQ=0;
function Sq(m,cx,cy,cz,rx,ry,rz,col,k){SPQ=5;try{Sp(m,cx,cy,cz,rx,ry,rz,col,k);}finally{SPQ=0;}}
function upload(arr){var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.STATIC_DRAW);return {b:b,n:arr.length/10};}
function rgb(c){return [((c>>16)&255)/255,((c>>8)&255)/255,(c&255)/255];}
var N=COB?46:40,CS=2,WH=6.5,CH=2.2,RH=4.2,LOWH=1.1,HQ=0.25;
var HT=new Uint8Array(N*N),GR=new Uint8Array(N*N);
// exact solid boxes of the wall-top cornice, battlements and wall trim (every PB box below registers itself here): bullets and grenades collide with the real shapes, gaps stay open
var WB={a:[],c:[]};
function regWT(xa,ya,za,xb,yb,zb){var A=WB.a,i=A.length/6,x0=Math.min(xa,xb),x1=Math.max(xa,xb),z0=Math.min(za,zb),z1=Math.max(za,zb),c0=Math.max(0,Math.floor(x0/CS)),c1=Math.min(N-1,Math.floor(x1/CS)),e0=Math.max(0,Math.floor(z0/CS)),e1=Math.min(N-1,Math.floor(z1/CS)),cx,cz,k;A.push(x0,Math.min(ya,yb),z0,x1,Math.max(ya,yb),z1);for(cz=e0;cz<=e1;cz++)for(cx=c0;cx<=c1;cx++){k=cz*N+cx;(WB.c[k]||(WB.c[k]=[])).push(i);}}
var G=new Uint8Array(N*N),ROOF=new Uint8Array(N*N),i0;
for(i0=0;i0<N*N;i0++)G[i0]=1;
function rect(a,b,c,d,v,arr){arr=arr||G;for(var y=b*2;y<=d*2+1;y++)for(var x=a*2;x<=c*2+1;x++)arr[y*N+x]=v;}
function prop(x,z,t){G[z*N+x]=t;}
function crate(x0,z0,x1,z1){for(var z=z0;z<=z1;z++)for(var x=x0;x<=x1;x++)G[z*N+x]=2;}
function wl(x0,z0,x1,z1){for(var z=z0;z<=z1;z++)for(var x=x0;x<=x1;x++)G[z*N+x]=1;}
function rc(x0,z0,x1,z1){for(var z=z0;z<=z1;z++)for(var x=x0;x<=x1;x++)G[z*N+x]=0;}
var MAPD=null;if(!COB){rect(1,1,4,4,0);rect(11,1,14,4,0);rect(6,1,9,2,0);rect(5,2,5,2,0);rect(10,2,10,2,0);
rect(7,3,8,5,0);rect(4,6,11,12,0);rect(6,8,9,10,1);
rect(5,4,5,5,0);rect(11,5,11,5,0);
rect(13,5,14,12,0);rect(12,13,14,13,0);rect(12,14,12,14,0);
rect(3,15,12,17,0);rect(5,13,6,14,0);rect(9,13,9,14,0);
rect(1,5,1,14,0);rect(1,15,2,15,0);rect(2,11,3,11,0);
rect(1,6,1,14,1,ROOF);rect(2,11,3,11,1,ROOF);rect(1,15,2,15,1,ROOF);rect(5,4,5,5,1,ROOF);rect(11,5,11,5,1,ROOF);rect(5,2,5,2,1,ROOF);rect(10,2,10,2,1,ROOF);rect(5,13,6,14,1,ROOF);rect(9,13,9,14,1,ROOF);rect(12,13,14,13,1,ROOF);rect(12,14,12,14,1,ROOF);
crate(6,3,7,3);crate(7,7,7,7);crate(4,5,4,5);prop(2,2,3);prop(9,2,4);prop(5,9,4);
crate(25,3,25,3);crate(28,6,28,7);crate(24,7,24,7);prop(29,2,3);prop(22,2,4);
prop(12,2,3);prop(19,2,3);
crate(14,10,15,10);prop(14,9,4);crate(13,12,13,13);crate(9,15,10,15);crate(8,19,8,20);crate(10,23,11,23);crate(21,14,22,14);crate(23,18,23,19);crate(20,22,21,22);crate(13,24,14,24);crate(17,23,17,23);
prop(9,17,3);prop(22,20,4);prop(12,23,4);prop(18,13,3);
crate(7,32,7,32);prop(25,35,4);prop(8,35,4);prop(6,34,3);
crate(28,13,28,13);prop(26,17,4);crate(29,20,29,20);prop(27,24,4);
rc(4,16,5,21);wl(2,18,3,19);rc(4,24,5,29);wl(4,26,5,27);
wl(26,12,27,15);wl(28,20,29,23);rc(24,16,25,17);rc(30,16,33,19);
crate(32,18,32,18);prop(31,16,3);crate(5,20,5,20);crate(5,29,5,29);
// map update: bigger sites (back rows, A side column), bigger defender spawn (back row), wider mid, box next to the B barrels
rc(2,1,9,1);rc(22,1,29,1);rc(30,2,30,11);rc(12,1,19,1);rc(19,16,19,21);rc(1,5,1,8);
G[2*N+12]=0;prop(12,1,3);crate(4,9,4,9);crate(19,17,20,17);
// refinements: filled-in corners of the new back/side space, A site boxes swapped (top one single, right one double)
wl(2,1,4,1);wl(22,1,24,1);wl(29,1,29,1);wl(30,2,30,4);wl(30,8,30,11);rc(30,12,30,15);
for(i0=0;i0<N*N;i0++)if(G[i0]!==0)ROOF[i0]=0;
}else{// de_cobble: european old town, 46x46 cells (1.15x de_dune). # wall . floor , grass C crate T planter B barrels F fountain H hedge N bench
var CBR=["##############################################","########...######################...##########","###HHH,.,,,#######,,,,..,,,,###..,,,....HH####","###,,,..,#,#######,,,,..,,,,###.,,CC,,,,..####","###,,CC..#,#######,,,...,,,,###.,,,,,,,,..####","###,,,..,#,#######,,,,...,.,###.,,,,,,,,..####","###.T....#...##,,,,,.......,,##.......####..##","###,,.....,,,..,T,,,.##.,.,,T##.,,,,,..,,,,,##","###,,,,...,,,...,.,,.##,,,,,,##.,,,,,..,,,,,##","###,,.,...,,,##,,....##,,,,C,...,.,.,..,,,,,##","###.....,,C,,##,,.........C.,.........CC....##","####,,,,,,,T,######.....#....##.......,,,.,.##","####,,CC,,,,,#############..###..T....,,,T,,##","####,,,,,,,,,#############..###.,.....,,,,,.##","#####,,.##################..###,,########..###","######,..#################..###,,########,.###","######,,,....#####....###...###C,.#######,.###","######,,,....####,,.......,.,##...#######,.###","#####.,,,.C..####,,......CCT.##...######.,.###","#####..,##...####,,CC,,,.........,##....,,,###","#####...##...####,,..,,,,.........##....,,,,##","#####..C......###,,,.,,,.....###..##....,,,,##","#####.,,,,,,,.C..,,,........C#######,..##,..##","#####.,,,,....,,,,,..........#####.,,,,##,,.##","#######...##...##.H.,.........####.,,,,##,,,,#","#######...########H,,..CC.....####.....##,,,,#","#######...########,,,.........####..#####CC,,#","#######...############...#########..#####,,,,#","#######.....#########....#####......#####....#","#######.,...######,,,.....,,,,,,,.,.#####.,,,#","#######,,...######,,,.....,,,,,,,,.C#####.,C,#","#######,,...######,,,#,,,########...#####.,,,#","######.,,...######,,,############......##.,,,#","######.,,...#####.,,,############....,,,,,,,,#","######.......,.......####...#####...,,,,,,,,.#","######......,,...,..........,,###C....C......#","#######,,...,,,,,........CC.,..,,,.,,,,#######","#######,,.,.,.,,,,...........,.,,,.,,,,#######","#######,,.,.....,T..........T,.,,,,,,,,#######","########...#####,,..........,,################","##################,,......,.##################","##################,,......,,##################","##################,,......,,##################","##################,,......,,##################","##############################################","##############################################"];
var cbz,cbx,cbc;for(cbz=0;cbz<N;cbz++)for(cbx=0;cbx<N;cbx++){cbc=CBR[cbz].charAt(cbx);G[cbz*N+cbx]=cbc==="#"?1:(cbc==="C"?2:(cbc==="T"?3:(cbc==="B"?4:(cbc==="F"?5:(cbc==="H"?6:(cbc==="N"?7:0))))));if(cbc===",")GR[cbz*N+cbx]=1;}
// de_cobble covered areas (the blue-outlined zones of the radar): every open cell inside these boxes gets a solid roof slab (ROOF=2 = flat cobble-style roof, no vault)
var RFB=[[13,6,14,10],[29,6,30,11],[25,12,28,15],[29,14,33,15],[36,14,43,22],[41,23,43,23],[5,15,16,27],[25,27,32,32]];
RFB.forEach(function(b){for(var rz=b[1];rz<=b[3];rz++)for(var rx=b[0];rx<=b[2];rx++)if(G[rz*N+rx]!==1)ROOF[rz*N+rx]=2;});
MAPD={"sites":[{"n":"A","x":75,"z":16,"spots":[[69,13],[81,11],[75,22],[67,19],[83,21],[69,5],[79,9],[85,17]]},{"n":"B","x":15,"z":16,"spots":[[21,13],[9,21],[15,22],[23,19],[7,19],[17,5],[9,7],[7,13]]}],"hold":[[[85,25],[75,25],[65,25],[79,15],[69,13],[83,31],[65,31]],[[51,35],[41,37],[51,47],[37,45],[45,49],[27,47],[55,45]],[[13,23],[23,25],[25,27],[11,15],[17,11],[27,49],[15,13],[17,53]]],"atk":[[38,85],[42,83],[46,85],[50,83],[54,85]],"def":[[38,7],[42,9],[46,7],[50,9],[54,7]],"routes":[[[[50,74],[67,73],[69,66],[79,66],[83,60],[85,40],[85,30]],[[50,74],[67,73],[69,60],[70,50],[73,43],[79,40],[83,32]],[[37,70],[37,66],[41,61],[45,56],[48,46],[56,40],[63,40],[65,34],[65,30]]],[[[38,74],[28,72],[19,67],[17,58],[14,46],[13,32]],[[37,70],[37,66],[41,61],[45,56],[40,46],[27,46],[23,40],[19,35]],[[38,74],[28,73],[21,66],[16,56],[11,47],[11,37],[11,29]]]],"scam":[[67,5],[7,9]]};
}

var SITES=COB?MAPD.sites:[
{n:'A',x:52,z:12,spots:[[46,8],[56,8],[52,16],[46,12],[58,12],[52,3],[56,3],[61,12]]},
{n:'B',x:12,z:12,spots:[[6,10],[16,9],[12,17],[14,12],[10,14],[12,3],[15,3],[3,14]]}
];
var HOLD=COB?MAPD.hold:[[[54,10],[46,14],[52,17],[61,12]],[[32,20],[34,22]],[[16,10],[8,12],[12,18],[13,3]]];
var ATK_SP=COB?MAPD.atk:[[24,64],[28,67],[32,64],[36,67],[40,64]],DEF_SP=COB?MAPD.def:[[28,8],[30,10],[34,8],[36,10],[32,11]],MAP_ATK=ATK_SP,MAP_DEF=DEF_SP,MAP_ATK_YAW=0,MAP_DEF_YAW=PI;
// thin wooden door in the arch from the defender spawn side into B (left half of the passage when walking toward B): solid for bodies, sight, bullets (with box-like penetration) and grenades
var DOORS=COB?[]:[{x0:21.8,x1:22.15,z0:10.0,z1:12.0,h:4.1,ac:10,ah:2}],NV=new Uint8Array(N*N);if(!COB){NV[5*N+10]=1;NV[5*N+11]=1;}
function dHit(x,z,r,y){for(var i=0;i<DOORS.length;i++){var d=DOORS[i];if(y!==undefined&&y>=d.h-0.1)continue;if(x+r>d.x0&&x-r<d.x1&&z+r>d.z0&&z-r<d.z1)return true;}return false;}
// true when a player's held gun (pointing along yaw from the body) would reach through the thin door and the viewer is on the other side of it: that gun is not drawn, so it never shows through the door
function gunDoorHide(x,z,yaw,vx,vz){var i,D,tx,cc,ex=x+Math.sin(yaw)*1.5,ez=z-Math.cos(yaw)*1.5;for(i=0;i<DOORS.length;i++){D=DOORS[i];if(!segDoor(x,1.3,z,ex,1.3,ez))continue;tx=(D.x1-D.x0)<(D.z1-D.z0);cc=tx?(D.x0+D.x1)/2:(D.z0+D.z1)/2;if(((tx?x:z)-cc)*((tx?vx:vz)-cc)<0)return true;}return false;}
function segDoor(x0,y0,z0,x1,y1,z1){var i,d,lo,hi,a,b,t,dx=x1-x0,dz=z1-z0,ya,yb;
for(i=0;i<DOORS.length;i++){d=DOORS[i];lo=0;hi=1;
if(Math.abs(dx)<1e-9){if(x0<d.x0||x0>d.x1)continue;}else{a=(d.x0-x0)/dx;b=(d.x1-x0)/dx;if(a>b){t=a;a=b;b=t;}if(a>lo)lo=a;if(b<hi)hi=b;}
if(Math.abs(dz)<1e-9){if(z0<d.z0||z0>d.z1)continue;}else{a=(d.z0-z0)/dz;b=(d.z1-z0)/dz;if(a>b){t=a;a=b;b=t;}if(a>lo)lo=a;if(b<hi)hi=b;}
if(lo>hi)continue;ya=y0+(y1-y0)*lo;yb=y0+(y1-y0)*hi;if(Math.min(ya,yb)<d.h&&Math.max(ya,yb)>0)return true;}
return false;}
var DN=[0,1,0];
// ray vs door boxes: [tIn,tOut,normalIn,normalOut] of the nearest door the ray crosses, or null
function rayDoorIv(o,dr){var best=null,i,D,bx,a,ok,tn,tf,en,ex,lo,hi,t1,t2,s1,oa,da;
for(i=0;i<DOORS.length;i++){D=DOORS[i];bx=[D.x0,0,D.z0,D.x1,D.h,D.z1];tn=0.0001;tf=1e9;en=[0,1,0];ex=[0,1,0];ok=true;
for(a=0;a<3;a++){oa=o[a];da=dr[a];lo=bx[a];hi=bx[a+3];
if(Math.abs(da)<1e-9){if(oa<lo||oa>hi){ok=false;break;}continue;}
if(da>0){t1=(lo-oa)/da;t2=(hi-oa)/da;s1=-1;}else{t1=(hi-oa)/da;t2=(lo-oa)/da;s1=1;}
if(t1>tn){tn=t1;en=[0,0,0];en[a]=s1;}if(t2<tf){tf=t2;ex=[0,0,0];ex[a]=-s1;}
if(tn>tf){ok=false;break;}}
if(ok&&(!best||tn<best[0]))best=[tn,tf,en,ex];}
return best;}
function gI(cx,cz){if(cx<0||cz<0||cx>=N||cz>=N)return 1;return G[cz*N+cx];}
function gAt(x,z){return gI(Math.floor(x/CS),Math.floor(z/CS));}
function hAtC(cx,cz){return (cx<0||cz<0||cx>=N||cz>=N)?0:HT[cz*N+cx]*HQ;}
function hAt(x,z){return hAtC(Math.floor(x/CS),Math.floor(z/CS));}
var AWL=[],PALM=[];
function awnReg(P0,P1,P2,P3,h0,h1){
var xs=[P0[0],P1[0],P2[0],P3[0]],zs=[P0[2],P1[2],P2[2],P3[2]],dx=P3[0]-P0[0],dz=P3[2]-P0[2],dp=Math.sqrt(dx*dx+dz*dz);
if(dp<1e-6)return;dx/=dp;dz/=dp;
AWL.push({x0:Math.min.apply(null,xs),x1:Math.max.apply(null,xs),z0:Math.min.apply(null,zs),z1:Math.max.apply(null,zs),dx:dx,dz:dz,s0:P0[0]*dx+P0[2]*dz,dp:dp,h0:h0,h1:h1});
}
var PIL=[],PR=0.35,PN=[0,1,0];
(function(){
for(var vz=1;vz<N;vz++)for(var vx=1;vx<N;vx++){
var wa=gI(vx-1,vz-1)===1,wb=gI(vx,vz-1)===1,wc=gI(vx-1,vz)===1,wd=gI(vx,vz)===1;
if((wa?1:0)+(wb?1:0)+(wc?1:0)+(wd?1:0)===1)PIL.push([vx*CS+((wb||wd)?1:-1)*0.1,vz*CS+((wc||wd)?1:-1)*0.1,vx,vz]);
}
})();
function pilHit(x,z,r){
for(var i=0;i<PIL.length;i++){
var p=PIL[i],dx=Math.max(Math.abs(x-p[0])-r,0),dz=Math.max(Math.abs(z-p[1])-r,0);
if(dx*dx+dz*dz<PR*PR)return true;
}
return false;
}
function rayPil(o,d){
var a=d[0]*d[0]+d[2]*d[2],best=1e9;
if(a<1e-9){if(d[1]<-1e-6&&o[1]>WH){for(var iv=0;iv<PIL.length;iv++){var pv=PIL[iv],vx=o[0]-pv[0],vz=o[2]-pv[1];if(vx*vx+vz*vz<=(PR+0.08)*(PR+0.08)){best=(WH-o[1])/d[1];PN=[0,1,0];break;}}}return best;}
for(var i=0;i<PIL.length;i++){
var p=PIL[i],ox=o[0]-p[0],oz=o[2]-p[1],b=ox*d[0]+oz*d[2],c=ox*ox+oz*oz-PR*PR,ds=b*b-a*c;
if(ds<=0)continue;
var t=(-b-Math.sqrt(ds))/a;
if(t>0.001&&t<best){var y=o[1]+d[1]*t;if(y>=0&&y<=WH){best=t;PN=[(ox+d[0]*t)/PR,0,(oz+d[2]*t)/PR];}}
// pillar top cap: shots coming down from above hit the flat top instead of passing through it
if(d[1]<-1e-6&&o[1]>WH){var tc=(WH-o[1])/d[1];if(tc>0.001&&tc<best){var cxp=ox+d[0]*tc,czp=oz+d[2]*tc;if(cxp*cxp+czp*czp<=(PR+0.08)*(PR+0.08)){best=tc;PN=[0,1,0];}}}
}
return best;
}
function roofAt(x,z){var cx=Math.floor(x/CS),cz=Math.floor(z/CS);if(cx<0||cz<0||cx>=N||cz>=N)return 0;return ROOF[cz*N+cx];}
var rmc=document.createElement('canvas');rmc.width=N*8;rmc.height=N*8;
(function(){
var g=rmc.getContext('2d'),x,z,v;
for(z=0;z<N;z++)for(x=0;x<N;x++){
v=G[z*N+x];if(v===1)continue;
g.fillStyle=v===2?'#6a5a3c':(v>=3?'#5a7a4a':(ROOF[z*N+x]?(COB?'#8a8f98':'#8d8264'):radFl(z*N+x)));
g.fillRect(x*8,z*8,8,8);
}
g.fillStyle='rgba(255,170,40,0.32)';
SITES.forEach(function(s){g.beginPath();g.arc(s.x*4,s.z*4,PZ*4,0,6.2832);g.fill();});
})();
var FOGC=COB?[0.6983,0.71,0.739]:[0.85,0.79,0.68],FOGD=COB?0.0058:0.0048;
var SUN=vnorm(COB?[0.3,0.78,0.33]:[0.58,0.64,0.42]);
var SD=[[0,0],[0.09,0],[-0.09,0],[0,0.09],[0,-0.09],[0.065,0.065],[-0.065,0.065],[0.065,-0.065],[-0.065,-0.065]].map(function(j){return vnorm([SUN[0]+j[0],SUN[1],SUN[2]+j[1]]);});
function sunVis(x,y,z){
var v=0;
for(var j=0;j<SD.length;j++){
var d=SD[j],ok=1,py0=y;
for(var s=0.18;s<16;s+=0.4){
var py=y+d[1]*s,qx=x+d[0]*s,qz=z+d[2]*s;
if(py>WH)break;
var t=gAt(qx,qz);
if(t===1||(t===2&&py<CH)||(t>=3&&py<LOWH)){ok=0;break;}
if(py>=RH&&py0<RH&&roofAt(qx,qz)){ok=0;break;}
py0=py;
}
v+=ok;
}
return v/SD.length;
}
var RD8=[[1,0],[0.707,0.707],[0,1],[-0.707,0.707],[-1,0],[-0.707,-0.707],[0,-1],[0.707,-0.707]];
function ringF(x,z,r){var c=0;for(var k=0;k<8;k++)if(gAt(x+RD8[k][0]*r,z+RD8[k][1]*r)===1)c++;return c/8;}
function shade(x,y,z,nx,ny,nz,ao){
var nd=nx*SUN[0]+ny*SUN[1]+nz*SUN[2],vis=0;
if(nd>0)vis=sunVis(x,y,z)*nd;
var h=ny*0.5+0.5;
var ik=1;if(y<RH-0.02&&roofAt(x,z))ik=COB?0.56+0.34*Math.exp(-roofDist(x,z)/5):0.42+0.4*Math.exp(-roofDist(x,z)/5);ao*=ik;
if(COB)return [(0.371+0.0797*h)*ao+0.6783*vis,(0.38+0.085*h)*ao+0.69*vis,(0.3967+0.0913*h)*ao+0.717*vis];
return [(0.33+0.07*h)*ao+0.88*vis,(0.34+0.12*h)*ao+0.8*vis,(0.34+0.2*h)*ao+0.62*vis];
}
function roofDist(x,z){
var best=12,k,d,dx,dz,px,pz,DD=[[1,0],[-1,0],[0,1],[0,-1]];
for(k=0;k<4;k++){dx=DD[k][0];dz=DD[k][1];
for(d=0.5;d<best;d+=0.5){px=x+dx*d;pz=z+dz*d;if(!roofAt(px,pz)){if(gAt(px,pz)!==1)best=d;break;}}
}
return best;
}
function mulc(a,l){return [Math.min(1,a[0]*l[0]),Math.min(1,a[1]*l[1]),Math.min(1,a[2]*l[2])];}
function bcol(hex,x,y,z){return mulc(rgb(hex),shade(x,y,z,0.3,0.6,0.3,0.92));}
var FP=N*CS+1,FL=new Float32Array(FP*FP*3),FD=new Uint8Array(FP*FP),LMS=new Float32Array(FP*FP),LMA=new Float32Array(FP*FP);
function floorLight(i,j){
var k=j*FP+i;
if(!FD[k]){
FD[k]=1;
var ao=Math.max(0.25,1-0.65*ringF(i,j,0.8)-0.25*ringF(i,j,2));
if(roofAt(i+0.01,j+0.01)||roofAt(i-0.01,j-0.01))ao*=COB?0.8:0.6;
var L=shade(i,0.05,j,0,1,0,ao);
FL[k*3]=L[0];FL[k*3+1]=L[1];FL[k*3+2]=L[2];
LMS[k]=sunVis(i,0.05,j);LMA[k]=ao;
}
return [FL[k*3],FL[k*3+1],FL[k*3+2]];
}
function lmAt(x,z){
var i=clamp(Math.floor(x),0,FP-2),j=clamp(Math.floor(z),0,FP-2),fx=clamp(x-i,0,1),fz=clamp(z-j,0,1);
floorLight(i,j);floorLight(i+1,j);floorLight(i,j+1);floorLight(i+1,j+1);
function g(a){return (a[j*FP+i]*(1-fx)+a[j*FP+i+1]*fx)*(1-fz)+(a[(j+1)*FP+i]*(1-fx)+a[(j+1)*FP+i+1]*fx)*fz;}
return [g(LMS),g(LMA)];
}
var HP=N*CS*2+1,FHL=new Float32Array(HP*HP*3),FHD=new Uint8Array(HP*HP);
function floorLightH(i,j){
var k=j*HP+i;
if(!FHD[k]){
FHD[k]=1;var x=i*0.5,z=j*0.5;
var ao=Math.max(0.22,1-0.7*ringF(x,z,0.7)-0.25*ringF(x,z,2));
if(roofAt(x+0.01,z+0.01)||roofAt(x-0.01,z-0.01))ao*=0.85;
var L=shade(x,0.05,z,0,1,0,ao);
FHL[k*3]=L[0];FHL[k*3+1]=L[1];FHL[k*3+2]=L[2];
}
return [FHL[k*3],FHL[k*3+1],FHL[k*3+2]];
}
/* ===== SFX2: layered, filtered sound design for everything except gunfire ===== */
var FXB=null,REV2=null;
function initBus2(){
if(FXB||!AC||!BUS)return;
FXB=AC.createGain();FXB.gain.value=1;
var ls=AC.createBiquadFilter();ls.type='lowshelf';ls.frequency.value=150;ls.gain.value=2;
var hs=AC.createBiquadFilter();hs.type='highshelf';hs.frequency.value=7000;hs.gain.value=-4;
FXB.connect(ls);ls.connect(hs);hs.connect(BUS);
var sr=AC.sampleRate,len=Math.floor(sr*2.2),ir=AC.createBuffer(2,len,sr),c,i,d,lp,x,a,k,ti,taps=[[0.011,0.9],[0.019,0.7],[0.027,0.55],[0.041,0.45],[0.057,0.35],[0.083,0.25]];
for(c=0;c<2;c++){d=ir.getChannelData(c);lp=0;
for(i=0;i<len;i++){x=Math.random()*2-1;a=0.5+0.45*Math.min(1,i/(sr*1.4));lp=lp*a+x*(1-a);d[i]=i<sr*0.008?0:lp*Math.pow(1-i/len,2.3)*3;}
for(k=0;k<taps.length;k++){ti=Math.floor(taps[k][0]*(c?1.11:1)*sr);d[ti]+=taps[k][1]*(c?-1:1);}
}
REV2=AC.createConvolver();REV2.buffer=ir;var rg=AC.createGain();rg.gain.value=0.42;REV2.connect(rg);rg.connect(BUS);
}
function fxOut(g,rev,pan){
if(!FXB)initBus2();
var nd=g,pv=(pan!==undefined&&pan!==null)?pan:curPan;
if(pv&&AC.createStereoPanner){var pn=AC.createStereoPanner();pn.pan.value=Math.max(-1,Math.min(1,pv));g.connect(pn);nd=pn;}
nd.connect(FXB);
if(rev&&REV2){var r=AC.createGain();r.gain.value=rev;nd.connect(r);r.connect(REV2);}
}
function sEnv(g,t,pk,a,h,dec){g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(Math.max(0.0003,pk),t+a);g.gain.setTargetAtTime(0.0001,t+a+h,dec/4.5);}
function fxT(f0,f1,dur,vol,o){
if(!AC)return;o=o||{};
var t=AC.currentTime+(o.d||0),a=o.a||0.006,h=o.h||0,os=AC.createOscillator(),g=AC.createGain(),nd=os,fl,lf,lg,end=t+a+h+dur*1.7+0.05;
os.type=o.t||'sine';os.frequency.setValueAtTime(f0,t);
if(f1&&f1!==f0)os.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+a+h+dur*(o.gl||0.6));
if(o.lp){fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;fl.Q.value=0.6;os.connect(fl);nd=fl;}
if(o.vib){lf=AC.createOscillator();lg=AC.createGain();lf.frequency.value=o.vib[0];lg.gain.value=o.vib[1];lf.connect(lg);lg.connect(os.frequency);lf.start(t);lf.stop(end);}
sEnv(g,t,vol,a,h,dur);nd.connect(g);fxOut(g,o.r||0,o.pan);os.start(t);os.stop(end);
}
function fxN(type,f0,f1,dur,vol,o){
if(!AC)return;o=o||{};
var t=AC.currentTime+(o.d||0),a=o.a||0.003,h=o.h||0,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();
s.buffer=nbuf();f.type=type;f.Q.value=o.q||0.8;f.frequency.setValueAtTime(f0,t);
if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+a+h+dur);
sEnv(g,t,vol,a,h,dur);s.connect(f);f.connect(g);fxOut(g,o.r||0,o.pan);s.start(t,Math.random()*1.5);s.stop(t+a+h+dur*1.7+0.05);
}
function fxBell(f,dur,vol,d,rev,pan){
vol*=0.8;var P=[[1,1,1],[2,0.28,0.6],[2.76,0.34,0.5],[5.4,0.12,0.28]],i;
for(i=0;i<P.length;i++)fxT(f*P[i][0],0,dur*P[i][2],vol*P[i][1],{d:d,a:0.003,r:rev,pan:pan});
fxT(f*1.004,0,dur*0.9,vol*0.35,{d:d,a:0.004,r:rev,pan:pan});
}
function fxMetal(f,dur,vol,d,rev){
var R=[1,2.32,3.97,5.7],G=[1,0.5,0.32,0.18],i;
vol*=0.55;for(i=0;i<4;i++)fxT(f*R[i],0,dur*(1-i*0.17),vol*G[i],{d:d,a:0.0015,r:rev});
fxN('highpass',f*1.2,0,dur*0.35,vol*0.5,{d:d,a:0.001});
`;
