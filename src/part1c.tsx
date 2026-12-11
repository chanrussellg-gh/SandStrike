export const part1c = String
  .raw`return false;}
function ceilAt(x,z,r,fy){var m=1e9,i,j,a,s,cx=[x-r,x+r,x-r,x+r],cz=[z-r,z-r,z+r,z+r];
for(j=0;j<AWL.length;j++){a=AWL[j];for(i=0;i<4;i++){if(awnIn(a,cx[i],cz[i])){s=awnH(a,cx[i],cz[i])-ATH;if(s>=fy+1.0&&s<m)m=s;}}}
return m;}
function palmPush(){var i,k,p,lo,hi,y,t,qx,qz,R,d,nd,ux,uz;
for(i=0;i<PALM.length;i++){p=PALM[i];if(jz>=p.y1-0.2)continue;lo=Math.max(jz,p.y0);hi=Math.min(jz+HB,p.y1);if(lo>hi)continue;
for(k=0;k<3;k++){y=lo+(hi-lo)*k/2;t=(y-p.y0)/(p.y1-p.y0);qx=p.x+(p.tx-p.x)*t;qz=p.z+(p.tz-p.z)*t;R=p.r0+(p.r1-p.r0)*t+0.05;d=Math.hypot(px-qx,pz-qz);nd=R+0.3;if(d<nd){ux=d>1e-4?(px-qx)/d:1;uz=d>1e-4?(pz-qz)/d:0;px=qx+ux*(nd+0.005);pz=qz+uz*(nd+0.005);}}}}
function palmBlk(x,z,r,fy){var i,k,p,lo,hi,y,t,qx,qz,R;
for(i=0;i<PALM.length;i++){p=PALM[i];if(fy>=p.y1-0.2)continue;lo=Math.max(fy,p.y0);hi=Math.min(fy+HB,p.y1);if(lo>hi)continue;
for(k=0;k<3;k++){y=lo+(hi-lo)*k/2;t=(y-p.y0)/(p.y1-p.y0);qx=p.x+(p.tx-p.x)*t;qz=p.z+(p.tz-p.z)*t;R=p.r0+(p.r1-p.r0)*t+0.05;if(Math.hypot(x-qx,z-qz)<R+r)return true;}}
return false;}
function blkP(x,z,r,fy){var i,g,hh,cx=[x-r,x+r,x-r,x+r],cz=[z-r,z-r,z+r,z+r];for(i=0;i<4;i++){g=gAt(cx[i],cz[i]);if(g===1)return true;hh=hAt(cx[i],cz[i]);if(g>1){if(hh+cellTop(g)>fy+0.6)return true;}else if(hh>fy+0.6)return true;}return awnBlk(x,z,r,fy)||palmBlk(x,z,r,fy)||pilHit(x,z,r)||dHit(x,z,r,fy);}
var suX=0,suZ=0,suJ=0;
function unstick(){
if(!blkP(px,pz,0.3,jz)){suX=px;suZ=pz;suJ=jz;return;}
var r,a,nx,nz,found=false;
for(r=0.05;r<=1.6&&!found;r+=0.05){for(a=0;a<16;a++){nx=px+Math.cos(a*0.3927)*r;nz=pz+Math.sin(a*0.3927)*r;if(!blkP(nx,nz,0.3,jz)){px=nx;pz=nz;found=true;break;}}}
if(!found){px=suX;pz=suZ;jz=suJ;vz=0;}
pvx=0;pvz=0;
}
function tryMove(dx,dz){var ox=px,oz=pz;if(bodyBlk(px+dx,pz+dz,ME,ox,oz,jz)){pvx=0;pvz=0;return;} // walking into another body stops you completely, like a wall
if(!blkP(px+dx,pz,0.3,jz)&&!bodyBlk(px+dx,pz,ME,ox,oz,jz))px+=dx;if(!blkP(px,pz+dz,0.3,jz)&&!bodyBlk(px,pz+dz,ME,px,oz,jz))pz+=dz;}
var CN=[0,-1,0],RCN=[0,-1,0],ROOFT=0.4;
function roofUnder(x,z){
var cx=Math.floor(x/CS),cz=Math.floor(z/CS);
if(cx<0||cz<0||cx>=N||cz>=N||!ROOF[cz*N+cx])return 1e9;
var v=vinfo(cx,cz);
return v?archY(v,v.ax===1?x:z):RH;
}
function roofSegHit(o,d,cx,cz,t0,t1,nn){
var top=RH+ROOFT,v=vinfo(cx,cz),dy=d[1],ox=o[0],oy=o[1],oz=o[2],ya=oy+dy*t0,i,ta,tb,tm,x,z,tt;
function ub(t){return v?archY(v,v.ax===1?ox+d[0]*t:oz+d[2]*t):RH;}
if(t0>1e-4&&ya>=ub(t0)&&ya<=top){RCN=nn;return t0;}
if(dy<-1e-9){tt=(top-oy)/dy;if(tt>=t0&&tt<=t1){RCN=[0,1,0];return tt;}return 1e9;}
if(dy>1e-9&&ya-ub(t0)<0&&oy+dy*t1-ub(t1)>=0){
ta=t0;tb=t1;
for(i=0;i<14;i++){tm=(ta+tb)*0.5;if(oy+dy*tm-ub(tm)<0)ta=tm;else tb=tm;}
x=ox+d[0]*tb;z=oz+d[2]*tb;RCN=v?archN(v,v.ax===1?x:z):[0,-1,0];
return tb;
}
return 1e9;
}
function rayCeil(o,d,lim){
var best=1e9,i,a,k,po,pd,A,B,c,t,x,z,nl,L=Math.min(lim,300),ya=o[1],yb=o[1]+d[1]*L,ymax=Math.max(ya,yb),ymin=Math.min(ya,yb);
if(AWL.length&&ymax>=2.2&&ymin<=3.15){
for(i=0;i<AWL.length;i++){
a=AWL[i];k=(a.h1-a.h0)/a.dp;po=o[0]*a.dx+o[2]*a.dz;pd=d[0]*a.dx+d[2]*a.dz;
A=o[1]-a.h0-k*(po-a.s0);B=d[1]-k*pd;
if(Math.abs(B)<1e-9)continue;
for(c=0;c<2;c++){
t=(c?(-ATH-A):(-A))/B;
if(t>0.001&&t<best&&t<lim){
x=o[0]+d[0]*t;z=o[2]+d[2]*t;
if(awnIn(a,x,z)){best=t;nl=Math.sqrt(k*k+1);CN=[-k*a.dx/nl,1/nl,-k*a.dz/nl];if(CN[0]*d[0]+CN[1]*d[1]+CN[2]*d[2]>0)CN=[-CN[0],-CN[1],-CN[2]];}
}
}
}
}
if(ymax>=RH-ARCH-0.02&&ymin<=RH+ROOFT){
var cx=Math.floor(o[0]/CS),cz=Math.floor(o[2]/CS),sx=d[0]>0?1:-1,sz=d[2]>0?1:-1;
var tdx=d[0]!==0?CS/Math.abs(d[0]):1e30,tdz=d[2]!==0?CS/Math.abs(d[2]):1e30;
var tmx=d[0]!==0?((d[0]>0?(cx+1)*CS-o[0]:o[0]-cx*CS)/Math.abs(d[0])):1e30;
var tmz=d[2]!==0?((d[2]>0?(cz+1)*CS-o[2]:o[2]-cz*CS)/Math.abs(d[2])):1e30;
var tin=0,nn=[0,1,0],tout,lm=Math.min(best,lim),rt;
for(var n=0;n<220;n++){
if(cx<0||cz<0||cx>=N||cz>=N||tin>=lm)break;
tout=Math.min(tmx,tmz,lm,300);
if(ROOF[cz*N+cx]){rt=roofSegHit(o,d,cx,cz,tin,tout,nn);if(rt<lm){best=rt;CN=RCN;break;}}
if(tmx<tmz){tin=tmx;tmx+=tdx;cx+=sx;nn=[-sx,0,0];}else{tin=tmz;tmz+=tdz;cz+=sz;nn=[0,0,-sz];}
}
}
return best;
}
var RT=0,RN=[0,1,0];
var WTN=[0,1,0];
// nearest hit of a ray against the exact wall-top boxes (slab test); WTN = face normal
function rayWT(o,d,lim){var A=WB.a,n=A.length,L=Math.min(lim,300),ya=o[1],yb=o[1]+d[1]*L,best=lim,hit=1e9,i,b,a,tn,tf,ax,sg,ok,oa,da,t1,t2,s;
if(Math.max(ya,yb)<WH-0.8||Math.min(ya,yb)>WH+1.0)return 1e9;
for(i=0;i<n;i+=6){tn=-1e9;tf=best;ax=0;sg=1;ok=1;
for(a=0;a<3;a++){oa=o[a];da=d[a];
if(Math.abs(da)<1e-9){if(oa<A[i+a]||oa>A[i+3+a]){ok=0;break;}continue;}
if(da>0){t1=(A[i+a]-oa)/da;t2=(A[i+3+a]-oa)/da;s=-1;}else{t1=(A[i+3+a]-oa)/da;t2=(A[i+a]-oa)/da;s=1;}
if(t1>tn){tn=t1;ax=a;sg=s;}if(t2<tf)tf=t2;if(tn>tf){ok=0;break;}}
if(ok&&tn>0.001&&tn<best){best=tn;hit=tn;WTN=[0,0,0];WTN[ax]=sg;}}
return hit;}
function rayGrid(o,d){
var best=1e9,bn=[0,1,0];
if(d[1]<-1e-6){var g=-o[1]/d[1];if(g>0){best=g;}}
var cx=Math.floor(o[0]/CS),cz=Math.floor(o[2]/CS),sx=d[0]>0?1:-1,sz=d[2]>0?1:-1;
var tdx=d[0]!==0?CS/Math.abs(d[0]):1e30,tdz=d[2]!==0?CS/Math.abs(d[2]):1e30;
var tmx=d[0]!==0?((d[0]>0?(cx+1)*CS-o[0]:o[0]-cx*CS)/Math.abs(d[0])):1e30;
var tmz=d[2]!==0?((d[2]>0?(cz+1)*CS-o[2]:o[2]-cz*CS)/Math.abs(d[2])):1e30;
// shooter standing on a crate/prop/wall top: a downward shot lands on the surface under the feet instead of the floor inside the block
if(cx>=0&&cz>=0&&cx<N&&cz<N&&d[1]<-1e-6){var g0h=G[cz*N+cx];if(g0h){var H0h=(g0h===2?CH:(g0h>=3?LOWH:WH))+(g0h===1?0:HT[cz*N+cx]*HQ);if(o[1]>=H0h){var t0h=(H0h-o[1])/d[1];if(t0h>0&&t0h<=Math.min(tmx,tmz)&&t0h<best){best=t0h;bn=[0,1,0];}}}}
if(cx>=0&&cz>=0&&cx<N&&cz<N&&d[1]<-1e-6&&!G[cz*N+cx]){var f0h=HT[cz*N+cx]*HQ;if(f0h>0&&o[1]>=f0h){var t0f=(f0h-o[1])/d[1];if(t0f>0&&t0f<=Math.min(tmx,tmz)&&t0f<best){best=t0f;bn=[0,1,0];}}}
for(var n=0;n<200;n++){
var t,nn;
if(tmx<tmz){t=tmx;tmx+=tdx;cx+=sx;nn=[-sx,0,0];}else{t=tmz;tmz+=tdz;cz+=sz;nn=[0,0,-sz];}
if(t>=best)break;
if(cx<0||cz<0||cx>=N||cz>=N)break;
var g2=G[cz*N+cx];
if(g2){
var y=o[1]+d[1]*t;
var Hc=(g2===2?CH:(g2>=3?LOWH:WH))+(g2===1?0:HT[cz*N+cx]*HQ);
if(y>Hc){
// the ray passes above the side of this block, but a downward ray still LANDS on its top face if it comes down onto it before leaving the cell
if(d[1]<-1e-6){var tt=(Hc-o[1])/d[1],te=Math.min(tmx,tmz);if(tt>=t&&tt<=te&&tt<best){best=tt;bn=[0,1,0];break;}}
continue;}
best=t;bn=nn;break;
}else{var fh2=HT[cz*N+cx]*HQ;if(fh2>0){var y2=o[1]+d[1]*t;if(y2<fh2){best=t;bn=nn;break;}if(d[1]<-1e-6){var tt2=(fh2-o[1])/d[1],te2=Math.min(tmx,tmz);if(tt2>=t&&tt2<=te2&&tt2<best){best=tt2;bn=[0,1,0];break;}}}}
}
var tp=rayPil(o,d);if(tp<best){best=tp;bn=PN;}
var twb=rayWT(o,d,best);if(twb<best){best=twb;bn=WTN;}
var tcl0=rayCeil(o,d,best);if(tcl0<best){best=tcl0;bn=CN;}
var tdr=rayDoorIv(o,d);if(tdr&&tdr[0]<best){best=tdr[0];bn=tdr[2];}
RT=best;RN=bn;
}
function rayDummy(o,d,bx,bz,hx0,hz0,sc){hx0=hx0||0;hz0=hz0||0;sc=sc||1;
var res=1e9,hd=false,cx=o[0]-bx-hx0,cy=o[1]-1.7*sc,cz=o[2]-bz-hz0;
var b=cx*d[0]+cy*d[1]+cz*d[2],c=cx*cx+cy*cy+cz*cz-0.0289,disc=b*b-c;
if(disc>0){var th=-b-Math.sqrt(disc);if(th>0.05){res=th;hd=true;}}
var ox=o[0]-bx-hx0*0.7,oz=o[2]-bz-hz0*0.7,a=d[0]*d[0]+d[2]*d[2];
if(a>1e-9){
var bb=ox*d[0]+oz*d[2],c2=ox*ox+oz*oz-0.0784,ds=bb*bb-a*c2;
if(ds>0){var tb=(-bb-Math.sqrt(ds))/a;if(tb>0.05){var y=o[1]+d[1]*tb;if(y>0&&y<1.55*sc&&tb<res){res=tb;hd=false;}}}
}
return {t:res,h:hd};
}
function rayMe(o,d){
var ox=o[0]-(px+Math.cos(yaw)*0.5*leanA),oz=o[2]-(pz+Math.sin(yaw)*0.5*leanA),a=d[0]*d[0]+d[2]*d[2],none={t:1e9,h:false};
if(a<1e-9)return none;
var bb=ox*d[0]+oz*d[2],c=ox*ox+oz*oz-0.09,ds=bb*bb-a*c;
if(ds<=0)return none;
var t=(-bb-Math.sqrt(ds))/a;if(t<0.05)return none;
var y=o[1]+d[1]*t;if(y<jz||y>jz+eyeH+0.12)return none;
return {t:t,h:y>jz+eyeH-0.2};
}
function los(x0,z0,x1,z1,y0,y1,sm){
if(y0===undefined){y0=1.55+hAt(x0,z0);if(y1===undefined)y1=1.55+hAt(x1,z1);}else if(y1===undefined)y1=y0;
var dx=x1-x0,dz=z1-z0,d=Math.sqrt(dx*dx+dz*dz),n=Math.ceil(d/0.4),g,y,f,x,z,fh;
for(var i=1;i<n;i++){f=i/n;x=x0+dx*f;z=z0+dz*f;g=gAt(x,z);
y=y0+(y1-y0)*f;fh=hAt(x,z);if(g){if((g===1&&y<WH)||(g===2&&y<fh+CH)||(g>=3&&y<fh+LOWH))return false;}else if(fh>0&&y<fh)return false;
if(pilHit(x,z,0))return false;}
if(segDoor(x0,y0,z0,x1,y1,z1))return false;
var rdy=y1-y0;
if(Math.min(y0,y1)<=RH+ROOFT&&Math.max(y0,y1)>=2.2){var rl=Math.sqrt(dx*dx+dz*dz+rdy*rdy);if(rl>0.01&&rayCeil([x0,y0,z0],[dx/rl,rdy/rl,dz/rl],rl)<rl-0.01)return false;}
if(sm&&clouds.length&&segSmoke(x0,y0,z0,x1,y1,z1))return false;
return true;
}
function clearLine(x0,z0,x1,z1){
var dx=x1-x0,dz=z1-z0,d=Math.sqrt(dx*dx+dz*dz),n=Math.ceil(d/0.5);
for(var i=1;i<=n;i++){var f=i/n;if(blk(x0+dx*f,z0+dz*f,0.4))return false;}
return true;
}
var bots=[];
function ex(e){return e===ME?px+Math.cos(yaw)*0.5*leanA:e.x;}
function ez(e){return e===ME?pz+Math.sin(yaw)*0.5*leanA:e.z;}
function isDead(e){return e===ME?!pAlive:e.dead;}
function mkBot(i){return {id:i,name:NAMES[i],team:i<4?0:1,wk:0,x:0,z:0,yaw:0,hp:100,dead:true,fall:0,kills:0,deaths:0,assists:0,sk:0.7+Math.random()*0.3,tgt:null,vis:false,react:0,lost:0,burst:0,bn:0,fcd:0,path:null,pi:0,mode:0,ls:null,strafe:1,stT:0,flash:0,kick:0,hurt:0,walk:0,moving:false,stuck:0,sx:0,sz:0,pt:0,repath:0,route:[],plan:null,face:null,faceT:0,spot:0,prog:0};}
for(var bi0=0;bi0<NAMES.length;bi0++)bots.push(mkBot(bi0));
// bot names are re-dealt every match: the 12 pool names go to random bot slots (random teams); 'Bot Lexy' keeps her name but also lands in a random slot
var BOT_POOL=['Bot Rojan','Bot Mafuel','Bot Darwin','Bot Orphen','Bot Peter','Bot Kesha','Bot Tidus','Bot Vincent','Bot Michael','Bot Nathan','Bot Luis','Bot Ljay'],BOT_FIXED='Bot Lexy';
function shuffleBotNames(){var pool=BOT_POOL.slice(),slots=[],i,j,t,n=0;
for(i=pool.length-1;i>0;i--){j=(Math.random()*(i+1))|0;t=pool[i];pool[i]=pool[j];pool[j]=t;}
for(i=0;i<bots.length;i++)if(!bots[i].remote)slots.push(i);
for(i=slots.length-1;i>0;i--){j=(Math.random()*(i+1))|0;t=slots[i];slots[i]=slots[j];slots[j]=t;}
for(i=0;i<slots.length;i++)bots[slots[i]].name=i===0?BOT_FIXED:pool[n++%pool.length];}
shuffleBotNames();
function aliveCount(team){
var n=0;if(team===ME.team&&pAlive)n++;
for(var k=0;k<bots.length;k++)if(!bots[k].dead&&bots[k].team===team)n++;
return n;
}
function zoneAt(x,z){for(var i=0;i<SITES.length;i++)if(Math.hypot(x-SITES[i].x,z-SITES[i].z)<PZ)return i;return -1;}
function nearestSite(x,z){return Math.hypot(x-SITES[0].x,z-SITES[0].z)<=Math.hypot(x-SITES[1].x,z-SITES[1].z)?0:1;}
function spotOf(si){var s=SITES[si].spots;return cp(s[(Math.random()*s.length)|0]);}
var NB=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
var BQ=new Int32Array(N*N),BP=new Int32Array(N*N),BV=new Int32Array(N*N),bStamp=0;
function freeSpot(x,z){
var cx=Math.floor(x/CS),cz=Math.floor(z/CS);
if(gI(cx,cz)===0&&!blk(x,z,0.35))return [x,z];
for(var r=0;r<5;r++)for(var dz=-r;dz<=r;dz++)for(var dx=-r;dx<=r;dx++){
if(Math.max(Math.abs(dx),Math.abs(dz))!==r)continue;
if(gI(cx+dx,cz+dz)===0)return [(cx+dx+0.5)*CS,(cz+dz+0.5)*CS];
}
return [x,z];
}
function bfs(x0,z0,x1,z1){
var sx=Math.floor(x0/CS),sz=Math.floor(z0/CS),tx=Math.floor(x1/CS),tz=Math.floor(z1/CS);
if(sx<0||sz<0||sx>=N||sz>=N||tx<0||tz<0||tx>=N||tz>=N)return null;
var s=sz*N+sx,t=tz*N+tx;
if(G[t]!==0||NV[t])return null;
bStamp++;var qh=0,qt=0,found=false;BQ[qt++]=s;BV[s]=bStamp;BP[s]=-1;
while(qh<qt){
var c=BQ[qh++];if(c===t){found=true;break;}
var cx=c%N,cz=(c/N)|0;
for(var k=0;k<8;k++){
var ax=cx+NB[k][0],az=cz+NB[k][1];
if(ax<0||az<0||ax>=N||az>=N)continue;
var a=az*N+ax;if(BV[a]===bStamp||G[a]!==0||NV[a]||HT[a]-HT[c]>2||HT[c]-HT[a]>2)continue;
if(k>=4&&(G[cz*N+ax]!==0||G[az*N+cx]!==0||NV[cz*N+ax]||NV[az*N+cx]||Math.abs(HT[cz*N+ax]-HT[c])>2||Math.abs(HT[az*N+cx]-HT[c])>2))continue;
BV[a]=bStamp;BP[a]=c;BQ[qt++]=a;
}
}
if(!found)return null;
var path=[];for(var c2=t;c2!==-1;c2=BP[c2])path.push([((c2%N)+0.5)*CS,(((c2/N)|0)+0.5)*CS]);
path.reverse();path.shift();
if(!path.length)path.push([x1,z1]);
return path;
}
function goTo(b,x,z){var f=freeSpot(x,z);b.path=bfs(b.x,b.z,f[0],f[1]);b.pi=0;b.stuck=0;b.sx=b.x;b.sz=b.z;}
function startLeg(b){var p=b.route.shift();if(b.team===0&&b.plan&&b.plan.route&&bomb.state==='carried')b.plan.leg=b.plan.route.length-b.route.length;goTo(b,p[0],p[1]);}
function sitePlan(si,carrier){
var rs=COB?MAPD.routes[si]:si===0?[[[50,58],[56,54],[56,36]],[[24,58],[24,50],[40,48],[46,34],[46,22]],[[24,58],[24,50],[44,34],[56,34]]]:[[[8,62],[6,56],[6,26]],[[24,58],[24,50],[20,36],[22,26]]];
// de_cobble: the mid route is index 2 for A and index 1 for B; bots now mostly take the real site entrances (about 88% of plans) and only sometimes go through mid
var rq=Math.random(),mi=COB?(si===0?2:1):-1,ri=COB?(strat===3?(si===0?1:0):(rq<0.12?mi:(Math.random()<0.5?(mi+1)%3:(mi+2)%3))):(strat===3?1:(si===0?(rq<0.55?0:(rq<0.85?1:2)):(rq<0.72?0:1))),r=rs[ri].slice();
// more varied pathways: sometimes switch to another approach half-way, and every waypoint is nudged so bots never all walk the exact same line
if(strat!==3&&Math.random()<0.45){var pool=[],pq;for(pq=0;pq<rs.length;pq++)if(pq!==ri&&!(COB&&pq===mi&&ri!==mi))pool.push(pq);if(pool.length){var alt=rs[pool[(Math.random()*pool.length)|0]],cut=1+((Math.random()*Math.max(1,Math.min(r.length,alt.length)-1))|0);r=r.slice(0,cut).concat(alt.slice(Math.min(cut,alt.length-1)));}}
r=r.map(function(q){return cp(q);}).map(function(p,i,a){return i<a.length-1?[p[0]+(Math.random()-0.5)*3,p[1]+(Math.random()-0.5)*3]:p;});
r.push(carrier?[SITES[si].x,SITES[si].z]:spotOf(si));
return {site:si,route:r};
}
// varied pathways: most of the time a bot reaches its goal through a wide side waypoint (left or right of the straight line) so the team spreads over different lanes and flanks
function flankVia(b,tx,tz){var dx=tx-b.x,dz=tz-b.z,d=Math.hypot(dx,dz);if(d<14||Math.random()<0.4)return [[tx,tz]];var qx=-dz/d,qz=dx/d,sg=Math.random()<0.5?-1:1,off=sg*(4+Math.random()*7),fr=0.35+Math.random()*0.25,mx=clamp(b.x+dx*fr+qx*off,3,N*CS-3),mz=clamp(b.z+dz*fr+qz*off,3,N*CS-3);return [[mx,mz],[tx,tz]];}
function assign(b){
b.path=null;b.route=[];b.mode=0;b.prog=0;
if(b.dead)return;
if(b.team===0){
if(bomb.state==='planted'){var sp0=spotOf(bomb.site);b.route=flankVia(b,sp0[0],sp0[1]);}
else if(bomb.state==='dropped')b.route=(bomb.fetch===b)?[[bomb.x,bomb.z]]:(b.plan&&b.plan.route?b.plan.route.slice(Math.max(0,(b.plan.leg||1)-1)).map(cp):[]);
else if(b.plan&&b.plan.route)b.route=b.plan.route.slice(Math.max(0,(b.plan.leg||1)-1)).map(cp);
}else{
if(bomb.state==='planted'){var sp0=spotOf(bomb.site);b.route=flankVia(b,sp0[0],sp0[1]);}
else if(kit.state==='dropped'&&kit.fetch===b)b.route=[[kit.x,kit.z]];
else if(b.plan&&b.plan.spot){var hs0=cp(b.plan.spot);b.route=flankVia(b,hs0[0],hs0[1]);}
}
}
function giveBomb(e){
`;