/* ===== extra sound layer ===== */

function voice(f0,dur,vow,v,o){if(!AC)return;o=o||{};const n=AC.currentTime+(o.at||0),VW={a:[730,1090,2440],o:[570,840,2410],u:[300,870,2240],e:[530,1840,2480],i:[270,2290,3010]},F=VW[vow]||VW.a,
os=AC.createOscillator(),os2=AC.createOscillator(),mix=AC.createGain(),out=AC.createGain(),en=AC.createGain(),gl=o.gl||.7;
os.type=os2.type='sawtooth';mix.gain.value=.5;
os.frequency.setValueAtTime(f0,n);os.frequency.exponentialRampToValueAtTime(Math.max(30,f0*gl),n+dur);os2.frequency.setValueAtTime(f0*1.012,n);os2.frequency.exponentialRampToValueAtTime(Math.max(30,f0*gl*1.012),n+dur);
const lf=AC.createOscillator(),lg=AC.createGain();lf.frequency.value=o.vr||5.5;lg.gain.value=f0*(o.vd==null?.025:o.vd);lf.connect(lg);lg.connect(os.frequency);lg.connect(os2.frequency);lf.start(n);lf.stop(n+dur+.05);
os.connect(mix);os2.connect(mix);
if(o.rough){const nb=nbuf();if(nb){const ns=AC.createBufferSource(),ng=AC.createGain();ns.buffer=nb;ns.loop=true;ng.gain.value=o.rough*1.4;ns.connect(ng);ng.connect(mix);ns.start(n,Math.random()*.4);ns.stop(n+dur+.05)}}
if(o.jit){const l2=AC.createOscillator(),g2=AC.createGain();l2.type='triangle';l2.frequency.value=9+Math.random()*9;g2.gain.value=f0*o.jit;l2.connect(g2);g2.connect(os.frequency);g2.connect(os2.frequency);l2.start(n);l2.stop(n+dur+.05)}
const F2=o.vow2?VW[o.vow2]:null;
F.forEach((fr,i)=>{const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.setValueAtTime(fr*(o.fs||1),n);if(F2)bp.frequency.linearRampToValueAtTime(F2[i]*(o.fs||1),n+dur*.85);bp.Q.value=[6,8,9][i];const gg=AC.createGain();gg.gain.value=[1.6,1.1,.6][i];mix.connect(bp);bp.connect(gg);gg.connect(out)});
out.gain.value=o.gr?.65:1;if(o.gr){const am=AC.createOscillator(),ag=AC.createGain();am.type='square';am.frequency.value=o.gr;ag.gain.value=.35;am.connect(ag);ag.connect(out.gain);am.start(n);am.stop(n+dur+.05)}
const a=o.a||.05;en.gain.setValueAtTime(.0001,n);en.gain.linearRampToValueAtTime(Math.max(.001,v*VOL*SFV),n+Math.min(a,dur*.5));en.gain.exponentialRampToValueAtTime(.0001,n+dur);out.connect(en);outTo(en,o.rv==null?.3:o.rv,o.pan);os.start(n);os2.start(n);os.stop(n+dur+.05);os2.stop(n+dur+.05)}
let SLH=0,SLG=0,SLE=0,SLZ=0;
const pn=(z)=>{try{return S&&S.p&&z?Math.max(-.9,Math.min(.9,(z.x-S.p.x)/420)):0}catch(e){return 0}},rr=(a,b)=>a+Math.random()*(b-a);
Object.assign(SN,{
board:w=>{const t=performance.now();if(t-SLB<140)return;SLB=t;const pa=pn(w);nz(.16,900,140,.38,'lowpass',{rv:.18,pan:pa});tone(rr(70,95),.18,'sine',.32,.5,{pan:pa})},
slash:()=>{nz(.24,520,2900,.5,'bandpass',{q:1.1,rv:.08,a:.05});nz(.16,2600,5200,.16,'bandpass',{q:2.2,rv:.05,a:.04,at:.03});tone(3150,.14,'sine',.035,.92,{at:.05,rv:.12,a:.01})},
hit:z=>{const t=performance.now();if(t-SLH<35)return;SLH=t;const pa=pn(z);nz(.05,2000,260,.7,'bandpass',{q:1.1,rv:.1,pan:pa});nz(.022,4500,1500,.3,'bandpass',{rv:.05,pan:pa});tone(rr(105,150),.1,'sine',.55,.45,{rv:.05,pan:pa})},
kill:q=>{{const t=performance.now();if(t-SLK<45)return;SLK=t}const pa=pn(q),big=q&&(q.t=='boss'?2:q.t=='brute'?1:0),f=rr(105,150)*(big==2?.5:big==1?.72:1);
nz(.14,1500,200,.55,'bandpass',{q:2.2,rv:.12,pan:pa});nz(.22,600,80,.55,'lowpass',{rv:.2,pan:pa,at:.02});
voice(f,.5,'a',.5,{vow2:'u',gl:.4,gr:rr(20,30),vd:.04,jit:.05,rough:.55,a:.03,rv:.25,pan:pa});voice(f*.5,.4,'o',.24,{gl:.5,rough:.3,rv:.2,pan:pa,at:.03});for(let k=0;k<3;k++)nz(.06,800+Math.random()*500,250,.09,'bandpass',{rv:.15,q:5,pan:pa,at:.2+k*.09});
tone(55,.3,'sine',.6,.5,{at:.2,rv:.1,pan:pa});nz(.1,800,100,.35,'lowpass',{at:.22,rv:.1,pan:pa});
if(big==2){voice(52,1.1,'a',.75,{gl:.6,gr:14,vd:.05,rv:.5,a:.1,fs:.85});tone(38,1.6,'sawtooth',.35,.5,{lp:260,rv:.6,a:.1});nz(1.2,1800,60,.5,'lowpass',{rv:.6});tone(70,1,'sine',.6,.3,{at:.1,rv:.5})}},
groan:a=>{a=a||{};const pa=a.pan||0,v=a.v==null?.5:a.v,f=a.f||rr(62,98),d=rr(.6,1.05),mv=[['o','a'],['u','a'],['o','u'],['a','o']][Math.random()*4|0];
nz(.18,2200,900,.07*v,'bandpass',{rv:.25,q:1.5,pan:pa});
voice(f,d,mv[0],.95*v,{vow2:mv[1],gl:rr(.55,.78),vd:.035,vr:rr(4,7),jit:.045,rough:.45,gr:rr(16,30),a:.16,rv:.4,pan:pa,at:.12});
voice(f*.5,d,'u',.4*v,{gl:.8,jit:.03,rough:.3,gr:rr(12,22),a:.2,rv:.35,pan:pa,at:.12});
nz(d*.9,700,320,.11*v,'bandpass',{rv:.3,q:4,pan:pa,at:.15});for(let k=0;k<3;k++)nz(.05,900+Math.random()*600,300,.07*v,'bandpass',{rv:.2,q:5,pan:pa,at:.2+d*.3*k+Math.random()*.1})},
snarl:a=>{a=a||{};const pa=a.pan||0,v=a.v==null?.6:a.v;voice(rr(105,140),.45,'a',.85*v,{vow2:'e',gl:.5,gr:rr(34,50),vd:.05,jit:.06,rough:.7,fs:1.1,a:.03,rv:.3,pan:pa});nz(.3,3200,800,.1*v,'bandpass',{rv:.25,q:2,pan:pa})},
step:a=>{const r=a&&a.run;nz(.05,r?1400:900,160,r?.26:.18,'lowpass',{rv:.05});tone(rr(70,95),.07,'sine',r?.32:.22,.5,{rv:.03})},
beat:a=>{const v=a||.4;tone(56,.16,'sine',.55*v,.6,{rv:.1});tone(50,.2,'sine',.45*v,.6,{at:.2,rv:.1})},
gthrow:()=>{tone(2300,.06,'triangle',.18,.7,{rv:.2});nz(.04,6000,2500,.2,'bandpass',{rv:.1});nz(.3,500,2000,.14,'bandpass',{at:.04,rv:.2,q:1})},
empty:()=>{const t=performance.now();if(t-SLE<200)return;SLE=t;tone(900,.03,'square',.09,.5,{rv:.04});nz(.03,3500,1500,.18,'bandpass',{rv:.04});tone(240,.05,'square',.06,.5,{at:.03,rv:.04})},
rend:()=>{tone(mf(45),2.2,'sawtooth',.14,.9,{lp:420,a:.35,rv:.5});tone(mf(52),2,'triangle',.12,.9,{a:.3,rv:.5});[69,72,76,81].forEach((n,i)=>bell(mf(n),.35+i*.16,.1,1.6));nz(1.4,300,3500,.1,'bandpass',{rv:.55,q:1.2})},
dead:()=>{tone(60,2.2,'sawtooth',.35,.3,{lp:260,rv:.5,a:.05});tone(45,2.4,'sine',.6,.5,{rv:.4});nz(1.6,1800,60,.4,'lowpass',{rv:.6});[57,56,55,54].forEach((n,i)=>tone(mf(n),1.2,'triangle',.1,.97,{at:.15+i*.35,rv:.6}));tone(mf(33),3,'sine',.3,1,{a:.6,rv:.5,at:.6})},
ui:()=>{tone(1250,.05,'triangle',.07,.8,{rv:.1});tone(1900,.04,'sine',.04,1,{at:.01,rv:.08})}});
/* ===== sound upgrade v2.12.45 ===== */
let GMT=0,GSC=0,RIC=0,AMBT=3,SHT=0,STF=0;
function gunMech(w){const d=WP[w.k],k=w.k,fast=d.r<.13,cls=(typeof WCLS!='undefined'&&WCLS[k])||'';GSC++;
if(['shot','slug','brawl'].includes(k)){rk.slide(.3,.08,.75);rk.clack(.38,1,150);rk.slide(.44,.07,.75,1);rk.clack(.5,1.1,125)}
else if(k=='snp'||k=='widow'){rk.click(.34,.9,1500);rk.slide(.38,.1,.6);rk.clack(.46,1,170);rk.slide(.52,.1,.6,1);rk.clack(.6,1.1,140)}
else if(k=='rev'||k=='judge'){rk.click(.12,.7,1700)}
else if(cls=='Pistol'){rk.clack(.015,.35,260)}
// brass hitting the floor
if(!d.fire&&!['rail','xbow','thump','rocket','plas','arc','pulse','tesla','nova','flame','photon','ion','volt'].includes(k)&&(!fast||GSC%3==0)){const at=.28+Math.random()*.25,f=2600+Math.random()*1600;tone(f,.05,'triangle',.035,1.05,{at,rv:.25});tone(f*1.35,.04,'triangle',.02,1,{at:at+.07,rv:.25});if(['shot','sawn','auto','slug','brawl'].includes(k)){tone(380,.06,'sine',.04,.8,{at,rv:.2})}}}
const _gs=gunSnd;gunSnd=function(){_gs();try{const w=S&&S.p?S.p.w[S.p.cur]:null;if(w)gunMech(w)}catch(e){}};
Object.assign(SN,{
ric:a=>{const t=performance.now();if(t-RIC<55)return;RIC=t;const pa=a?pn(a):0;if(Math.random()<.22){tone(rr(2600,3800),.22,'sine',.06,rr(.45,.6),{rv:.35,pan:pa});nz(.03,6000,2500,.12,'bandpass',{rv:.15,pan:pa})}else{nz(.04,rr(1800,3200),500,.22,'bandpass',{q:1.4,rv:.18,pan:pa});nz(.08,700,120,.12,'lowpass',{rv:.15,pan:pa,at:.01});for(let i=0;i<2;i++)nz(.02,5000,2500,.05,'highpass',{at:.05+Math.random()*.12,rv:.2,pan:pa})}},
door:()=>{for(let i=0;i<4;i++){nz(.05+Math.random()*.04,rr(1600,3200),500,.5,'bandpass',{q:1.2,at:i*.07+Math.random()*.03,rv:.25})}tone(rr(1800,2400),.25,'sawtooth',.03,.5,{lp:3000,at:.05,rv:.2});for(let i=0;i<4;i++){const at=.3+i*.13+Math.random()*.06;tone(rr(120,180),.12,'sine',.4,.55,{at,rv:.25});nz(.08,900,150,.3,'lowpass',{at,rv:.25})}nz(.5,500,80,.3,'lowpass',{at:.1,rv:.4});tone(65,.4,'sine',.4,.5,{at:.2})},
swap:()=>{nz(.12,1400,500,.16,'bandpass',{q:.8,rv:.05});rk.clack(.1,.6,240);rk.click(.18,.5,2600)},
step:a=>{const r=a&&a.run,mp=(S&&S.mp)||0,pa=(STF^=1)?-.12:.12,j=rr(.9,1.1),v=r?1.25:1;
if(mp==4){nz(.09,rr(4500,6500),2500,.16*v,'highpass',{rv:.04,pan:pa});nz(.06,1200,300,.12*v,'lowpass',{rv:.03,pan:pa})}
else if(mp==6){nz(.12,700*j,180,.2*v,'lowpass',{q:3,rv:.06,pan:pa});tone(rr(140,190),.08,'sine',.08*v,.6,{at:.03,rv:.05,pan:pa})}
else if(mp==1||mp==2||mp==3){nz(.04,1500*j,300,.2*v,'lowpass',{rv:.06,pan:pa});tone(rr(1900,2600),.05,'triangle',.025*v,.9,{rv:.1,pan:pa});tone(rr(75,95),.06,'sine',.2*v,.5,{rv:.03,pan:pa})}
else if(mp==5){nz(.03,2600*j,700,.18*v,'bandpass',{q:1.5,rv:.12,pan:pa});tone(rr(85,100),.05,'sine',.16*v,.5,{rv:.05,pan:pa})}
else{nz(.05,1000*j,180,.2*v,'lowpass',{rv:.05,pan:pa});tone(rr(260,320),.05,'triangle',.05*v,.6,{rv:.05,pan:pa});tone(rr(70,90),.07,'sine',.22*v,.5,{rv:.03,pan:pa})}},
shuffle:a=>{const pa=a.pan||0,v=a.v||.3;nz(rr(.2,.35),rr(700,1100),250,.12*v,'bandpass',{q:1.2,rv:.12,pan:pa});tone(rr(60,80),.08,'sine',.12*v,.6,{at:.05,rv:.05,pan:pa})},
ambx:()=>{const mp=(S&&S.mp)||0,pa=rr(-.8,.8);
if(mp==4){nz(rr(2.5,4),rr(260,420),rr(500,900),.09,'bandpass',{q:.7,rv:.5,pan:pa})}
else if(mp==2){for(let i=0;i<7;i++)nz(.015,rr(5000,8000),2000,.05,'highpass',{at:Math.random()*1.4,rv:.3,pan:pa});tone(42,2.2,'sine',.12,1,{a:.6,rv:.4})}
else if(mp==3||mp==6){const f=rr(900,1500);tone(f,.12,'sine',.08,.55,{rv:.75,pan:pa});if(Math.random()<.5)tone(f*.8,.1,'sine',.05,.55,{at:rr(.3,.7),rv:.75,pan:pa})}
else if(mp==1){tone(rr(140,220),rr(.8,1.4),'sawtooth',.03,rr(.8,1.25),{lp:700,a:.3,rv:.6,pan:pa})}
else if(mp==5){tone(120,rr(.4,.9),'square',.012,1,{lp:900,rv:.2,pan:pa});nz(.05,4000,2000,.03,'highpass',{at:.1,rv:.2,pan:pa})}
else{nz(rr(2,3.5),180,60,.14,'lowpass',{rv:.7,pan:pa,q:.7});tone(38,2.2,'sine',.1,1,{a:.8,rv:.6})}}});
let AGT=0,AST=0,ABT=0,AGN=0;
function amb(dt){if(!AC||!S||!S.p||state!='play')return;const p=S.p;
if(p.mv){AST-=dt*(p.mv==2?1.7:1);if(AST<=0){AST=.36;snd('step',{run:p.mv==2})}}else AST=0;
AGT-=dt;if(AGT<=0){AGT=rr(4,8.5)/Math.min(1.5,1+S.z.length*.03);let b=null,bd=480;for(const z of S.z){if(z.dead)continue;const d=Math.hypot(z.x-p.x,z.y-p.y);if(d<bd){bd=d;b=z}}
if(b){const v=Math.max(.1,1-bd/480),big=b.t=='boss'?.55:b.t=='brute'?.75:1,pa=pn(b);if(bd<150&&Math.random()<.2&&performance.now()-SLZ>6000){SLZ=performance.now();snd('snarl',{pan:pa,v:v*.7})}else if(performance.now()-SLZ>2500){SLZ=performance.now();snd('groan',{pan:pa,v:v*.55,f:rr(62,105)*big})}}}
AMBT-=dt;if(AMBT<=0){AMBT=rr(5,12);snd('ambx')}SHT-=dt;if(SHT<=0){SHT=rr(.45,.8);let nb=null,nd=260;for(const z of S.z){if(z.dead)continue;const dd=Math.hypot(z.x-p.x,z.y-p.y);if(dd<nd){nd=dd;nb=z}}if(nb)snd('shuffle',{pan:pn(nb),v:Math.max(.15,1-nd/260)})}
if(p.hp>0&&p.hp<p.mh*.35){ABT-=dt;if(ABT<=0){ABT=.55+p.hp/p.mh*1.4;snd('beat',.5+(1-p.hp/(p.mh*.35))*.7)}}else ABT=0}
document.addEventListener('pointerdown',e=>{try{const bt=e.target&&e.target.closest&&e.target.closest('button');if(bt){AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume();if(!bt.matches('.lbar,.lbd'))snd('ui')}}catch(x){}},true);
let MI=0,mt0=0,MB=0;
function mus(dt){const v0=VOL,f0=SFV;SFV=1;VOL=v0*(SET.mv==null?1:SET.mv/100);try{mus0(dt)}finally{VOL=v0;SFV=f0}}
function mus0(dt){if(!AC)return;mt0-=dt;if(mt0>0)return;const hi=S&&S.round>9,bt=hi?.5:.62;mt0=bt;const b=MB++;
if((b&7)==0){const ch=[[45,57,60,64],[41,53,57,60],[38,50,53,57],[40,52,56,59]][(b>>3)&3];ch.forEach((n,i)=>tone(mf(n),bt*8.4,i?'triangle':'sine',i?.04:.1,1,{a:bt*3,lp:i?800:300,rv:.5}))}
if(b%4==0||b%4==2)tone(58,.35,'sine',.3,.45,{rv:.03});if(b%4==0)tone(54,.25,'sine',.18,.5,{at:.2,rv:.03});
if(Math.random()<.26){const sc=[69,72,74,76,79,81];bell(mf(sc[Math.random()*sc.length|0]+(Math.random()<.3?12:0)),0,.05)}
if(hi)nz(.04,7000,5000,.05,'highpass',{rv:0});if(b%16==9&&Math.random()<.5)tone(mf(33),4,'sawtooth',.05,1,{a:1.5,lp:200,rv:.3})}

let FLC=null,WLC=null,LC=null,lg=null,GP=null,NB=null;const LS=.5;
function nbuf(){if(!NB&&AC){NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NB}
function unstick(o,r){for(let n=0;n<4;n++){let mv=0;for(const[a,b,w,h]of RC){const cx=Math.max(a,Math.min(o.x,a+w)),cy=Math.max(b,Math.min(o.y,b+h)),dx=o.x-cx,dy=o.y-cy,d=Math.hypot(dx,dy);if(d<r){if(d>.001){o.x+=dx/d*(r-d+.5);o.y+=dy/d*(r-d+.5)}else{const l=o.x-a,rr=a+w-o.x,t=o.y-b,bt=b+h-o.y,m=Math.min(l,rr,t,bt);if(m==l)o.x=a-r-.5;else if(m==rr)o.x=a+w+r+.5;else if(m==t)o.y=b-r-.5;else o.y=b+h+r+.5}mv=1}}if(!mv)break}}
