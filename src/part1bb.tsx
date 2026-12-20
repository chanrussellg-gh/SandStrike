export const part1bb = String.raw`}
function fxClick(d,f,vol){fxN('bandpass',f,f*0.55,0.03,vol,{d:d,a:0.001,q:2.2});fxT(f*0.28,f*0.14,0.04,vol*0.5,{d:d,a:0.001});}
function fxThump(f0,f1,dur,vol,d,rev){fxT(f0,f1,dur,vol,{d:d,a:0.003,gl:0.35,r:rev});fxN('lowpass',f0*3,f0,dur*0.45,vol*0.3,{d:d,a:0.002,q:0.6});}
function fxVoice(f0,f1,dur,vol,d,pan){
if(!AC)return;
var t=AC.currentTime+(d||0),o=AC.createOscillator(),g=AC.createGain(),fa=AC.createBiquadFilter(),fb=AC.createBiquadFilter(),ga=AC.createGain(),gb=AC.createGain();
o.type='sawtooth';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
fa.type='bandpass';fb.type='bandpass';fa.frequency.value=560;fb.frequency.value=1150;fa.Q.value=3.5;fb.Q.value=3.5;ga.gain.value=1;gb.gain.value=0.6;
g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+0.015);g.gain.setTargetAtTime(0.0001,t+0.03,dur/4.5);
o.connect(fa);o.connect(fb);fa.connect(ga);fb.connect(gb);ga.connect(g);gb.connect(g);fxOut(g,0.15,pan);o.start(t);o.stop(t+dur*1.8+0.05);
}
// key moments of every reload as fractions of the reload time (shared by the animation, the sounds and the noise events)
var RLK={rifle:{rel:0.17,out:0.26,drop:0.34,grab:0.47,ins:0.65,seat:0.71,rack0:0.81,rack1:0.87},
smg:{rel:0.17,out:0.26,drop:0.34,grab:0.47,ins:0.65,seat:0.71,rack0:0.81,rack1:0.87},
pistol:{rel:0.13,drop:0.2,grab:0.36,ins:0.58,seat:0.63,rel2:0.84},
awm:{rel:0.14,out:0.23,drop:0.31,grab:0.43,ins:0.58,seat:0.63,bolt1:0.74,bolt2:0.83,bolt3:0.89,bolt4:0.94},
shot:{open:0.16,eject:0.28,grab:0.43,ins1:0.6,ins2:0.7,close:0.86}};
// noise events of a reload: [fraction, radius]; bots hear them and your radar ring shows them
var RLEV={rifle:[[0.17,8],[0.26,11],[0.65,14],[0.81,13],[0.87,13]],smg:[[0.17,8],[0.26,11],[0.65,13],[0.81,12],[0.87,12]],pistol:[[0.13,8],[0.58,13],[0.84,12]],awm:[[0.14,8],[0.23,11],[0.58,14],[0.83,13],[0.89,14]],shot:[[0.16,9],[0.28,12],[0.6,10],[0.7,10],[0.86,14]]};
function fxReload(w,V){
V=V===undefined?1:V;var rl=w.rl,k=w.k,cls=(typeof RLCLS!=='undefined'&&RLCLS[k])||'rifle',K=RLK[cls],pv=(k===2||k===3||k===10)?1.35:(k===5?0.8:(cls==='smg'?1.2:1)),hv=(k===5)?1.25:1,T=function(f){return rl*f;},t;
function cloth(t0,v){fxN('bandpass',700,1500,0.1,0.07*v*V,{d:t0,q:0.8,a:0.02});fxN('highpass',4200,0,0.04,0.035*v*V,{d:t0+0.04});}
function fall(t0,v){fxThump(100*pv,52,0.11,0.26*v*V,t0);fxMetal(1900*pv,0.05,0.1*v*V,t0+0.005);fxN('bandpass',1500,500,0.05,0.07*v*V,{d:t0+0.07,q:1.4});}
if(cls==='pistol'){
t=T(K.rel);fxClick(t,1900*pv,0.34*V);fxMetal(2600*pv,0.04,0.12*V,t);fxThump(160*pv,90,0.05,0.14*V,t);
t=T(K.drop);fxN('bandpass',1000*pv,500,0.08,0.1*V,{d:t,q:1.5,a:0.01});fall(t+0.12,0.8);
cloth(T(K.grab),1);
t=T(K.ins);fxN('bandpass',900*pv,1500,0.06,0.1*V,{d:t-0.06,q:1.5,a:0.01});fxClick(t,1500*pv,0.4*V);fxThump(150*pv,80,0.08,0.38*V,t);fxMetal(2400*pv,0.07,0.17*V,t+0.005);
fxClick(T(K.seat),1900*pv,0.2*V);
t=T(K.rel2);fxClick(t,2200*pv,0.38*V);fxThump(210*pv,90,0.07,0.34*V,t);fxMetal(3100*pv,0.07,0.2*V,t+0.004);fxN('bandpass',1700*pv,800,0.05,0.1*V,{d:t,q:2});
}else if(cls==='awm'){
t=T(K.rel);fxClick(t,1000*pv,0.4*V);fxMetal(1900*pv,0.06,0.14*V,t);
t=T(K.out);fxN('bandpass',800*pv,400,0.13,0.15*V,{d:t,q:1.4,a:0.02});fxClick(t+0.1,900*pv,0.3*V);
fall(T(K.drop)+0.1,1.1);cloth(T(K.grab),1);
t=T(K.ins);fxN('bandpass',700*pv,1200,0.07,0.12*V,{d:t-0.07,q:1.5,a:0.01});fxClick(t,800*pv,0.45*V);fxThump(110*pv,60,0.11,0.45*V,t);fxMetal(1700*pv,0.08,0.18*V,t+0.004);fxClick(T(K.seat),1400*pv,0.22*V);
t=T(K.bolt1)+0.02;fxClick(t,1100,0.36*V);fxMetal(1800,0.06,0.12*V,t);
t=T(K.bolt2)-0.03;fxN('bandpass',1800,900,0.14,0.16*V,{d:t-0.1,q:3,a:0.02});fxClick(t,1000,0.4*V);fxThump(140,80,0.08,0.36*V,t);fxMetal(1700,0.07,0.15*V,t);
t=T(K.bolt3);fxN('bandpass',900,1800,0.1,0.14*V,{d:t-0.08,q:3,a:0.02});fxClick(t,1300,0.42*V);fxThump(185,90,0.09,0.42*V,t);fxMetal(2200,0.07,0.17*V,t);
t=T(K.bolt4);fxClick(t,1500,0.34*V);fxThump(120,70,0.06,0.25*V,t);fxMetal(2600,0.05,0.12*V,t);
}else if(cls==='shot'){
t=T(K.open);fxClick(t,1400,0.36*V);fxMetal(2200,0.05,0.12*V,t);
t=T(K.eject);fxThump(150,70,0.13,0.42*V,t);fxMetal(1500,0.12,0.26*V,t);fxClick(t+0.01,900,0.3*V);
fxMetal(3300,0.06,0.16*V,t+0.1);fxThump(95,55,0.05,0.12*V,t+0.12);fxMetal(2900,0.06,0.14*V,t+0.19);fxThump(90,55,0.05,0.1*V,t+0.21);
cloth(T(K.grab),1.1);
t=T(K.ins1);fxClick(t,1500,0.34*V);fxThump(170,90,0.05,0.2*V,t);fxMetal(2600,0.05,0.12*V,t+0.004);
t=T(K.ins2);fxClick(t,1650,0.34*V);fxThump(180,90,0.05,0.2*V,t);fxMetal(2800,0.05,0.12*V,t+0.004);
t=T(K.close);fxN('bandpass',900,1700,0.08,0.12*V,{d:t-0.08,q:1.6,a:0.01});fxClick(t,1200,0.5*V);fxThump(200,70,0.11,0.52*V,t);fxMetal(1800,0.1,0.26*V,t);fxClick(t+0.05,2000,0.28*V);
}else{ // rifle / smg
t=T(K.rel);fxClick(t,1500*pv,0.36*V);fxMetal(2400*pv,0.04,0.12*V,t);fxThump(130*pv,70,0.05,0.12*V,t);
t=T(K.out);fxN('bandpass',900*pv,500,0.12,0.13*V,{d:t,q:1.4,a:0.02});fxClick(t+0.1,1100*pv,0.26*V);
fall(T(K.drop)+0.14,1);cloth(T(K.grab),1);
t=T(K.ins);fxN('bandpass',700*pv,1400,0.07,0.1*V,{d:t-0.07,q:1.5,a:0.01});fxClick(t,1200*pv,0.4*V);fxThump(125*pv,70,0.09,0.4*V,t);fxMetal(2200*pv,0.07,0.18*V,t+0.004);
fxClick(T(K.seat),1800*pv,0.24*V);
t=T(K.rack0);fxN('bandpass',1700*pv,900,0.12,0.14*V,{d:t-0.04,q:3,a:0.02});fxClick(t,1000*pv,0.38*V);fxThump(140*pv,80,0.07,0.3*V,t);fxMetal(1700*pv,0.06,0.14*V,t);
t=T(K.rack1);fxClick(t,1300*pv,0.42*V);fxThump(185*pv,90,0.08,0.38*V,t);fxMetal(2200*pv,0.07,0.18*V,t);
}}
function fxDebris(n,t0,gap,vol,lo,hi){var i;for(i=0;i<n;i++)fxN('bandpass',rr(lo,hi),rr(300,1200),rr(0.05,0.16),rr(0.1,0.25)*vol*0.6,{d:t0+i*gap+rr(0,gap*0.7),q:1.2,r:0.5});}
function snd2(type,w,vol){
var i,r,sv,pp,sk,wn,ls,kn,f0,an,fq;
if(type==='reload')fxReload(w,vol);
else if(type==='swing'){fxN('bandpass',420,2600,0.26,0.3*vol,{a:0.09,q:1.3});fxN('highpass',3000,5000,0.14,0.06*vol,{a:0.06,d:0.04});}
else if(type==='stab'){fxN('lowpass',900,200,0.12,0.6,{r:0.12});fxT(260,70,0.14,0.45,{a:0.004,lp:1400});fxClick(0.02,2400,0.2);fxN('bandpass',2600,1200,0.14,0.2,{d:0.01,q:2.5,r:0.2});fxThump(150,60,0.1,0.35,0);}
else if(type==='thud'){fxClick(0,3000,0.28);fxThump(160,60,0.09,0.3,0);}
else if(type==='bolt'){var BD=(w&&w.dl)||1.5,tb=0.38*BD,tf=0.66*BD;
fxN('bandpass',1800,900,0.14,0.16,{d:tb-0.04,q:3,a:0.02});fxClick(tb,1000,0.35);fxThump(140,80,0.07,0.3,tb);fxMetal(1700,0.06,0.12,tb);
fxN('bandpass',900,1800,0.12,0.14,{d:tf-0.04,q:3,a:0.02});fxClick(tf,1300,0.35);fxThump(180,90,0.07,0.3,tf);fxMetal(2200,0.06,0.14,tf);}
else if(type==='hurt'){fxThump(70,40,0.25,0.4,0);fxN('lowpass',400,120,0.22,0.4,{q:0.6,r:0.2});fxVoice(165,92,0.22,1.1,0);}
else if(type==='boom'){
fxN('lowpass',900,50,2.0,1.0,{q:0.7,r:0.6});fxT(80,22,1.8,1.0,{a:0.004,gl:0.5,r:0.6});fxN('highpass',5000,2500,0.22,0.6,{a:0.001,r:0.3});fxT(160,50,0.5,0.45,{a:0.003,gl:0.4});fxDebris(9,0.08,0.09,1,600,3500);}
else if(type==='gthrow'){fxN('bandpass',700,2800,0.3,0.45*vol,{a:0.1,q:1.1,d:0.03});fxClick(0,2600,0.4*vol);fxMetal(2300,0.06,0.15*vol,0.01);fxClick(0.06,1500,0.3*vol);fxT(220,120,0.12,0.25*vol,{d:0.05});}
else if(type==='gpin'){fxMetal(2900,0.14,0.22,0);fxClick(0,2100,0.22);fxClick(0.07,1500,0.2);fxT(900,500,0.08,0.08,{d:0.02,t:'triangle',lp:2500});}
else if(type==='gbounce'){fxMetal(1500,0.14,0.5*vol,0);fxClick(0,2300,0.4*vol);fxT(140,80,0.1,0.3*vol);}
else if(type==='flashbang'){fxN('highpass',3500,9000,0.1,1.3*vol,{a:0.0005,r:0.3});fxT(65,32,0.45,0.9*vol,{gl:0.5});fxN('highpass',5000,3000,0.4,1.1*vol,{a:0.001,r:0.5});fxN('lowpass',2500,250,0.5,0.9*vol,{a:0.001,r:0.6});fxT(130,50,0.4,0.8*vol,{gl:0.4});fxN('bandpass',1800,300,0.55,0.7*vol,{q:0.8,r:0.7});fxBell(3100,1.1,0.05*vol,0.05,0.6);}
else if(type==='smokepop'){fxN('lowpass',1100,80,0.35,0.9*vol,{r:0.5});fxT(170,55,0.3,0.9*vol,{gl:0.4});fxN('bandpass',2600,800,0.14,0.7*vol,{q:1,r:0.4});fxN('bandpass',3800,2200,1.8,0.2*vol,{a:0.2,d:0.04,q:0.6,r:0.5});fxT(90,40,0.45,0.5*vol,{d:0.02,gl:0.5});}
else if(type==='heboom'){fxN('lowpass',1600,50,1.1,1.3*vol,{q:0.7,r:0.9});fxT(95,24,1.0,1.1*vol,{a:0.004,gl:0.5,r:0.6});fxN('highpass',6500,3000,0.2,0.8*vol,{a:0.001,r:0.4});fxT(320,90,0.25,0.4*vol,{a:0.003,lp:1500});fxN('bandpass',800,200,0.6,0.6*vol,{d:0.05,q:0.8,r:0.8});fxDebris(6,0.1,0.08,vol,800,4000);}
else if(type==='molotov'){fxN('highpass',7000,4000,0.1,0.7*vol,{a:0.001,r:0.3});for(i=0;i<8;i++)fxMetal(rr(3000,6500),0.06,0.12*vol,i*0.018+rr(0,0.01));fxN('bandpass',500,2600,0.45,0.5*vol,{d:0.05,a:0.15,q:0.9,r:0.4});fxT(70,40,0.4,0.35*vol,{d:0.1});fxN('lowpass',500,150,0.5,0.35*vol,{d:0.1,r:0.4});}
else if(type==='molofizz'){fxClick(0,3200,0.5*vol);for(i=0;i<4;i++)fxMetal(rr(2500,5200),0.05,0.1*vol,i*0.02+rr(0,0.01));fxN('highpass',3200,1400,0.9,0.28*vol,{a:0.03,d:0.2,q:0.7,r:0.4});fxN('bandpass',2200,700,0.7,0.2*vol,{a:0.05,q:1.2,r:0.4});}
else if(type==='fire'){fxN('bandpass',650,350,0.3,0.1*vol,{a:0.06,q:0.5,r:0.1});fxN('lowpass',250,150,0.3,0.1*vol,{a:0.06,r:0.05});for(i=0;i<3;i++){r=Math.random();fxN('bandpass',1400+Math.random()*3600,800,0.015+Math.random()*0.03,(0.05+0.17*r)*vol,{d:Math.random()*0.18,q:3,r:0.05});}}
else if(type==='rdalert'){fxBell(900,0.4,0.12,0,0.4);fxBell(1350,0.45,0.11,0.12,0.4);fxBell(1800,0.5,0.1,0.24,0.5);fxN('lowpass',1600,600,0.1,0.08,{a:0.02});}
else if(type==='kitup'){fxBell(1200,0.35,0.1,0,0.3);fxBell(1800,0.4,0.08,0.07,0.3);fxN('lowpass',1600,600,0.1,0.08,{a:0.02});}
else if(type==='step'){sv=vol*rr(0.85,1.1);pp=rr(0.9,1.15);
fxN('lowpass',480*pp,120,0.1,0.55*sv,{q:0.7,r:0.12,a:0.004});fxT(95*pp,52,0.09,0.34*sv,{a:0.004,gl:0.5});fxN('bandpass',1700*pp,700,0.06,0.22*sv,{d:0.005,q:1.5,r:0.05});fxN('highpass',5200,0,0.04,0.07*sv,{d:0.01,a:0.002});fxN('bandpass',900*pp,500,0.05,0.13*sv,{d:0.09,q:1.2,r:0.05});fxN('bandpass',2600,1200,0.14,0.05*sv,{d:0.03,q:1,r:0.05});}
else if(type==='jump'){fxN('bandpass',900,450,0.12,0.22,{a:0.02,q:1,r:0.08});fxT(170,120,0.08,0.18,{a:0.005});}
else if(type==='land'){fxN('lowpass',420,100,0.16,0.55*vol,{q:0.7,r:0.15,a:0.004});fxT(110,55,0.13,0.5*vol,{a:0.004,gl:0.5});fxN('bandpass',2000,900,0.06,0.2*vol,{q:2,r:0.05});fxN('bandpass',3200,1400,0.25,0.07*vol,{d:0.02,q:0.8,r:0.1});}
else if(type==='empty'){fxClick(0,2600,0.45);fxMetal(3400,0.05,0.16,0);fxT(190,120,0.05,0.18,{a:0.003});}
else if(type==='hit'){fxN('bandpass',4200,2800,0.03,0.3,{q:1.4,a:0.001});fxT(1700,1300,0.06,0.18,{a:0.002});fxT(240,110,0.09,0.32,{a:0.003,gl:0.5});}
else if(type==='gush'){sv=(vol||1)*1.4175;fxN('bandpass',1100,260,0.17,0.2*sv,{a:0.008,q:0.8,r:0.12});fxN('lowpass',2000,450,0.22,0.18*sv,{d:0.015,a:0.01,q:0.6});fxT(190,70,0.12,0.13*sv,{a:0.004,gl:0.5});fxN('bandpass',2600,900,0.08,0.09*sv,{d:0.05,q:1.6,r:0.08});fxN('highpass',4200,2500,0.05,0.05*sv,{d:0.02});}
else if(type==='head'){fxN('highpass',5200,7500,0.05,0.4,{a:0.001});fxBell(2800,0.3,0.18,0,0.3);fxT(320,90,0.14,0.45,{a:0.003,gl:0.5});fxN('bandpass',6000,3500,0.04,0.25,{q:2,a:0.001});}
else if(type==='switch'){sk=w?w.k:0;
if(sk===4){fxN('bandpass',3500,9000,0.24,0.16,{a:0.06,q:2});fxBell(3200,0.25,0.06,0.07,0.3);fxClick(0,1200,0.2);fxThump(140,70,0.08,0.25,0.02);}
else if(sk===5){fxN('bandpass',1400,500,0.12,0.12,{a:0.03});fxThump(80,42,0.18,0.5,0.02);fxN('lowpass',300,100,0.1,0.35,{d:0.02});fxClick(0.15,900,0.4);fxThump(120,60,0.1,0.4,0.15);fxN('bandpass',2200,700,0.16,0.14,{d:0.2,q:3,a:0.03});fxClick(0.32,1500,0.45);fxThump(150,70,0.1,0.42,0.32);fxMetal(2400,0.07,0.15,0.32);}
else if(sk===2||sk===3){fxN('bandpass',2800,900,0.1,0.1,{a:0.02});fxThump(130,75,0.07,0.26,0.02);fxN('bandpass',2400,1000,0.08,0.14,{d:0.07,q:2.5});fxClick(0.075,2000,0.3);fxMetal(2100,0.05,0.1,0.16);fxClick(0.16,2800,0.4);fxThump(190,100,0.06,0.28,0.16);}
else{fxN('lowpass',1500,500,0.14,0.14,{a:0.03,q:0.6});fxThump(110,60,0.1,0.34,0.02);fxN('bandpass',2600,1100,0.12,0.16,{d:0.1,q:1.8,a:0.02});fxClick(0.1,1300,0.22);fxClick(0.21,2400,0.4);fxMetal(2200,0.06,0.12,0.21);fxThump(160,70,0.09,0.35,0.21);fxClick(0.3,1700,0.15);}
}
else if(type==='scope'){fxN('bandpass',900,3000,0.18,0.12*vol,{a:0.05,q:1.4});fxT(420,980,0.12,0.06*vol,{a:0.03,lp:3000});fxClick(0.11,2600,0.12*vol);}
else if(type==='cdtick'){var ch=w?1500:1100;fxT(ch,0,0.09,0.3*vol,{a:0.002,r:0.15});fxT(ch*2,0,0.05,0.08*vol,{a:0.002,r:0.15});}
else if(type==='beep'){var ug=w||0,bp=2300*(1+0.35*ug),bl=1+0.25*ug;fxT(bp,0,0.09,0.22*vol*bl,{a:0.002,r:0.2});fxT(bp*2,0,0.05,0.06*vol*bl,{a:0.002,r:0.2});fxN('bandpass',3500,2500,0.015,0.09*vol*bl,{a:0.001,q:2});}
else if(type==='plant'){var pf=[1046,1318,1568];for(i=0;i<3;i++){fxT(pf[i],0,0.12,0.2,{d:i*0.14,a:0.004,lp:5200,r:0.2});fxT(pf[i]*2,0,0.05,0.04,{d:i*0.14,a:0.003,r:0.2});fxClick(i*0.14,3000,0.06);}fxThump(130,45,0.7,0.55,0.45,0.5);fxN('lowpass',700,90,0.6,0.25,{d:0.45,r:0.5});fxMetal(2600,0.12,0.14,0.46,0.3);}
else if(type==='defuse'){for(i=0;i<7;i++){fxClick(i*0.07,1800+i*140,0.2);fxT(600+i*90,0,0.04,0.07,{d:i*0.07,a:0.003,lp:3000});}fxN('bandpass',500,1600,0.5,0.06,{a:0.25,q:1,r:0.2});}
else if(type==='go'){fxN('bandpass',300,3200,0.55,0.22,{a:0.22,q:0.8,r:0.3});fxThump(110,50,0.45,0.5,0.32,0.4);fxBell(784,0.6,0.16,0.36,0.5);fxBell(1175,0.7,0.14,0.44,0.5);fxN('highpass',4500,0,0.08,0.18,{d:0.34,a:0.001});}
else if(type==='win'){wn=[523,659,784,1047];for(i=0;i<4;i++)fxBell(wn[i],0.6,0.2,i*0.11,0.5);fxBell(1047,1.0,0.16,0.46,0.6);fxBell(1319,1.0,0.12,0.46,0.6);fxT(262,0,1.4,0.1,{t:'triangle',lp:1400,a:0.08,d:0.3,r:0.6});fxT(392,0,1.4,0.08,{t:'triangle',lp:1400,a:0.08,d:0.3,r:0.6});fxThump(130,65,0.4,0.3,0);}
else if(type==='matchwin'){wn=[523,659,784,1047,1319,1568];for(i=0;i<6;i++){fxBell(wn[i],0.7,0.22,i*0.1,0.55);fxT(wn[i]/2,0,0.3,0.09,{t:'triangle',lp:2200,a:0.01,d:i*0.1,r:0.4});}wn=[523,659,784,1047,1568];for(i=0;i<5;i++){fxBell(wn[i],1.8,0.2,0.68,0.7);fxT(wn[i],0,1.9,0.06,{t:'sawtooth',lp:2400,a:0.05,d:0.68,r:0.7,vib:[5.5,6]});}fxT(131,0,2.2,0.14,{t:'triangle',lp:900,a:0.05,d:0.68,r:0.6});fxThump(130,45,0.6,0.5,0.68,0.5);fxN('highpass',5000,9000,0.9,0.16,{d:0.68,a:0.25});fxN('bandpass',3000,6000,0.5,0.1,{d:0.68,a:0.003,q:0.7});for(i=0;i<5;i++)fxBell(2093+i*260,0.5,0.08,1.15+i*0.09,0.6);}
else if(type==='lose'){ls=[392,311,233];for(i=0;i<3;i++)fxBell(ls[i],0.5,0.15,i*0.18,0.45);fxT(98,92,1.5,0.18,{t:'triangle',lp:420,a:0.12,d:0.15,r:0.5});}
else if(type==='plTick'){var pbd=[0,0.115],bi;for(bi=0;bi<2;bi++){fxT(1480,0,0.08,0.5*vol,{d:pbd[bi],a:0.002,lp:7000,r:0.15});fxT(2960,0,0.05,0.14*vol,{d:pbd[bi],a:0.002,r:0.1});fxClick(pbd[bi],3400,0.21*vol);}}
else if(type==='defTick'){var dbd=[0,0.13],bj;for(bj=0;bj<2;bj++){fxT(2350,0,0.1,0.46*vol,{d:dbd[bj],a:0.005,lp:4800,r:0.25});fxT(4700,0,0.05,0.09*vol,{d:dbd[bj],a:0.002,lp:7000,r:0.15});fxClick(dbd[bj],3600,0.16*vol);}}
else if(type==='uiClick'){fxN('bandpass',3200,1800,0.03,0.2,{q:1.6,a:0.001,r:0.05});fxT(900,500,0.05,0.12,{a:0.002});fxT(180,120,0.05,0.12,{a:0.002});}
else if(type==='uiHover'){fxT(2400,2600,0.04,0.035,{a:0.006,lp:5000});}
else if(type==='buy'){fxClick(0,2600,0.3);fxT(1320,1760,0.09,0.2,{a:0.002,t:'triangle'});fxT(1980,1980,0.14,0.12,{d:0.05,a:0.002,r:0.2});fxThump(150,70,0.05,0.2,0);}
else if(type==='kill'){
kn=Math.min(5,Math.max(1,vol|0));fq=[784,880,988,1175,1568];
if(kn<5){f0=fq[kn-1];fxN('highpass',5200,8000,0.03,0.24,{a:0.001});fxN('lowpass',900,140,0.4,2.0,{q:0.7,r:0.15,a:0.002});fxN('lowpass',380,90,0.5,1.6,{q:0.7,r:0.15,a:0.002});fxT(140,55,0.4,1.2,{a:0.003,gl:0.5,r:0.1});fxT(80,40,0.5,0.9,{d:0.004,a:0.003,gl:0.5,r:0.1});fxT(150,55,0.16,0.42,{a:0.003,r:0.15});fxBell(f0,0.5,0.26,0.012,0.45);fxBell(f0*1.5,0.7,0.24,0.085,0.55);fxN('highpass',8000,12000,0.35,0.07,{d:0.09,a:0.02,r:0.6});}
else{an=[784,988,1175,1568,1976];fxN('highpass',5200,8000,0.03,0.3,{a:0.001});fxN('lowpass',850,120,0.6,2.2,{q:0.7,r:0.2,a:0.002});fxN('lowpass',360,80,0.75,1.8,{q:0.7,r:0.2,a:0.002});fxT(130,50,0.55,1.3,{a:0.003,gl:0.5,r:0.14});fxT(75,38,0.7,1.0,{d:0.004,a:0.003,gl:0.5,r:0.14});fxT(110,40,0.5,0.6,{a:0.003,r:0.3});for(i=0;i<5;i++)fxBell(an[i],0.55,0.2,i*0.065+0.01,0.55);fxBell(1568,1.0,0.22,0.36,0.7);fxBell(1976,1.0,0.18,0.36,0.7);fxBell(2349,1.1,0.16,0.38,0.7);fxN('highpass',3000,11000,0.9,0.16,{d:0.1,a:0.05,r:0.7});}
}
}
function snd(type,w,vol){
if(!AC)return;vol=vol===undefined?1:vol;
if(type==='shot'){gun(w,vol);return;}
snd2(type,w,vol);
}
function hash3(a,b,c){var h=(a*73856093)^(b*19349663)^(c*83492791);h=(h^(h>>>13))>>>0;return h;}
var LV=[0,0.5,1.1,1.14,1.8,2.4,3.1,4,5.2,WH];
var WT=COB?[0xa9abb2,0xa0a2a9,0xb2b4bb,0x989aa1]:[0xdfc48c,0xd8bb7e,0xe4cb97,0xd1b274],TR=rgb(COB?0x74757b:0xa9854c);
function wallAlb(l,t){var s;if(l<=2){s=l===0?0.78:1;return [TR[0]*s,TR[1]*s,TR[2]*s];}if(l===3)s=0.9;else if(l===LV.length-1)s=1.05;else s=1;return [t[0]*s,t[1]*s,t[2]*s];}
function floorAlbC(cx,cz){var i=cz*N+cx,mx=cx>>1,mz=cz>>1,chk=((mx+mz)&1),hs=hash3(cx,cz,5),f=((cx+cz)&1?0.975:1)*(0.95+(hs%100)/1000),c,g,v,wx=cx*2+1,wz=cz*2+1;
if(GR[i]){g=rgb((hs&1)?0x5a7d4a:0x4f7343);v=0.92+((hs>>3)%16)/100;return [g[0]*v,g[1]*v,g[2]*v];}
c=chk?0xa6a8af:0x9d9fa6;
if(Math.hypot(wx-SITES[0].x,wz-SITES[0].z)<10||Math.hypot(wx-SITES[1].x,wz-SITES[1].z)<10)c=chk?0xb4b6ba:0xa9abb0;
else if(mx>=8&&mx<=14&&mz>=8&&mz<=13)c=chk?0xb1b3ba:0xa7a9b0;
else if(mz>=17)c=chk?0x9d9fa6:0x95979e;
var a=rgb(c);return [a[0]*f,a[1]*f,a[2]*f];}
function floorAlb(cx,cz){if(COB)return floorAlbC(cx,cz);
var mx=cx>>1,mz=cz>>1,c=0xc7a865,i=cz*N+cx,chk=((mx+mz)&1);
if(ROOF[i])c=0x9a7f57;
else if((mx>=1&&mx<=4&&mz<=4)||(mx>=11&&mx<=14&&mz<=4))c=chk?0xd9bc82:0xcfae70;
else if(mx>=6&&mx<=9&&mz<=2)c=chk?0xb8b3a0:0xaaa592;
else if(mx>=4&&mx<=11&&mz>=6&&mz<=12)c=chk?0xbfa376:0xb59a6c;
else if(mz>=15)c=0xcaa76a;
else if(mx>=7&&mx<=8&&mz<=5)c=0xc4a96f;
var a=rgb(c),f=((cx+cz)&1?0.975:1)*(0.97+(hash3(cx,cz,5)%100)/1600);
if(!ROOF[i]&&mx>=4&&mx<=11&&mz>=6&&mz<=12&&(cz===14||cz===24||cx===9||cx===22)){a=rgb(0xa8423a);}
return [a[0]*f,a[1]*f,a[2]*f];
}
function wp(F,u,y,d){return [F.cx+F.tx*u+F.nx*d,y,F.cz+F.tz*u+F.nz*d];}
function LB(m,F,u0,y0,d0,u1,y1,d1,col,mode){
var xa=F.cx+F.tx*u0+F.nx*d0,xb=F.cx+F.tx*u1+F.nx*d1,za=F.cz+F.tz*u0+F.nz*d0,zb=F.cz+F.tz*u1+F.nz*d1,c=rgb(col);
if(mode===1){B(m,xa,y0,za,xb,y1,zb,c,1);return;}
var L=shade(F.cx+F.nx*0.25,(y0+y1)/2,F.cz+F.nz*0.25,F.nx,0,F.nz,0.9);
B(m,xa,y0,za,xb,y1,zb,mulc(c,L),2);
}
function awn(m,F,u0,u1,c1,c2){
var ns=8,s;
awnReg(wp(F,u0,3.05,0.03),wp(F,u1,3.05,0.03),wp(F,u1,2.55,1.1),wp(F,u0,2.55,1.1),3.05,2.55);
for(s=0;s<ns;s++){
var a=u0+(u1-u0)*s/ns,b=u0+(u1-u0)*(s+1)/ns,col=rgb(s&1?c2:c1);
var A=wp(F,a,3.05,0.03),Bq=wp(F,b,3.05,0.03),C=wp(F,b,2.55,1.1),D=wp(F,a,2.55,1.1);
var L=shade((A[0]+C[0])/2,2.8,(A[2]+C[2])/2,F.nx*0.5,0.85,F.nz*0.5,0.9);
var cl=mulc(col,L);
Q(m,A,Bq,C,D,[F.nx*0.5,0.85,F.nz*0.5],cl,2);
Q(m,D,C,wp(F,b,2.3,1.1),wp(F,a,2.3,1.1),[F.nx,0,F.nz],cl,2);
}
var L2=shade(F.cx+F.nx*0.4,2.7,F.cz+F.nz*0.4,0.3,0.5,0.3,0.9),wc=mulc(rgb(0x6a4a2a),L2);
Cy(m,wp(F,u0+0.05,3.0,0.03),wp(F,u0+0.05,2.5,1.05),0.025,0.025,wc,5,2);
Cy(m,wp(F,u1-0.05,3.0,0.03),wp(F,u1-0.05,2.5,1.05),0.025,0.025,wc,5,2);
}
var DPAL=[0x2d5f9c,0x7a4b24,0x2f7a5a,0xa63d2f],APAL=[[0xc0392b,0xf2e6c9],[0x2e6fb5,0xf2e6c9],[0x2f8f5a,0xf2e6c9],[0xd68910,0xf2e6c9]],BPAL=[0xb3261e,0xd68910,0x1f8a8a,0x6a3d9a];
// fewer wall decorations: de_dune loses 20%, de_cobble 5% (deterministic per wall slot, so every player builds the same map). Dune awnings (they have collision) are never thinned.
function decKeep(hh,salt){return ((Math.imul(hh|0,(2654435761+salt*40503)|0)>>>16)%100)>=(COB?5:20);}
function deco(m,F,hh,roofed){
if(COB){cobDeco(m,F,hh,roofed);return;}
var k=hh%13,p2=DPAL[(hh>>4)&3];
if(k<2){
LB(m,F,-0.74,0,0,0.74,2.1,0.03,0x8a6a3e);archD(m,F,0,2.1,0.74,0.033,0x8a6a3e);
LB(m,F,-0.62,0,0.03,0.62,2.1,0.06,0x2a1c12);archD(m,F,0,2.1,0.62,0.063,0x2a1c12);
LB(m,F,-0.52,0,0.06,0.52,2.1,0.1,p2);archD(m,F,0,2.1,0.52,0.103,p2);
LB(m,F,0.33,1.1,0.1,0.4,1.2,0.16,0xd9b44a);
}else if(k<5){
LB(m,F,-0.58,2.05,0,0.58,2.97,0.07,0x2a1c12);archD(m,F,0,2.97,0.58,0.073,0x2a1c12);
LB(m,F,-0.48,2.15,0.07,0.48,2.97,0.09,0x1d2733);archD(m,F,0,2.97,0.48,0.093,0x1d2733);
LB(m,F,-0.02,2.15,0.09,0.02,3.45,0.11,0x2a1c12);
LB(m,F,-0.92,2.1,0.06,-0.58,3.5,0.12,p2);
LB(m,F,0.58,2.1,0.06,0.92,3.5,0.12,p2);
LB(m,F,-0.68,1.95,0,0.68,2.07,0.22,0x9a8458);
}else if(k===5){
var ap=APAL[(hh>>3)&3];awn(m,F,-0.95,0.95,ap[0],ap[1]);
}else if(k===6&&!roofed){
LB(m,F,-0.5,4.4,0,0.5,4.46,0.18,0x5a3b1c);
LB(m,F,-0.38,2.6,0.1,0.38,4.4,0.13,BPAL[(hh>>5)&3]);
LB(m,F,-0.38,3.3,0.13,0.38,3.55,0.14,0xf2e6c9);
}else if(k===7){
LB(m,F,-0.02,3.1,0,0.02,3.14,0.28,0x222222);
LB(m,F,-0.07,2.85,0.2,0.07,3.1,0.34,0xffd27a,1);
}else if(k>=8){envDeco(m,F,hh,k);}
}
// ===== de_cobble (european old town) dressing: visual only, no collision data is touched except the tree trunks =====
var CBS=[0x3f5f7c,0x6b3b2c,0x2f5a46,0x7a2f35,0x8a7a3a,0x35505a],CBF=[0xd7566f,0xf0d264,0xe8e4dc,0x8a62c9,0xe58a3c];
function cbBox(m,ox,oz,tx,tz,nx,nz,u0,u1,y0,y1,d0,d1,col){B(m,ox+tx*u0-nx*d0,y0,oz+tz*u0-nz*d0,ox+tx*u1+nx*d1,y1,oz+tz*u1+nz*d1,col,2);}
function cobDeco(m,F,hh,roofed){
var k=hh%13,pc=CBS[((hh>>4)&7)%6],i,q,u,wd=0x4a3626,sn=0x777879;
if(((hh>>14)%5)>=3)return;
if(roofed&&(k===10||k===11))return;
if(k<2){
LB(m,F,-0.74,0,0,0.74,2.1,0.03,sn);archD(m,F,0,2.1,0.74,0.033,sn);
LB(m,F,-0.62,0,0.03,0.62,2.1,0.06,0x241a14);archD(m,F,0,2.1,0.62,0.063,0x241a14);
LB(m,F,-0.52,0,0.06,0.52,2.1,0.1,pc);archD(m,F,0,2.1,0.52,0.103,pc);
LB(m,F,-0.52,0.5,0.1,0.52,0.58,0.12,0x2a2c30);LB(m,F,-0.52,1.5,0.1,0.52,1.58,0.12,0x2a2c30);LB(m,F,0.3,1.0,0.1,0.4,1.1,0.16,0xb9b4a0);
}else if(k<5){
LB(m,F,-0.54,2.1,0,0.54,3.52,0.06,sn);archD(m,F,0,3.52,0.54,0.063,sn);
LB(m,F,-0.42,2.2,0.06,0.42,3.5,0.08,0x1a2433);archD(m,F,0,3.5,0.42,0.083,0x1a2433);
LB(m,F,-0.015,2.2,0.08,0.015,3.9,0.1,0xd0d3d5);LB(m,F,-0.42,2.9,0.08,0.42,2.93,0.1,0xd0d3d5);
LB(m,F,-0.92,2.1,0.04,-0.56,3.6,0.1,pc);LB(m,F,0.56,2.1,0.04,0.92,3.6,0.1,pc);
LB(m,F,-0.62,1.92,0.04,0.62,2.1,0.34,0x7a5a3a);
for(i=0;i<4;i++){q=wp(F,-0.45+i*0.3,2.16,0.2);Sq(m,q[0],q[1],q[2],0.1,0.08,0.1,bcol(i&1?0x3f7a38:0x33702f,q[0],q[1],q[2]),1);Sq(m,q[0]+0.03,q[1]+0.07,q[2]+0.02,0.045,0.04,0.045,bcol(CBF[(hh+i)%5],q[0],q[1],q[2]),1);}
}else if(k===5){
Cy(m,wp(F,-0.45,3.5,0.02),wp(F,-0.45,3.5,0.85),0.022,0.022,bcol(0x222426,F.cx,3.5,F.cz),6,2);
LB(m,F,-0.49,3.3,0.2,-0.41,3.34,0.8,0x222426);
LB(m,F,-0.5,2.85,0.28,-0.4,3.3,0.78,pc);LB(m,F,-0.5,2.97,0.3,-0.4,3.05,0.76,0xe0d8c0);
}else if(k===6&&!roofed){
LB(m,F,-0.95,3.4,0,0.95,6.1,0.035,0xd9d8d0);
LB(m,F,-0.95,3.4,0.035,-0.85,6.1,0.07,wd);LB(m,F,-0.05,3.4,0.035,0.05,6.1,0.07,wd);LB(m,F,0.85,3.4,0.035,0.95,6.1,0.07,wd);
LB(m,F,-0.95,3.4,0.035,0.95,3.52,0.07,wd);LB(m,F,-0.95,4.7,0.035,0.95,4.82,0.07,wd);LB(m,F,-0.95,6.0,0.035,0.95,6.12,0.07,wd);
Cy(m,wp(F,-0.9,3.52,0.07),wp(F,-0.08,4.7,0.07),0.04,0.04,bcol(wd,F.cx,4,F.cz),6,2);Cy(m,wp(F,0.9,3.52,0.07),wp(F,0.08,4.7,0.07),0.04,0.04,bcol(wd,F.cx,4,F.cz),6,2);
}else if(k===7){
LB(m,F,-0.02,3.1,0,0.02,3.14,0.3,0x222222);LB(m,F,-0.1,3.1,0.18,0.1,3.16,0.36,0x222426);
LB(m,F,-0.07,2.82,0.2,0.07,3.1,0.34,0xffe2b0,1);
}else if(k===8){
Cy(m,wp(F,0.7,WH-0.3,0.06),wp(F,0.7,0.1,0.06),0.06,0.06,bcol(0x5c6e68,F.cx,2,F.cz),8,2);
LB(m,F,0.62,1.2,0.0,0.78,1.28,0.12,0x2a2c30);LB(m,F,0.62,3.4,0.0,0.78,3.48,0.12,0x2a2c30);
}else if(k===9){
for(i=0;i<9;i++){u=-0.8+((hh>>i)&7)*0.22;q=wp(F,u,0.5+i*0.5,0.1);Sq(m,q[0],q[1],q[2],0.22,0.2,0.22,bcol(i&1?0x3d6b36:0x33602f,q[0],q[1],q[2]),1);}
}else if(k===10){
Cy(m,wp(F,-0.55,4.5,0.1),wp(F,0.55,4.5,0.1),0.025,0.025,bcol(0x222426,F.cx,4.5,F.cz),6,2);
LB(m,F,-0.4,2.9,0.1,0.4,4.5,0.12,pc);LB(m,F,-0.4,3.5,0.12,0.4,3.7,0.13,0xe4e0d4);LB(m,F,-0.4,2.9,0.1,0.4,3.0,0.12,0xe4e0d4);
}else if(k===11){
Cy(m,wp(F,0,4.6,0.02),wp(F,0,4.6,0.09),0.52,0.52,bcol(0x2a2c30,F.cx,4.6,F.cz),20,2);
Cy(m,wp(F,0,4.6,0.09),wp(F,0,4.6,0.13),0.44,0.44,bcol(0xe9e6dc,F.cx,4.6,F.cz),20,2);
LB(m,F,-0.02,4.6,0.13,0.02,5.0,0.15,0x151515);LB(m,F,0,4.58,0.13,0.3,4.62,0.15,0x151515);
}
}
function cobPot(m,x,z,s){var L=bcol(0x8a4a34,x,0.2*s,z);Lf(m,[[0,x,z,0.1*s,0.1*s,2],[0.1*s,x,z,0.15*s,0.15*s,2],[0.26*s,x,z,0.17*s,0.17*s,2]],L,2,8);
Sq(m,x,0.34*s,z,0.18*s,0.12*s,0.18*s,bcol(0x3f7a38,x,0.4,z),1);Sq(m,x+0.05*s,0.42*s,z-0.04*s,0.05*s,0.04*s,0.05*s,bcol(CBF[((x*7+z*13)|0)%5],x,0.4,z),1);}
function cobClutter(m,hh,ox,oz,tx,tz,nx,nz){
var u,x,z;
if(((hh>>14)%5)>=3)return;
if(hh%5===2){u=0.4+((hh>>6)%10)*0.1;x=ox+tx*u+nx*0.28;z=oz+tz*u+nz*0.28;cobPot(m,x,z,1);cobPot(m,x+tx*0.42+nx*0.04,z+tz*0.42+nz*0.04,0.8);}
if(hh%4===3&&((hh>>9)&1)){u=0.2+((hh>>7)%14)*0.1;x=ox+tx*u+nx*0.12;z=oz+tz*u+nz*0.12;tuft(m,x,z,0.24,0x5f8a45);tuft(m,x+tx*0.13+nx*0.04,z+tz*0.13+nz*0.04,0.18,0x6b9650);tuft(m,x-tx*0.1+nx*0.07,z-tz*0.1+nz*0.07,0.2,0x4f7a3c);}
}
function cobTree(m,cx,cz,s){
var gc=[0x3f6b3a,0x4c7a42,0x35603a,0x587f48],i,a;
PALM.push({x:cx,z:cz,tx:cx,tz:cz,y0:0.9,y1:3.3,r0:0.2,r1:0.14});
Cy(m,[cx,0.9,cz],[cx,3.1,cz],0.2,0.13,bcol(0x5a4a3c,cx,2,cz),9,3);
Cy(m,[cx,2.3,cz],[cx+0.5,3.0,cz+0.2],0.07,0.04,bcol(0x5a4a3c,cx,2.6,cz),6,3);
Sq(m,cx,3.95,cz,1.1,0.9,1.1,bcol(gc[s&3],cx,4,cz),1);
for(i=0;i<6;i++){a=i*1.047+(s%7)*0.3;Sq(m,cx+Math.cos(a)*0.8,3.6+((i*37+s)%5)*0.12,cz+Math.sin(a)*0.8,0.62,0.52,0.62,bcol(gc[(i+s)&3],cx,3.8,cz),1);}
}
function cobPlanter(m,x0,z0,cx,cz){
var mx0=x0+1,mz0=z0+1;
B(m,x0+0.15,0,z0+0.15,x0+1.85,0.9,z0+1.85,bcol(0x8d9298,mx0,0.5,mz0),2);
B(m,x0+0.08,0.9,z0+0.08,x0+1.92,1.0,z0+1.92,bcol(0xa6abb0,mx0,1.0,mz0),2);
B(m,x0+0.25,0.98,z0+0.25,x0+1.75,1.03,z0+1.75,bcol(0x3b2c20,mx0,1.0,mz0),2);
cobTree(m,mx0,mz0,hash3(cx,cz,3));
var shc=[[0.4,0.4],[1.6,0.4],[0.4,1.6],[1.6,1.55]];shc.forEach(function(q,qi){if(Math.hypot(x0+q[0]-mx0,z0+q[1]-mz0)<0.7)return;var sx0=x0+q[0],sz0=z0+q[1];Sq(m,sx0,1.1,sz0,0.2,0.14,0.2,bcol(qi&1?0x3f8f3a:0x2f7a30,sx0,1.1,sz0),1);Sq(m,sx0+0.06,1.17,sz0-0.05,0.05,0.04,0.05,bcol(CBF[(qi+cx)%5],sx0,1.15,sz0),1);});
}
function cobBench(m,x0,z0,cx,cz){
var wd=0x6b4a2a,sn=0x8b8c8d,bk=gI(cx,cz-1)===1?0:(gI(cx,cz+1)===1?1:(gI(cx-1,cz)===1?2:3)),w=0.16,c=bcol(wd,x0+1,1.2,z0+1);
B(m,x0+0.12,0,z0+0.12,x0+1.88,0.8,z0+1.88,bcol(sn,x0+1,0.4,z0+1),2);
B(m,x0+0.04,0.8,z0+0.04,x0+1.96,1.05,z0+1.96,bcol(wd,x0+1,0.95,z0+1),3);
if(bk===0)B(m,x0+0.04,1.05,z0+0.04,x0+1.96,1.5,z0+0.04+w,c,3);else if(bk===1)B(m,x0+0.04,1.05,z0+1.96-w,x0+1.96,1.5,z0+1.96,c,3);else if(bk===2)B(m,x0+0.04,1.05,z0+0.04,x0+0.04+w,1.5,z0+1.96,c,3);else B(m,x0+1.96-w,1.05,z0+0.04,x0+1.96,1.5,z0+1.96,c,3);
}
function cobHedge(m,x0,z0,cx,cz){
var h=hash3(cx,cz,6),i,sx,sz;
B(m,x0+0.08,0,z0+0.08,x0+1.92,0.95,z0+1.92,bcol(0x2f5a33,x0+1,0.5,z0+1),1);
for(i=0;i<4;i++){sx=x0+0.5+(i&1)*1.0;sz=z0+0.5+(i>>1)*1.0;Sq(m,sx,0.98,sz,0.55,0.2,0.55,bcol((h>>i)&1?0x3a6a3a:0x2f5a33,sx,1,sz),1);}
if(h%3===0)Sq(m,x0+1.0,1.12,z0+1.0,0.07,0.06,0.07,bcol(CBF[h%5],x0+1,1.1,z0+1),1);
}
function cobFount(m,cx,cz){
var x0=cx*CS,z0=cz*CS,x1=x0+CS,z1=z0+CS,st=0x8e9094,wt=0x56707c;
B(m,x0,0,z0,x1,0.95,z1,bcol(st,x0+1,0.5,z0+1),2);
if(cx===22&&cz===21){var X=CS*23,Z=CS*22;
Cy(m,[X,0.95,Z],[X,1.18,Z],1.75,1.85,bcol(0xa9abae,X,1.0,Z),20,2);Cy(m,[X,1.18,Z],[X,1.2,Z],1.55,1.55,bcol(wt,X,1.2,Z),20,1);
Cy(m,[X,1.1,Z],[X,2.0,Z],0.34,0.22,bcol(st,X,1.5,Z),12,2);Cy(m,[X,2.0,Z],[X,2.15,Z],0.7,0.8,bcol(0xa9abae,X,2.1,Z),16,2);Cy(m,[X,2.15,Z],[X,2.17,Z],0.6,0.6,bcol(wt,X,2.15,Z),16,1);
Cy(m,[X,2.15,Z],[X,2.9,Z],0.08,0.05,bcol(0x9db9c4,X,2.5,Z),8,1);Sp(m,X,2.95,Z,0.14,0.12,0.14,bcol(0xb8d0da,X,2.9,Z),1);
}
}
function cobFar(){
var i,an,rr,x,z,w,d,h,c,pal=[0xbab9b2,0xc9c4b6,0xa9adb0,0xb7bcc0,0xcfc8b8],rf=[0x4a5059,0x6e4538,0x3f444d,0x5a3f38];
for(i=0;i<34;i++){an=i/34*6.2832+rnd()*0.12;rr=76+rnd()*70;w=10+rnd()*12;d=9+rnd()*10;h=10+rnd()*16;x=46+Math.cos(an)*rr;z=46+Math.sin(an)*rr;cbGable(FAR,x,z,w,d,h,5+rnd()*5,pal[(rnd()*5)|0],rf[(rnd()*4)|0]);}
Cy(FAR,[150,0,10],[150,52,10],4.2,3.2,0xb9bbbd,14,0);B(FAR,146,52,6,154,56,14,0x8d9298,0);Cy(FAR,[150,56,10],[150,86,10],7,0,0x3f4a55,14,0);
Cy(FAR,[-68,0,112],[-68,36,112],3.4,2.8,0xb4b6b8,12,0);Cy(FAR,[-68,36,112],[-68,60,112],5.6,0,0x4a3f3a,12,0);
for(i=0;i<46;i++){an=rnd()*6.2832;rr=170+rnd()*130;x=46+Math.cos(an)*rr;z=46+Math.sin(an)*rr;h=14+rnd()*14;Cy(FAR,[x,0,z],[x,h*0.3,z],0.9,0.7,0x4a3a2c,6,0);Cy(FAR,[x,h*0.2,z],[x,h,z],5.2,0,(i&1)?0x2f5a3c:0x36653f,8,0);}
for(i=0;i<10;i++){an=i/10*6.2832+0.3;rr=300+rnd()*60;Sp(FAR,46+Math.cos(an)*rr,-18,46+Math.sin(an)*rr,80+rnd()*50,52+rnd()*26,80+rnd()*50,(i&1)?0x657f5a:0x5a7552,0);}
}
function cbGable(m,x,z,w,d,h,rh,wc,rc){
B(m,x-w/2,0,z-d/2,x+w/2,h,z+d/2,wc,0);
var x0=x-w/2-0.7,x1=x+w/2+0.7,z0=z-d/2-0.7,z1=z+d/2+0.7,ya=h,yb=h+rh,c=cc(rc),c2=[c[0]*0.8,c[1]*0.8,c[2]*0.8],g=cc(wc),zm=z;
Q(m,[x0,ya,z1],[x1,ya,z1],[x1,yb,zm],[x0,yb,zm],[0,0.7,0.7],c,0);Q(m,[x1,ya,z0],[x0,ya,z0],[x0,yb,zm],[x1,yb,zm],[0,0.7,-0.7],c2,0);
V(m,[x+w/2,ya,z+d/2],[1,0,0],g,0);V(m,[x+w/2,ya,z-d/2],[1,0,0],g,0);V(m,[x+w/2,yb,zm],[1,0,0],g,0);
V(m,[x-w/2,ya,z-d/2],[-1,0,0],g,0);V(m,[x-w/2,ya,z+d/2],[-1,0,0],g,0);V(m,[x-w/2,yb,zm],[-1,0,0],g,0);
}
// ===== environment dressing (visual only: no collision data is touched) =====
function eL(c,x,y,z){return bcol(c,x,y,z);}
function jar(m,x,z,s,c){var L=eL(c,x,s*0.3,z);Lf(m,[[0,x,z,0.1*s,0.1*s,2],[0.12*s,x,z,0.15*s,0.15*s,2],[0.3*s,x,z,0.14*s,0.14*s,2],[0.42*s,x,z,0.07*s,0.07*s,2],[0.47*s,x,z,0.095*s,0.095*s,2]],L,2,8);Cy(m,[x,0.12*s,z],[x,0.125*s,z],0.152*s,0.152*s,eL(0x6a3a22,x,s*0.2,z),10,2);}
function sack(m,x,z,c,s){var L=eL(c,x,0.2,z);Lf(m,[[0,x,z,0.21*s,0.17*s,2.4],[0.14*s,x,z,0.25*s,0.19*s,2.4],[0.3*s,x,z,0.2*s,0.15*s,2.4],[0.4*s,x,z,0.08*s,0.07*s,2.2],[0.5*s,x+0.02,z,0.1*s,0.08*s,2.2]],L,2,8);}
function sbox(m,x,z,w,h,c,rot){var L=eL(c,x,h*0.5,z),D=eL(0x3a2814,x,h*0.5,z);B(m,x-w,0,z-w,x+w,h,z+w,L,2);B(m,x-w-0.006,h*0.28,z-w-0.006,x+w+0.006,h*0.38,z+w+0.006,D,2);B(m,x-w-0.006,h*0.68,z-w-0.006,x+w+0.006,h*0.78,z+w+0.006,D,2);}
function tuft(m,x,z,h,col){var i,a,l,c=cc(col),t0,t1;for(i=0;i<6;i++){a=i*1.047+x*3.1;l=0.05+((i*37)&7)*0.012;var b0=[x+Math.cos(a)*0.02,0,z+Math.sin(a)*0.02],b1=[x-Math.cos(a)*0.02,0,z-Math.sin(a)*0.02],t=[x+Math.cos(a)*l,h*(0.7+(i&1)*0.4),z+Math.sin(a)*l],n=[0,1,0];V(m,b0,n,c,2);V(m,b1,n,c,2);V(m,t,n,c,2);V(m,b0,n,c,2);V(m,t,n,c,2);V(m,b1,n,c,2);}}
function bunting(m,F,u0,u1,y,sag,seed){
var n=9,i,p,q,c=[0xc0392b,0xf2e6c9,0x2e6fb5,0xd68910,0x2f8f5a],a,b,col,top,Lc2;
for(i=0;i<n;i++){
var t0=i/n,t1=(i+0.8)/n,ya=y-sag*Math.sin(t0*PI),yb=y-sag*Math.sin(Math.min(1,t1)*PI),ua=u0+(u1-u0)*t0,ub=u0+(u1-u0)*t1,um=(ua+ub)/2;
a=wp(F,ua,ya,0.12);b=wp(F,ub,yb,0.12);var ym=(ya+yb)/2,d=wp(F,um,ym-0.3,0.12),nm=[F.nx,0,F.nz];
col=mulc(rgb(c[(i+seed)%5]),shade(F.cx+F.nx*0.3,ym,F.cz+F.nz*0.3,F.nx,0,F.nz,0.9));
V(m,a,nm,col,2);V(m,b,nm,col,2);V(m,d,nm,col,2);V(m,a,nm,col,2);V(m,d,[-nm[0],0,-nm[2]],col,2);V(m,b,[-nm[0],0,-nm[2]],col,2);
}
var P=[],S=[];for(i=0;i<=n;i++){var tt=i/n;P.push(wp(F,u0+(u1-u0)*tt,y-sag*Math.sin(tt*PI)+0.01,0.12));S.push([0.006,0.006,2]);}
Lp(m,P,S,mulc(rgb(0x4a3a28),shade(F.cx,y,F.cz,0.3,0.6,0.3,0.9)),2,5);
}
function palm(m,cx,cz,s){
var lean=((s&3)-1.5)*0.1,top=[cx+lean*3,3.5,cz-lean*2],L=shade(cx,2,cz,0.3,0.6,0.3,0.95),tc=mulc(rgb(0x8a6a3e),L),td=mulc(rgb(0x5e4526),L),k,i,P=[],S=[];
PALM.push({x:cx,z:cz,tx:top[0],tz:top[2],y0:0.9,y1:3.5,r0:0.17,r1:0.1});
for(i=0;i<=8;i++){var t=i/8,bow=Math.sin(t*PI)*0.05;P.push([cx+(top[0]-cx)*t+bow,0.9+(top[1]-0.9)*t,cz+(top[2]-cz)*t]);S.push([0.17-0.07*t+(i===0?0.02:0),0.17-0.07*t+(i===0?0.02:0),2.1]);}
Lp(m,P,S,tc,2,10);
for(i=1;i<8;i++){var r=S[i][0]+0.012;Lp(m,[[P[i][0],P[i][1]-0.012,P[i][2]],[P[i][0],P[i][1]+0.012,P[i][2]]],[[r,r,2.1],[r,r,2.1]],td,2,10);}
for(k=0;k<9;k++){
var a=k*0.698+s*0.3,ca=Math.cos(a),sa=Math.sin(a),len=1.75+((k*5+s)%3)*0.12,gc=mulc(rgb(k&1?0x3f8f3a:0x2f7a30),L),gd=mulc(rgb(k&1?0x2f7a30:0x266a28),L),FP=[],FS=[],j;
for(j=0;j<=5;j++){var u=j/5,rad=u*len,h=3.5+0.5*Math.sin(Math.min(1,u*1.25)*1.57)-0.75*u*u*u;FP.push([top[0]+ca*rad,h,top[2]+sa*rad]);FS.push([0.02+0.1*Math.sin(Math.min(1,u*1.2)*PI*0.8+0.15)+0.02,0.012,2]);}
Lp(m,FP,FS,gc,2,6);
for(j=2;j<=5;j+=2){var q=FP[j],nx2=-sa,nz2=ca,ll=0.34*(1-j*0.1),pp0=[q[0],q[1],q[2]];
var d1=[q[0]+nx2*ll+ca*0.12,q[1]-0.3*(1-j*0.08),q[2]+nz2*ll+sa*0.12],d2=[q[0]-nx2*ll+ca*0.12,q[1]-0.3*(1-j*0.08),q[2]-nz2*ll+sa*0.12],e=[q[0]+ca*0.16,q[1]-0.01,q[2]+sa*0.16],nn=[0,1,0],nd=[0,-1,0],cl=j&1?gc:gd;
V(m,pp0,nn,cl,2);V(m,d1,nn,cl,2);V(m,e,nn,cl,2);V(m,pp0,nd,cl,2);V(m,e,nd,cl,2);V(m,d1,nd,cl,2);
V(m,pp0,nn,cl,2);V(m,e,nn,cl,2);V(m,d2,nn,cl,2);V(m,pp0,nd,cl,2);V(m,d2,nd,cl,2);V(m,e,nd,cl,2);}
}
for(k=0;k<3;k++){var ca2=k*2.1+s;Sq(m,top[0]+Math.cos(ca2)*0.13,3.36,top[2]+Math.sin(ca2)*0.13,0.085,0.09,0.085,mulc(rgb(0x6b4a22),L),2);}
}
function envDeco(m,F,hh,k){
var p2=DPAL[(hh>>4)&3],i;
if(((hh>>14)%5)>=3)return;
if(k===12||(k===8&&((hh>>10)&1)))return;
if(k===8){LB(m,F,-0.35,2.2,0,0.35,2.7,0.34,0xb8b8b0);LB(m,F,-0.3,2.28,0.34,0.3,2.62,0.352,0x55585c);for(i=0;i<5;i++)LB(m,F,-0.28,2.32+i*0.06,0.352,0.28,2.335+i*0.06,0.36,0x2a2c30);Cy(m,wp(F,0.5,2.35,0.05),wp(F,0.5,0.15,0.05),0.035,0.035,bcol(0x8a8f95,F.cx,1.5,F.cz),6,2);Cy(m,wp(F,0.2,2.4,0.34),wp(F,0.5,2.35,0.05),0.025,0.025,bcol(0x8a8f95,F.cx,2.3,F.cz),6,2);}
else if(k===9){LB(m,F,-0.55,1.55,0,0.55,2.55,0.05,0x3a2a1a);LB(m,F,-0.42,1.68,0.05,0.42,2.42,0.07,0x1d2733);LB(m,F,-0.56,1.55,0.05,-0.42,2.55,0.12,p2);LB(m,F,0.42,1.55,0.05,0.56,2.55,0.12,p2);for(i=0;i<4;i++){LB(m,F,-0.55,1.7+i*0.18,0.12,-0.42,1.74+i*0.18,0.125,0x3a2a1a);LB(m,F,0.42,1.7+i*0.18,0.12,0.55,1.74+i*0.18,0.125,0x3a2a1a);}LB(m,F,-0.5,1.3,0.04,0.5,1.52,0.3,0x6a4a2a);for(i=0;i<3;i++){var uu=-0.3+i*0.3,pp=wp(F,uu,1.56,0.17);Sq(m,pp[0],pp[1],pp[2],0.09,0.07,0.09,bcol(i&1?0x3f8f3a:0x2f7a30,pp[0],1.56,pp[2]),2);Sq(m,pp[0],pp[1]+0.07,pp[2],0.045,0.04,0.045,bcol([0xd04a6a,0xf2c14a,0xe8e0d0][i%3],pp[0],1.6,pp[2]),2);}}
else if(k===10){var rc=[0xa63d2f,0xf2e6c9,0x2e6fb5,0xd68910,0x1f8a8a];LB(m,F,-0.6,3.08,0,0.6,3.14,0.07,0x4a2c14);for(i=0;i<5;i++)LB(m,F,-0.5,1.6+i*0.28,0.02,0.5,1.6+i*0.28+0.22,0.05,rc[(i+hh)%5]);for(i=0;i<5;i++)LB(m,F,-0.55+i*0.22,1.45,0.02,-0.47+i*0.22,1.6,0.05,0xf2e6c9);}
else if(k===11){Lp(m,[wp(F,0,2.7,0),wp(F,0,2.7,0.2),wp(F,0,2.55,0.3)],[[0.012,0.012,2],[0.012,0.012,2],[0.012,0.012,2]],bcol(0x222222,F.cx,2.6,F.cz),2,6);LB(m,F,-0.06,2.3,0.22,0.06,2.55,0.36,0x2a2c30);LB(m,F,-0.045,2.32,0.235,0.045,2.5,0.345,0xffe0a0,1);Cy(m,wp(F,0,2.7,0.0),wp(F,0.9,3.1,0.0),0.008,0.008,bcol(0x111111,F.cx,2.9,F.cz),4,2);}
else if(k===12){LB(m,F,-0.25,0,0.1,0.25,0.5,0.5,0x9a5a3a);LB(m,F,-0.28,0.5,0.08,0.28,0.56,0.52,0xb86e48);for(i=0;i<4;i++){var q=wp(F,-0.15+i*0.1,0.7+i*0.25,0.3);Sq(m,q[0],q[1],q[2],0.16,0.2,0.16,bcol(i&1?0x3f8f3a:0x2f7a30,q[0],q[1],q[2]),2);}}
}
function wallClutter(m,hh,ox,oz,tx,tz,nx,nz){
if(COB){cobClutter(m,hh,ox,oz,tx,tz,nx,nz);return;}
var u,o,x,z,i;
if(((hh>>14)%5)>=3)return;
if(hh%5===2){u=0.3+((hh>>6)%12)*0.1;o=0.2+((hh>>3)%3)*0.06;x=ox+tx*u+nx*o;z=oz+tz*u+nz*o;jar(m,x,z,1+((hh>>9)&1)*0.5,(hh&16)?0xa4573a:0x8d4a30);jar(m,x+tx*0.32+nx*0.05,z+tz*0.32+nz*0.05,0.75,0xc9a24a);}
if(hh%6===1){u=0.6+((hh>>5)%8)*0.1;x=ox+tx*u+nx*0.28;z=oz+tz*u+nz*0.28;sack(m,x,z,0xcdb58a,1);sack(m,x+tx*0.4+nx*0.04,z+tz*0.4+nz*0.04,0xb99f72,0.85);}
if(hh%9===4){u=0.5+((hh>>4)%8)*0.1;x=ox+tx*u+nx*0.24;z=oz+tz*u+nz*0.24;sbox(m,x,z,0.19,0.34,0x8a5a2b);sbox(m,x+tx*0.42,z+tz*0.42,0.16,0.26,0x6b4220);}
if(hh%4===3&&((hh>>9)&1)){u=0.2+((hh>>7)%14)*0.1;x=ox+tx*u+nx*0.12;z=oz+tz*u+nz*0.12;tuft(m,x,z,0.2,0x8a8a4a);tuft(m,x+tx*0.13+nx*0.04,z+tz*0.13+nz*0.04,0.15,0x9a9a54);tuft(m,x-tx*0.1+nx*0.07,z-tz*0.1+nz*0.07,0.17,0x7a7a40);}
if(hh%11===3){bunting(m,{cx:ox+tx,cz:oz+tz,tx:tx,tz:tz,nx:nx,nz:nz},-0.95,0.95,4.7,0.22,hh>>3);}
}
function barrel(m,x,z,c){
var y0=0,y1=1.1,L=shade(x,0.6,z,0.3,0.4,0.3,0.9),cl=mulc(rgb(c),L),bd=mulc(rgb(0x30343a),L);
Lf(m,[[y0,x,z,0.4,0.4,2],[0.1,x,z,0.425,0.425,2],[0.55,x,z,0.44,0.44,2],[1.0,x,z,0.425,0.425,2],[y1,x,z,0.4,0.4,2]],cl,2,14);Lf(m,[[0.3,x,z,0.443,0.443,2],[0.34,x,z,0.443,0.443,2]],mulc(rgb(0xd9b44a),L),2,14);for(var ri=0;ri<4;ri++)B(m,x+0.43,0.35+ri*0.1,z-0.03,x+0.452,0.37+ri*0.1,z+0.03,bd,2);
Cy(m,[x,0.18,z],[x,0.26,z],0.445,0.445,bd,12,2);Cy(m,[x,0.82,z],[x,0.9,z],0.445,0.445,bd,12,2);
Cy(m,[x,y1,z],[x,y1+0.02,z],0.38,0.38,mulc(rgb(0x20242a),L),12,2);Cy(m,[x,0.5,z],[x,0.56,z],0.437,0.437,bd,12,2);Cy(m,[x+0.18,y1+0.02,z+0.1],[x+0.18,y1+0.05,z+0.1],0.05,0.05,mulc(rgb(0x8a8f95),L),8,2);Cy(m,[x-0.15,y1+0.02,z-0.14],[x-0.15,y1+0.04,z-0.14],0.035,0.035,mulc(rgb(0x6a6f75),L),8,2);
}
function stall(m,x0,z0,x1,z1,ci){
AWL.push({x0:x0,x1:x1,z0:z0,z1:z1,dx:0,dz:1,s0:z0,dp:z1-z0,h0:3.0,h1:2.6});
var ap=APAL[ci&3],ns=Math.round((x1-x0)/0.5),s,L=shade((x0+x1)/2,2.8,(z0+z1)/2,0.2,0.9,0.2,0.95);
for(s=0;s<ns;s++){
var a=x0+(x1-x0)*s/ns,b=x0+(x1-x0)*(s+1)/ns,col=mulc(rgb(s&1?ap[1]:ap[0]),L);
Q(m,[a,3.0,z0],[b,3.0,z0],[b,2.6,z1],[a,2.6,z1],[0,1,0],col,2);
Q(m,[a,2.6,z1],[b,2.6,z1],[b,2.35,z1],[a,2.35,z1],[0,0,1],col,2);
}
var wc=mulc(rgb(0x6a4a2a),L);
[[x0+0.3,z0+0.3,3.0],[x1-0.3,z0+0.3,3.0],[x0+0.3,z1-0.3,2.6],[x1-0.3,z1-0.3,2.6]].forEach(function(p){Cy(m,[p[0],CH,p[1]],[p[0],p[2],p[1]],0.05,0.05,wc,5,2);});
var fc=[0xd04a2a,0xe8b02a,0x6aa03a,0x8a3b6a],gx=(x0+x1)/2,gz=z0+0.3,gi,gn=Math.max(2,Math.floor((x1-x0)/1.0));
for(gi=0;gi<gn;gi++){var gxx=x0+0.5+gi*(x1-x0-1)/Math.max(1,gn-1),gcl=fc[(gi+ci)&3];sbox(m,gxx,gz,0.24,0.3,0x8a5a2b);for(var fi=0;fi<4;fi++)Sq(m,gxx-0.12+(fi&1)*0.24,0.34,gz-0.1+(fi>>1)*0.2,0.07,0.065,0.07,bcol(gcl,gxx,0.34,gz),2);}
}
function archD(m,F,uc,yc,r,d,col){
var L=shade(F.cx+F.nx*0.25,yc,F.cz+F.nz*0.25,F.nx,0,F.nz,0.9),c=mulc(rgb(col),L),nm=[F.nx,0,F.nz],k,a0,a1;
for(k=0;k<10;k++){a0=k*PI/10;a1=(k+1)*PI/10;
V(m,wp(F,uc,yc,d),nm,c,2);V(m,wp(F,uc+Math.cos(a0)*r,yc+Math.sin(a0)*r,d),nm,c,2);V(m,wp(F,uc+Math.cos(a1)*r,yc+Math.sin(a1)*r,d),nm,c,2);
}
}
function wcol(x,y,z,nx,nz,l,tone){
var sx=x+nx*0.06,sz=z+nz*0.06,f=ringF(sx,sz,1.0),ex2=Math.max(0,(f-0.375)/0.625),ao2=(1-0.4*ex2)*(1-0.38*Math.exp(-y*0.9));
return mulc(wallAlb(l,tone),shade(sx,Math.max(y,0.05),sz,nx,0,nz,ao2));
}
function pillar(m,x,z,r,tone){
var sg=12,s,l,t0,t1,n0,n1,y0,y1,a0,b0,b1,a1;
for(s=0;s<sg;s++){
t0=s/sg*6.2832;t1=(s+1)/sg*6.2832;n0=[Math.cos(t0),0,Math.sin(t0)];n1=[Math.cos(t1),0,Math.sin(t1)];
for(l=0;l<LV.length-1;l++){
y0=LV[l];y1=LV[l+1];
a0=[x+n0[0]*r,y0,z+n0[2]*r];b0=[x+n1[0]*r,y0,z+n1[2]*r];b1=[x+n1[0]*r,y1,z+n1[2]*r];a1=[x+n0[0]*r,y1,z+n0[2]*r];
var ca=wcol(a0[0],y0,a0[2],n0[0],n0[2],l,tone),cb=wcol(b0[0],y0,b0[2],n1[0],n1[2],l,tone),cc2=wcol(b1[0],y1,b1[2],n1[0],n1[2],l+1,tone),cd=wcol(a1[0],y1,a1[2],n0[0],n0[2],l+1,tone);
V(m,a0,n0,ca,2);V(m,b0,n1,cb,2);V(m,b1,n1,cc2,2);V(m,a0,n0,ca,2);V(m,b1,n1,cc2,2);V(m,a1,n0,cd,2);
}
}
Cy(m,[x,0,z],[x,0.24,z],r+0.05,r+0.05,bcol(0xa9854c,x+r,0.12,z),10,2);
Cy(m,[x,WH-0.3,z],[x,WH,z],r+0.06,r+0.06,bcol(0xd1b274,x+r,WH-0.1,z),10,2);
}
function cove(m,px,pz,ox,oz,r,tone){
var cx0=px+ox*r,cz0=pz+oz*r,sg=8,s,l,t0,t1,n0,n1,y0,y1,a0,b0,b1,a1;
for(s=0;s<sg;s++){
t0=s/sg*1.5708;t1=(s+1)/sg*1.5708;n0=[ox*Math.cos(t0),0,oz*Math.sin(t0)];n1=[ox*Math.cos(t1),0,oz*Math.sin(t1)];
for(l=0;l<LV.length-1;l++){
y0=LV[l];y1=LV[l+1];
a0=[cx0-n0[0]*r,y0,cz0-n0[2]*r];b0=[cx0-n1[0]*r,y0,cz0-n1[2]*r];b1=[cx0-n1[0]*r,y1,cz0-n1[2]*r];a1=[cx0-n0[0]*r,y1,cz0-n0[2]*r];
var ca=wcol(a0[0],y0,a0[2],n0[0],n0[2],l,tone),cb=wcol(b0[0],y0,b0[2],n1[0],n1[2],l,tone),cc2=wcol(b1[0],y1,b1[2],n1[0],n1[2],l+1,tone),cd=wcol(a1[0],y1,a1[2],n0[0],n0[2],l+1,tone);
V(m,a0,n0,ca,2);V(m,b0,n1,cb,2);V(m,b1,n1,cc2,2);V(m,a0,n0,ca,2);V(m,b1,n1,cc2,2);V(m,a1,n0,cd,2);
}
}
}
function rfc(a,b){return a>=0&&b>=0&&a<N&&b<N&&ROOF[b*N+a]===1;}
var ARCH=1.1,VI={};
function vspan(cx,cz,dx,dz){
var a=1,b=1;
while(a<=3&&rfc(cx-dx*a,cz-dz*a))a++;
while(b<=3&&rfc(cx+dx*b,cz+dz*b))b++;
if(a+b-1>3||gI(cx-dx*a,cz-dz*a)!==1||gI(cx+dx*b,cz+dz*b)!==1)return null;
return [-(a-1),b-1];
}
function vinfo(cx,cz){
var key=cz*N+cx;if(VI[key]!==undefined)return VI[key];
var r=null,s;
if(rfc(cx,cz)){
s=vspan(cx,cz,1,0);
if(s)r={ax:1,a:(cx+s[0])*CS,b:(cx+s[1]+1)*CS};
else{s=vspan(cx,cz,0,1);if(s)r={ax:2,a:(cz+s[0])*CS,b:(cz+s[1]+1)*CS};}
}
VI[key]=r;return r;
}
function sameV(v,w){return !!(w&&v&&w.ax===v.ax&&w.a===v.a&&w.b===v.b);}
function archY(v,s){var u=clamp((s-(v.a+v.b)*0.5)/((v.b-v.a)*0.5),-1,1);return RH-ARCH*(1-Math.sqrt(1-u*u));}
function archN(v,s){
var hw=(v.b-v.a)*0.5,u=clamp((s-(v.a+v.b)*0.5)/hw,-0.995,0.995),f1=-ARCH*u/(hw*Math.sqrt(1-u*u)),l=Math.sqrt(f1*f1+1);
return v.ax===1?[f1/l,-1/l,0]:[0,-1/l,f1/l];
}
function ceilCol(c0,x,y,z,nn,k0){return mulc(c0,shade(x,y,z,nn[0],nn[1],nn[2],(1-0.5*ringF(x,z,1.0))*0.9*k0));}
function vpt(v,s,y,nn,o,al){return v.ax===1?[s+nn[0]*o,y+nn[1]*o,al]:[al,y+nn[1]*o,s+nn[2]*o];}
var D4=[[1,0],[-1,0],[0,1],[0,-1]];
function roofCell(m,cx,cz){
if(COB){cobRoofCell(m,cx,cz);return;}
var x0=cx*CS,z0=cz*CS,v=vinfo(cx,cz),i,j,k,t,d,P,C,nn,
wc=rgb(0x4f351d),pl=rgb(0xc4a77a),rc=rgb(0xb89c6e),fl=rgb(0x8c6c44);
if(v){
var n=10,sa=v.ax===1?x0:z0,A=v.ax===1?z0:x0;
for(i=0;i<n;i++){
var s0=sa+CS*i/n,s1=sa+CS*(i+1)/n,nm=archN(v,(s0+s1)*0.5);
for(j=0;j<2;j++){
var pts=[[s0,A+j],[s1,A+j],[s1,A+j+1],[s0,A+j+1]];P=[];C=[];
for(k=0;k<4;k++){
var s=pts[k][0],y=archY(v,s),pp=v.ax===1?[s,y,pts[k][1]]:[pts[k][1],y,s];
P.push(pp);C.push(ceilCol(rc,pp[0],y-0.05,pp[2],archN(v,s),1));
}
Q4(m,P[0],P[1],P[2],P[3],nm,C[0],C[1],C[2],C[3],2);
}
}
var nxt=v.ax===1?vinfo(cx,cz+1):vinfo(cx+1,cz),ribs=[A];
if(!sameV(v,nxt))ribs.push(A+CS);
ribs.forEach(function(p){
var w=0.11,dep=0.13;
for(var q=0;q<n;q++){
var sA=sa+CS*q/n,sB=sa+CS*(q+1)/n,yA=archY(v,sA),yB=archY(v,sB),nA=archN(v,sA),nB=archN(v,sB),nmm=archN(v,(sA+sB)*0.5);
var pm=vpt(v,(sA+sB)*0.5,(yA+yB)*0.5,nmm,dep,p),cw=ceilCol(wc,pm[0],pm[1],pm[2],nmm,0.95),ax1=v.ax===1?[0,0,1]:[1,0,0],ax2=[-ax1[0],0,-ax1[2]];
Q4(m,vpt(v,sA,yA,nA,dep,p-w),vpt(v,sB,yB,nB,dep,p-w),vpt(v,sB,yB,nB,dep,p+w),vpt(v,sA,yA,nA,dep,p+w),nmm,cw,cw,cw,cw,2);
Q4(m,vpt(v,sA,yA,nA,0,p-w),vpt(v,sB,yB,nB,0,p-w),vpt(v,sB,yB,nB,dep,p-w),vpt(v,sA,yA,nA,dep,p-w),ax2,cw,cw,cw,cw,2);
Q4(m,vpt(v,sA,yA,nA,0,p+w),vpt(v,sB,yB,nB,0,p+w),vpt(v,sB,yB,nB,dep,p+w),vpt(v,sA,yA,nA,dep,p+w),ax1,cw,cw,cw,cw,2);
}
});
}else{
for(i=0;i<4;i++)for(j=0;j<4;j++){
var xa=x0+i*0.5,za=z0+j*0.5,pq=[[xa,za],[xa+0.5,za],[xa+0.5,za+0.5],[xa,za+0.5]];C=[];
for(k=0;k<4;k++)C.push(ceilCol(fl,pq[k][0],RH-0.05,pq[k][1],[0,-1,0],1));
Q4(m,[pq[0][0],RH,pq[0][1]],[pq[1][0],RH,pq[1][1]],[pq[2][0],RH,pq[2][1]],[pq[3][0],RH,pq[3][1]],[0,-1,0],C[0],C[1],C[2],C[3],2);
}
for(t=0;t<4;t++){var zb=z0+0.25+t*0.5;B(m,x0,RH-0.2,zb-0.08,x0+CS,RH,zb+0.08,ceilCol(wc,x0+1,RH-0.2,zb,[0,-1,0],0.95),2);}
}
var TY=RH+0.4,TT=[rgb(0xd6b987),rgb(0xcdae7b),rgb(0xdfc593),rgb(0xc4a572)],MO=rgb(0x6f5a3a),CP=rgb(0xa88d5f),tmc=mulc(MO,shade(x0+1,TY+0.03,z0+1,0,1,0,1)),ti,tj,tx,tz,tc;
// roof deck: dark mortar bed under a grid of flagstones, so the top of every tunnel/arch is a closed solid surface
Q4(m,[x0,TY,z0],[x0+CS,TY,z0],[x0+CS,TY,z0+CS],[x0,TY,z0+CS],[0,1,0],tmc,tmc,tmc,tmc,2);
for(ti=0;ti<4;ti++)for(tj=0;tj<4;tj++){tx=x0+ti*0.5;tz=z0+tj*0.5;tc=mulc(TT[hash3(cx*4+ti,cz*4+tj,7)&3],shade(tx+0.25,TY+0.03,tz+0.25,0,1,0,1));
Q4(m,[tx+0.03,TY+0.012,tz+0.03],[tx+0.47,TY+0.012,tz+0.03],[tx+0.47,TY+0.012,tz+0.47],[tx+0.03,TY+0.012,tz+0.47],[0,1,0],tc,tc,tc,tc,2);}
for(d=0;d<4;d++){
var dx=D4[d][0],dz=D4[d][1],nx_=cx+dx,nz_=cz+dz,kind=0,onAx=v&&v.ax===(dz!==0?1:2);
if(!rfc(nx_,nz_)&&gI(nx_,nz_)!==1)kind=1;
else if(onAx&&rfc(nx_,nz_)&&!sameV(v,vinfo(nx_,nz_)))kind=2;
if(!kind)continue;
if(kind===1){var exs=dx>0?x0+CS:x0,ezs=dz>0?z0+CS:z0,ca0=dx!==0?Math.min(exs,exs-dx*0.22):x0,ca1=dx!==0?Math.max(exs,exs-dx*0.22):x0+CS,cb0=dz!==0?Math.min(ezs,ezs-dz*0.22):z0,cb1=dz!==0?Math.max(ezs,ezs-dz*0.22):z0+CS,cpc=mulc(CP,shade((ca0+ca1)*0.5,TY+0.03,(cb0+cb1)*0.5,0,1,0,1));
Q4(m,[ca0,TY+0.02,cb0],[ca1,TY+0.02,cb0],[ca1,TY+0.02,cb1],[ca0,TY+0.02,cb1],[0,1,0],cpc,cpc,cpc,cpc,2);}
var isV=kind===2||(kind===1&&onAx),ns=isV?10:4,ex=dx>0?x0+CS:x0,ez=dz>0?z0+CS:z0,top=kind===1?RH+0.4:RH,fc=kind===1?pl:rc;
for(i=0;i<ns;i++){
var pa=(dx!==0?z0:x0)+CS*i/ns,pb=(dx!==0?z0:x0)+CS*(i+1)/ns,ya=isV?archY(v,pa):RH-0.24,yb=isV?archY(v,pb):RH-0.24;
var Pa=dx!==0?[ex,ya,pa]:[pa,ya,ez],Pb=dx!==0?[ex,yb,pb]:[pb,yb,ez],Pc=dx!==0?[ex,top,pb]:[pb,top,ez],Pd=dx!==0?[ex,top,pa]:[pa,top,ez];
var sx=(Pa[0]+Pc[0])*0.5+dx*0.12,sz=(Pa[2]+Pc[2])*0.5+dz*0.12,cf=mulc(fc,shade(sx,(ya+top)*0.5,sz,dx,0,dz,0.9));
Q4(m,Pa,Pb,Pc,Pd,[dx,0,dz],cf,cf,cf,cf,2);
}
if(kind===1&&!isV&&dx!==0){
for(t=0;t<4;t++){var zl=z0+0.25+t*0.5;Cy(m,[ex,RH-0.1,zl],[ex+dx*0.34,RH-0.1,zl],0.085,0.085,mulc(rgb(0x6b4a2a),shade(ex+dx*0.2,RH-0.1,zl,dx,0,0,0.9)),6,2);}
}
}
}
function rfa(a,b){return a>=0&&b>=0&&a<N&&b<N&&ROOF[b*N+a]>0;}
// de_cobble covered areas: flat coffered ceiling with timber beams + stone cornice underneath, slate-tile deck with limestone coping on top (nothing like the vaulted de_dune tunnels); the physical slab (RH..RH+ROOFT) is solid for bullets, grenades and sight
function cobRoofCell(m,cx,cz){
var x0=cx*CS,z0=cz*CS,TY=RH+0.4,i,j,k,d,c,c2,xa,za,xm,zm,ex,ez,dx,dz,nx_,nz_,ns,pa,pb,Pa,Pb,Pc,Pd,sx,sz,cf,cb,sg,ta,tb,lo,hi,segs,
PLA=[0xe0ded4,0xd6d4ca,0xe6e4da,0xd0cec4],SLT=[0x4c545f,0x434b56,0x555d68,0x3c444f],
wd=rgb(0x3a281b),st=rgb(0xb6b8be),sd=rgb(0x8c8e95),dk=[0.07,0.07,0.08];
for(i=0;i<2;i++)for(j=0;j<2;j++){
xa=x0+i;za=z0+j;
c=ceilCol(rgb(PLA[hash3(cx*2+i,cz*2+j,13)&3]),xa+0.5,RH-0.05,za+0.5,[0,-1,0],1.5);
Q4(m,[xa,RH,za],[xa+1,RH,za],[xa+1,RH,za+1],[xa,RH,za+1],[0,-1,0],c,c,c,c,1);
c2=mulc(c,[1.08,1.08,1.05]);
Q4(m,[xa+0.16,RH-0.03,za+0.16],[xa+0.84,RH-0.03,za+0.16],[xa+0.84,RH-0.03,za+0.84],[xa+0.16,RH-0.03,za+0.84],[0,-1,0],c2,c2,c2,c2,1);
}
for(i=0;i<2;i++){
zm=z0+0.5+i;cb=ceilCol(wd,x0+1,RH-0.3,zm,[0,-1,0],1.35);B(m,x0,RH-0.3,zm-0.1,x0+CS,RH,zm+0.1,cb,3);
xm=x0+0.5+i;cb=ceilCol(wd,xm,RH-0.2,z0+1,[0,-1,0],1.35);B(m,xm-0.07,RH-0.2,z0,xm+0.07,RH-0.02,z0+CS,cb,3);
}
for(d=0;d<4;d++){
dx=D4[d][0];dz=D4[d][1];nx_=cx+dx;nz_=cz+dz;ex=dx>0?x0+CS:x0;ez=dz>0?z0+CS:z0;
if(gI(nx_,nz_)===1){
cf=ceilCol(st,(dx!==0?ex:x0+1),RH-0.1,(dz!==0?ez:z0+1),[0,-1,0],1.1);cb=mulc(cf,[0.78,0.78,0.8]);
if(dx!==0){B(m,ex-dx*0.17,RH-0.22,z0,ex,RH,z0+CS,cf,2);B(m,ex-dx*0.09,RH-0.28,z0,ex,RH-0.22,z0+CS,cb,2);}
else{B(m,x0,RH-0.22,ez-dz*0.17,x0+CS,RH,ez,cf,2);B(m,x0,RH-0.28,ez-dz*0.09,x0+CS,RH-0.22,ez,cb,2);}
}else if(!rfa(nx_,nz_)){
ns=4;
for(i=0;i<ns;i++){
pa=(dx!==0?z0:x0)+CS*i/ns;pb=pa+CS/ns;
Pa=dx!==0?[ex,RH,pa]:[pa,RH,ez];Pb=dx!==0?[ex,RH,pb]:[pb,RH,ez];Pc=dx!==0?[ex,TY,pb]:[pb,TY,ez];Pd=dx!==0?[ex,TY,pa]:[pa,TY,ez];
sx=(Pa[0]+Pc[0])*0.5+dx*0.12;sz=(Pa[2]+Pc[2])*0.5+dz*0.12;
cf=mulc(st,shade(sx,RH+0.2,sz,dx,0,dz,0.95));
Q4(m,Pa,Pb,Pc,Pd,[dx,0,dz],cf,cf,cf,cf,2);
}
sx=dx!==0?ex-dx*0.03:x0+1;sz=dz!==0?ez-dz*0.03:z0+1;
cb=ceilCol(wd,sx,RH-0.3,sz,[0,-1,0],1.35);
if(dx!==0)B(m,ex-dx*0.38,RH-0.36,z0,ex-dx*0.06,RH,z0+CS,cb,3);else B(m,x0,RH-0.36,ez-dz*0.38,x0+CS,RH,ez-dz*0.06,cb,3);
cf=ceilCol(st,sx,RH-0.5,sz,[0,-1,0],1.1);
for(k=0;k<2;k++){
xm=dx!==0?ex-dx*0.22:x0+0.3+k*1.4;zm=dz!==0?ez-dz*0.22:z0+0.3+k*1.4;
if(dx!==0){zm=z0+0.3+k*1.4;B(m,xm-0.17,RH-0.66,zm-0.1,xm+0.17,RH-0.36,zm+0.1,cf,2);}
else B(m,xm-0.1,RH-0.66,zm-0.17,xm+0.1,RH-0.36,zm+0.17,cf,2);
}
}
}
if((cx+cz*2)%3===0){
xm=x0+1;zm=z0+1;
Cy(m,[xm,RH,zm],[xm,RH-0.34,zm],0.012,0.012,dk,5,1);
B(m,xm-0.14,RH-0.4,zm-0.14,xm+0.14,RH-0.34,zm+0.14,dk,1);
B(m,xm-0.1,RH-0.74,zm-0.1,xm+0.1,RH-0.4,zm+0.1,[1,0.86,0.58],1);
B(m,xm-0.13,RH-0.78,zm-0.13,xm+0.13,RH-0.74,zm+0.13,dk,1);
}
cb=mulc(rgb(0x2b3038),shade(x0+1,TY+0.03,z0+1,0,1,0,1));
Q4(m,[x0,TY,z0],[x0+CS,TY,z0],[x0+CS,TY,z0+CS],[x0,TY,z0+CS],[0,1,0],cb,cb,cb,cb,1);
for(j=0;j<8;j++){
za=z0+j*0.25;
segs=(j&1)?[[0,0.25],[0.25,0.75],[0.75,1.25],[1.25,1.75],[1.75,2]]:[[0,0.5],[0.5,1],[1,1.5],[1.5,2]];
for(k=0;k<segs.length;k++){
ta=x0+segs[k][0]+0.012;tb=x0+segs[k][1]-0.012;
lo=mulc(rgb(SLT[hash3(cx*8+((segs[k][0]*4)|0),cz*8+j,17)&3]),shade((ta+tb)*0.5,TY+0.03,za+0.12,0,1,0,1));
hi=mulc(lo,[0.8,0.8,0.83]);
Q4(m,[ta,TY+0.012,za+0.01],[tb,TY+0.012,za+0.01],[tb,TY+0.012,za+0.24],[ta,TY+0.012,za+0.24],[0,1,0],lo,lo,hi,hi,1);
}
}
for(d=0;d<4;d++){
dx=D4[d][0];dz=D4[d][1];nx_=cx+dx;nz_=cz+dz;
if(gI(nx_,nz_)===1||rfa(nx_,nz_))continue;
ex=dx>0?x0+CS:x0;ez=dz>0?z0+CS:z0;
xa=dx!==0?Math.min(ex,ex-dx*0.3):x0;xm=dx!==0?Math.max(ex,ex-dx*0.3):x0+CS;
za=dz!==0?Math.min(ez,ez-dz*0.3):z0;zm=dz!==0?Math.max(ez,ez-dz*0.3):z0+CS;
sg=mulc(rgb(0xc4c6cb),shade((xa+xm)*0.5,TY+0.03,(za+zm)*0.5,0,1,0,1));
Q4(m,[xa,TY+0.02,za],[xm,TY+0.02,za],[xm,TY+0.02,zm],[xa,TY+0.02,zm],[0,1,0],sg,sg,sg,sg,2);
}
}
var WM=[];
var DIRS4=[[1,0],[-1,0],[0,1],[0,-1]];
function floorRisers(m,cx,cz,base,fyh){var d,nx,nz,ax,az,hn,x0=cx*CS,x1=x0+CS,z0=cz*CS,z1=z0+CS,fx0,fx1,fz0,fz1,sl;
for(d=0;d<4;d++){nx=DIRS4[d][0];nz=DIRS4[d][1];ax=cx+nx;az=cz+nz;if(ax<0||az<0||ax>=N||az>=N||G[az*N+ax]===1)continue;hn=HT[az*N+ax]*HQ;if(hn>=fyh-0.001)continue;
if(nx!==0){fx0=fx1=nx>0?x1:x0;fz0=z0;fz1=z1;}else{fz0=fz1=nz>0?z1:z0;fx0=x0;fx1=x1;}
sl=shade((fx0+fx1)/2+nx*0.1,hn+0.2,(fz0+fz1)/2+nz*0.1,nx,0,nz,0.85);
Q(m,[fx0,hn,fz0],[fx1,hn,fz1],[fx1,fyh,fz1],[fx0,fyh,fz0],[nx,0,nz],mulc([base[0]*0.82,base[1]*0.8,base[2]*0.76],sl),2);}}
function radFl(i){if(COB)return GR[i]?'#728a60':'#a7a9b0';var h=HT[i];if(!h)return '#b9aa80';var k=Math.min(1,h/13);return 'rgb('+((185+k*45)|0)+','+((170+k*10)|0)+','+((128-k*5)|0)+')';}
(function bakeWorld(){
var m=WM,cx,cz,a,b,k,p,cs,L,i,j,u,l;
for(cz=0;cz<N;cz++)for(cx=0;cx<N;cx++){
if(G[cz*N+cx]===1)continue;
var base=floorAlb(cx,cz),fyh=HT[cz*N+cx]*HQ;
for(a=0;a<4;a++)for(b=0;b<4;b++){
var hi=cx*4+a,hj=cz*4+b,fx0=hi*0.5,fz0=hj*0.5,fx1=fx0+0.5,fz1=fz0+0.5;
Q4(m,[fx0,fyh,fz0],[fx1,fyh,fz0],[fx1,fyh,fz1],[fx0,fyh,fz1],[0,1,0],mulc(base,floorLightH(hi,hj)),mulc(base,floorLightH(hi+1,hj)),mulc(base,floorLightH(hi+1,hj+1)),mulc(base,floorLightH(hi,hj+1)),2);
}
if(fyh>0)floorRisers(m,cx,cz,base,fyh);
if(ROOF[cz*N+cx])roofCell(m,cx,cz);
}
function dkw(f){return function(){var o=DK;DK=1;try{return f.apply(this,arguments);}finally{DK=o;}};}
LB=dkw(LB);awn=dkw(awn);archD=dkw(archD);deco=dkw(deco);envDeco=dkw(envDeco);jar=dkw(jar);sack=dkw(sack);sbox=dkw(sbox);tuft=dkw(tuft);bunting=dkw(bunting);wallClutter=dkw(wallClutter);barrel=dkw(barrel);stall=dkw(stall);palm=dkw(palm);
function PB(m,ox,oz,tx,tz,nx,nz,u0,u1,y0,y1,d0,d1,col,kk){B(m,ox+tx*u0-nx*d0,y0,oz+tz*u0-nz*d0,ox+tx*u1+nx*d1,y1,oz+tz*u1+nz*d1,col,kk||2);regWT(ox+tx*u0-nx*d0,y0,oz+tz*u0-nz*d0,ox+tx*u1+nx*d1,y1,oz+tz*u1+nz*d1);}
function cobTop(m,ox,oz,tx,tz,nx,nz,hh,wa,wtp){
var ha=(hh>>4)&3,sl=mulc([0.37,0.38,0.4],wtp),sd=mulc([0.27,0.28,0.3],wtp),stk=mulc([wa[0]*1.2,wa[1]*1.2,wa[2]*1.2],wtp),stn=mulc([wa[0]*1.05,wa[1]*1.05,wa[2]*1.05],wtp),gl=mulc([0.1,0.16,0.26],wtp),i;
PB(m,ox,oz,tx,tz,nx,nz,0,2,WH-0.04,WH+0.12,0.0,0.34,sl);
PB(m,ox,oz,tx,tz,nx,nz,0,2,WH+0.12,WH+0.2,0.0,0.3,sd);
if(ha===0){PB(m,ox,oz,tx,tz,nx,nz,0,2,WH+0.2,WH+0.36,0.05,0.22,stk);}
else if(ha===1){PB(m,ox,oz,tx,tz,nx,nz,0,2,WH+0.2,WH+0.34,0.05,0.22,stk);PB(m,ox,oz,tx,tz,nx,nz,0.6,1.2,WH+0.34,WH+1.5,0.38,0.12,stn);PB(m,ox,oz,tx,tz,nx,nz,0.52,1.28,WH+1.5,WH+1.62,0.44,0.18,stk);PB(m,ox,oz,tx,tz,nx,nz,0.74,1.06,WH+1.62,WH+1.8,0.2,0.0,sd,1);}
else if(ha===2){for(i=0;i<2;i++)PB(m,ox,oz,tx,tz,nx,nz,0.12+i*1.0,0.82+i*1.0,WH+0.2,WH+0.88,0.3,0.2,stk);}
else{PB(m,ox,oz,tx,tz,nx,nz,0.5,1.5,WH+0.2,WH+1.15,0.5,0.1,stn);PB(m,ox,oz,tx,tz,nx,nz,0.68,1.32,WH+0.4,WH+0.98,0.3,0.14,gl,1);PB(m,ox,oz,tx,tz,nx,nz,0.4,1.6,WH+1.15,WH+1.3,0.56,0.26,sl);}
}
var DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
for(var wz=0;wz<N;wz++)for(var wx=0;wx<N;wx++){
if(G[wz*N+wx]!==1)continue;
for(var di=0;di<4;di++){
var nx=DIRS[di][0],nz=DIRS[di][1],ax=wx+nx,az=wz+nz;
if(ax<0||az<0||ax>=N||az>=N||G[az*N+ax]===1)continue;
var hh=hash3(wx,wz,di),tone=rgb(WT[hh&3]),ox,oz,tx,tz;
if(nx!==0){ox=(wx+(nx>0?1:0))*CS;oz=wz*CS;tx=0;tz=1;}else{ox=wx*CS;oz=(wz+(nz>0?1:0))*CS;tx=1;tz=0;}
var grid=[];
for(u=0;u<=4;u++){
var row=[];
for(l=0;l<LV.length;l++){
var y=LV[l],qx=ox+tx*u*0.5,qz=oz+tz*u*0.5,sx=qx+nx*0.06,sz=qz+nz*0.06;
var f=ringF(sx,sz,1.0),ex2=Math.max(0,(f-0.375)/0.625);
var ao2=(1-0.4*ex2)*(1-0.38*Math.exp(-y*0.9));
var LL=shade(sx,Math.max(y,0.05),sz,nx,0,nz,ao2);
row.push([[qx,y,qz],mulc(wallAlb(l,tone),LL)]);
}
grid.push(row);
}
for(u=0;u<4;u++)for(l=0;l<LV.length-1;l++){
var p00=grid[u][l],p10=grid[u+1][l],p11=grid[u+1][l+1],p01=grid[u][l+1];
Q4(m,p00[0],p10[0],p11[0],p01[0],[nx,0,nz],p00[1],p10[1],p11[1],p01[1],2);
}
var wq=shade(ox+tx+nx*0.35,0.3,oz+tz+nz*0.35,nx,0,nz,0.8),wa=wallAlb(0,tone);
B(m,ox,0,oz,ox+tx*2+nx*0.07,0.2,oz+tz*2+nz*0.07,mulc([wa[0]*0.8,wa[1]*0.78,wa[2]*0.74],wq),2);
B(m,ox,0.2,oz,ox+tx*2+nx*0.045,0.235,oz+tz*2+nz*0.045,mulc([wa[0]*1.06,wa[1]*1.05,wa[2]*1.0],wq),2);
var wtp=shade(ox+tx+nx*0.35,WH,oz+tz+nz*0.35,nx,0,nz,0.95),pz2=COB?5:wz<=11?(wx<=11?0:(wx>=21?1:2)):(wz>=26?4:((wx<=7)?3:(wx>=24?1:2))),
tn=[[1.04,0.93,0.8],[1.18,1.16,1.1],[1,1,0.97],[0.88,0.86,0.82],[1.02,0.98,0.9],[0.94,0.97,1.03]][pz2],
wtc=mulc([wa[0]*1.1*tn[0],wa[1]*1.07*tn[1],wa[2]*tn[2]],wtp),wtd=mulc([wa[0]*0.72*tn[0],wa[1]*0.7*tn[1],wa[2]*0.66*tn[2]],wtp),wtk=mulc([wa[0]*1.22*tn[0],wa[1]*1.18*tn[1],wa[2]*1.08*tn[2]],wtp),vcl=mulc([0.36,0.23,0.14],wtp),tcl=mulc([0.17,0.5,0.52],wtp),ps,su,ha=(hh>>4)&3;
PB(m,ox,oz,tx,tz,nx,nz,0,2,WH-0.16,WH+0.04,0.02,0.12,wtd);
if(pz2===5){cobTop(m,ox,oz,tx,tz,nx,nz,hh,wa,wtp);}else if(pz2===0){PB(m,ox,oz,tx,tz,nx,nz,0,2,WH-0.34,WH-0.24,0.02,0.06,ha<2?tcl:wtd,ha<2?1:2);
for(ps=0;ps<2;ps++){su=ps+0.06;PB(m,ox,oz,tx,tz,nx,nz,su,su+0.88,WH+0.04,WH+0.3,0.32,0.04,wtc);PB(m,ox,oz,tx,tz,nx,nz,su+0.18,su+0.7,WH+0.3,WH+0.54,0.3,0.03,wtc);PB(m,ox,oz,tx,tz,nx,nz,su+0.34,su+0.54,WH+0.54,WH+0.76,0.28,0.02,wtk);}
PB(m,ox,oz,tx,tz,nx,nz,0,2,WH+0.04,WH+0.14,0.34,0.06,wtk);PB(m,ox,oz,tx,tz,nx,nz,0.3,0.46,WH-0.62,WH-0.46,0.2,0.26,vcl,1);PB(m,ox,oz,tx,tz,nx,nz,1.3,1.46,WH-0.62,WH-0.46,0.2,0.26,vcl,1);
if(ha===3)Cy(m,[ox+tx*1.0-nx*0.5,WH,oz+tz*1.0-nz*0.5],[ox+tx*1.0-nx*0.5,WH+0.5,oz+tz*1.0-nz*0.5],0.1,0.16,mulc([0.62,0.34,0.2],wtp),8,1);}
else if(pz2===1){for(ps=0;ps<5;ps++)PB(m,ox,oz,tx,tz,nx,nz,0.1+ps*0.4,0.3+ps*0.4,WH-0.32,WH-0.16,0.02,0.1,wtd);
for(ps=0;ps<4;ps++)PB(m,ox,oz,tx,tz,nx,nz,0.2+ps*0.45,0.36+ps*0.45,WH-0.66,WH-0.5,0.0,0.03,wtd);PB(m,ox,oz,tx,tz,nx,nz,0.1,1.9,WH-0.72,WH-0.7,0.0,0.025,wtd);
PB(m,ox,oz,tx,tz,nx,nz,0,2,WH+0.04,WH+0.34,0.34,0.03,wtc);PB(m,ox,oz,tx,tz,nx,nz,0,2,WH+0.34,WH+0.42,0.38,0.08,wtk);PB(m,ox,oz,tx,tz,nx,nz,0,0.22,WH+0.04,WH+0.72,0.4,0.06,wtc);PB(m,ox,oz,tx,tz,nx,nz,-0.03,0.25,WH+0.72,WH+0.8,0.44,0.1,wtk);
Sp(m,ox+tx*0.11-nx*0.18,WH+0.94,oz+tz*0.11-nz*0.18,0.12,0.14,0.12,wtk,2);}
else if(pz2===2){PB(m,ox,oz,tx,tz,nx,nz,0.12,1.88,WH-0.56,WH-0.3,0.0,0.03,wtd);PB(m,ox,oz,tx,tz,nx,nz,0,2,WH+0.04,WH+0.5,0.4,0.04,wtc);PB(m,ox,oz,tx,tz,nx,nz,0,2,WH+0.5,WH+0.6,0.44,0.1,wtk);
if(ha===0)Cy(m,[ox+tx*1.0-nx*0.1,WH-0.2,oz+tz*1.0-nz*0.1],[ox+tx*1.0+nx*0.34,WH-0.2,oz+tz*1.0+nz*0.34],0.05,0.05,wtd,6,1);
else if(ha===1){PB(m,ox,oz,tx,tz,nx,nz,0.3,0.46,WH-0.62,WH-0.46,0.2,0.26,vcl,1);PB(m,ox,oz,tx,tz,nx,nz,1.3,1.46,WH-0.62,WH-0.46,0.2,0.26,vcl,1);}}
else if(pz2===3){PB(m,ox,oz,tx,tz,nx,nz,0,2,WH+0.04,WH+0.34,0.36,0.04,wtc);PB(m,ox,oz,tx,tz,nx,nz,0,2,WH+0.34,WH+0.42,0.4,0.08,wtk);PB(m,ox,oz,tx,tz,nx,nz,0.3,0.46,WH-0.62,WH-0.46,0.2,0.26,vcl,1);PB(m,ox,oz,tx,tz,nx,nz,1.3,1.46,WH-0.62,WH-0.46,0.2,0.26,vcl,1);
if(ha===1)PB(m,ox,oz,tx,tz,nx,nz,0.7,1.3,WH+0.42,WH+0.95,0.7,-0.3,wtc);
if(ha===2)Cy(m,[ox+tx*1.0-nx*0.1,WH-0.22,oz+tz*1.0-nz*0.1],[ox+tx*1.0+nx*0.34,WH-0.22,oz+tz*1.0+nz*0.34],0.05,0.05,wtd,6,1);}
else{PB(m,ox,oz,tx,tz,nx,nz,0,2,WH-0.34,WH-0.24,0.02,0.07,wtk);PB(m,ox,oz,tx,tz,nx,nz,0,0.85,WH+0.04,WH+0.58,0.4,0.04,wtc);PB(m,ox,oz,tx,tz,nx,nz,1.15,2,WH+0.04,WH+0.58,0.4,0.04,wtc);PB(m,ox,oz,tx,tz,nx,nz,0,0.9,WH+0.58,WH+0.68,0.44,0.1,wtk);PB(m,ox,oz,tx,tz,nx,nz,1.1,2,WH+0.58,WH+0.68,0.44,0.1,wtk);}
if(!COB&&hh%4===0&&decKeep(hh,1)){var pu=0.25+((hh>>3)%10)*0.1,pw=0.5+((hh>>6)%4)*0.15,py=0.5+((hh>>9)%12)*0.12,ph2=0.35+((hh>>11)%3)*0.15,pq=shade(ox+tx*pu+nx*0.3,py+0.3,oz+tz*pu+nz*0.3,nx,0,nz,0.85);
B(m,ox+tx*pu,py,oz+tz*pu,ox+tx*(pu+pw)+nx*0.014,py+ph2,oz+tz*(pu+pw)+nz*0.014,mulc(rgb((hh&8)?0xa4573a:0x8d4a30),pq),1);
B(m,ox+tx*(pu+0.05),py+0.04,oz+tz*(pu+0.05),ox+tx*(pu+pw-0.08)+nx*0.02,py+ph2-0.05,oz+tz*(pu+pw-0.08)+nz*0.02,mulc(rgb((hh&8)?0x93482e:0xa4573a),pq),1);}
if(hh%3===0&&decKeep(hh,2)){var rbu=0.2+((hh>>4)%16)*0.1,rbo=0.12+((hh>>8)%6)*0.05,rs2=0.05+((hh>>12)%5)*0.02,rx0=ox+tx*rbu+nx*rbo,rz0=oz+tz*rbu+nz*rbo;
B(m,rx0-rs2,0,rz0-rs2,rx0+rs2*1.3,rs2*1.1,rz0+rs2,mulc(wa,shade(rx0,0.1,rz0,0,1,0,0.7)),1);
B(m,rx0+rs2*1.6,0,rz0+rs2*0.5,rx0+rs2*2.3,rs2*0.7,rz0+rs2*1.4,mulc(wa,shade(rx0,0.1,rz0,0,1,0,0.7)),1);}
if(hh%7===1&&decKeep(hh,3)){var cu=0.4+((hh>>5)%12)*0.1,cl2=shade(ox+tx*cu+nx*0.3,3.0,oz+tz*cu+nz*0.3,nx,0,nz,0.9);
B(m,ox+tx*cu,2.9,oz+tz*cu,ox+tx*(cu+0.6)+nx*0.05,3.0,oz+tz*(cu+0.6)+nz*0.05,mulc([0.2,0.2,0.21],cl2),1);}
if(decKeep(hh,4))wallClutter(m,hh,ox,oz,tx,tz,nx,nz);
if(G[az*N+ax]===0&&((!COB&&hh%13===5)||decKeep(hh,5)))deco(m,{cx:ox+tx,cz:oz+tz,tx:tx,tz:tz,nx:nx,nz:nz},hh,!!ROOF[az*N+ax]);
}
}
for(var vz=1;vz<N;vz++)for(var vx=1;vx<N;vx++){
var wa=gI(vx-1,vz-1)===1,wb=gI(vx,vz-1)===1,wc=gI(vx-1,vz)===1,wd=gI(vx,vz)===1,wn=(wa?1:0)+(wb?1:0)+(wc?1:0)+(wd?1:0),ctone=rgb(WT[hash3(vx,vz,7)&3]);
if(wn===3)cove(m,vx*CS,vz*CS,(!wb||!wd)?1:-1,(!wc||!wd)?1:-1,0.36,ctone);
}
PIL.forEach(function(p){pillar(m,p[0],p[1],0.34,rgb(WT[hash3(p[2],p[3],7)&3]));});
var CP=COB?[0x6b5a44,0x55664f,0x6e6c66]:[0x8a5a2b,0x6f7d4a,0x7b6a4a];
for(cz=0;cz<N;cz++)for(cx=0;cx<N;cx++){
var gt0=G[cz*N+cx],x0=cx*CS,x1=x0+CS,z0=cz*CS,z1=z0+CS,n0p=m.length,hyp=HT[cz*N+cx]*HQ;
if(gt0===2){
var cl=rgb(CP[hash3(cx,cz,9)%3]),dk=[cl[0]*0.6,cl[1]*0.6,cl[2]*0.6];
L=shade(x0+1,CH+0.06,z0+1,0,1,0,1);var tc=mulc(cl,L);
Q(m,[x0,CH,z0],[x1,CH,z0],[x1,CH,z1],[x0,CH,z1],[0,1,0],tc,3);
for(di=0;di<4;di++){
var cnx=DIRS[di][0],cnz=DIRS[di][1];
if(gI(cx+cnx,cz+cnz)===1)continue;
var fx0,fz0,fx1,fz1;
if(cnx!==0){fx0=fx1=cnx>0?x1:x0;fz0=z0;fz1=z1;}else{fz0=fz1=cnz>0?z1:z0;fx0=x0;fx1=x1;}
var sl=shade((fx0+fx1)/2+cnx*0.1,1.1,(fz0+fz1)/2+cnz*0.1,cnx,0,cnz,0.85);
var bands=[[0,0.2,dk],[0.2,CH-0.2,cl],[CH-0.2,CH,dk]];
for(var bi=0;bi<3;bi++){
var cb=mulc(bands[bi][2],sl);
Q(m,[fx0,bands[bi][0],fz0],[fx1,bands[bi][0],fz1],[fx1,bands[bi][1],fz1],[fx0,bands[bi][1],fz0],[cnx,0,cnz],cb,3);
}
var tu=cnx!==0?[0,1]:[1,0],mxc=(fx0+fx1)/2,mzc=(fz0+fz1)/2;
[-0.62,0.62].forEach(function(o2){var ua=o2-0.07,ub=o2+0.07;B(m,mxc+tu[0]*ua,0.22,mzc+tu[1]*ua,mxc+tu[0]*ub+cnx*0.03,CH-0.22,mzc+tu[1]*ub+cnz*0.03,mulc(dk,sl),3);});
[-0.8,0.8].forEach(function(o3){B(m,mxc+tu[0]*(o3-0.03),0.5,mzc+tu[1]*(o3-0.03),mxc+tu[0]*(o3+0.03)+cnx*0.045,0.56,mzc+tu[1]*(o3+0.03)+cnz*0.045,mulc([0.42,0.42,0.44],sl),2);});
var hc=hash3(cx,cz,di+11),stc=(hc&1)?[0.85,0.82,0.72]:[0.8,0.3,0.24];
B(m,mxc+tu[0]*-0.45+cnx*0.0,1.28,mzc+tu[1]*-0.45,mxc+tu[0]*-0.1+cnx*0.032,1.42,mzc+tu[1]*-0.1+cnz*0.032,mulc(stc,sl),2);B(m,mxc+tu[0]*0.1,1.28,mzc+tu[1]*0.1,mxc+tu[0]*0.14+cnx*0.032,1.42,mzc+tu[1]*0.14+cnz*0.032,mulc(stc,sl),2);B(m,mxc+tu[0]*0.22,1.28,mzc+tu[1]*0.22,mxc+tu[0]*0.5+cnx*0.032,1.32,mzc+tu[1]*0.5+cnz*0.032,mulc(stc,sl),2);
[-0.95,0.95].forEach(function(o4){B(m,mxc+tu[0]*(o4-0.04)+cnx*0.0,0.02,mzc+tu[1]*(o4-0.04),mxc+tu[0]*(o4+0.04)+cnx*0.04,0.34,mzc+tu[1]*(o4+0.04)+cnz*0.04,mulc([0.3,0.3,0.32],sl),2);B(m,mxc+tu[0]*(o4-0.04),CH-0.34,mzc+tu[1]*(o4-0.04),mxc+tu[0]*(o4+0.04)+cnx*0.04,CH-0.02,mzc+tu[1]*(o4+0.04)+cnz*0.04,mulc([0.3,0.3,0.32],sl),2);});
}
}else if(gt0===3&&COB){cobPlanter(m,x0,z0,cx,cz);
}else if(gt0===3){
var mx0=x0+1,mz0=z0+1;
B(m,x0+0.15,0,z0+0.15,x1-0.15,0.9,z1-0.15,bcol(0xc9b17a,mx0,0.5,mz0),2);
B(m,x0+0.08,0.9,z0+0.08,x1-0.08,1.0,z1-0.08,bcol(0xe0cb98,mx0,1.0,mz0),2);
B(m,x0+0.25,0.98,z0+0.25,x1-0.25,1.03,z1-0.25,bcol(0x4a3320,mx0,1.0,mz0),2);
palm(m,mx0,mz0,hash3(cx,cz,3));
var shc=[[0.4,0.4],[1.6,0.4],[0.4,1.6],[1.6,1.55]];shc.forEach(function(q,qi){if(Math.hypot(x0+q[0]-mx0,z0+q[1]-mz0)<0.7)return;var sx0=x0+q[0],sz0=z0+q[1];Sq(m,sx0,1.1,sz0,0.2,0.14,0.2,bcol(qi&1?0x3f8f3a:0x2f7a30,sx0,1.1,sz0),1);Sq(m,sx0+0.06,1.17,sz0-0.05,0.05,0.04,0.05,bcol([0xd04a6a,0xf2c14a,0xe8e0d0,0xd68910][qi],sx0,1.15,sz0),1);});
}else if(gt0===5){cobFount(m,cx,cz);
}else if(gt0===6){cobHedge(m,x0,z0,cx,cz);
}else if(gt0===7){cobBench(m,x0,z0,cx,cz);
}else if(gt0===4){
var bc=COB?[0x5b4630,0x6e4a2a,0x3a5565]:[0x4a6b3a,0x8a3b2a,0x3d5f8a];
barrel(m,x0+0.55,z0+0.6,bc[hash3(cx,cz,1)%3]);barrel(m,x0+1.45,z0+0.55,bc[hash3(cx,cz,2)%3]);barrel(m,x0+1.0,z0+1.45,bc[hash3(cx,cz,4)%3]);
}
if(hyp>0)for(var vi=n0p+1;vi<m.length;vi+=10)m[vi]+=hyp;
}
(COB?[]:[[25,3,25,3,0],[6,3,7,3,1],[9,15,10,15,2],[21,14,22,14,3],[28,13,28,13,0],[7,32,7,32,1]]).forEach(function(s){
stall(m,s[0]*CS-0.3,s[1]*CS-0.3,s[2]*CS+CS+0.3,s[3]*CS+CS+0.3,s[4]);
});
// thin wooden door in the arch into B: vertical planks that rise to the underside of the arch (so no gap above), rails, hinges on the wall side and the handle on the free side
DOORS.forEach(function(D){var zx=(D.x1-D.x0)<(D.z1-D.z0),L0=zx?D.z0:D.x0,L1=zx?D.z1:D.x1,T0=zx?D.x0:D.z0,T1=zx?D.x1:D.z1,NP=8,pw=(L1-L0)/NP,pi2,cxm=(D.x0+D.x1)/2,czm=(D.z0+D.z1)/2;
function DB(l0,y0,t0,l1,y1,t1,hx){B(m,zx?t0:l0,y0,zx?l0:t0,zx?t1:l1,y1,zx?l1:t1,bcol(hx,cxm,(y0+y1)/2,czm),1);}
function DH(l){var u=clamp((l-D.ac)/D.ah,-1,1);return RH-ARCH*(1-Math.sqrt(1-u*u))-0.03;}
for(pi2=0;pi2<NP;pi2++){var pa=L0+pi2*pw,pb=pa+pw,hh=Math.min(DH(pa),DH(pb));DB(pa+0.012,0.0,T0,pb-0.012,hh,T1,pi2&1?0x8a5a2e:0x7c4f28);DB(pa,hh-0.28,T0-0.04,pb,hh,T1+0.04,0x4a3320);}
[0.35,1.55].forEach(function(ry){DB(L0,ry,T0-0.04,L1,ry+0.2,T1+0.04,0x4a3320);});
[0.55,2.6].forEach(function(hy){DB(L1-0.45,hy,T0-0.07,L1,hy+0.1,T1+0.07,0x2a2a2e);});
DB(L0+0.2,1.1,T0-0.09,L0+0.35,1.25,T1+0.09,0x3a3a40);
});
if(!COB){var dc=bcol(0xe6d3a6,32,8,32);
Sp(m,32,WH+0.2,38,6.4,3.0,4.8,dc,2);Cy(m,[32,WH+3.0,38],[32,WH+4.4,38],0.12,0.04,bcol(0xb99458,32,8,38),6,2);
Sp(m,32,WH+4.5,38,0.2,0.2,0.2,bcol(0xd8b24a,32,8,38),2);}
})();
// spatial chunking for culling: triangles (30 floats each) are grouped into CZ x CZ ground cells by centroid; every chunk keeps an exact AABB (mn/mx) built from its real vertices, so the expanded-frustum test in drawChunks() is conservative and never drops visible geometry
function mkChunks(src,CZ){var B={},t,nt=Math.floor(src.length/30),o,q,cx,cz,key,c,x,y,z,v,h=[];
for(t=0;t<nt;t++){o=t*30;cx=Math.floor((src[o]+src[o+10]+src[o+20])/3/CZ);cz=Math.floor((src[o+2]+src[o+12]+src[o+22])/3/CZ);key=(cx+512)*2048+(cz+512);c=B[key];
if(!c){c=B[key]={a:[],mn:[1e9,1e9,1e9],mx:[-1e9,-1e9,-1e9]};h.push(c);}
for(v=0;v<3;v++){q=o+v*10;x=src[q];y=src[q+1];z=src[q+2];if(x<c.mn[0])c.mn[0]=x;if(x>c.mx[0])c.mx[0]=x;if(y<c.mn[1])c.mn[1]=y;if(y>c.mx[1])c.mx[1]=y;if(z<c.mn[2])c.mn[2]=z;if(z>c.mx[2])c.mx[2]=z;}
for(v=0;v<30;v++)c.a.push(src[o+v]);}
return h.map(function(c){var u=upload(c.a);u.mn=c.mn;u.mx=c.mx;u.cg=0;u.cv=true;u.ox=1e9;u.oy=0;u.oz=0;u.oh=false;return u;});}
var WCH=mkChunks(WM,8); // 8 m chunks give occlusion culling finer units
var SM=[];
function lightH(x,z){var fx=x*2,fz=z*2,i=Math.floor(fx),j=Math.floor(fz),tx=fx-i,tz=fz-j,a=floorLightH(i,j),b=floorLightH(i+1,j),c=floorLightH(i,j+1),d=floorLightH(i+1,j+1),o=[0,0,0],k;for(k=0;k<3;k++)o[k]=(a[k]*(1-tx)+b[k]*tx)*(1-tz)+(c[k]*(1-tx)+d[k]*tx)*tz;return o;}
function lcol(hex,x,z){return mulc(rgb(hex),lightH(x,z));}
function litQuad(x0,z0,x1,z1,y,hex){
var t;if(x0>x1){t=x0;x0=x1;x1=t;}if(z0>z1){t=z0;z0=z1;z1=t;}
var nx=Math.max(1,Math.ceil((x1-x0)/0.5-0.001)),nz2=Math.max(1,Math.ceil((z1-z0)/0.5-0.001)),i,j;
for(i=0;i<nx;i++)for(j=0;j<nz2;j++){
var xa=x0+(x1-x0)*i/nx,xb=x0+(x1-x0)*(i+1)/nx,za=z0+(z1-z0)*j/nz2,zb=z0+(z1-z0)*(j+1)/nz2;
Q4(SM,[xa,y,zb],[xb,y,zb],[xb,y,za],[xa,y,za],[0,1,0],lcol(hex,xa,zb),lcol(hex,xb,zb),lcol(hex,xb,za),lcol(hex,xa,za),2);
}
}
function bar(cx,cz,x0,z0,x1,z1,col){litQuad(cx+x0,cz+z0,cx+x1,cz+z1,0.03,col);}
SITES.forEach(function(s){
var c=0xc0391b,pc=COB?0xb4b7b9:0xe3c27a,bc=0xb3261e,R=3.5,w=0.35,x0=s.x-R,x1=s.x+R,z0=s.z-R,z1=s.z+R;
litQuad(x0+w,z0+w,x1-w,z1-w,0.015,pc);
litQuad(x0,z0,x1,z0+w,0.02,bc);litQuad(x0,z1-w,x1,z1,0.02,bc);
litQuad(x0,z0+w,x0+w,z1-w,0.02,bc);litQuad(x1-w,z0+w,x1,z1-w,0.02,bc);
if(s.n==='A'){
bar(s.x,s.z,-1.2,-1.6,-0.8,1.6,c);bar(s.x,s.z,0.8,-1.6,1.2,1.6,c);
bar(s.x,s.z,-0.8,-1.6,0.8,-1.2,c);bar(s.x,s.z,-0.8,-0.2,0.8,0.2,c);
}else{
bar(s.x,s.z,-1.2,-1.6,-0.8,1.6,c);bar(s.x,s.z,-0.8,-1.6,0.9,-1.2,c);
bar(s.x,s.z,-0.8,-0.2,0.9,0.2,c);bar(s.x,s.z,-0.8,1.2,0.9,1.6,c);
bar(s.x,s.z,0.9,-1.6,1.3,-0.2,c);bar(s.x,s.z,0.9,0.2,1.3,1.6,c);
}
});
var siteCH=mkChunks(SM,16);
var FAR=[];
B(FAR,-500,-2,-500,564,-0.05,564,COB?0x58774a:0xc7a463,0);
(function(){
function farB(x,z,w,d,h,c){B(FAR,x-w/2,0,z-d/2,x+w/2,h,z+d/2,c,0);B(FAR,x-w/2-0.5,h,z-d/2-0.5,x+w/2+0.5,h+1,z+d/2+0.5,0xb99458,0);}
if(COB){cobFar();return;}
var pal=[0xdcc08a,0xd2b27a,0xe2c995,0xc9a96e];
for(var q=0;q<28;q++){
var an=q/28*6.2832+rnd()*0.15,rr=84+rnd()*80,hh=14+rnd()*30,ww=12+rnd()*14,x=32+Math.cos(an)*rr,z=40+Math.sin(an)*rr;
farB(x,z,ww,ww*(0.7+rnd()*0.6),hh,pal[(rnd()*4)|0]);
if(q%4===0){var r=ww*0.3;Sp(FAR,x,hh+1.4,z,r,r*0.9,r,0xe6d3a6,0);}
}
Cy(FAR,[150,0,10],[150,48,10],3.2,2.4,0xd9bf86,14);Cy(FAR,[150,40,10],[150,41,10],4,4,0xb99458,14);Sp(FAR,150,49,10,2.6,3.6,2.6,0x5fa8a0,0);
Cy(FAR,[-70,0,110],[-70,38,110],3,2.2,0xd9bf86,14);Sp(FAR,-70,39,110,2.4,3.2,2.4,0x5fa8a0,0);
})();
var farCH=mkChunks(FAR,48);
var bombMesh=(function(){
var m=[];
B(m,-0.24,0,-0.16,0.24,0.17,0.16,0x3a3f47);B(m,-0.22,0.17,-0.13,0.22,0.2,0.13,0x23262b);
Cy(m,[-0.12,0.2,0],[-0.12,0.34,0],0.05,0.05,0xb3261e,8);Cy(m,[0,0.2,0],[0,0.34,0],0.05,0.05,0xb3261e,8);Cy(m,[0.12,0.2,0],[0.12,0.34,0],0.05,0.05,0xb3261e,8);
return upload(m);
})();
var ledMesh=(function(){var m=[];B(m,0.14,0.2,-0.05,0.22,0.24,0.05,0xff2020,1);return upload(m);})();
var fireMesh=(function(){var m=[];Sp(m,0,0,0,1,1,1,0xff8a1f,1);return upload(m);})();
var decals=[],decMesh=null;
function addDecal(p,n){
decals.push([p,n]);if(decals.length>150)decals.shift();
var m=[],c=cc(0x151515);
for(var i=0;i<decals.length;i++){
var q=decals[i][0],nn=decals[i][1],up=Math.abs(nn[1])>0.9?[1,0,0]:[0,1,0],t=vnorm(vcross(nn,up)),b=vcross(nn,t),s=0.035;
var c0=[q[0]-t[0]*s-b[0]*s,q[1]-t[1]*s-b[1]*s,q[2]-t[2]*s-b[2]*s],c1=[q[0]+t[0]*s-b[0]*s,q[1]+t[1]*s-b[1]*s,q[2]+t[2]*s-b[2]*s],
c2=[q[0]+t[0]*s+b[0]*s,q[1]+t[1]*s+b[1]*s,q[2]+t[2]*s+b[2]*s],c3=[q[0]-t[0]*s+b[0]*s,q[1]-t[1]*s+b[1]*s,q[2]-t[2]*s+b[2]*s];
Q(m,c0,c1,c2,c3,nn,c,1);
}
if(decMesh)gl.deleteBuffer(decMesh.b);
decMesh=upload(m);
// bounds for culling the whole decal mesh (computed once per new decal, not per frame)
var dmn=[1e9,1e9,1e9],dmx=[-1e9,-1e9,-1e9],dj,dk,dq;
for(dj=0;dj<decals.length;dj++){dq=decals[dj][0];for(dk=0;dk<3;dk++){if(dq[dk]-0.1<dmn[dk])dmn[dk]=dq[dk]-0.1;if(dq[dk]+0.1>dmx[dk])dmx[dk]=dq[dk]+0.1;}}
decMesh.mn=dmn;decMesh.mx=dmx;
}
function clearDecals(){decals=[];if(decMesh){gl.deleteBuffer(decMesh.b);decMesh=null;}}
var SKINS=[0xe2b48c,0xc68c62,0x8d5a3a,0xf0c9a2,0xa87650,0xd9a37a,0x6e4630,0xefc0a0,0xbf855c];
var HAIRS=[0x2b1d14,0x1b1b1b,0x6a4326,0xb08a4a,0x3b2a20,0x151515,0x8a3b1f,0x4a4a4a,0x2d1f12];
// ======================= CHARACTERS: smooth lofted bodies (torso / legs / head), not spheres+boxes =======================
// material tags written straight into the vertex: .1 cloth, .2 skin, .3 wood, .4 leather/hair/rubber, 0 metal+plastic
var MC=0.1,MS=0.2,MW=0.3,ML=0.4;
function botSeed(skin,team,hair){var s=(skin&255)*131+team*17+(hair&255);return function(){s=(s*69069+1)%4294967296;return s/4294967296;};}
function botTorso(m,team,JK,VS,PN,BT,HT,AC,rn){
var jd=vsh(JK,0.78),vd=vsh(VS,0.72),vl=vsh(VS,1.16),dk=0x17191c,bk=0x1b1b1e,i,sx,sd=vsh(VS,0.55);
// jacket / shirt shell: tapered waist, ribcage, broad chest, sloped trapezius
Lf(m,[[0.84,0,0,0.2,0.12,2.7],[0.92,0,0,0.213,0.128,2.7],[1.02,0,0.002,0.208,0.126,2.8],[1.12,0,0,0.222,0.138,2.9],[1.24,0,-0.006,0.248,0.15,3],[1.34,0,-0.012,0.272,0.158,3.1],[1.43,0,-0.006,0.284,0.148,3],[1.5,0,0.004,0.226,0.114,2.7],[1.55,0,0.01,0.13,0.1,2.4],[1.585,0,0.012,0.095,0.085,2.2]],JK,MC);
Lf(m,[[1.535,0,0.01,0.138,0.11,2.4],[1.57,0,0.012,0.118,0.096,2.3],[1.59,0,0.012,0.106,0.088,2.3]],jd,MC);
// belt with buckle, belt keepers
Lf(m,[[0.9,0,0,0.222,0.138,3.4],[0.985,0,0,0.222,0.138,3.4]],0x2a2118,ML);
B(m,-0.035,0.915,-0.153,0.035,0.972,-0.141,0xb59a4a);B(m,-0.022,0.926,-0.157,0.022,0.961,-0.152,0x7a6a2e);
// plate carrier: rounded shell, front/back plates, shoulder straps, cummerbund seam and MOLLE rows
Lf(m,[[1.06,0,0,0.226,0.146,3.4],[1.18,0,-0.004,0.254,0.162,3.5],[1.3,0,-0.01,0.278,0.172,3.6],[1.4,0,-0.006,0.29,0.162,3.4],[1.46,0,0,0.268,0.14,3]],VS,MC);
for(sx=-1;sx<=1;sx+=2){
Lp(m,[[sx*0.15,1.38,-0.175],[sx*0.15,1.47,-0.128],[sx*0.15,1.545,-0.012],[sx*0.15,1.47,0.135],[sx*0.15,1.38,0.185]],[[0.03,0.012,3],[0.03,0.012,3],[0.03,0.012,3],[0.03,0.012,3],[0.03,0.012,3]],vd,MC);
}
B(m,-0.13,1.2,-0.2,0.13,1.42,-0.172,0x232a30);B(m,-0.13,1.2,0.172,0.13,1.42,0.2,0x232a30);
for(i=0;i<3;i++){B(m,-0.118,1.215+i*0.062,-0.2025,0.118,1.22+i*0.062,-0.1995,0x2d343b);}
B(m,-0.2,1.12,-0.188,0.2,1.15,-0.168,vd);
for(i=0;i<5;i++)B(m,-0.19+i*0.08,1.075,-0.178,-0.15+i*0.08,1.1,-0.17,sd);
B(m,-0.12,1.2,-0.21,-0.04,1.3,-0.2,AC);B(m,0.04,1.34,-0.208,0.12,1.4,-0.2,0xdddddd);
// belt / chest pouches (rounded boxes with flaps and snaps)
for(i=0;i<2;i++){var px0=-0.2+i*0.31;
B(m,px0,0.935,-0.205,px0+0.09,1.05,-0.15,0x3a3a30);B(m,px0-0.003,1.03,-0.21,px0+0.093,1.06,-0.15,vsh(0x3a3a30,0.8));B(m,px0+0.035,1.005,-0.213,px0+0.055,1.03,-0.208,0x8a8f95);}
// pistol holster, canteen and radio on the right/left hip
Lf(m,[[0.8,0.235,0.0,0.032,0.065,3],[0.88,0.235,0,0.04,0.075,3.2],[0.98,0.232,0,0.042,0.078,3.2],[1.02,0.232,0,0.044,0.08,3]],dk,ML);
B(m,0.212,0.97,-0.04,0.258,1.02,0.04,0x2a2c31);
Lf(m,[[0.86,-0.24,0.03,0.04,0.05,2.4],[0.95,-0.24,0.03,0.052,0.062,2.4],[1.0,-0.24,0.03,0.046,0.056,2.3]],vsh(0x3a3a30,0.9),MC);
if(team===0){
// ruck: tapered body, lid, side pockets, bedroll and compression straps
Lf(m,[[1.04,0,0.225,0.15,0.1,3.2],[1.2,0,0.25,0.18,0.12,3.4],[1.36,0,0.252,0.185,0.12,3.4],[1.5,0,0.23,0.16,0.105,3.2],[1.57,0,0.2,0.11,0.07,3]],vsh(0x4a4a30,0.85),MC);
Lf(m,[[1.44,0,0.248,0.17,0.122,3.4],[1.52,0,0.24,0.162,0.112,3.2],[1.56,0,0.225,0.13,0.09,3]],0x4a4a30,MC);
for(sx=-1;sx<=1;sx+=2){Lf(m,[[1.1,sx*0.2,0.27,0.04,0.06,3],[1.2,sx*0.205,0.27,0.05,0.07,3.2],[1.3,sx*0.205,0.27,0.05,0.07,3.2],[1.34,sx*0.2,0.27,0.04,0.06,3]],vsh(0x4a4a30,1.1),MC);
B(m,sx*0.14-0.012,1.1,0.31,sx*0.14+0.012,1.48,0.322,vsh(0x4a4a30,0.65));}
Lc(m,[-0.2,1.62,0.25],[0.2,1.62,0.25],[[0,0.07,0.07,2.4],[0.08,0.075,0.075,2.4],[0.92,0.075,0.075,2.4],[1,0.07,0.07,2.4]],0x5a5a3a,MC);
B(m,-0.14,1.54,0.17,-0.1,1.64,0.19,0x3a3a28);B(m,0.1,1.54,0.17,0.14,1.64,0.19,0x3a3a28);
}else{
// slim assault pack + radio with antenna and cable
Lf(m,[[1.1,0,0.2,0.14,0.07,3.4],[1.25,0,0.222,0.16,0.085,3.5],[1.4,0,0.215,0.15,0.08,3.4],[1.48,0,0.195,0.115,0.06,3.2]],0x1b1b1e,MC);
B(m,-0.1,1.2,0.285,0.1,1.34,0.3,0x24272c);B(m,-0.1,1.215,0.298,0.1,1.225,0.304,0x34383e);
Lf(m,[[1.4,0.13,0.14,0.04,0.034,3.2],[1.5,0.13,0.14,0.046,0.04,3.2],[1.58,0.13,0.14,0.036,0.034,3]],0x15171a,0);
Cy(m,[0.13,1.58,0.14],[0.15,1.86,0.14],0.009,0.004,0x111111,6);Sq(m,0.15,1.86,0.14,0.007,0.007,0.007,0x222222);
Lp(m,[[0.13,1.54,0.12],[0.19,1.5,0.02],[0.2,1.42,-0.12]],[[0.006,0.006,2],[0.006,0.006,2],[0.006,0.006,2]],0x0c0c0e,0);
B(m,-0.17,1.22,-0.222,-0.1,1.27,-0.2,0x15171a);Sq(m,-0.13,1.3,-0.206,0.012,0.012,0.006,0x5ae06a,1);
}
if(team===0){B(m,-0.2,1.15,-0.215,-0.155,1.28,-0.19,sd);B(m,0.155,1.15,-0.215,0.2,1.28,-0.19,sd);}
// name tape / zipper / cloth fold ridges so the jacket reads as fabric
B(m,-0.001,1.1,-0.2075,0.001,1.46,-0.2055,0x0c0c0e);
for(i=0;i<3;i++){Lc(m,[-0.17,0.98+i*0.02,-0.14],[0.17,0.97+i*0.02,-0.14],[[0,0.006,0.005,2],[0.5,0.009,0.007,2],[1,0.006,0.005,2]],jd,MC);}
for(sx=-1;sx<=1;sx+=2)Lc(m,[sx*0.2,1.4,0.1],[sx*0.19,1.15,0.16],[[0,0.01,0.012,2],[0.5,0.014,0.015,2],[1,0.01,0.012,2]],jd,MC);
}
function botLegs(m,team,PN,BT,rn){
var pd=vsh(PN,0.8),pl=vsh(PN,1.12),dk=0x17191c,i,z,fy;
// trousers: hip, thigh, knee, calf bulge, bunched cuff
Lf(m,[[0.015,0,0,0.108,0.116,2.5],[-0.1,0,-0.004,0.107,0.117,2.6],[-0.22,0,-0.012,0.094,0.101,2.6],[-0.33,0,-0.022,0.083,0.088,2.5],[-0.44,0,-0.034,0.075,0.08,2.4],[-0.5,0,-0.03,0.074,0.084,2.4],[-0.6,0,-0.012,0.068,0.08,2.4],[-0.72,0,0.0,0.06,0.066,2.3],[-0.8,0,0.004,0.066,0.07,2.3],[-0.835,0,0.004,0.064,0.068,2.3]],PN,MC);
// pocket, flap, knee pad, seam lines
B(m,-0.064,-0.3,-0.128,0.064,-0.14,-0.103,pl,MC);B(m,-0.066,-0.18,-0.131,0.066,-0.14,-0.1,pd,MC);B(m,-0.014,-0.19,-0.134,0.014,-0.165,-0.129,0x8a8f95);
Lf(m,[[-0.385,0,-0.108,0.064,0.028,3.2],[-0.44,0,-0.118,0.072,0.034,3.4],[-0.505,0,-0.11,0.066,0.028,3.2]],team===0?0x2a2118:0x15181d,ML);
for(i=-1;i<=1;i+=2)Lp(m,[[i*0.108,-0.06,0],[i*0.1,-0.22,-0.012],[i*0.084,-0.33,-0.022],[i*0.077,-0.44,-0.034],[i*0.076,-0.5,-0.03],[i*0.07,-0.6,-0.012],[i*0.063,-0.72,0],[i*0.068,-0.8,0.004]],[[0.005,0.006,2],[0.005,0.006,2],[0.005,0.006,2],[0.005,0.006,2],[0.005,0.006,2],[0.005,0.006,2],[0.005,0.006,2],[0.005,0.006,2]],pd,MC);
// boot: shaft, welt, instep, toe, sole with tread and heel
Lf(m,[[-0.74,0,0.004,0.056,0.06,2.4],[-0.8,0,0.006,0.062,0.066,2.4],[-0.86,0,0.01,0.068,0.074,2.4],[-0.9,0,0.014,0.068,0.076,2.3]],BT,ML);
Lc(m,[0,-0.885,0.05],[0,-0.93,-0.215],[[0,0.064,0.054,2.6],[0.3,0.068,0.047,2.7],[0.7,0.066,0.038,2.7],[1,0.052,0.026,2.5]],BT,ML);
B(m,-0.07,-0.952,-0.222,0.07,-0.924,0.082,0x0d0d0f);
for(i=0;i<5;i++)B(m,-0.072,-0.953,-0.2+i*0.052,0.072,-0.944,-0.185+i*0.052,0x050506);
B(m,-0.062,-0.945,0.05,0.062,-0.91,0.088,0x1a1a1e);
for(i=0;i<4;i++){z=-0.02-i*0.04;fy=-0.865-i*0.01;B(m,-0.04,fy-0.006,z-0.006,0.04,fy+0.006,z+0.006,0x8a8f95);}
Lc(m,[0,-0.84,0.0],[0,-0.84,-0.1],[[0,0.012,0.009,2],[1,0.012,0.009,2]],0x2a2118,ML);
}
function botHead(h,team,skin,hair,HT,AC,rn){
var sk=skin,sd=vsh(skin,0.84),sl=vsh(skin,1.07),lip=vsh(0xb5655a,0.95),hd=vsh(hair,0.7),sg,i,sx,hs=(rn()*4)|0,beard=rn()<0.42;
// neck + skull + jaw: one continuous smooth loft (chin, cheekbones, brow, crown)
Lf(h,[[-0.1,0,0.006,0.058,0.062,2.2],[-0.03,0,0.006,0.056,0.06,2.2],[0.0,0,-0.004,0.068,0.074,2.3],[0.03,0,-0.02,0.082,0.088,2.5],[0.07,0,-0.016,0.095,0.102,2.5],[0.115,0,-0.008,0.102,0.111,2.4],[0.16,0,0.0,0.105,0.119,2.3],[0.2,0,0.008,0.101,0.117,2.3],[0.245,0,0.012,0.082,0.1,2.2],[0.275,0,0.015,0.05,0.07,2.1],[0.29,0,0.015,0.02,0.03,2]],sk,MS);
// chin, cheekbones, brow ridge, nose (bridge + tip + wings), lips, ears
Sq(h,0,0.016,-0.09,0.026,0.02,0.02,sk,MS);
Sq(h,-0.066,0.098,-0.088,0.024,0.02,0.016,sk,MS);Sq(h,0.066,0.098,-0.088,0.024,0.02,0.016,sk,MS);
Lc(h,[-0.088,0.18,-0.108],[0.088,0.18,-0.108],[[0,0.012,0.011,2],[0.5,0.02,0.015,2],[1,0.012,0.011,2]],sl,MS);
Lc(h,[0,0.14,-0.114],[0,0.09,-0.139],[[0,0.008,0.009,2.2],[0.5,0.011,0.012,2.2],[1,0.015,0.015,2.2]],sk,MS);
Sq(h,0,0.089,-0.139,0.015,0.013,0.013,sk,MS);Sq(h,-0.014,0.09,-0.13,0.009,0.01,0.01,sd,MS);Sq(h,0.014,0.09,-0.13,0.009,0.01,0.01,sd,MS);
Sq(h,-0.008,0.084,-0.146,0.003,0.0025,0.0015,0x2a1612,MS);Sq(h,0.008,0.084,-0.146,0.003,0.0025,0.0015,0x2a1612,MS);
Lc(h,[-0.026,0.049,-0.109],[0.026,0.049,-0.109],[[0,0.004,0.005,2],[0.5,0.007,0.008,2],[1,0.004,0.005,2]],lip,MS);
Lc(h,[-0.024,0.035,-0.107],[0.024,0.035,-0.107],[[0,0.004,0.006,2],[0.5,0.008,0.009,2],[1,0.004,0.006,2]],vsh(0xb5655a,1.05),MS);
Lc(h,[-0.03,0.042,-0.111],[0.03,0.042,-0.111],[[0,0.0012,0.002,2],[1,0.0012,0.002,2]],0x4a2420,MS);
for(sx=-1;sx<=1;sx+=2){
Lc(h,[sx*0.1,0.13,0.016],[sx*0.132,0.134,0.006],[[0,0.032,0.046,2.2],[0.5,0.036,0.052,2.4],[1,0.012,0.024,2]],sk,MS);
Lc(h,[sx*0.108,0.13,0.012],[sx*0.122,0.13,0.008],[[0,0.014,0.026,2],[1,0.012,0.02,2]],sd,MS);
// eye socket shading, eyeball, iris, pupil, lids, brow hair
Sq(h,sx*0.045,0.153,-0.104,0.026,0.017,0.014,sd,MS);
Sq(h,sx*0.045,0.155,-0.112,0.0155,0.0105,0.01,0xf0efe8,0.2);
Sq(h,sx*0.045,0.155,-0.119,0.0072,0.0078,0.004,0x3a2a1a,0.2);Sq(h,sx*0.045,0.155,-0.1225,0.003,0.0034,0.0015,0x050505,0.2);
Lc(h,[sx*0.022,0.1695,-0.109],[sx*0.068,0.1695,-0.109],[[0,0.006,0.005,2],[0.5,0.011,0.007,2],[1,0.006,0.005,2]],sd,MS);
Lc(h,[sx*0.022,0.1405,-0.109],[sx*0.066,0.1405,-0.109],[[0,0.005,0.004,2],[0.5,0.009,0.006,2],[1,0.005,0.004,2]],sd,MS);
Lc(h,[sx*0.02,0.19,-0.112],[sx*0.075,0.186,-0.108],[[0,0.009,0.008,2],[0.5,0.012,0.01,2],[1,0.008,0.007,2]],hd,ML);
}
// jaw/neck definition
Sq(h,0,-0.045,-0.052,0.011,0.015,0.011,sd,MS);
if(beard)Lp(h,[[-0.088,0.105,-0.03],[-0.08,0.04,-0.075],[-0.04,0.008,-0.105],[0,0.0,-0.112],[0.04,0.008,-0.105],[0.08,0.04,-0.075],[0.088,0.105,-0.03]],[[0.012,0.014,2],[0.014,0.014,2],[0.016,0.015,2],[0.018,0.016,2],[0.016,0.015,2],[0.014,0.014,2],[0.012,0.014,2]],hd,ML);
// hair: scalp shell, side/back volume, fringe, sideburns (style picked per player)
var hy0=hs===1?0.19:0.14;
Lf(h,[[hy0,0,0.045,0.105,0.092,2.3],[0.17,0,0.03,0.109,0.122,2.3],[0.215,0,0.012,0.106,0.125,2.3],[0.255,0,0.012,0.087,0.108,2.2],[0.283,0,0.013,0.052,0.075,2.1],[0.297,0,0.014,0.02,0.032,2]],hair,ML);
if(hs!==2&&team===0)Lc(h,[-0.095,0.215,-0.098],[0.095,0.215,-0.098],[[0,0.014,0.02,2],[0.5,0.02,0.028,2],[1,0.014,0.02,2]],hair,ML);
for(sx=-1;sx<=1;sx+=2)Lc(h,[sx*0.099,0.17,-0.04],[sx*0.099,0.108,-0.03],[[0,0.012,0.012,2],[1,0.01,0.01,2]],hair,ML);
if(team===0){
// attackers: no hat (just the hair above) - a bandana covers the lower face from under the eyes to under the chin, tented over the nose, knotted at the back with two tails
var bn=0x2b2c31,bd=vsh(bn,0.78);
Lf(h,[[-0.012,0,-0.03,0.074,0.098,2.4],[0.02,0,-0.026,0.089,0.097,2.4],[0.065,0,-0.018,0.105,0.115,2.4],[0.105,0,-0.01,0.112,0.126,2.4],[0.126,0,-0.007,0.11,0.123,2.4]],bn,MC);
Lf(h,[[0.12,0,-0.006,0.111,0.122,2.4],[0.13,0,-0.006,0.111,0.122,2.4]],bd,MC);
Lc(h,[0,0.132,-0.122],[0,0.083,-0.153],[[0,0.012,0.01,2.2],[0.5,0.019,0.016,2.2],[1,0.022,0.018,2.2]],bn,MC);
Sq(h,0,0.108,0.118,0.026,0.024,0.022,bd,MC);
Lc(h,[-0.012,0.1,0.122],[-0.03,0.03,0.128],[[0,0.014,0.006,2],[1,0.022,0.005,2]],bn,MC);
Lc(h,[0.012,0.1,0.122],[0.03,0.03,0.128],[[0,0.014,0.006,2],[1,0.02,0.005,2]],bn,MC);
}else{
// helmet: shell, rear/side skirt, NVG shroud + rail, strap, comms headset
Lf(h,[[0.19,0,0.014,0.121,0.139,2.4],[0.23,0,0.01,0.12,0.137,2.35],[0.275,0,0.01,0.098,0.113,2.25],[0.305,0,0.01,0.058,0.07,2.1],[0.322,0,0.01,0.022,0.03,2]],HT,MC);
Lc(h,[0,0.19,0.1],[0,0.07,0.135],[[0,0.12,0.012,2.6],[0.6,0.11,0.016,2.6],[1,0.085,0.012,2.4]],vsh(HT,0.85),MC);
Lc(h,[-0.1,0.2,-0.05],[-0.114,0.12,0.02],[[0,0.05,0.012,2.4],[1,0.045,0.012,2.4]],vsh(HT,0.85),MC);Lc(h,[0.1,0.2,-0.05],[0.114,0.12,0.02],[[0,0.05,0.012,2.4],[1,0.045,0.012,2.4]],vsh(HT,0.85),MC);
B(h,-0.045,0.2,-0.158,0.045,0.248,-0.128,0x15171a);B(h,-0.03,0.228,-0.166,0.03,0.248,-0.15,0x2a2c31);B(h,-0.04,0.248,-0.15,0.04,0.255,-0.05,0x24262b);
for(i=0;i<5;i++)B(h,-0.024,0.254,-0.14+i*0.017,0.024,0.26,-0.131+i*0.017,0x15171a);
Lp(h,[[-0.12,0.19,-0.03],[-0.11,0.1,-0.04],[-0.05,0.01,-0.1],[0.05,0.01,-0.1],[0.11,0.1,-0.04],[0.12,0.19,-0.03]],[[0.007,0.003,2],[0.007,0.003,2],[0.007,0.003,2],[0.007,0.003,2],[0.007,0.003,2],[0.007,0.003,2]],0x15171a,ML);
B(h,-0.014,0.22,-0.14,0.014,0.236,-0.125,0x4a4f55);
for(sx=-1;sx<=1;sx+=2){Lc(h,[sx*0.108,0.13,0.012],[sx*0.145,0.13,0.012],[[0,0.05,0.064,2.6],[0.5,0.054,0.068,2.7],[1,0.04,0.05,2.6]],0x15171a,0);
Lc(h,[sx*0.14,0.13,0.0],[sx*0.17,0.1,-0.05],[[0,0.006,0.006,2],[1,0.004,0.004,2]],0x0c0c0e,0);
// eye-pro goggles: curved frame + tinted lens band
}
Lp(h,[[-0.108,0.158,-0.05],[-0.075,0.158,-0.112],[0,0.158,-0.132],[0.075,0.158,-0.112],[0.108,0.158,-0.05]],[[0.012,0.026,2.6],[0.012,0.026,2.6],[0.012,0.026,2.6],[0.012,0.026,2.6],[0.012,0.026,2.6]],0x111118,0);
Lp(h,[[-0.1,0.158,-0.062],[-0.07,0.158,-0.113],[0,0.158,-0.133],[0.07,0.158,-0.113],[0.1,0.158,-0.062]],[[0.0125,0.017,2.6],[0.0125,0.017,2.6],[0.0125,0.017,2.6],[0.0125,0.017,2.6],[0.0125,0.017,2.6]],0x4aa3ff,1);
}
}
function makeBotMesh(team,skin,hair,lo){var gq0=GQ;GQ=lo?1:2;try{return makeBotMeshB(team,skin,hair,lo);}finally{GQ=gq0;}}
function makeBotMeshB(team,skin,hair,lo){
var body=[],head=[],leg=[],JK,VS,PN,BT,HT,AC,rn=botSeed(skin,team,hair);
if(team===0){JK=0x8c6a3a;VS=0x2f3328;PN=0x5a5236;BT=0x241c14;HT=0x4a3b28;AC=0xd04a2a;}
else{JK=0x2f5fa8;VS=0x39404c;PN=0x2b3442;BT=0x15181d;HT=0x30476b;AC=0x7fc4ff;}
botTorso(body,team,JK,VS,PN,BT,HT,AC,rn);botHead(head,team,skin,hair,HT,AC,rn);botLegs(leg,team,PN,BT,rn);
// the leg is cut at the knee (y=-0.47) into thigh and shin so the knee can bend; a round knee joint hides the seam
var th=[],sh=[],li,lj,lt;for(li=0;li+29<leg.length;li+=30){lt=((leg[li+1]+leg[li+11]+leg[li+21])/3>-0.47)?th:sh;for(lj=0;lj<30;lj++)lt.push(leg[li+lj]);}
Sp(th,0,-0.47,-0.032,0.082,0.082,0.086,vsh(PN,0.8),ML);
return {body:upload(body),head:upload(head),thigh:upload(th),shin:upload(sh),leg:null,jk:JK,lo:!!lo};
}
`;
