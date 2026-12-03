/* ---- levels, rooms, pathfinding ---- */
let LV=0,LVD=[null,null],FLCs=[null,null],WLCs=[null,null],BLK=[null,null],FFd=null;
const NS=20;let NC=WW/NS,NR=WH/NS;
function RXs(mp){return[0,...MAPS[mp].dv,WW]}
function setLV(l){LV=l;const d=LVD[l];walls.length=0;walls.push(...d.w);pil.length=0;pil.push(...d.p);crt.length=0;crt.push(...d.c);LM.length=0;LM.push(...d.l);FLC=FLCs[l];WLC=WLCs[l];rebuild()}
function blkGrid(){if(BLK[LV])return BLK[LV];const a=new Uint8Array(NC*NR);for(let j=0;j<NR;j++)for(let i=0;i<NC;i++)a[j*NC+i]=hit(i*NS+NS/2,j*NS+NS/2,14)?1:0;return BLK[LV]=a}
function ffUpdate(dt){const p=S.p;S.ffT=(S.ffT||0)-dt;const ci=Math.max(0,Math.min(NC-1,p.x/NS|0)),cj=Math.max(0,Math.min(NR-1,p.y/NS|0)),key=LV*1e6+cj*NC+ci;
if(FFd&&S.ffl===LV&&(S.ffk===key||S.ffT>0))return;S.ffT=.1;S.ffk=key;S.ffl=LV;const b=blkGrid();if(!FFd)FFd=new Int16Array(NC*NR);const d=FFd;d.fill(-1);const q=new Int32Array(NC*NR);let h=0,t=0;const s=cj*NC+ci;d[s]=0;q[t++]=s;
while(h<t){const c=q[h++],x=c%NC,y=c/NC|0,dd=d[c]+1;if(x>0&&d[c-1]<0&&!b[c-1]){d[c-1]=dd;q[t++]=c-1}if(x<NC-1&&d[c+1]<0&&!b[c+1]){d[c+1]=dd;q[t++]=c+1}if(y>0&&d[c-NC]<0&&!b[c-NC]){d[c-NC]=dd;q[t++]=c-NC}if(y<NR-1&&d[c+NC]<0&&!b[c+NC]){d[c+NC]=dd;q[t++]=c+NC}}}
function fdir(x,y){if(!FFd)return null;const b=blkGrid(),ci=Math.max(0,Math.min(NC-1,x/NS|0)),cj=Math.max(0,Math.min(NR-1,y/NS|0)),c=cj*NC+ci;let best=-1,bd=FFd[c]>=0?FFd[c]:1e9;
for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const ni=ci+di,nj=cj+dj;if(ni<0||nj<0||ni>=NC||nj>=NR)continue;const n=nj*NC+ni;if(b[n]||FFd[n]<0)continue;if(di&&dj&&(b[cj*NC+ni]||b[nj*NC+ci]))continue;if(FFd[n]<bd){bd=FFd[n];best=n}}
return best<0?null:[(best%NC)*NS+NS/2,(best/NC|0)*NS+NS/2]}
function rch(x,y){return!FFd||FFd[(Math.max(0,Math.min(NR-1,y/NS|0)))*NC+Math.max(0,Math.min(NC-1,x/NS|0))]>=0}
function clr(x1,y1,x2,y2){const n=Math.ceil(Math.hypot(x2-x1,y2-y1)/14);for(let i=1;i<n;i++){const f=i/n;if(hit(x1+(x2-x1)*f,y1+(y2-y1)*f,13))return false}return true}
function plc(z,pad){z.win=null;z.wt=null;z.cb=null;z.lift=0;for(let k=0;k<12;k++){z.x=pad[2]+(Math.random()-.5)*(30+k*14);z.y=pad[3]+(Math.random()-.5)*(30+k*14);if(!hit(z.x,z.y,14))break}z.cl=0;z.ct=0}
function stairs(dt){boxTick(dt);ppTick(dt);const M2=MAPS[S.mp],p=S.p,zo=S.zo||(S.zo=[]);
if(zo.length){for(const z of zo)z.eta-=dt;const ar=zo.filter(z=>z.eta<=0);if(ar.length){S.zo=zo.filter(z=>z.eta>0);for(const z of ar){plc(z,M2.st[z.pi][LV?'b':'a']);S.z.push(z)}}}
S.stc=(S.stc||0)-dt}
function stairNear(){const M2=MAPS[S.mp],p=S.p;if(!M2.st)return-1;for(let i=0;i<M2.st.length;i++){const pad=M2.st[i][LV?'b':'a'];if(Math.hypot(p.x-pad[0],p.y-pad[1])<46)return i}return-1}
function goLevel(i){const M2=MAPS[S.mp],p=S.p,from=LV,to=1-LV,dst=M2.st[i][to?'b':'a'],old=S.z.filter(z=>!z.dead),inT=S.zo||[];
S.sv=S.sv||[null,null];S.sv[from]={stain:S.stain,corp:S.corp,shl:S.shl,blood:S.blood};const o=S.sv[to]||{};S.stain=o.stain||[];S.corp=o.corp||[];S.shl=o.shl||[];S.blood=o.blood||[];
setLV(to);S.z=[];S.zo=[];S.gl=[];S.ac=[];
for(const z of inT){plc(z,dst);S.z.push(z)}
for(const z of old){let bi=0,bd=1e9;M2.st.forEach((s,j)=>{const pd=s[from?'b':'a'],d=Math.hypot(z.x-pd[0],z.y-pd[1]);if(d<bd){bd=d;bi=j}});z.pi=bi;z.eta=bd*1.25/Math.max(30,z.sp)+.5;S.zo.push(z)}
p.x=dst[2];p.y=dst[3];p.inv=3;for(const z of S.z)z.cd=Math.max(z.cd||0,1.6);S.stc=1.3;S.ffk=null;S.ffT=0;FFd=null;flash(to?'Upstairs - '+M2.u.n:'Back downstairs')}
function drawPads(c,mp,lv){const M2=MAPS[mp];if(!M2.st)return;c.save();for(const s of M2.st){const pd=s[lv?'b':'a'],x=pd[0],y=pd[1];c.fillStyle='rgba(0,0,0,.5)';c.fillRect(x-28,y-22,56,44);c.strokeStyle='rgba(255,200,80,.55)';c.lineWidth=2;c.strokeRect(x-28,y-22,56,44);c.lineWidth=1;c.strokeStyle='rgba(255,200,80,.3)';for(let i=-18;i<=18;i+=9){c.beginPath();c.moveTo(x-28,y+i);c.lineTo(x+28,y+i);c.stroke()}c.fillStyle='rgba(255,210,100,.85)';c.textAlign='center';c.font='bold 18px system-ui';c.fillText(lv?'▼':'▲',x,y+6);c.font='bold 9px system-ui';c.fillText(lv?'DOWN':'UP',x,y-26)}c.restore()}
function buildFloorU(mp){const M2=MAPS[mp],U=M2.u,R=U.r,c=document.createElement('canvas');c.width=WW;c.height=WH;const x=c.getContext('2d'),r=rng(555+mp*31);x.fillStyle='#040506';x.fillRect(0,0,WW,WH);
x.save();x.beginPath();x.rect(R[0],R[1],R[2],R[3]);x.clip();x.fillStyle=U.pt[1];x.fillRect(R[0],R[1],R[2],R[3]);for(let o=R[0];o<R[0]+R[2];o+=600)PAT[U.pt[0]](x,o,r);
for(let i=0;i<3500;i++){const a=r()*.1;x.fillStyle=r()<.5?'rgba(0,0,0,'+a+')':'rgba(255,255,255,'+a*.6+')';x.fillRect(R[0]+r()*R[2],R[1]+r()*R[3],1+r()*2,1+r()*2)}
x.restore();x.strokeStyle='rgba(255,200,80,.35)';x.lineWidth=3;x.setLineDash([14,10]);x.strokeRect(R[0]+8,R[1]+8,R[2]-16,R[3]-16);x.setLineDash([]);x.lineWidth=1;
x.textAlign='center';x.font='bold 34px system-ui';x.fillStyle='rgba(255,255,255,.06)';x.fillText(U.n,R[0]+R[2]/2,R[1]+R[3]/2);drawPads(x,mp,1);
x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=16;x.shadowOffsetX=6;x.shadowOffsetY=9;x.fillStyle='#000';for(const[a,b,w,h]of walls.concat(pil,crt))x.fillRect(a,b,w,h);x.shadowColor='transparent';return c}
function roomDec(c,mp,r,M2){
if(mp==0){if(r==0){c.fillStyle='rgba(120,60,50,.22)';c.fillRect(160,500,280,240);c.strokeStyle='rgba(230,200,150,.22)';c.lineWidth=4;c.strokeRect(172,512,256,216);c.lineWidth=1}
if(r==1){c.fillStyle='rgba(200,200,200,.07)';c.fillRect(40,100,520,50);c.fillRect(40,750,520,50)}
if(r==2){c.strokeStyle='rgba(240,210,50,.3)';c.setLineDash([28,18]);c.lineWidth=3;for(const y of[250,650]){c.beginPath();c.moveTo(30,y);c.lineTo(570,y);c.stroke()}c.setLineDash([]);c.lineWidth=1;c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.arc(200,450,34,0,7);c.fill();c.beginPath();c.arc(420,520,22,0,7);c.fill()}
if(r==3){c.fillStyle='rgba(60,210,240,.1)';c.fillRect(230,360,140,180)}}
if(mp==1){if(r==0){c.strokeStyle='rgba(240,200,0,.35)';c.lineWidth=4;c.strokeRect(40,300,220,300);c.setLineDash([16,12]);c.strokeRect(300,300,220,300);c.setLineDash([]);c.lineWidth=1;c.fillStyle='rgba(240,200,0,.18)';c.font='bold 60px system-ui';c.fillText('▶',150,470);c.font='bold 38px system-ui'}
if(r==1){c.strokeStyle='rgba(200,160,100,.18)';c.lineWidth=3;for(let i=0;i<3;i++)for(let j=0;j<2;j++)c.strokeRect(50+i*170,130+j*520,130,110);c.lineWidth=1}
if(r==2){c.strokeStyle='rgba(180,180,190,.25)';for(const y of[190,710]){c.lineWidth=3;c.beginPath();c.moveTo(10,y);c.lineTo(590,y);c.moveTo(10,y+16);c.lineTo(590,y+16);c.stroke();c.lineWidth=2;for(let xx=20;xx<590;xx+=22){c.beginPath();c.moveTo(xx,y-4);c.lineTo(xx,y+20);c.stroke()}}c.lineWidth=1;c.fillStyle='rgba(255,255,255,.07)';c.font='bold 70px system-ui';c.fillText('07',300,470)}
if(r==3){c.fillStyle='rgba(70,90,140,.2)';c.fillRect(60,250,480,400);c.strokeStyle='rgba(200,210,240,.2)';c.lineWidth=3;c.strokeRect(70,260,460,380);c.lineWidth=1}}
if(mp==2){if(r==0){c.fillStyle='rgba(255,90,20,.12)';c.beginPath();c.arc(320,440,150,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=10;c.beginPath();c.arc(320,440,80,0,7);c.stroke();c.strokeStyle='rgba(255,120,40,.5)';c.lineWidth=3;c.beginPath();c.arc(320,440,70,0,7);c.stroke();c.lineWidth=1}
if(r==1){c.strokeStyle='rgba(255,220,170,.14)';c.lineWidth=3;for(let i=0;i<4;i++)for(let j=0;j<3;j++)c.strokeRect(80+i*110,190+j*170,80,80);c.lineWidth=1}
if(r==2){c.strokeStyle='rgba(160,160,170,.22)';c.lineWidth=3;c.beginPath();c.moveTo(10,450);c.lineTo(590,450);c.moveTo(10,466);c.lineTo(590,466);c.stroke();c.lineWidth=2;for(let xx=20;xx<590;xx+=22){c.beginPath();c.moveTo(xx,444);c.lineTo(xx,472);c.stroke()}c.lineWidth=1}
if(r==3){const gr=c.createRadialGradient(300,450,10,300,450,200);gr.addColorStop(0,'rgba(255,120,30,.3)');gr.addColorStop(1,'rgba(255,120,30,0)');c.fillStyle=gr;c.fillRect(100,250,400,400);c.strokeStyle='rgba(240,200,0,.28)';c.lineWidth=6;c.setLineDash([22,18]);c.beginPath();c.arc(300,450,120,0,7);c.stroke();c.setLineDash([]);c.lineWidth=1}}
if(r>0&&mp==0){const gp=M2.dg[r-1];c.save();c.beginPath();c.rect(0,gp[0]-8,70,gp[1]+16);c.clip();c.strokeStyle='rgba(240,200,0,.3)';c.lineWidth=8;for(let i=-160;i<160;i+=24){c.beginPath();c.moveTo(i,gp[0]-8);c.lineTo(i+140,gp[0]+gp[1]+8);c.stroke()}c.restore();c.lineWidth=1}}
function decN(c,M2,x,y,w,h,i){const r=rng(M2.seed*7+i*13),th=M2.th;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
if(th=='bunker'){c.strokeStyle='rgba(240,200,0,.16)';c.setLineDash([22,18]);c.lineWidth=5;c.strokeRect(x+44,y+44,w-88,h-88);c.setLineDash([]);c.strokeStyle='rgba(120,200,255,.05)';c.lineWidth=1;for(let xx=x+100;xx<x+w;xx+=100){c.beginPath();c.moveTo(xx,y);c.lineTo(xx,y+h);c.stroke()}for(let yy=y+100;yy<y+h;yy+=100){c.beginPath();c.moveTo(x,yy);c.lineTo(x+w,yy);c.stroke()}
for(let k=0;k<3;k++){const vx=x+120+r()*(w-300),vy=y+120+r()*(h-300);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(vx,vy,70,44);c.strokeStyle='rgba(150,200,230,.18)';c.lineWidth=2;for(let j=0;j<5;j++){c.beginPath();c.moveTo(vx+4,vy+6+j*8);c.lineTo(vx+66,vy+6+j*8);c.stroke()}}
c.fillStyle='rgba(120,210,255,.1)';c.fillRect(x+w*.5-60,y+h-70,120,6);c.fillRect(x+w*.5-60,y+64,120,6)}
else if(th=='ice'){for(let k=0;k<7;k++){const gx=x+r()*w,gy=y+r()*h,gr=c.createRadialGradient(gx,gy,0,gx,gy,90+r()*90);gr.addColorStop(0,'rgba(235,245,255,.13)');gr.addColorStop(1,'rgba(235,245,255,0)');c.fillStyle=gr;c.fillRect(gx-190,gy-190,380,380)}
c.strokeStyle='rgba(190,225,255,.22)';c.lineWidth=1.4;for(let k=0;k<5;k++){let px=x+r()*w,py=y+r()*h,a=r()*6.28;c.beginPath();c.moveTo(px,py);for(let j=0;j<7;j++){a+=(r()-.5)*1.3;px+=Math.cos(a)*(20+r()*30);py+=Math.sin(a)*(20+r()*30);c.lineTo(px,py)}c.stroke()}
c.fillStyle='rgba(240,248,255,.2)';for(let k=0;k<4;k++){c.beginPath();c.ellipse(x+40+r()*(w-80),y+30+(r()<.5?0:h-60),60+r()*70,14+r()*10,0,0,7);c.fill()}}
else if(th=='mall'){c.strokeStyle='rgba(255,120,220,.07)';c.lineWidth=1.5;for(let k=-h;k<w;k+=90){c.beginPath();c.moveTo(x+k,y);c.lineTo(x+k+h,y+h);c.stroke();c.beginPath();c.moveTo(x+k+h,y);c.lineTo(x+k,y+h);c.stroke()}
c.shadowColor='rgba(255,90,210,.9)';c.shadowBlur=18;c.strokeStyle='rgba(255,110,220,.4)';c.lineWidth=4;c.strokeRect(x+26,y+26,w-52,h-52);c.shadowColor='rgba(80,230,255,.9)';c.strokeStyle='rgba(90,230,255,.22)';c.lineWidth=2;c.strokeRect(x+38,y+38,w-76,h-76);c.shadowBlur=0;
if(i%3==1){const cx=x+w/2,cy=y+h/2;for(let k=4;k>0;k--){c.fillStyle='rgba('+(k%2?'90,230,255':'40,20,60')+',.12)';c.beginPath();c.arc(cx,cy,k*32,0,7);c.fill()}c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=3;c.beginPath();c.arc(cx,cy,128,0,7);c.stroke()}}
else if(th=='swamp'){for(let k=0;k<5;k++){const px=x+80+r()*(w-160),py=y+80+r()*(h-160),rx=50+r()*80,ry=30+r()*50;c.fillStyle='rgba(10,40,20,.5)';c.beginPath();c.ellipse(px,py,rx,ry,r()*3,0,7);c.fill();c.strokeStyle='rgba(120,230,110,.2)';c.lineWidth=2;c.beginPath();c.ellipse(px,py,rx,ry,0,0,7);c.stroke();c.fillStyle='rgba(110,200,80,.35)';for(let j=0;j<4;j++){c.beginPath();c.arc(px+(r()-.5)*rx,py+(r()-.5)*ry,3+r()*3,0,7);c.fill()}}
c.strokeStyle='rgba(90,150,60,.4)';c.lineWidth=1.6;for(let k=0;k<26;k++){const rx2=x+r()*w,ry2=y+r()*h;c.beginPath();c.moveTo(rx2,ry2);c.lineTo(rx2+(r()-.5)*5,ry2-8-r()*12);c.stroke()}}
c.restore();c.save();c.textAlign='center';c.font='bold '+Math.min(46,w/9|0)+'px system-ui';c.fillStyle='rgba(255,255,255,.07)';c.fillText(M2.rooms[i][4],x+w/2,y+h/2+14);c.restore()}
function decorX(c,mp){const M2=MAPS[mp];c.textAlign='center';M2.rooms.forEach(([x,y,w,h,n],i)=>{c.save();c.strokeStyle='rgba(255,255,255,.06)';c.lineWidth=3;c.strokeRect(x+30,y+30,w-60,h-60);
if(mp==1){c.strokeStyle='rgba(240,210,50,.22)';c.setLineDash([26,16]);c.lineWidth=4;c.strokeRect(x+22,y+22,w-44,h-44);c.setLineDash([]);if(i%2){c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.arc(x+w*.3,y+h*.7,38,0,7);c.fill()}}
else if(mp==2){c.shadowColor='rgba(255,100,20,.9)';c.shadowBlur=22;c.strokeStyle='rgba(255,120,30,.45)';c.lineWidth=6;c.strokeRect(x+22,y+22,w-44,h-44);c.shadowBlur=0}
else if(M2.th){decN(c,M2,x,y,w,h,i)}
else{c.fillStyle='rgba(90,130,90,'+(i%2?.07:.1)+')';c.fillRect(x+w*.22,y+h*.22,w*.56,h*.56);c.strokeStyle='rgba(255,255,255,.08)';c.strokeRect(x+w*.22+6,y+h*.22+6,w*.56-12,h*.56-12)}
c.font='bold '+Math.min(46,w/9|0)+'px system-ui';c.fillStyle='rgba(255,255,255,.07)';c.fillText(n,x+w/2,y+h/2+14);c.restore()})}
/* ---- Overclock bench: takes your gun, animates, you collect it ---- */
const PPD=4.6;
function ppSeed(k){let h=2166136261;for(let i=0;i<k.length;i++){h^=k.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function ppMine(){const P=S.pp;return !P||!MP.on||P.oid==(S.p.id||mpMe())}
function ppStart(p,it){const i=p.cur,w=p.w[i];try{pwAdd(w.k,1,1)}catch(e){}p.w.splice(i,1);if(!p.w.length){const l=mk('pistol');l.loan=1;p.w.push(l)}p.cur=Math.min(i,p.w.length-1);p.rt=0;p.cd=0;
S.pp={it,ph:0,t:0,k:w.k,w,o:p,si:i,oid:MP.on?(p.id||mpMe()):0};snd('pap');flash('Overclocking '+WP[w.k].n+'...')}
function ppTake(p){const P=S.pp,w=P.w;w.up=1;if(MP.on)feedEv(pnm(p)+' Overclocked the '+WP[w.k].n,'#c58aff');w.mag=MG(w);w.res=RS(w);p.w=p.w.filter(x=>!x.loan);const cap=p.perk&&p.perk.mule?3:2;if(p.w.length>=cap)p.w.splice(0,p.w.length-(cap-1));
p.w.splice(Math.min(P.si,p.w.length),0,w);p.cur=p.w.indexOf(w);p.rt=0;p.cd=0;S.pp=null;ach('pap');snd('pap');snd('boxok');flash((PP[w.k]?PP[w.k].pn:WP[w.k].n)+' - overclocked!')}
function ppTick(dt){const P=S.pp;if(!P)return;if(MP.on&&!PLS().includes(P.o)){S.pp=null;return}P.t+=dt;
if(P.ph==0){if(P.t>=PPD){P.ph=1;P.t=0;snd('boxok');try{tone(1250,.7,'sine',.22,.3,{rv:.6});tone(1880,.5,'sine',.12,.3,{rv:.6})}catch(e){}}else if((P.tk=(P.tk||0)-dt)<=0){P.tk=.2-Math.min(.12,P.t/PPD*.12);try{tone(150+P.t*70+Math.random()*60,.07,'square',.045,.05)}catch(e){}}}}
function drawPP(it,P){const k=P.k,pp=PP[k]||PP.pistol,sd=ppSeed(k),L=GL[k]?GL[k][0]:24,t=S.tm,x=it.x,y=it.y-80;
const kind=pp.k,N=5+sd%5,dir=(sd>>3&1)?1:-1,rings=1+(sd>>4)%3,sp=9+(sd>>6)%12,rate=.8+((sd>>9)%7)/10;
const ph=P.ph,u=ph==0?Math.min(1,P.t/PPD):1,ease=a=>a*a*(3-2*a),cl=a=>Math.max(0,Math.min(1,a));
const dis=ph==0?ease(cl((u-.1)/.2))*(1-ease(cl((u-.72)/.16))):0,up2=ph==1||u>=.86;
const c1=pp.c1,c2=pp.c2,r1=pp.r1||'255,200,80',K=.6,yl=it.y-80*K;
g.save();g.translate(x,it.y);g.scale(K,K);g.translate(-x,-it.y);g.save();g.globalCompositeOperation='lighter';
// energy column from machine
const flick=.5+.5*Math.sin(t*23+sd);g.fillStyle='rgba('+r1+','+(.14+.1*flick)*(ph?.5:1)+')';g.fillRect(x-4-dis*3,y+26,8+dis*6,it.y-y-44);
g.fillStyle='rgba(255,255,255,'+(.1+.1*flick)*(ph?.4:1)+')';g.fillRect(x-1.2,y+26,2.4,it.y-y-44);
// rings rising off the machine
for(let i=0;i<rings;i++){const f=((t*(.5+i*.15)*rate+i/rings)%1);g.strokeStyle='rgba('+r1+','+(.5*(1-f))*(ph?.5:1)+')';g.lineWidth=2;g.beginPath();g.ellipse(x,it.y-30-f*(it.y-y-30),22+f*12*(1+i*.4),6+f*3,0,0,7);g.stroke()}
// orbiting sparks
for(let i=0;i<sp;i++){const a=t*(1.4+(i%4)*.35)*dir*rate+i*6.283/sp,rr=(34+(i%3)*9)*(ph?1+Math.sin(t*2)*.04:.7+dis*.6);g.fillStyle=(i%2?c2:c1);g.globalAlpha=.55+.4*Math.sin(t*9+i);g.fillRect(x+Math.cos(a)*rr-1.5,y+Math.sin(a)*rr*.55-1.5,3,3)}
g.globalAlpha=1;g.restore();
// the gun
g.save();g.translate(x,y+(ph?Math.sin(t*2.4)*3:Math.sin(t*3)*1.5));const sc=2.5;g.scale(sc,sc);const x0=-12,x1=L+8,W=x1-x0;g.translate(-(x0+x1)/2,0);
if(ph==1){const pu=.5+.5*Math.sin(t*5);g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(W/2+x0,0,2,W/2+x0,0,W*.9);gr.addColorStop(0,'rgba('+r1+','+(.45+.2*pu)+')');gr.addColorStop(1,'rgba('+r1+',0)');g.fillStyle=gr;g.fillRect(x0-W,-W,W*3,W*2);g.restore()}
if(!up2){const sw=W/N;for(let i=0;i<N;i++){const cx=x0+i*sw+sw/2,m=i-(N-1)/2;let dx=0,dy=0,rot=0;
 if(kind=='beam'){dy=-dis*20*Math.max(0,Math.sin(t*4.2*dir-i*.8+.6)*.6+.55);dx=m*dis*1.5}
 else if(kind=='dash'){dx=m*dis*13+Math.sin(t*30+i)*dis*.7;dy=Math.sin(t*6+i*1.7)*dis*3}
 else if(kind=='zig'){dy=(i%2?-1:1)*dis*(13+Math.sin(t*14+i)*3);dx=m*dis*5}
 else{dy=Math.sin(t*3.2*dir+i*.9)*dis*17;dx=m*dis*3;rot=Math.sin(t*3*dir+i)*.45*dis}
 g.save();g.translate(dx,dy);g.translate(cx,0);g.rotate(rot);g.translate(-cx,0);g.beginPath();g.rect(x0+i*sw-.2,-22,sw+.4,44);g.clip();gun(k,0);
 g.globalCompositeOperation='lighter';g.fillStyle='rgba('+r1+','+.5*dis+')';g.fillRect(x0+i*sw-.4,-22,.9,44);g.fillRect(x0+(i+1)*sw-.5,-22,.9,44);g.restore()}
 // scanner sweep
 if(dis>.02){const sx=x0+((t*.9*rate*(dir>0?1:-1)%1)+1)%1*W;g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,255,255,'+.7*dis+')';g.fillRect(sx-.5,-20,1,40);g.fillStyle='rgba('+r1+','+.5*dis+')';g.fillRect(sx-3,-20,6,40);g.restore()}
 // lightning arcs between slices for zig guns
 if(kind=='zig'&&dis>.05){g.save();g.globalCompositeOperation='lighter';g.strokeStyle=c2;g.globalAlpha=.8*dis;g.lineWidth=.8;g.beginPath();g.moveTo(x0,-14);for(let i=1;i<=N;i++)g.lineTo(x0+i*sw,((i%2)?-1:1)*14+(Math.random()-.5)*6);g.stroke();g.restore()}
 // streaks for dash guns
 if(kind=='dash'&&dis>.05){g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba('+r1+','+.5*dis+')';for(let i=0;i<6;i++){const yy=-16+i*6.4,len=10+(sd>>i&7)*3,xx=x0-len+((t*60+i*13)%(W+len*2));g.fillRect(xx,yy,len,.8)}g.restore()}}
else{gun(k,1)}
g.restore();
// flash / burst when it finishes
const fl=ph==0?cl((u-.82)/.1)*(1-cl((u-.93)/.07)):Math.max(0,1-P.t*3.2);
if(fl>0.01||(ph==1&&P.t<.7)){g.save();g.globalCompositeOperation='lighter';if(fl>.01){g.fillStyle='rgba(255,255,255,'+fl*.5+')';g.beginPath();g.arc(x,y,10+fl*14,0,7);g.fill()}
 if(ph==1&&P.t<.7){const f=P.t/.7;g.strokeStyle='rgba('+r1+','+(1-f)+')';g.lineWidth=4*(1-f)+1;g.beginPath();g.arc(x,y,12+f*120,0,7);g.stroke();g.strokeStyle='rgba(255,255,255,'+(1-f)*.8+')';g.lineWidth=1.5;g.beginPath();g.arc(x,y,6+f*80,0,7);g.stroke()}g.restore()}
g.restore();
// label + progress
g.save();g.textAlign='center';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=5;
if(ph==0){g.font='bold 11px system-ui';g.fillStyle=c2;g.fillText('OVERCLOCKING '+(WP[k]?WP[k].n.toUpperCase():''),x,yl-30);g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x-30,yl+24,60,4);g.fillStyle=c1;g.fillRect(x-30,yl+24,60*u,4)}
else{g.font='bold 15px system-ui';g.fillStyle=c2;g.fillText('★ '+pp.pn,x,yl-32);g.font='11px system-ui';g.fillStyle='rgba(255,255,255,'+(.55+.4*Math.sin(t*6))+')';g.fillText(ppMine()?'ready - take it!':'ready for its owner',x,yl-18)}
g.restore()}
/* ---- Pack-a-Punch looks ---- */
const PP={ww0:{pn:'Stormbreaker',c1:'#bfe8ff',c2:'#fff',k:'beam',w:2},ww1:{pn:'Chain Fang',c1:'#ffe14a',c2:'#fff',k:'beam',w:2},ww2:{pn:'Magma Maw',c1:'#ff7a2a',c2:'#fff',k:'beam',w:2},ww3:{pn:'Void Singularity',c1:'#c08aff',c2:'#fff',k:'beam',w:2},ww4:{pn:'Cryo Lance',c1:'#9af4ff',c2:'#fff',k:'beam',w:2},ww5:{pn:'Neon Ripper',c1:'#ff4ad8',c2:'#fff',k:'beam',w:2},ww6:{pn:'Spore Bloom',c1:'#9aff5a',c2:'#fff',k:'beam',w:2},falcon:{pn:'Falcon Solar',c1:'#ffc43a',c2:'#fff4c8',k:'dash',w:1.8},sheriff:{pn:'Sheriff Bounty',c1:'#ffa23a',c2:'#ffe8c0',k:'dash',w:2.2},razor:{pn:'Razor Crimson',c1:'#ff3a4a',c2:'#ffd0d4',k:'zig',w:1.6},sentinel:{pn:'Sentinel Aegis',c1:'#4aa8ff',c2:'#e0f0ff',k:'beam',w:2.2},breacher:{pn:'Breacher Hellfire',c1:'#ff6a1a',c2:'#ffd8a0',k:'dash',w:2},bastion:{pn:'Bastion Bulwark',c1:'#3affc8',c2:'#d8fff4',k:'beam',w:2},eagle:{pn:'Eagle Talon',c1:'#ffd84a',c2:'#fffbe0',k:'beam',w:3},photon:{pn:'Photon Supernova',c1:'#ffe84a',c2:'#ffffff',k:'wave',w:2},ion:{pn:'Ion Annihilator',c1:'#ff3a3a',c2:'#ffd8d8',k:'wave',w:3},juggernaut:{pn:'Juggernaut Titan',c1:'#ff5a2a',c2:'#ffd8c0',k:'dash',w:2.4},volt:{pn:'Volt Overload',c1:'#5affd8',c2:'#e0fff8',k:'zig',w:1.8},pistol:{pn:'M9 Sovereign',c1:'#ffd24a',c2:'#fff2b0',k:'beam',w:2},rev:{pn:'Marshal Inferno',c1:'#ff5a1e',c2:'#ffd080',k:'dash',w:2.4},smg:{pn:'Viper Neon',c1:'#27f5ff',c2:'#e0ffff',k:'beam',w:1.6},shot:{pn:'Boomstick Dragonbreath',c1:'#ff4a2a',c2:'#ffd0a0',k:'dash',w:2},rifle:{pn:'Ranger Venom',c1:'#7dff4a',c2:'#eaffd8',k:'beam',w:2},lmg:{pn:'Hammer Crimson',c1:'#ff2a6a',c2:'#ffc0d8',k:'dash',w:2.2},snp:{pn:'Longshot Phantom',c1:'#b46bff',c2:'#f0dcff',k:'beam',w:3},plas:{pn:'Plasma Nova',c1:'#ff4af0',c2:'#ffd8fa',k:'wave',w:2},flame:{pn:'Inferno Azure',c1:'#4aa8ff',c2:'#e0f4ff',k:'wave',w:3},xbow:{pn:'Stakebow Spectre',c1:'#6affb0',c2:'#ffffff',k:'beam',w:2.6},pdw:{pn:'Wasp Stinger',c1:'#c8ff2a',c2:'#f6ffd0',k:'dash',w:1.6},dmr:{pn:'Marksman Gilded',c1:'#ffb020',c2:'#fff0c0',k:'beam',w:2.2},carb:{pn:'Scout Toxin',c1:'#2affb0',c2:'#d0fff0',k:'zig',w:1.6},auto:{pn:'Gale Cyclone',c1:'#ff7a2a',c2:'#ffe0b0',k:'dash',w:2},sawn:{pn:'Sawed-Off Reaper',c1:'#ff2020',c2:'#ffa0a0',k:'dash',w:2.4},mg:{pn:'Cobra Venom',c1:'#ff6ad8',c2:'#ffe0f6',k:'beam',w:1.5},deagle:{pn:'Hand Cannon Midas',c1:'#ffd700',c2:'#fff6b0',k:'beam',w:3},mini:{pn:'Reaper Hellstorm',c1:'#ff9a1a',c2:'#fff0c0',k:'dash',w:2},rail:{pn:'Voltrail Tempest',c1:'#38ffd2',c2:'#ffffff',k:'zig',w:2.4},arc:{pn:'Arc Caster Storm',c1:'#a64aff',c2:'#f0d8ff',k:'zig',w:2},thump:{pn:'Thumper Fallout',c1:'#8aff2a',c2:'#f0ffd0',k:'wave',w:3.4},bpup:{pn:'Vandal Wraith',c1:'#5affc8',c2:'#e0fff6',k:'beam',w:1.8},burst:{pn:'Triad Prism',c1:'#ff5ad0',c2:'#ffe0f8',k:'zig',w:2.2},hornet:{pn:'Hornet Swarm',c1:'#ffe02a',c2:'#fff8c0',k:'dash',w:1.5},slug:{pn:'Anvil Meteor',c1:'#ff7a1a',c2:'#ffe0b0',k:'wave',w:3},brawl:{pn:'Brawler Quake',c1:'#ff4a4a',c2:'#ffd0d0',k:'dash',w:2.2},pulse:{pn:'Pulse Singularity',c1:'#4a8aff',c2:'#d8e8ff',k:'wave',w:2.2},rocket:{pn:'Havoc Armageddon',c1:'#ff2a2a',c2:'#ffe8a0',k:'wave',w:3.6},widow:{pn:'Widow Eclipse',c1:'#9a5aff',c2:'#ffffff',k:'beam',w:3.4},twin:{pn:'Twin Gilded Fury',c1:'#ffc82a',c2:'#fff4c0',k:'beam',w:2},tempest:{pn:'Tempest Maelstrom',c1:'#2affea',c2:'#e0fffb',k:'dash',w:2.2},nail:{pn:'Nail Driver Hex',c1:'#c8a0ff',c2:'#f4e8ff',k:'zig',w:1.8},judge:{pn:'Judge Verdict',c1:'#ff9a2a',c2:'#fff0d0',k:'beam',w:3},ghost:{pn:'Ghost Banshee',c1:'#a0ffff',c2:'#ffffff',k:'beam',w:1.4},tesla:{pn:'Tesla Thunderstorm',c1:'#5ad0ff',c2:'#ffffff',k:'zig',w:2.4},mauler:{pn:'Mauler Hellfire',c1:'#ff5a2a',c2:'#ffd8b0',k:'beam',w:2.4},nova:{pn:'Starfall Supernova',c1:'#ff3ad0',c2:'#ffffff',k:'wave',w:3.4},ripper:{pn:'Ripper Warlord',c1:'#c8ff3a',c2:'#f6ffd0',k:'dash',w:2.2}};
for(const k in PP){const n=parseInt(PP[k].c1.slice(1),16);PP[k].r1=(n>>16)+','+(n>>8&255)+','+(n&255)}
const UPT={falcon:['gold','#2a2210','wings'],sheriff:['engrave','#2a1c10','star'],razor:['scales','#2a0a10','fangs'],sentinel:['carbon','#0a1a2e','rings'],breacher:['flames','#2a1006','dragon'],bastion:['smoke','#082018','wisp'],eagle:['gold','#2a2410','crown'],photon:['galaxy','#241e06','orb'],ion:['galaxy','#2a0808','hole'],juggernaut:['lava','#2a1006','molten'],volt:['stripes','#06201a','stinger'],pistol:['gold','#2a2418','crown'],deagle:['gold','#3a3020','comp'],dmr:['gold','#1e2a1a','rings'],twin:['gold','#2a2014','wings'],judge:['engrave','#2a1a10','star'],
rev:['flames','#1a0d08','fins'],mauler:['flames','#1c0c06','spikes'],shot:['scales','#2a0806','dragon'],smg:['scales','#06222a','fangs'],mg:['scales','#2a0a22','hood'],
rifle:['drips','#0e1a0a','vial'],carb:['drips','#06201a','vial'],thump:['drips','#141a06','hazard'],lmg:['carbon','#1c060c','spikes'],ripper:['carbon','#141806','saw'],
snp:['smoke','#140a22','wisp'],ghost:['smoke','#0a1c1e','wisp'],bpup:['smoke','#081e18','wisp'],xbow:['smoke','#0a1e14','wisp'],
plas:['galaxy','#12061a','orb'],nova:['galaxy','#1a0618','orb'],widow:['galaxy','#0c0618','eclipse'],pulse:['galaxy','#060c22','hole'],
flame:['frost','#0a1622','ice'],pdw:['stripes','#1a1a04','stinger'],hornet:['stripes','#1a1604','stinger'],auto:['cyclone','#1e0e04','fan'],tempest:['cyclone','#041c1a','fan'],
sawn:['bone','#d8d0bc','scythe'],mini:['lava','#120806','molten'],slug:['lava','#140a04','molten'],rocket:['lava','#140404','molten'],
rail:['lightning','#041a16','prongs'],arc:['lightning','#120624','prongs'],tesla:['lightning','#061420','prongs'],burst:['prism','#1a0a18','crystal'],brawl:['quake','#1a0a0a','knuckle'],nail:['runes','#120a1e','runering']};
function gUp(c,k,L,w,h,x0,y0,hq){const pp=PP[k]||PP.pistol,c1=pp.c1,c2=pp.c2,[pat,fin,add]=UPT[k]||['carbon','#111','spikes'],R=zRng(k.length*331+L*7+k.charCodeAt(0));
c.save();c.globalCompositeOperation='source-atop';
// unique finish
c.globalAlpha=pat=='bone'?.62:.55;c.fillStyle=fin;c.fillRect(x0,y0,w,h);c.globalAlpha=1;
c.fillStyle=zLg(c,0,-8,0,10,['rgba(255,255,255,.16)','rgba(255,255,255,0)','rgba(0,0,0,.35)']);c.fillRect(x0,y0,w,h);
c.strokeStyle=c1;c.fillStyle=c1;c.lineWidth=.4;
const P={
gold(){c.globalAlpha=.75;c.lineWidth=.35;for(let i=0;i<12;i++){const x=-12+R()*(L+20),y=-8+R()*16,r=1+R()*2;c.beginPath();c.arc(x,y,r,0,4.5);c.stroke();c.beginPath();c.arc(x+r*1.6,y,r*.7,3,7.5);c.stroke()}c.globalAlpha=.3;c.fillRect(x0,-.6,w,.5)},
engrave(){c.globalAlpha=.7;c.lineWidth=.3;for(let x=-14;x<L+12;x+=3.2){c.beginPath();c.moveTo(x,-8);c.quadraticCurveTo(x+1.6,0,x,8);c.stroke()}for(let i=0;i<6;i++){const x=R()*L,y=(R()-.5)*8;c.beginPath();for(let j=0;j<5;j++){const a=j*2.513-1.57;c.lineTo(x+Math.cos(a)*1.4,y+Math.sin(a)*1.4)}c.closePath();c.fill()}},
flames(){for(let i=0;i<9;i++){const y=-6+i*1.6+(R()-.5),x=L*(.55+R()*.4),len=8+R()*12;c.globalAlpha=.55;c.fillStyle=i%2?c1:c2;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-len*.5,y-1.6,x-len,y+(R()-.5)*2);c.quadraticCurveTo(x-len*.5,y+1.2,x,y+.8);c.fill()}},
scales(){c.globalAlpha=.6;c.lineWidth=.35;const s=2.2;for(let y=-9;y<11;y+=s*.8)for(let x=-16+((y/(s*.8))&1)*s*.5;x<L+14;x+=s){c.beginPath();c.arc(x,y,s*.55,0,3.14);c.stroke()}},
drips(){c.globalAlpha=.65;for(let i=0;i<14;i++){const x=-10+R()*(L+14),y=-7+R()*4,len=3+R()*8;c.fillRect(x,y,.7,len);c.beginPath();c.arc(x+.35,y+len,.7,0,7);c.fill()}c.globalAlpha=.3;for(let i=0;i<10;i++){c.beginPath();c.arc(-10+R()*(L+14),(R()-.5)*14,1+R()*2,0,7);c.fill()}},
carbon(){c.globalAlpha=.4;for(let y=-12;y<14;y+=1.2)for(let x=-16;x<L+14;x+=1.2){if(((x+y)/1.2|0)%2){c.fillStyle=mixc(fin,'#fff',.22);c.fillRect(x,y,1.2,.6)}else{c.fillStyle='rgba(0,0,0,.4)';c.fillRect(x,y,.6,1.2)}}c.globalAlpha=.8;c.fillStyle=c1;c.fillRect(x0,-.3,w,.45)},
smoke(){c.globalAlpha=.4;c.lineWidth=.9;for(let i=0;i<9;i++){let x=-12+R()*(L*.6),y=(R()-.5)*10;c.beginPath();c.moveTo(x,y);for(let j=0;j<4;j++){x+=3+R()*4;y+=(R()-.5)*4;c.quadraticCurveTo(x-1.5,y+(R()-.5)*3,x,y)}c.stroke()}},
galaxy(){c.globalAlpha=.5;for(let i=0;i<4;i++){const x=R()*L,y=(R()-.5)*8,r=3+R()*5;c.fillStyle=zRg(c,x,y,0,r,[i%2?c1:c2,'rgba(0,0,0,0)']);c.fillRect(x-r,y-r,r*2,r*2)}c.globalAlpha=1;c.fillStyle='#fff';for(let i=0;i<40;i++){c.globalAlpha=.4+R()*.6;c.fillRect(-14+R()*(L+26),-10+R()*20,.35+R()*.35,.35+R()*.35)}},
frost(){c.globalAlpha=.6;c.strokeStyle=c2;c.lineWidth=.3;for(let i=0;i<10;i++){const x=-8+R()*(L+10),y=(R()-.5)*12,r=1.2+R()*1.6;for(let j=0;j<3;j++){const a=j*1.047;c.beginPath();c.moveTo(x-Math.cos(a)*r,y-Math.sin(a)*r);c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);c.stroke()}}},
stripes(){c.globalAlpha=.8;for(let x=-16;x<L+16;x+=4){c.fillStyle='#e8c418';c.beginPath();c.moveTo(x,-12);c.lineTo(x+2,-12);c.lineTo(x+5,14);c.lineTo(x+3,14);c.fill()}},
cyclone(){c.globalAlpha=.5;c.lineWidth=.4;for(let i=0;i<5;i++){const cx=L*(.2+i*.18),cy=(i%2?-1:1)*2;c.beginPath();for(let a=0;a<12;a+=.3){const r=a*.45;c.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.7)}c.stroke()}},
bone(){c.globalAlpha=.55;c.strokeStyle='#3a2a20';c.lineWidth=.35;for(let i=0;i<10;i++){let x=-12+R()*(L+20),y=(R()-.5)*12;c.beginPath();c.moveTo(x,y);for(let j=0;j<4;j++){x+=(R()-.3)*4;y+=(R()-.5)*3;c.lineTo(x,y)}c.stroke()}c.fillStyle=c1;c.globalAlpha=.7;c.fillRect(x0,-.3,w,.5)},
lava(){c.globalAlpha=.85;c.lineWidth=.5;c.shadowColor=c1;c.shadowBlur=2;for(let i=0;i<14;i++){let x=-12+R()*(L+20),y=(R()-.5)*12;c.strokeStyle=R()<.5?c1:c2;c.beginPath();c.moveTo(x,y);for(let j=0;j<3;j++){x+=(R()-.5)*5;y+=(R()-.5)*4;c.lineTo(x,y)}c.stroke()}c.shadowBlur=0},
lightning(){c.globalAlpha=.8;c.lineWidth=.45;c.strokeStyle=c2;c.shadowColor=c1;c.shadowBlur=2;for(let i=0;i<5;i++){let x=-10+R()*8,y=(R()-.5)*8;c.beginPath();c.moveTo(x,y);while(x<L+8){x+=2+R()*3;y+=(R()-.5)*4;c.lineTo(x,y)}c.stroke()}c.shadowBlur=0},
prism(){c.globalAlpha=.4;const cols=['#ff5ad0','#5ad0ff','#ffe05a','#7dff7a'];for(let x=-16;x<L+16;x+=4)for(let y=-12;y<14;y+=4){c.fillStyle=cols[(x/4+y/4&3+4)%4];c.beginPath();c.moveTo(x,y);c.lineTo(x+4,y);c.lineTo(x+((x+y)%8?0:4),y+4);c.closePath();c.fill()}},
quake(){c.globalAlpha=.8;c.strokeStyle=c1;c.lineWidth=.45;for(let i=0;i<6;i++){let x=-12+R()*(L+16),y=-8;c.beginPath();c.moveTo(x,y);while(y<10){y+=1.5+R()*2;x+=(R()-.5)*3;c.lineTo(x,y)}c.stroke()}},
runes(){c.globalAlpha=.75;c.lineWidth=.35;for(let i=0;i<10;i++){const x=-10+R()*(L+12),y=(R()-.5)*8;c.beginPath();c.moveTo(x,y-1.4);c.lineTo(x,y+1.4);c.moveTo(x,y-1.4);c.lineTo(x+1.2,y-.4);c.moveTo(x,y);c.lineTo(x+1.2*(R()<.5?1:-1),y+1);c.stroke()}}};
(P[pat]||P.carbon)();c.globalAlpha=1;
// glowing seams in the gun's own color
c.shadowColor=c1;c.shadowBlur=2;c.fillStyle=c1;c.fillRect(L*.05,-.3,L*.7,.45);c.shadowBlur=0;
c.restore();
// signature add-on, drawn outside the silhouette
c.save();c.shadowColor=c1;c.shadowBlur=2.4;c.fillStyle=c1;c.strokeStyle=c1;c.lineWidth=.6;const mz=L+.5;
const A={
crown(){c.beginPath();c.moveTo(L*.3,-4);c.lineTo(L*.32,-6.6);c.lineTo(L*.38,-5);c.lineTo(L*.44,-7);c.lineTo(L*.5,-5);c.lineTo(L*.56,-6.6);c.lineTo(L*.58,-4);c.closePath();c.fill()},
comp(){c.fillStyle='#e8c030';c.fillRect(mz-1,-4,4,4.4);c.fillStyle='#000';c.fillRect(mz,-4,.6,4.4);c.fillRect(mz+1.6,-4,.6,4.4)},
rings(){for(const x of[L*.12,L*.42]){c.beginPath();c.ellipse(x,-6,.8,3,0,0,7);c.stroke()}},
wings(){for(const s of[-1,1]){c.beginPath();c.moveTo(L*.2,s*6);c.quadraticCurveTo(L*.05,s*11,-4,s*9);c.quadraticCurveTo(L*.05,s*8,L*.2,s*6);c.fill()}},
star(){c.beginPath();for(let j=0;j<10;j++){const a=j*.628-1.57,r=j%2?1.2:2.8;c.lineTo(L*.3+Math.cos(a)*r,-6.5+Math.sin(a)*r)}c.closePath();c.fill()},
fins(){for(let i=0;i<4;i++){c.beginPath();c.moveTo(L*.5+i*3,-2.8);c.lineTo(L*.5+i*3-2.2,-6.4);c.lineTo(L*.5+i*3+1.4,-2.8);c.fill()}},
spikes(){for(let i=0;i<5;i++){const x=L*(.5+i*.09);c.beginPath();c.moveTo(x,-3);c.lineTo(x+1,-6.2);c.lineTo(x+2,-3);c.fill();c.beginPath();c.moveTo(x,2.6);c.lineTo(x+1,5.6);c.lineTo(x+2,2.6);c.fill()}},
dragon(){c.fillStyle='#e0d8c0';for(let i=0;i<4;i++){c.beginPath();c.moveTo(mz+i*1.4,-2.8);c.lineTo(mz+i*1.4+.7,-1);c.lineTo(mz+i*1.4+1.4,-2.8);c.fill();c.beginPath();c.moveTo(mz+i*1.4,2.4);c.lineTo(mz+i*1.4+.7,.8);c.lineTo(mz+i*1.4+1.4,2.4);c.fill()}c.fillStyle=c1;c.beginPath();c.moveTo(mz-2,-3.2);c.lineTo(mz+7,-3.6);c.lineTo(mz+6,-2.4);c.lineTo(mz-2,-2.2);c.fill();c.beginPath();c.moveTo(L*.6,-3);c.lineTo(L*.55,-7);c.lineTo(L*.66,-3);c.fill()},
fangs(){c.fillStyle='#f0f0e0';for(const s of[-1,1]){c.beginPath();c.moveTo(mz,s*1.4);c.quadraticCurveTo(mz+3,s*1.8,mz+3.6,s*.2);c.lineTo(mz+.6,s*.6);c.fill()}},
hood(){c.beginPath();c.ellipse(mz-2,0,2.4,5.6,0,-1.57,1.57);c.fill();c.fillStyle='#000';c.beginPath();c.ellipse(mz-1.6,0,1,3.4,0,-1.57,1.57);c.fill()},
vial(){c.fillStyle='rgba(20,30,20,.8)';c.fillRect(L*.55,2.6,L*.22,3);c.fillStyle=c1;c.fillRect(L*.56,3.1,L*.2,2);c.fillStyle='#fff';c.globalAlpha=.6;c.fillRect(L*.57,3.2,L*.15,.4)},
hazard(){c.beginPath();c.arc(L*.5,0,3,0,7);c.fillStyle='#111';c.fill();c.fillStyle=c1;for(let j=0;j<3;j++){c.beginPath();c.moveTo(L*.5,0);c.arc(L*.5,0,2.6,j*2.09-.5,j*2.09+.5);c.fill()}},
saw(){c.beginPath();for(let j=0;j<16;j++){const a=j*.3927,r=j%2?3.2:4.4;c.lineTo(L*.65+Math.cos(a)*r,-7.4+Math.sin(a)*r)}c.closePath();c.fill();c.fillStyle='#222';c.beginPath();c.arc(L*.65,-7.4,1.2,0,7);c.fill()},
wisp(){c.globalAlpha=.55;c.lineWidth=1.1;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-6,(i-1)*2.4);c.quadraticCurveTo(-11,(i-1)*4+2,-15,(i-1)*5);c.stroke()}},
orb(){c.fillStyle=zRg(c,mz+2.4,0,0,3.4,['#fff',c1,'rgba(0,0,0,0)']);c.beginPath();c.arc(mz+2.4,0,3.4,0,7);c.fill();c.strokeStyle=c2;c.lineWidth=.4;c.beginPath();c.ellipse(mz+2.4,0,5.4,1.4,.4,0,7);c.stroke()},
eclipse(){c.fillStyle='#000';c.beginPath();c.arc(L*.35,-9.6,2.6,0,7);c.fill();c.strokeStyle=c1;c.lineWidth=.7;c.beginPath();c.arc(L*.35,-9.6,3,0,7);c.stroke()},
hole(){c.fillStyle=zRg(c,mz+2.6,0,0,4,['#000','#000',c1,'rgba(0,0,0,0)']);c.beginPath();c.arc(mz+2.6,0,4,0,7);c.fill();c.strokeStyle=c2;c.lineWidth=.4;c.beginPath();c.ellipse(mz+2.6,0,6,1.6,0,0,7);c.stroke()},
ice(){c.fillStyle='#d8f4ff';for(let i=0;i<5;i++){const x=-6+i*3;c.beginPath();c.moveTo(x,10.6);c.lineTo(x+.8,13.6+R()*1.6);c.lineTo(x+1.6,10.6);c.fill()}c.beginPath();c.moveTo(mz,-2.6);c.lineTo(mz+3,-4.4);c.lineTo(mz+1,-1.4);c.fill()},
stinger(){c.fillStyle='#111';c.beginPath();c.moveTo(mz,-1);c.lineTo(mz+7,0);c.lineTo(mz,1);c.fill();c.fillStyle='rgba(200,240,255,.5)';for(const s of[-1,1]){c.beginPath();c.ellipse(L*.25,s*7,4.4,1.6,s*.4,0,7);c.fill()}},
fan(){c.save();c.translate(mz+1.6,0);for(let j=0;j<5;j++){c.rotate(1.2566);c.beginPath();c.ellipse(0,1.8,.9,2,0,0,7);c.fill()}c.restore();c.fillStyle='#222';c.beginPath();c.arc(mz+1.6,0,.8,0,7);c.fill()},
scythe(){c.fillStyle='#c8ccd0';c.strokeStyle='#555';c.lineWidth=.3;c.beginPath();c.moveTo(L*.4,3.6);c.quadraticCurveTo(L*.9,4,L*1.1,9);c.quadraticCurveTo(L*.85,5.6,L*.42,5.4);c.closePath();c.fill();c.stroke()},
molten(){c.fillStyle=zRg(c,mz,0,0,3.6,['#fff6c0',c1,'rgba(0,0,0,0)']);c.beginPath();c.arc(mz,0,3.6,0,7);c.fill()},
prongs(){for(const s of[-1,1]){c.beginPath();c.moveTo(mz-2,s*1.6);c.lineTo(mz+4,s*3.6);c.lineTo(mz+4.6,s*2.6);c.lineTo(mz,s*1);c.fill()}c.strokeStyle=c2;c.lineWidth=.4;c.beginPath();c.moveTo(mz+4,-3.4);c.lineTo(mz+3,-1);c.lineTo(mz+4.6,1);c.lineTo(mz+4,3.4);c.stroke()},
crystal(){c.fillStyle=c2;c.beginPath();c.moveTo(mz,0);c.lineTo(mz+3,-3.4);c.lineTo(mz+6.4,0);c.lineTo(mz+3,3.4);c.closePath();c.fill();c.fillStyle=c1;c.beginPath();c.moveTo(mz+3,-3.4);c.lineTo(mz+6.4,0);c.lineTo(mz+3,0);c.fill()},
knuckle(){for(let i=0;i<4;i++){c.beginPath();c.arc(L*.47+i*2.2,3.6,.9,0,7);c.fill()}},
runering(){c.lineWidth=.5;c.beginPath();c.arc(mz+2.4,0,3.6,0,7);c.stroke();for(let j=0;j<6;j++){const a=j*1.047;c.fillRect(mz+2.4+Math.cos(a)*3.6-.4,Math.sin(a)*3.6-.4,.8,.8)}}};
try{(A[add]||(()=>0))()}catch(x){}c.restore()}
function papDeco(K0,L,t){const pp=PP[K0]||PP.pistol,c1=pp.c1,c2=pp.c2,pat=(UPT[K0]||['carbon'])[0],pu=.5+.5*Math.sin(t*5);g.save();g.globalCompositeOperation='lighter';
g.globalAlpha=.25+.35*pu;g.fillStyle=c1;g.fillRect(L*.05,-.5,L*.7,1);g.globalAlpha=1;
const sp=(n,f)=>{for(let i=0;i<n;i++)f(i)},fr=(x)=>x-Math.floor(x);
if(pat=='flames'||pat=='lava'){sp(4,i=>{const p=fr(t*1.3+i*.27);g.globalAlpha=1-p;g.fillStyle=i%2?c1:c2;g.beginPath();g.arc(L*(.3+i*.15),-3-p*7,.7+.4*(1-p),0,7);g.fill()})}
else if(pat=='lightning'){g.strokeStyle=c2;g.globalAlpha=.85;g.lineWidth=.5;g.beginPath();let x=L*.5,y=0;g.moveTo(x,y);for(let i=0;i<6;i++){x+=L*.09;y=Math.sin(t*40+i*2.7)*3;g.lineTo(x,y)}g.stroke()}
else if(pat=='galaxy'){sp(3,i=>{const a=t*2+i*2.09;g.globalAlpha=.9;g.fillStyle=c2;g.beginPath();g.arc(L+2.4+Math.cos(a)*5,Math.sin(a)*2,.6,0,7);g.fill()})}
else if(pat=='smoke'){sp(3,i=>{const p=fr(t*.6+i*.33);g.globalAlpha=.35*(1-p);g.fillStyle=c1;g.beginPath();g.arc(-6-p*10,(i-1)*3+Math.sin(t*2+i)*1.5,1.4+p*2,0,7);g.fill()})}
else if(pat=='drips'){sp(3,i=>{const p=fr(t*.9+i*.37);g.globalAlpha=1-p;g.fillStyle=c1;g.beginPath();g.arc(L*(.3+i*.18),3+p*7,.6,0,7);g.fill()})}
else if(pat=='frost'){sp(4,i=>{const p=fr(t*.5+i*.25);g.globalAlpha=.8*(1-p);g.fillStyle='#e8f8ff';g.fillRect(L*(.2+i*.2)+Math.sin(t+i)*2,-6+p*12,.6,.6)})}
else if(pat=='cyclone'){g.strokeStyle=c1;g.globalAlpha=.6;g.lineWidth=.5;g.beginPath();g.arc(L+1.6,0,3+pu,t*6,t*6+2.4);g.stroke()}
else if(pat=='gold'||pat=='engrave'||pat=='prism'){const p=fr(t*.45);g.globalAlpha=.6;g.fillStyle='#fff';g.fillRect(-10+p*(L+20),-5,1,10)}
else{g.globalAlpha=.3+.4*pu;g.fillStyle=c2;g.beginPath();g.arc(L+.6,0,1.4,0,7);g.fill()}
g.restore()}
function drawTr(t){const pp=t.pp,a=Math.max(0,t.t/t.t0),dx=t.x2-t.x1,dy=t.y2-t.y1,Ln=Math.hypot(dx,dy)||1,ux=dx/Ln,uy=dy/Ln,nx=-uy,ny=ux,W=pp.w||2,ln=(a1,b1,a2,b2)=>{g.beginPath();g.moveTo(a1,b1);g.lineTo(a2,b2);g.stroke()};
g.save();g.globalCompositeOperation='lighter';g.lineCap='round';g.lineJoin='round';g.strokeStyle=pp.c1;
if(pp.k=='beam'){g.globalAlpha=.3*a;g.lineWidth=W*4;ln(t.x1,t.y1,t.x2,t.y2);g.globalAlpha=.75*a;g.lineWidth=W*1.8;ln(t.x1,t.y1,t.x2,t.y2);g.globalAlpha=a;g.strokeStyle=pp.c2;g.lineWidth=W*.7;ln(t.x1,t.y1,t.x2,t.y2)}
else if(pp.k=='dash'){const f=1-a,hd=Math.min(Ln,20+f*Ln*1.2),tl=Math.max(0,hd-80);g.globalAlpha=.3*a;g.lineWidth=W;ln(t.x1,t.y1,t.x1+ux*hd,t.y1+uy*hd);g.globalAlpha=.9;g.lineWidth=W*2.6;ln(t.x1+ux*tl,t.y1+uy*tl,t.x1+ux*hd,t.y1+uy*hd);g.strokeStyle=pp.c2;g.lineWidth=W*1.1;ln(t.x1+ux*(hd-24),t.y1+uy*(hd-24),t.x1+ux*hd,t.y1+uy*hd)}
else if(pp.k=='zig'){const n=Math.max(2,Math.ceil(Ln/22)),fr=S.tm*45|0,pts=[[t.x1,t.y1]];for(let i=1;i<n;i++){const h=Math.sin(i*12.9898+t.id*78.233+fr*37.7)*43758.5453,o=((h-Math.floor(h))-.5)*16;pts.push([t.x1+ux*Ln*i/n+nx*o,t.y1+uy*Ln*i/n+ny*o])}pts.push([t.x2,t.y2]);
for(const[wd,al,col]of[[W*3.4,.28,pp.c1],[W*1.4,.85,pp.c1],[W*.6,1,pp.c2]]){g.globalAlpha=al*a;g.strokeStyle=col;g.lineWidth=wd;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()}}
else{const n=Math.max(2,Math.ceil(Ln/6));for(const[sg,col]of[[1,pp.c1],[-1,pp.c2]]){g.globalAlpha=.85*a;g.strokeStyle=col;g.lineWidth=W*.8;g.beginPath();for(let i=0;i<=n;i++){const f=i/n,o=Math.sin(f*Ln*.09+S.tm*30)*sg*Math.min(6,W*2.2)*Math.min(1,f*5);const X=t.x1+ux*Ln*f+nx*o,Y=t.y1+uy*Ln*f+ny*o;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()}g.globalAlpha=.25*a;g.strokeStyle=pp.c1;g.lineWidth=W*3;ln(t.x1,t.y1,t.x2,t.y2)}
g.restore()}
function drawGren(it){const x=it.x,y=it.y,t=S.tm;g.save();g.translate(x,y);g.fillStyle='rgba(0,0,0,.45)';g.fillRect(-27,-14,60,40);
g.fillStyle='#3b4226';g.fillRect(-30,-19,60,38);g.fillStyle='#4d5733';g.fillRect(-27,-16,54,32);g.strokeStyle='#1e2312';g.lineWidth=2;g.strokeRect(-30,-19,60,38);
g.fillStyle='#232814';g.fillRect(-27,-5,54,3);g.fillRect(-27,6,54,3);g.fillStyle='#1b1f10';g.fillRect(-24,-14,48,22);
for(let i=0;i<3;i++){const gx=-15+i*15,gy=-3;g.fillStyle='#3f5a2a';g.beginPath();g.ellipse(gx,gy+1,6,7.5,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.ellipse(gx-2,gy-1,2,3.5,0,0,7);g.fill();g.fillStyle='#2a3a1a';g.fillRect(gx-3,gy-9,6,4);g.fillStyle='#c9c9c9';g.fillRect(gx-1,gy-12,2,4);g.strokeStyle='#d8d8d8';g.lineWidth=1.2;g.beginPath();g.arc(gx+4,gy-10,2.6,0,7);g.stroke()}
g.fillStyle='#cdbb66';g.fillRect(-14,9,28,8);g.fillStyle='#222';g.font='bold 7px system-ui';g.textAlign='center';g.fillText('FRAG',0,15.5);
g.fillStyle=prcol(it.c);g.font='bold 8px system-ui';g.fillText('$'+it.c,0,29);
if(Math.hypot(S.p.x-x,S.p.y-y)<90){g.strokeStyle='rgba(255,220,120,'+(.45+.3*Math.sin(t*5))+')';g.lineWidth=2;g.strokeRect(-33,-22,66,44)}g.restore()}
function mach3d(it,kind){if(!SET.d3)return 0;const F={perk:[31,25,16],pap:[38,27,18],box:[32,15,10,5],power:[16,21,14],gren:[30,19,8]}[kind];if(!F)return 0;const[hw,hh,H,oy=0]=F,a=it.x-hw,b=it.y+oy-hh,w=hw*2,h=hh*2,sx=-.3*H,sy=-H,pw=S.pw?1:0,t=S.tm;
const base=kind=='box'?'#3a2a1c':kind=='gren'?'#2f3520':kind=='power'?'#2e3236':'#1b1e22',bL=mixc(base,'#fff',.1),bD=mixc(base,'#000',.45);
g.fillStyle='rgba(0,0,0,.38)';g.beginPath();g.ellipse(it.x+3,it.y+oy+hh*.3,hw*1.18,hh*1.02,0,0,7);g.fill();
const fy0=b+h+sy,fy1=b+h;g.fillStyle=gLin(0,fy0,0,fy1,[bL,base,bD]);g.beginPath();g.moveTo(a,fy1);g.lineTo(a+w,fy1);g.lineTo(a+w+sx,fy0);g.lineTo(a+sx,fy0);g.closePath();g.fill();
g.fillStyle=mixc(base,'#000',.55);g.beginPath();g.moveTo(a+w,b);g.lineTo(a+w,fy1);g.lineTo(a+w+sx,fy0);g.lineTo(a+w+sx,b+sy);g.closePath();g.fill();
g.save();g.beginPath();g.moveTo(a,fy1);g.lineTo(a+w,fy1);g.lineTo(a+w+sx,fy0);g.lineTo(a+sx,fy0);g.closePath();g.clip();
if(kind=='perk'||kind=='pap'){const c=it.col||'#888',n=parseInt(c.slice(1),16),rgb=(n>>16)+','+(n>>8&255)+','+(n&255);g.fillStyle='rgba(0,0,0,.5)';for(let x=a+8;x<a+w-10;x+=4)g.fillRect(x+sx*.5,fy0+H*.25,2,H*.35);g.fillStyle='rgba('+rgb+','+(pw?.55+.25*Math.sin(t*3+it.x):.12)+')';g.fillRect(a+sx,fy0+H*.72,w,1.6);g.fillStyle='rgba(0,0,0,.6)';g.fillRect(a+sx,fy1-2.4,w,2.4)}
else if(kind=='box'){g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=.8;for(let x=a+8;x<a+w;x+=8){g.beginPath();g.moveTo(x,fy1);g.lineTo(x+sx,fy0);g.stroke()}g.fillStyle='#8a6a2a';g.fillRect(a+sx,fy0,6,H);g.fillRect(a+w-6+sx*.5,fy0,6,H)}
else if(kind=='power'){g.save();g.translate(a+sx,fy0);for(let i=-2;i<12;i++){g.fillStyle=i%2?'#111':'#e0b020';g.beginPath();g.moveTo(i*6,H);g.lineTo(i*6+6,H);g.lineTo(i*6+6+H*.6,0);g.lineTo(i*6+H*.6,0);g.closePath();g.fill()}g.restore();g.fillStyle='rgba(0,0,0,.35)';g.fillRect(a+sx,fy0,w,H)}
else if(kind=='gren'){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(a+sx,fy0+H*.4,w,1);g.fillStyle='rgba(230,220,150,.5)';g.font='bold 5px monospace';g.textAlign='center';g.fillText('GRENADES',it.x+sx*.5,fy0+H*.8);g.textAlign='left'}
g.restore();
g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=.8;g.beginPath();g.moveTo(a+sx,fy0);g.lineTo(a+w+sx,fy0);g.stroke();g.strokeStyle='rgba(0,0,0,.6)';g.beginPath();g.moveTo(a,fy1);g.lineTo(a+w,fy1);g.lineTo(a+w,b);g.stroke();
g.save();g.translate(sx,sy);return 1}
function perkArt(it,K,x,y,c,fl,t,own,pw,hx){const hw=31,hh=25,L=x-hw,T=y-hh,R=x+hw,B=y+hh,on=pw?1:0,gl=a=>hx(c,Math.max(0,Math.min(1,a))),
rr=(a,b,w,h,r)=>{g.beginPath();g.moveTo(a+r,b);g.lineTo(a+w-r,b);g.quadraticCurveTo(a+w,b,a+w,b+r);g.lineTo(a+w,b+h-r);g.quadraticCurveTo(a+w,b+h,a+w-r,b+h);g.lineTo(a+r,b+h);g.quadraticCurveTo(a,b+h,a,b+h-r);g.lineTo(a,b+r);g.quadraticCurveTo(a,b,a+r,b);g.closePath()},
lin=(y0,y1,cs)=>gLin(0,y0,0,y1,cs),
rad=(cx,cy,r,cs)=>gRad(cx,cy,0,r,cs),
riv=(px,py)=>{g.fillStyle='#9aa0a8';g.beginPath();g.arc(px,py,1.3,0,7);g.fill();g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.arc(px+.4,py+.4,.7,0,7);g.fill()},
glowOn=(col,b)=>{g.shadowColor=col;g.shadowBlur=on?b:0},glowOff=()=>{g.shadowBlur=0},
plaque=(txt,col,bg)=>{g.font='bold 6px system-ui';const pw2=Math.max(36,g.measureText(txt).width+8);g.fillStyle=bg;rr(x-pw2/2,T+1.5,pw2,8,2.5);g.fill();g.strokeStyle=col;g.lineWidth=.8;g.stroke();g.fillStyle=col;g.textAlign='center';g.fillText(txt,x,T+7.6)},
tray=(col)=>{g.fillStyle='#050505';rr(x-11,B-9,22,7,2);g.fill();g.fillStyle=hx(col,.25+.35*fl);g.fillRect(x-9,B-7.5,18,1.2);g.fillStyle=col;g.globalAlpha=.85;rr(x-2.2,B-8.2,4.4,5.8,1.4);g.fill();g.globalAlpha=1;g.fillStyle='rgba(255,255,255,.55)';g.fillRect(x-1.2,B-7.5,.9,3.6)};
g.save();g.fillStyle='rgba(0,0,0,.45)';rr(L+3,T+6,hw*2,hh*2,6);g.fill();g.lineJoin='round';
if(K=='iron'){
 /* IRONBLOOD: armoured vault with a blood reactor */
 g.fillStyle=lin(T,B,['#5a5f68','#2b2e34','#17191d']);g.beginPath();g.moveTo(L+8,T);g.lineTo(R-8,T);g.lineTo(R,T+8);g.lineTo(R,B);g.lineTo(L,B);g.lineTo(L,T+8);g.closePath();g.fill();g.strokeStyle=gl(.5+.4*fl);g.lineWidth=1.4;g.stroke();
 for(const s of[-1,1]){const ex=s<0?L:R;g.fillStyle=lin(T,B,['#a52a26','#6a1210','#3a0806']);g.beginPath();g.moveTo(ex,T+10);g.lineTo(ex-s*10,T+6);g.lineTo(ex-s*10,B-4);g.lineTo(ex,B);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=.8;g.stroke();for(const yy of[T+12,T+24,T+36])riv(ex-s*5,yy);
  g.fillStyle='#8a9099';g.beginPath();g.moveTo(ex-s*2,T+8);g.lineTo(ex+s*4,T-2);g.lineTo(ex-s*6,T+5);g.closePath();g.fill()}
 g.fillStyle='#14161a';g.beginPath();g.arc(x,y+1,14.5,0,7);g.fill();g.strokeStyle='#8a9099';g.lineWidth=2.2;g.stroke();for(let i=0;i<8;i++){const a=i/8*6.283;riv(x+Math.cos(a)*14.5,y+1+Math.sin(a)*14.5)}
 g.save();g.beginPath();g.arc(x,y+1,12.5,0,7);g.clip();g.fillStyle='#0c0204';g.fillRect(x-13,y-12,26,26);const lv=y+1-2-3*on+Math.sin(t*2)*1;g.fillStyle=on?rad(x,y+6,16,['#ff3a2a','#a00c0c','#4a0204']):'#2a0606';g.beginPath();g.moveTo(x-13,lv);for(let i=0;i<=26;i+=2)g.lineTo(x-13+i,lv+Math.sin(t*4+i*.5)*1.4);g.lineTo(x+13,y+14);g.lineTo(x-13,y+14);g.closePath();g.fill();
  if(on)for(let i=0;i<6;i++){const by=y+12-((t*12+i*5)%15),bx=x+Math.sin(i*2.4+t)*7;g.fillStyle='rgba(255,170,160,.6)';g.beginPath();g.arc(bx,by,.9+i%2*.5,0,7);g.fill()}
  const pu=on?1+.14*Math.max(0,Math.sin(t*6)):1;g.save();g.translate(x,y-1);g.scale(pu,pu);g.fillStyle=on?'rgba(255,235,230,.9)':'#5a3a3a';g.beginPath();g.moveTo(0,6);g.bezierCurveTo(-10,-1,-6,-9,0,-3.5);g.bezierCurveTo(6,-9,10,-1,0,6);g.fill();g.restore();
  g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(x-5,y-5,4,7,-.6,0,7);g.fill();g.restore();
 if(on&&((t*.7+x*.01)%1)<.35){for(let i=0;i<4;i++){const pr=((t*.7+x*.01)%1)/.35,sy=T-2-pr*10-i*2;g.fillStyle='rgba(220,220,225,'+(.35*(1-pr))+')';g.beginPath();g.arc(x+(i-1.5)*6+Math.sin(i+t*3)*2,sy,2+pr*3,0,7);g.fill()}}
 for(let i=-3;i<3;i++){g.fillStyle=i%2?'#111':'#d8a020';g.beginPath();g.moveTo(x+i*7,B-2);g.lineTo(x+i*7+7,B-2);g.lineTo(x+i*7+10,B-8);g.lineTo(x+i*7+3,B-8);g.closePath();g.fill()}
 plaque('IRONBLOOD','#ff8a7a','#2a0808');tray('#e02a2a');
}else if(K=='q'){
 /* QUICKHANDS: sleek speed machine with a spinning cylinder */
 g.fillStyle=lin(T,B,['#2e6a5c','#123a31','#071a15']);rr(L,T,hw*2,hh*2,12);g.fill();g.strokeStyle='#c9d6d2';g.lineWidth=1.6;g.stroke();g.strokeStyle=gl(.4+.5*fl);g.lineWidth=1;rr(L+2.5,T+2.5,hw*2-5,hh*2-5,10);g.stroke();
 for(const s of[-1,1]){for(let i=0;i<3;i++){const ph=((t*2.4+i/3)%1),a=on?(1-ph):.15,cx0=x+s*(18+ph*6);g.strokeStyle='rgba(120,255,200,'+a*.9+')';g.lineWidth=2;g.beginPath();g.moveTo(cx0-s*3,y-6);g.lineTo(cx0+s*1,y);g.lineTo(cx0-s*3,y+6);g.stroke()}}
 g.save();g.translate(x,y+1);g.fillStyle='#0a1210';g.beginPath();g.arc(0,0,13.5,0,7);g.fill();g.strokeStyle='#c9d6d2';g.lineWidth=1.4;g.stroke();
  if(on){for(let k=0;k<3;k++){g.strokeStyle='rgba(120,255,200,'+(.35-k*.1)+')';g.lineWidth=2.4;g.beginPath();g.arc(0,0,11.5,-t*14-k*.5,-t*14-k*.5+1.4);g.stroke()}}
  g.rotate(on?t*9:0);g.fillStyle=lin(-10,10,['#e8eef0','#8a979c','#4a5458']);g.beginPath();g.arc(0,0,9.5,0,7);g.fill();for(let i=0;i<6;i++){const a=i/6*6.283;g.fillStyle='#0a0f0e';g.beginPath();g.arc(Math.cos(a)*5.6,Math.sin(a)*5.6,2.5,0,7);g.fill();g.fillStyle=on?'#ffd860':'#6a5a30';g.beginPath();g.arc(Math.cos(a)*5.6,Math.sin(a)*5.6,1.5,0,7);g.fill()}g.fillStyle='#2a3034';g.beginPath();g.arc(0,0,2,0,7);g.fill();g.restore();
 g.save();g.translate(L+9,T+13);g.fillStyle='#e8eef0';g.beginPath();g.arc(0,0,5,0,7);g.fill();g.fillStyle='#0a1210';g.beginPath();g.arc(0,0,4,0,7);g.fill();g.rotate(on?t*12:0);g.strokeStyle='#ff5a40';g.lineWidth=1;g.beginPath();g.moveTo(0,0);g.lineTo(0,-3.5);g.stroke();g.restore();g.fillStyle='#c9d6d2';g.fillRect(L+8,T+6.5,2,2);
 g.fillStyle=on?'#ffe070':'#6a5a30';g.beginPath();g.moveTo(R-8,T+8);g.lineTo(R-13,T+15);g.lineTo(R-10,T+15);g.lineTo(R-12,T+21);g.lineTo(R-6,T+13);g.lineTo(R-9,T+13);g.closePath();g.fill();
 plaque('QUICKHANDS','#9affd8','#06201a');tray('#30e0a0');
}else if(K=='dt'){
 /* DOUBLETAP: brass twin-barrel ammo works */
 g.fillStyle=lin(T,B,['#6a4a1a','#3a2808','#1a1204']);rr(L,T,hw*2,hh*2,4);g.fill();g.strokeStyle='#e0b050';g.lineWidth=1.6;g.stroke();
 for(const s of[-1,1]){g.fillStyle=lin(T,B,['#f0d070','#a07a20','#6a4a10']);rr(x+s*14-3.5,T-13,7,16,2);g.fill();g.fillStyle='#1a1204';g.beginPath();g.arc(x+s*14,T-13,2.4,0,7);g.fill();g.fillStyle='#3a2808';for(let k=0;k<3;k++)g.fillRect(x+s*14-3.5,T-9+k*4,7,1)
  const fire=on&&(((t*9)|0)%2==(s<0?0:1));if(fire){g.fillStyle='rgba(255,240,160,.95)';g.beginPath();g.moveTo(x+s*14-3,T-14);g.lineTo(x+s*14,T-24-Math.random()*4);g.lineTo(x+s*14+3,T-14);g.closePath();g.fill();g.fillStyle='rgba(255,180,60,.6)';g.beginPath();g.arc(x+s*14,T-16,4,0,7);g.fill()}}
 g.fillStyle='#120c04';g.fillRect(L+3,y+6,hw*2-6,9);g.save();g.beginPath();g.rect(L+3,y+6,hw*2-6,9);g.clip();const off=on?(t*30)%6:0;for(let bx=L-6+off;bx<R+6;bx+=6){g.fillStyle='#c8a040';g.fillRect(bx,y+7.5,3.4,6);g.fillStyle='#e8c870';g.beginPath();g.moveTo(bx,y+7.5);g.quadraticCurveTo(bx+1.7,y+4.5,bx+3.4,y+7.5);g.fill();g.fillStyle='#6a5020';g.fillRect(bx-.8,y+10,1,1.5)}g.restore();
 g.fillStyle=rad(x,y-5,12,on?['#fff2b0','#e0a020','#5a3a08']:['#8a7a50','#4a3a18','#2a1e08']);g.beginPath();g.arc(x,y-5,10,0,7);g.fill();g.strokeStyle='#f0d070';g.lineWidth=1.4;g.stroke();for(let i=0;i<12;i++){const a=i/12*6.283;g.fillStyle='#f0d070';g.fillRect(x+Math.cos(a)*11.5-.8,y-5+Math.sin(a)*11.5-.8,1.6,1.6)}
 g.fillStyle='#2a1a04';g.font='900 10px system-ui';g.textAlign='center';g.fillText('x2',x,y-1.5);
 for(const s of[-1,1]){g.fillStyle='#a07a20';g.fillRect(x+s*(hw-5)-1.5,T+10,3,hh*2-14);for(let k=0;k<3;k++){g.fillStyle='#e0b050';g.fillRect(x+s*(hw-5)-2.5,T+12+k*11,5,2)}}
 plaque('DOUBLETAP','#ffe08a','#2a1a04');tray('#f0b030');
}else if(K=='mule'){
 /* PACKRAT: armoury locker with a three-gun rack */
 g.fillStyle=lin(T,B,['#3e4270','#22254a','#101228']);g.beginPath();g.moveTo(L,B);g.lineTo(L,T+10);g.quadraticCurveTo(x,T-12,R,T+10);g.lineTo(R,B);g.closePath();g.fill();g.strokeStyle='#b8bcff';g.lineWidth=1.6;g.stroke();
 for(const s of[-1,1]){g.fillStyle='#5a4a30';g.fillRect(x+s*(hw-6)-2.5,T+8,5,hh*2-10);g.fillStyle='#c8b080';g.fillRect(x+s*(hw-6)-3.5,y+4,7,4);g.fillStyle='#3a2e1c';g.fillRect(x+s*(hw-6)-1.5,y+5,3,2)}
 const lit=on?((t*2.2)|0)%3:-1;for(let i=0;i<3;i++){const sx0=x-15+i*10;g.fillStyle='#07081a';rr(sx0-4,T+9,8,27,2);g.fill();g.strokeStyle=i==lit?'#ffffff':gl(.35+.4*fl);g.lineWidth=1;g.stroke();g.save();g.translate(sx0,T+22);g.rotate(-Math.PI/2);g.fillStyle=i==lit?'#e8eaff':'#5a5e9a';g.fillRect(-10,-1.6,15,3.2);g.fillRect(-3,1.6,4,3.4);g.fillRect(3,-2.6,3,1.2);g.restore();if(i==2){g.fillStyle=on?'#ffe070':'#6a6040';g.font='bold 7px system-ui';g.textAlign='center';g.fillText('+1',sx0,T+33)}}
 for(const s of[-1,1]){g.fillStyle='#8a8ed8';g.beginPath();g.arc(x+s*16,T-1,4.2,0,7);g.fill();g.fillStyle='#ffb0c0';g.beginPath();g.arc(x+s*16,T-1,2.2,0,7);g.fill()}
 plaque('PACKRAT','#d0d4ff','#12143a');tray('#8a90ff');
}else if(K=='ph'){
 /* PHOENIX: obsidian shrine with burning wings and an ember egg */
 for(const s of[-1,1]){const fl2=on?Math.sin(t*3)*3:0;g.fillStyle=on?lin(T-8,B,['#ffd060','#ff7020','#a02008']):'#4a2010';g.beginPath();g.moveTo(x+s*10,y);for(let i=0;i<5;i++){const a=-.9+i*.38,len=24+i*2;g.lineTo(x+s*(14+Math.cos(a)*len),y-6+Math.sin(a)*len-fl2*(1-i/5));g.lineTo(x+s*(14+Math.cos(a+.19)*(len-8)),y-6+Math.sin(a+.19)*(len-8))}g.lineTo(x+s*12,y+10);g.closePath();g.globalAlpha=.92;g.fill();g.globalAlpha=1}
 g.fillStyle=lin(T,B,['#3a1a14','#1a0a08','#0a0404']);g.beginPath();g.moveTo(L+6,B);g.lineTo(L+2,T+12);g.lineTo(x-10,T+4);g.lineTo(x,T-6);g.lineTo(x+10,T+4);g.lineTo(R-2,T+12);g.lineTo(R-6,B);g.closePath();g.fill();g.strokeStyle='#e8b050';g.lineWidth=1.4;g.stroke();
 g.strokeStyle='rgba(232,176,80,.6)';g.lineWidth=.8;g.beginPath();g.moveTo(x-16,B-4);g.quadraticCurveTo(x-20,y,x-8,y-12);g.moveTo(x+16,B-4);g.quadraticCurveTo(x+20,y,x+8,y-12);g.stroke();
 const eg=on?1+.06*Math.sin(t*5):1;g.save();g.translate(x,y+2);g.scale(eg,eg);if(on){g.fillStyle=rad(0,0,18,['rgba(255,200,80,.55)','rgba(255,90,20,0)']);g.beginPath();g.arc(0,0,18,0,7);g.fill()}g.fillStyle=on?rad(0,-2,12,['#fff4c0','#ffb030','#d04010','#5a1004']):'#3a1a10';g.beginPath();g.ellipse(0,0,8,11,0,0,7);g.fill();if(on){g.strokeStyle='rgba(255,255,200,.7)';g.lineWidth=1;g.beginPath();for(let i=0;i<3;i++){const a=t*4+i*2.09;g.moveTo(Math.cos(a)*3,Math.sin(a)*4);g.quadraticCurveTo(Math.cos(a+1)*7,Math.sin(a+1)*9,Math.cos(a+2)*3,Math.sin(a+2)*5)}g.stroke()}g.restore();
 for(let i=0;i<3;i++){const f=on?Math.sin(t*11+i*2)*2:0;g.fillStyle=on?['#ff4a10','#ff9a20','#ffe070'][i]:'#4a2010';g.beginPath();g.moveTo(x-6+i*2,T-2);g.quadraticCurveTo(x-4+i*2,T-12-f,x,T-16-f-i*2);g.quadraticCurveTo(x+4-i*2,T-12-f,x+6-i*2,T-2);g.closePath();g.fill()}
 if(on)for(let i=0;i<7;i++){const p=((t*.8+i/7)%1),ex=x+Math.sin(i*2.3+t*.7)*20,ey=y+8-p*44;g.fillStyle='rgba(255,'+(150+i*12)+',50,'+(1-p)*.9+')';g.fillRect(ex,ey,1.8,1.8)}
 plaque('PHOENIX','#ffd080','#2a0c04');tray('#ff7a20');
}else if(K=='st'){
 /* STAMINA RUSH: energy drink cooler with a turbine and racing stripes */
 g.fillStyle=lin(T,B,['#3a3208','#1a1604','#0a0802']);rr(L,T,hw*2,hh*2,7);g.fill();g.strokeStyle='#f0d020';g.lineWidth=1.6;g.stroke();
 g.save();rr(L,T,hw*2,hh*2,7);g.clip();for(let i=-4;i<8;i++){g.fillStyle=i%2?'rgba(240,208,32,.16)':'rgba(0,0,0,.2)';g.beginPath();g.moveTo(L+i*12,B);g.lineTo(L+i*12+12,B);g.lineTo(L+i*12+30,T);g.lineTo(L+i*12+18,T);g.closePath();g.fill()}g.restore();
 g.fillStyle='#0a0a06';rr(x-10,T+10,20,30,5);g.fill();g.strokeStyle='#c8c8c0';g.lineWidth=1;g.stroke();g.save();rr(x-9,T+11,18,28,4);g.clip();const lv2=T+16+Math.sin(t*3)*1.5;g.fillStyle=on?lin(lv2,B,['#fff27a','#f0c020','#a07a08']):'#4a4010';g.fillRect(x-9,lv2,18,40);if(on)for(let i=0;i<5;i++){const by=T+38-((t*14+i*6)%24);g.fillStyle='rgba(255,255,220,.7)';g.beginPath();g.arc(x-5+((i*7)%10),by,1,0,7);g.fill()}g.restore();
 g.fillStyle=on?'#1a1604':'#3a3210';g.beginPath();g.moveTo(x+2,T+15);g.lineTo(x-4,T+26);g.lineTo(x,T+26);g.lineTo(x-2,T+35);g.lineTo(x+5,T+23);g.lineTo(x+1,T+23);g.closePath();g.fill();
 for(const s of[-1,1]){g.save();g.translate(x+s*21,y+2);g.fillStyle='#14120a';g.beginPath();g.arc(0,0,7.5,0,7);g.fill();g.strokeStyle='#c8c8c0';g.lineWidth=1;g.stroke();g.rotate(on?t*(s>0?14:-14):0);g.fillStyle=on?'#f0d020':'#6a5a20';for(let i=0;i<5;i++){g.rotate(1.2566);g.beginPath();g.moveTo(0,0);g.lineTo(5.5,-1.6);g.lineTo(5.5,1.6);g.closePath();g.fill()}g.fillStyle='#c8c8c0';g.beginPath();g.arc(0,0,1.4,0,7);g.fill();g.restore()}
 if(on)for(let i=0;i<3;i++){const ph=((t*2+i/3)%1);g.strokeStyle='rgba(255,230,80,'+(1-ph)*.8+')';g.lineWidth=1.4;g.beginPath();g.moveTo(L-2-ph*8,y-6+i*6);g.lineTo(L-8-ph*8,y-6+i*6);g.stroke();g.beginPath();g.moveTo(R+2+ph*8,y-6+i*6);g.lineTo(R+8+ph*8,y-6+i*6);g.stroke()}
 plaque('STAMINA RUSH','#ffe860','#1a1604');tray('#f0d020');
}else if(K=='ds'){
 /* DEADEYE: sniper scope cabinet with a turning reticle and laser */
 g.fillStyle=lin(T,B,['#3a1426','#1c0a12','#0a0406']);rr(L,T,hw*2,hh*2,5);g.fill();g.strokeStyle='#ff5a9a';g.lineWidth=1.5;g.stroke();
 for(const s of[-1,1]){g.fillStyle='#24101a';g.beginPath();g.arc(x+s*22,y-6,5,0,7);g.fill();g.strokeStyle='#ff5a9a';g.lineWidth=.8;for(const rr2 of[4,2.4]){g.beginPath();g.arc(x+s*22,y-6,rr2,0,7);g.stroke()}g.fillStyle='#ff5a9a';g.beginPath();g.arc(x+s*22,y-6,.9,0,7);g.fill()}
 g.fillStyle='#0a0a0c';g.beginPath();g.arc(x,y+1,15,0,7);g.fill();g.strokeStyle='#8a8e96';g.lineWidth=3;g.stroke();g.strokeStyle='#2a2c30';g.lineWidth=1;g.beginPath();g.arc(x,y+1,17,0,7);g.stroke();
 g.save();g.beginPath();g.arc(x,y+1,13.5,0,7);g.clip();g.fillStyle=rad(x-4,y-3,16,on?['#4a1a3a','#1a0a1a','#050205']:['#2a1a22','#0a0608']);g.fillRect(x-15,y-14,30,30);g.translate(x,y+1);g.rotate(on?Math.sin(t*.8)*.6:0);g.strokeStyle=on?'rgba(255,90,150,.95)':'#5a3040';g.lineWidth=1;g.beginPath();g.moveTo(-13,0);g.lineTo(-3,0);g.moveTo(3,0);g.lineTo(13,0);g.moveTo(0,-13);g.lineTo(0,-3);g.moveTo(0,3);g.lineTo(0,13);g.stroke();g.beginPath();g.arc(0,0,6,0,7);g.stroke();for(let i=-2;i<=2;i++){if(!i)continue;g.fillRect(i*2.5-.3,4,.6,1.4)}g.fillStyle=on?'#ff3a7a':'#5a2a3a';g.beginPath();g.arc(0,0,1.4,0,7);g.fill();g.restore();
 g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.ellipse(x-5,y-4,4,6,-.6,0,7);g.fill();
 if(on){const la=Math.sin(t*1.7)*.5;g.strokeStyle='rgba(255,40,90,.55)';g.lineWidth=1;g.beginPath();g.moveTo(x,B-4);g.lineTo(x+Math.sin(la)*30,B+18);g.stroke();g.fillStyle='rgba(255,60,110,.9)';g.beginPath();g.arc(x+Math.sin(la)*30,B+18,1.8,0,7);g.fill()}
 plaque('DEADEYE','#ff8ab8','#2a0818');tray('#ff4a8a');
}else if(K=='sr'){
 /* SHOCK RELOAD: twin tesla coils over a charged magazine */
 g.fillStyle=lin(T,B,['#16305a','#0a1830','#040a18']);rr(L,T,hw*2,hh*2,6);g.fill();g.strokeStyle='#5ab8ff';g.lineWidth=1.5;g.stroke();
 for(const s of[-1,1]){const cx2=x+s*19;g.fillStyle='#2a2e36';g.fillRect(cx2-3,T-6,6,20);for(let i=0;i<5;i++){g.fillStyle=i%2?'#b87a3a':'#d89a5a';g.fillRect(cx2-4,T-4+i*3.4,8,2.2)}g.fillStyle=rad(cx2,T-9,6,on?['#ffffff','#9ad8ff','#2a6ab0']:['#8a9aaa','#3a4a5a','#1a2430']);g.beginPath();g.arc(cx2,T-9,5,0,7);g.fill()}
 if(on&&((t*12)|0)%3!=0){for(let k=0;k<2;k++){g.strokeStyle=k?'rgba(140,210,255,.5)':'rgba(240,250,255,.95)';g.lineWidth=k?3:1.2;g.beginPath();g.moveTo(x-19,T-9);for(let i=1;i<8;i++)g.lineTo(x-19+i*38/8,T-9+(Math.random()-.5)*9);g.lineTo(x+19,T-9);g.stroke()}}
 g.fillStyle='#0a1222';rr(x-9,T+11,18,28,3);g.fill();g.strokeStyle='#5ab8ff';g.lineWidth=1;g.stroke();for(let i=0;i<5;i++){const lit=on&&i<1+((t*3)|0)%5;g.fillStyle=lit?'#9ad8ff':'#1a2a44';g.fillRect(x-6,T+33-i*5,12,3.4);if(lit){g.fillStyle='#e8c050';g.fillRect(x-6,T+33-i*5,2.4,3.4)}}
 if(on)for(let i=0;i<5;i++){const a2=t*5+i*1.25;g.fillStyle='rgba(180,230,255,.85)';g.fillRect(x+Math.cos(a2)*14,y+4+Math.sin(a2)*12,1.4,1.4)}
 plaque('SHOCK RELOAD','#a8dcff','#061428');tray('#5ab8ff');
}
glowOff();
if(own){g.fillStyle='rgba(10,40,20,.9)';rr(x+hw-17,B-6,16,9,3);g.fill();g.strokeStyle='#4f8';g.lineWidth=1;g.stroke();g.strokeStyle='#6fff9a';g.lineWidth=1.6;g.beginPath();g.moveTo(x+hw-13,B-1.5);g.lineTo(x+hw-10.5,B+1);g.lineTo(x+hw-5,B-4);g.stroke()}
if(!pw){g.fillStyle='rgba(0,0,0,.35)';rr(L,T-4,hw*2,hh*2+4,6);g.fill();g.fillStyle='rgba(255,200,80,'+(.5+.3*Math.sin(t*4))+')';g.font='bold 6px system-ui';g.textAlign='center';g.fillText('NO POWER',x,B-12)}
g.restore()}
