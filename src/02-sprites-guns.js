/* ---- Loading: build every gun, player and zombie sprite before the action starts ---- */
let LDQ=[],LDN=0,LDG=0,LDT0=0,BGQ=[],BGF=0;
function zJob(t,i,bk){return()=>{const q={id:i,t,bk};if(t=='boss'&&bk==0&&i==1)q.gd=1;const L=zLook(q);if(!ZC.has(L.key))zBuild(L,t=='boss'?2.3:t=='brute'?1.4:t=='split'?1.2:t=='armor'?1.15:1)}}
function gJob(k){return()=>{const hq=SET.q>=2?1:0,cm=gunCm(k);if(!GC.has('T|'+k+'|'+hq+'|0|'+cm))gTopBuild(k,0,cm);if(!GC.has(k+'|'+hq+'|0|'+cm))gBuild(k,0,cm)}}
function ldJobs(){const E=[],R=[];
 try{const ci=S&&S.p&&S.p.chx!=null&&S.p.chx>=0?S.p.chx:(S?S.mp|0:0);E.push(()=>pBuild(ci,effSk()))}catch(e){}
 const own=new Set();try{for(const it of ITM)if(it.t=='wall')own.add(it.w);for(const w of S.p.w)own.add(w.k)}catch(e){}
 for(const k of own)if(GL[k])E.push(gJob(k));
 for(let i=0;i<ZPOOL.norm;i++)E.push(zJob('norm',i,0));
 for(const t of ZPT){if(t=='norm')continue;const bks=t=='boss'?[0,1,2,3,4]:[0];for(const bk of bks)for(let i=0;i<ZPOOL[t];i++)R.push(zJob(t,i,bk))}
 for(const k in WP)if(GL[k]&&!own.has(k))R.push(gJob(k));
 return[E,R]}
/* first the things needed right away (you, your guns, wall guns, normal zombies) – the rest finishes quietly in the background */
function ldBegin(){const[E,R]=ldJobs();LDT0=performance.now();if(MP.on){LDQ=[];BGQ=E.concat(R);LDN=0;LDG=2;return}LDQ=E.concat(R);BGQ=[];LDN=LDQ.length;LDG=1}
function ldRun(bud){const t0=performance.now();while(LDQ.length&&performance.now()-t0<bud){const f=LDQ.shift();try{f()}catch(e){}}const el=performance.now()-LDT0;if((!LDQ.length&&el>1100)||el>9000){if(LDQ.length)BGQ=BGQ.concat(LDQ);LDQ=[];LDG=BGQ.length?2:0;LDN=0}}
function bgRun(){if(!BGQ.length){LDG=0;return}if(++BGF%3)return;const f=BGQ.shift();try{f()}catch(e){}if(!BGQ.length){LDG=0;try{pwStart()}catch(e){}}}
function drawLoad(){const f=Math.min(LDN?1-LDQ.length/LDN:1,(performance.now()-LDT0)/1100);g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='#070908';g.fillRect(0,0,W,H);const hs=hudS();g.scale(hs,hs);const w0=W/hs,h0=H/hs,w=Math.min(320,w0*.6),x=(w0-w)/2,y=h0/2;g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#c8302a';g.font='900 26px system-ui';g.fillText('UNDEAD SIEGE',w0/2,y-52);g.fillStyle='#f0e6d0';g.font='800 14px system-ui';g.fillText('Loading '+((MAPS[S&&S.mp||0]||{}).n||'')+'…',w0/2,y-16);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x,y,w,6);g.fillStyle='#ffd070';g.fillRect(x,y,w*f,6);g.font='600 11px system-ui';g.fillStyle='#9a9a92';g.fillText('Getting guns and zombies ready · '+Math.round(f*100)+'%',w0/2,y+24);g.restore()}
function init(){try{lobStop()}catch(e){}try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}doors.forEach(d=>d.open=false);rebuild();
S={p:{x:300,y:450,hp:100,mh:100,pts:500,w:[mkS(startGun())],cur:0,rt:0,cd:0,hurt:9,perk:{},gr:2,gcd:0,dl:0,sl:0,hl:0},z:[],fx:[],tr:[],round:0,left:0,sp:1,gap:RGS[RGI],rgap:RGS[RGI],ev:EVON?1:0,msg:'',mt:0,fl:0,ang:0,cx:0,cy:0,zm:1,dr:[],gl:[],ex:[],ac:[],corp:[],blood:[],shl:[],stain:[],zs:1,zh:1,zc:1,tt:0,toast:'',kc:0,sk:0,nm:[],tp:TPI(),ti:-1,ik:0,dp:0,tm:0,stam:100,shot:0};
mods();newRound();boxInit();ov.style.display='none';clearIn();state='play';try{ldBegin()}catch(e){LDG=0}if(window.layoutTB)layoutTB();if(SET.fs&&!isFS())toggleFS(1)}
function newRound(){S.round++;S.rend=0;S.left=Math.ceil(zcount(S.round)*S.zc)+(S.round%5==0?1:0);S.bd=S.round%5==0;S.bm=S.hb&&S.round%3==0&&S.round%5!=0;S.dc=0;sndW('rnd');if(S.round==10)ach('r10');if(S.round==20)ach('r20');if(S.round==20&&(DIFF|0)==4&&!DAILY)ach('nm20');if(S.round>1&&Math.random()<.15)boxMove();S.sp=1.5;S.msg='Round '+S.round+(S.bm?' - BLOOD MOON!':'')+(S.round%5==0?' - '+BOSSN[((S.round/5|0)-1)%5]+'!':'');S.mt=3;if(MP.on&&MP.host){S.left=Math.ceil(S.left*(1+.55*Object.keys(S.rp||{}).length));for(const o of PLS())if(o.hp<=0&&!o.out)o.hp=o.mh}roundExtra()}
function flash(m){S.msg=m;S.mt=1.5}
const TDEV='ontouchstart' in window||navigator.maxTouchPoints>0;let LTT=-9999;addEventListener('touchstart',()=>{LTT=performance.now()},{capture:true,passive:true});
const fakeKey=e=>TDEV&&(!e.isTrusted||!e.code||e.key=='Unidentified'||e.keyCode==229||/^(INPUT|TEXTAREA|SELECT)$/.test((e.target&&e.target.tagName)||''));
const fakeMouse=e=>TDEV&&(performance.now()-LTT<1000||(e.sourceCapabilities&&e.sourceCapabilities.firesTouchEvents)||e.pointerType=='touch');
onkeydown=e=>{if(window.KBL)return;if(fakeKey(e))return;if(TDEV&&IM!='mouse'&&state=='play'&&!/^(Meta|Alt|Control|Shift)/.test(e.code))setIM('mouse');if(e.metaKey&&e.code!='KeyM')K[e.code]=0;else K[e.code]=1;if((e.code=='Escape'||e.code=='BrowserBack'||e.key=='GoBack')&&menuBack()){e.preventDefault();return}if(e.code==kc('pause')||e.code=='Escape')pause();if(e.code==kc('shop'))shop();if(e.code==kc('map')&&state=='play')mmCycle();if(e.code==kc('fs')&&state=='play')toggleFS();if(state!='play')return;const p=S.p;
if(SET.ksp&&!e.repeat&&(e.code==kc('sprint')||(kc('sprint')=='ShiftLeft'&&e.code=='ShiftRight')))KSPR=KSPR?0:1;if(e.code==kc('use'))use();if(e.code==kc('ping'))ping();if(e.code==kc('chat')&&!e.repeat)qcOpen();if(e.code==kc('reload'))reload();if(e.code==kc('swap'))sw();if(e.code==kc('gren'))throwG();if(e.code==kc('mel'))melee();if(e.code==kc('w3')&&p.w.length>2){p.cur=2;p.rt=0}
if(e.code==kc('w1')){p.cur=0;p.rt=0}if(e.code==kc('w2')&&p.w.length>1){p.cur=1;p.rt=0}};
onkeyup=e=>{if(fakeKey(e))return;K[e.code]=0;if(e.key=='Meta')clearIn()};onblur=clearIn;document.addEventListener('visibilitychange',()=>{if(document.hidden)clearIn()});
cv.onmousemove=e=>{if(fakeMouse(e))return;if(window.PLK){M.x=Math.max(0,Math.min(innerWidth,M.x+(e.movementX||0)));M.y=Math.max(0,Math.min(innerHeight,M.y+(e.movementY||0)))}else{M.x=e.clientX;M.y=e.clientY}AIMO=null;TAIM=null;setIM('mouse')};cv.onmousedown=e=>{if(fakeMouse(e))return;setIM('mouse');try{plReq()}catch(x){}if(e.button==1&&state=='play'){e.preventDefault();ping();return}if(e.button==2&&state=='play'){e.preventDefault();melee();return}if(mmHit(e.clientX,e.clientY))return mmCycle();M.d=1};onmouseup=()=>M.d=0;
cv.oncontextmenu=e=>e.preventDefault();cv.onwheel=e=>{if(state!='play')return;const t=performance.now();if(t-(WHL.l||0)>260)WHL.a=0;WHL.l=t;WHL.a+=(e.deltaY||0)*(e.deltaMode==1?33:e.deltaMode==2?400:1);if(t-(WHL.t||0)<170||Math.abs(WHL.a)<40)return;const d=WHL.a>0?1:-1;WHL.a=0;WHL.t=t;sw(d)};
document.getElementById('b').onclick=()=>modeMenu();document.getElementById('bwk').onclick=()=>wkOpen();document.getElementById('b2').onclick=()=>{DAILY=1;init()};setTimeout(dailyLbl,0);const b3=document.getElementById('b3');b3.onclick=()=>{MAP=(MAP+1)%MAPS.length;b3.textContent='Map: '+MAPS[MAP].n;SET.map=MAP;sv()};const b4=document.getElementById('b4');b4.onclick=()=>{DIFF=(DIFF+1)%5;b4.textContent='Difficulty: '+['Easy','Normal','Hard','HELLBOUND','NIGHTMARE'][DIFF];SET.df=DIFF;sv()};
const WHL={a:0,l:0,t:0};
function sw(dir){if(MP.on&&S&&S.p.hp<=0)return;if(MP.cl){if(S&&S.p&&S.p.w.length>1){rlStop();snd('swap')}return mpAct('sw',dir<0?-1:1)}const p=S.p;if(p.w.length>1){const n=p.w.length;p.cur=(p.cur+(dir<0?n-1:1))%n;p.rt=0;if(!window.ASP)rlStop();snd('swap')}}
function reload(){if(MP.on&&S&&S.p.hp<=0)return;if(MP.cl)return mpAct('rl');const p=S.p,w=p.w[p.cur],d=WP[w.k];if(w.mag<MG(w)&&w.res>0&&p.rt<=0){if(S.tu)S.tuR=1;p.rt=snd('rl')||d.rl*(p.perk.q?.5:1)*((w.at&2)?.7:1);if(p.perk.sr)shockR(p,w)}}
function give(k){const p=S.p,i=p.w.findIndex(w=>w.k==k);p.rt=0;
if(i>=0){p.w[i].res=RS(p.w[i]);p.w[i].mag=MG(p.w[i])}else if(p.w.length<(p.perk.mule?3:2)){p.w.push(mk(k));p.cur=p.w.length-1}else p.w[p.cur]=mk(k)}
function gprice(k){const d=WP[k],h=2.4*d.d*(BF[k]||1),e=h*(d.p||1)/d.r*(1+(d.spl?.2:0)+(d.pen?.12:0)+(d.fire?.25:0));return Math.min(4500,Math.max(500,50*Math.round((200+e*3.4+Math.max(0,h-250)*2.2+(h>450?300:0))/50)))}
function cost(it){return it.t=='pap'&&S.p.fpp?0:it.t=='box'&&S.fs>0?10:it.t=='wall'&&S.p.w.some(w=>w.k==it.w)?it.c/2|0:it.c}
function seeIt(p,it){if(it.t=='door')return true;const dx=it.x-p.x,dy=it.y-p.y,L=Math.hypot(dx,dy),e=Math.max(0,L-20);if(e<=0)return true;const n=Math.ceil(e/6);for(let i=1;i<=n;i++){const f=(e*i/n)/L;if(hit(p.x+dx*f,p.y+dy*f,1))return false}return true}
function near(){const p=S.p;let b=null,bd=75;for(const it of ITM){if((it.lv|0)!=LV)continue;if(it.t=='door'&&it.d.open)continue;if(it.t=='win'&&(!S.wins||!S.wins[it.i]||S.wins[it.i].b>=6))continue;const d=Math.hypot(p.x-it.x,p.y-it.y)-(it.t=='door'?40:0);if(d<bd&&seeIt(p,it)){bd=d;b=it}}return b}
function use(){if(MP.on&&S&&S.p.hp<=0)return;if(MP.cl){try{const it=near();if(it&&['door','wall','power','gren','box','perk','pap'].includes(it.t)&&!(it.t=='box'&&(S.bx||S.bmv||S.bmvq))&&!(it.t=='pap'&&S.pp)&&!(it.t=='perk'&&S.p.perk[it.k])&&!(it.t=='power'&&S.pw)){const c=cost(it);if(c>0&&(S.p.pts|0)<c)return noMoney()}}catch(e){}return mpAct('use')}const p=S.p,si=MP.on?-1:stairNear();if(si>=0&&(S.stc||0)<=0){goLevel(si);return}const it=near();if(!it)return;if(it.t=='win'){const w=S.wins[it.i];if(!w||w.b>=6||(p.rbc||0)>0)return;w.b++;p.rbc=.42;p.rbn=(p.rbn|0)+1;if(p.rbn==30)achP(p,'reb');if((p.rbr|0)<300){p.pts+=10;p.rbr=(p.rbr|0)+10;S.nm.push({x:w.x,y:w.y-14,t:.7,v:'+10',c:'120,255,150'})}try{snd('cock')}catch(e){}return}if(it.t=='trap'){trapUse(p,it);return}if(it.t=='perk'&&p.perk[it.k])return flash('Already owned');if(it.t=='perk'&&perkN(p)>=4)return(snd('no'),flash('Perk limit reached - you can hold 4 perks'));if((it.t=='perk'||it.t=='pap')&&!S.pw)return(snd('no'),flash('NO POWER - turn on the power switch first'));if(it.t=='box'&&(S.bmv||S.bmvq))return flash('The crate is moving...');if(it.t=='box'&&S.bx){if(S.bx.ph==1){const gk=S.bx.k,nm=WP[gk].n+' ['+rar(gk)+' '+(WCLS[gk]||'')+']';give(gk);S.bx=null;if(Math.random()<.15){S.bmvq=S.tm+1.6;S.bmvn=WP[gk].n;flash('You got the '+nm+'!')}else flash('Crate: '+nm)}else flash('The crate is opening...');return}
if(it.t=='pap'&&S.pp){const P=S.pp;if(P.o===p&&P.ph==1){ppTake(p);return}return flash(P.o===p?'Your gun is still being overclocked...':'The bench is busy')}
if(it.t=='qpart'){const i=ITM.indexOf(it);if(i>=0)ITM.splice(i,1);S.qp=(S.qp|0)+1;S.qm=(S.qm|0)|(1<<(it.i|0));snd('boxok');flash(it.n+' found ('+S.qp+'/3)'+(S.qp>=3?' – build the '+(QN[S.mp||0]||QN[0])[1]:''));return}if(it.t=='qbench'){qUse(it);return}if(it.t=='wwp'){const own=p.w.some(w=>w.k==it.k);give(it.k);snd(own?'cock':'pap');if(!own)try{achP(p,'ww')}catch(e){}return flash(own?'Ammo refilled':'You took the '+it.n+'!')}
const c=cost(it);if(p.pts<c)return window.ASP?flash('Not enough money'):noMoney();p.pts-=c;snd('buy');
if(it.t=='door'){it.d.open=true;rebuildDoor(it.d);sndW('door')}
else if(it.t=='wall'){give(it.w);snd('cock')}
else if(it.t=='power'){if(S.pw){p.pts+=c;return flash('Lights are already on')}S.pw=1;S.pwt=0;flash('POWER ON - LIGHTS ON');sndW('power');if(MP.on)feedEv(pnm(p)+' turned the power on','#ffe070')}
else if(it.t=='gren')p.gr=Math.min(6,p.gr+3);
else if(it.t=='pap'){const w=p.w[p.cur];if(WP[w.k].ww){p.pts+=c;return flash('Wonder weapons are already at full power')}if(w.up||w.loan){p.pts+=c;return flash(w.up?'Already overclocked':'Switch to the gun you want to overclock')}if(p.fpp&&c===0)p.fpp=0;ppStart(p,it)}
else if(it.t=='box'){if(S.fs>0)achP(p,'fs');S.bx={ph:0,t:0,k:bpick(),it,cn:0,sk:'pistol'};sndW('bxs')}
else{p.perk[it.k]=1;snd('perk',it.k);if(perkN(p)>=4)achP(p,'all');if(it.k=='iron'){p.mh+=100;p.hp=p.mh}}}
/* Call-of-Duty style scaling: health climbs in steps until round 10, then multiplies every round. Faster on harder difficulties. */
const PDM=p=>(p.inv>0?0:1)*[.5,1,1.25,1.5,1.8][DIFF|0]*(p.perk&&p.perk.iron?.7:1);
/* [round-1 health, gain per round (x round-1 health) up to round 9, growth per round after 9] – same shape as CoD zombies */
const ZHP=[[40,.6,1.08],[60,.667,1.1],[80,.7,1.11],[100,.75,1.12],[120,.8,1.13]];
function zhp(R){const D=DIFF|0,[b,k,g]=ZHP[D]||ZHP[1],r=Math.max(1,R|0);return Math.min(5e8,Math.round(b*(1+k*(Math.min(r,9)-1))*(r>9?Math.pow(g,r-9):1)))}
function zcount(R){return R<=10?[8,11,16,22,28,32,34,36,38,42][R-1]:Math.round(42*Math.pow(1.05,R-10))}
function spkAdd(){if(DEV)return;const P=prg();P.spk=(P.spk|0)+1;if(P.spk>=100)ach('spl')}
function splitKid(q){S.ex.push({x:q.x,y:q.y,t:.25});for(let i=0;i<2;i++){const a=(q.a||0)+(i?1.6:-1.6),x=q.x+Math.cos(a)*14,y=q.y+Math.sin(a)*14,h=Math.max(1,q.mh*.3),ok=!hit(x,y,10);S.z.push({id:++ZID,x:ok?x:q.x,y:ok?y:q.y,hp:h,mh:h,sp:(q.sp||80)*1.55,cd:.4,a,t:'run',kid:1,bk:0,ph:Math.random()*9,col:'#9a74b4',sh:'#2a1a34'})}if(!S.splT){S.splT=1;flash('Splitters break into two when they die!')}}
function spawn(){ffUpdate(0);const RR=openRects(),U=LV?MAPS[S.mp].u:null;
for(let i=0;i<16;i++){let x,y;if(U){x=U.r[0]+30+Math.random()*(U.r[2]-60);y=U.r[1]+30+Math.random()*(U.r[3]-60)}else{const r=RR[Math.random()*RR.length|0];x=r[0]+40+Math.random()*(r[2]-80);y=r[1]+40+Math.random()*(r[3]-80)}
if(!hit(x,y,16)&&Math.hypot(x-S.p.x,y-S.p.y)>(U?300:380)-Math.min(120,(S.sfc||0)*8)&&rch(x,y)){S.sfc=0;const R=S.round,hp=zhp(R)*(S.zh||1),RS=R-((DIFF|0)==0?3:0);
const ty=S.bd?(S.bd=0,'boss'):(DIFF|0)==4&&R>=4&&Math.random()<Math.min(.2,.08+R*.004)?'split':RS>=11&&Math.random()<Math.min(.25,.04+(RS-5)*.01)?'brute':RS>=13&&Math.random()<.08?'armor':RS>=10&&Math.random()<.09?'spit':RS>=7&&Math.random()<.08?'crawl':RS>=9&&Math.random()<.1?'bomb':RS>=8&&Math.random()<Math.min(.4,.06+(RS-5)*.02)?'run':'norm',s0=((DIFF|0)==0?Math.min(150,45+2.5*Math.min(R,10)+4.5*Math.max(0,R-10)):Math.min(190,45+3.5*Math.min(R,10)+6*Math.max(0,R-10)))*(.85+Math.random()*.4);const bh=ty=='boss'?Math.round(Math.max((1800+R*450)*[.7,1,1.3,1.6,1.9][DIFF|0],hp*10)*(MP.on&&MP.host?1+.55*Object.keys(S.rp||{}).length:1)):hp*(S.bm?1.25:1)*(ty=='brute'?3:ty=='armor'?2.2:ty=='crawl'?.6:ty=='run'||ty=='bomb'?.5:ty=='split'?1.6:1);S.z.push({id:++ZID,x,y,hp:bh,mh:bh,sp:S.zs*(S.bm?1.3:1)*(ty=='boss'?75:s0*(ty=='run'?1.7:ty=='bomb'?1.4:ty=='crawl'?1.15:ty=='spit'?.8:ty=='armor'?.75:ty=='brute'?.7:ty=='split'?1.05:1)),cd:0,a:0,t:ty,bk:((S.round/5|0)-1)%5,ph:Math.random()*9,col:['#7d8a6a','#8a8a78','#6f7a68','#8a7a68'][Math.random()*4|0],sh:['#3a2a2a','#2a3038','#3a3a34','#40382a'][Math.random()*4|0]});S.left--;return true}}S.sfc=(S.sfc||0)+1;return false}
function kill(q){if(q.dead)return;q.dead=1;if(q.t=='split'&&!q.kid){try{splitKid(q)}catch(e){}try{if(S.p.id)mpSend('ev',{k:'spk',to:S.p.id});else spkAdd()}catch(e){}}snd('kill',q);S.kc++;kStat(q);hmAdd(q,1);{const kp=((S.dp>0?80:40)+(q.t=='brute'?55:0)+(q.t=='boss'?800:0));S.nm.push({x:q.x,y:q.y-26,t:1,v:'+'+kp,c:'120,255,150',big:1});const now=S.tm;S.mk=(S.mkt!=null&&now-S.mkt<.6)?(S.mk||1)+1:1;S.mkt=now;if(S.mk>=2)S.nm.push({x:q.x,y:q.y-44,t:1.1,v:['','','DOUBLE KILL','TRIPLE KILL','MULTI KILL'][Math.min(4,S.mk)]+(S.mk>4?' x'+S.mk:''),c:'255,210,90',big:2})}if(S.kc==1)ach('fb');if(S.kc==100)ach('c100');if(q.t=='boss')ach('boss');if(q.t=='boss'){S.bkc=(S.bkc|0)+1;if(MP.on)feedEv(pnm(S.p)+' killed '+(q.gd==2?'the Abomination':q.gd?'the Guardian':'the '+((BOSSN[(q.bk|0)%5]||'boss').toLowerCase().replace(/^./,c=>c.toUpperCase()))),'#ffd070');if(!DEV)try{const P=prg();P.bkt=(P.bkt|0)+1}catch(e){}}if(q.gd==2)try{mqDone()}catch(e){}else if(q.gd)try{questDone()}catch(e){}S.p.pts+=(S.dp>0?80:40)+(q.t=='brute'?55:0)+(q.t=='boss'?800:0);if(q.t=='boss')S.dr.push({x:q.x,y:q.y,k:'max',t:30});if(q.t=='dog'){dogPop(q)}else{const lb=[];for(let i=0;i<5;i++)lb.push([(Math.random()-.5)*16,(Math.random()-.5)*16,4+Math.random()*9]);S.stain.push({x:q.x,y:q.y,r:8,lb,t:0});if(S.stain.length>70)S.stain.shift();S.corp.push({lk:q.lk||null,ka:Math.atan2(q.y-S.p.y,q.x-S.p.x),t0:16,x:q.x,y:q.y,a:q.a||0,col:q.col||'#778',sh:q.sh||'#333',s:q.t=='boss'?2.3:q.t=='brute'?1.4:q.t=='crawl'?.8:1,t:16});if(S.corp.length>36)S.corp.shift()}
if(!S.hr&&Math.random()<(S.hb?.007:.014)&&(S.dc=(S.dc||0)+1)<=2)S.dr.push({x:q.x,y:q.y,k:DROPS[Math.random()*DROPS.length|0],t:20});if(S.hr&&q.t=='dog'&&S.left<=0&&!S.z.some(o=>!o.dead)&&!S.hrd){S.hrd=1;S.dr.push({x:q.x,y:q.y,k:'max',t:30});ach('hound');mpSend('ev',{k:'ach',to:'*',id:'hound'})}}
function hurt(z,dm,ex,ey,d){const P=S.p,m=S.dp>0?2:1;snd('hit',z);z.pid=S.shot;z.lh=S.tm;
const h=q=>{hmAdd(q,0);q.hp-=S.ik>0?9e9:dm*(q.bs==3?1.6:1);if(S.tm-(q.lpt==null?-9:q.lpt)>=.12){q.lpt=S.tm;P.pts+=5*m};if(SET.dn){if(!(d&&d.fire))S.nm.push({x:q.x,y:q.y-14,t:.6,v:Math.round(Math.min(dm,9999))});else{q.fa=(q.fa||0)+dm;if(S.tm-(q.fn||0)>.28){S.nm.push({x:q.x+(Math.random()-.5)*10,y:q.y-14,t:.6,v:Math.max(1,Math.round(Math.min(q.fa,9999))),c:'255,170,70'});q.fa=0;q.fn=S.tm}}}if(d&&d.fire&&q.hp>0){const w0=P.w&&P.w[P.cur],up=w0&&w0.up;q.bn=up?5:3.5;q.bd=Math.max(q.bd||0,(6+zhp(S.round)*.03)*(up?1.7:1)*(q.t=='boss'?.5:1))}for(let j=0;j<7;j++){const ba=S.ang+(Math.random()-.5)*1.4,bv=60+Math.random()*190;S.fx.push({x:q.x,y:q.y,vx:Math.cos(ba)*bv,vy:Math.sin(ba)*bv,t:.25+Math.random()*.3})}if(!(d&&d.fire)){for(let j=0;j<3;j++){const a2=S.ang+(Math.random()-.5)*.9,dd=8+Math.random()*34;S.blood.push({x:q.x+Math.cos(a2)*dd,y:q.y+Math.sin(a2)*dd,r:.8+Math.random()*2.6})}if(S.blood.length>260)S.blood.splice(0,S.blood.length-260)}if(q.hp<=0)kill(q)};
h(z);if(d&&d.spl)for(const q of S.z)if(q!=z&&!q.dead&&Math.hypot(q.x-ex,q.y-ey)<d.spl)h(q)}
function inWin(x,y){if(LV||!S||!S.wins)return 0;for(const w of S.wins){const hz=w.sd=='N'||w.sd=='S',a=hz?x-w.x:y-w.y,b=hz?y-w.y:x-w.x;if(Math.abs(a)<26&&Math.abs(b)<22)return 1}return 0}
function bhit(x,y,r){return hit(x,y,r)&&!inWin(x,y)}
function shoot(){const p=S.p,w=p.w[p.cur],d=WP[w.k];S.fl=.05;if(d.ww){wwFire(p,w,d);return}if(!d.fire||Math.random()<.3)snd('shot');S.sk=Math.max(S.sk,d.p>1?5:d.d>60?4:1.5);shell(w,d);
for(let i=0;i<d.p;i++){S.shot=(S.shot||0)+1;const a=S.ang+(Math.random()-.5)*(d.sp*2*(p.perk&&p.perk.ds?.55:1)*((w.at&4)?.6:1)+(p.mv?p.mv*.05:0)+(p.bloom||0)*.1);let n=0,hz=null,ex=p.x,ey=p.y;
for(;n<(d.rg||800);n+=6){ex=p.x+Math.cos(a)*n;ey=p.y+Math.sin(a)*n;if(bhit(ex,ey,2))break;hz=S.z.find(z=>!z.dead&&z.pid!=S.shot&&(z.x-ex)**2+(z.y-ey)**2<(z.t=='boss'?900:z.t=='brute'?400:225));if(hz&&d.pen){if(MP.cl)hmAdd(hz,0);hurtX(hz,DM(w),ex,ey,d);hz=null}else if(hz){if(MP.cl)hmAdd(hz,0);break}}
S.tr.push({x1:p.x+Math.cos(S.ang)*(10+GL[w.k][0])-Math.sin(S.ang)*3,y1:p.y+Math.sin(S.ang)*(10+GL[w.k][0])+Math.cos(S.ang)*3,x2:ex,y2:ey,t:.06,c:d.fire?'#f72':d.spl?'#4cf':'rgba(255,220,120,.8)'});if(w.up){const o=S.tr[S.tr.length-1];o.pp=PP[w.k];o.t=o.t0=.15;o.id=Math.random()*999|0;for(let j=0;j<5;j++){const ba=Math.random()*6.28,bv=50+Math.random()*170;S.fx.push({x:ex,y:ey,vx:Math.cos(ba)*bv,vy:Math.sin(ba)*bv,t:.3+Math.random()*.25,s:1,cc:PP[w.k].r1})}}
if(!hz&&bhit(ex,ey,2)&&!d.fire)impact(ex,ey);if(hz){hurtX(hz,DM(w),ex,ey,d);
}}}
function update(dt){const p=S.p;pad();if(SET.mus)mus(dt);try{amb(dt)}catch(e){}if(DEV){p.pts=999999;p.hp=p.mh}
if(MP.on&&p.out){const t=specTgt();if(t){p.x+=(t.x-p.x)*.08;p.y+=(t.y-p.y)*.08}}const dead=MP.on&&p.hp<=0;let dx=dead?0:(K[kc('right')]||K.ArrowRight?1:0)-(K[kc('left')]||K.ArrowLeft?1:0)+TM.x+GM.x,dy=dead?0:(K[kc('down')]||K.ArrowDown?1:0)-(K[kc('up')]||K.ArrowUp?1:0)+TM.y+GM.y;
const l=Math.hypot(dx,dy)||1,run=(kbRun()||(IM!='mouse'&&(SPR||GS)))&&S.stam>0&&(dx||dy),sp=(p.perk.q?215:195)*(run?(p.perk.st?1.42:1.28):1)*(1+.05*p.sl)*(p.rt>0?.88:1);S.stam=Math.max(0,Math.min(100,S.stam+(run?(p.perk.st?-14:-30):(p.perk.st?34:20))*dt));if(S.stam<=0){if(SPR){SPR=0;sprSync()}KSPR=0}S.tm+=dt;p.mv=(dx||dy)?(run?2:1):0;const am=Math.min(1,Math.max(.5,l*1.25));p.vx=(p.vx||0)+(dx/l*sp*am-(p.vx||0))*Math.min(1,dt*11);p.vy=(p.vy||0)+(dy/l*sp*am-(p.vy||0))*Math.min(1,dt*11);dx=p.vx*dt;dy=p.vy*dt;
if(!hit(p.x+dx,p.y,11))p.x+=dx;else p.vx=0;if(!hit(p.x,p.y+dy,11))p.y+=dy;else p.vy=0;unstick(p,11);
p.st=(p.st||0)+Math.hypot(dx,dy);if(p.st>(run?30:42)){p.st=0;nz(.05,600,180,.1,'lowpass')}S.gn=(S.gn||0)-dt;if(S.gn<=0&&S.z.length){S.gn=1.2+Math.random()*2.8;const gq=S.z[Math.random()*S.z.length|0],gd=Math.hypot(gq.x-p.x,gq.y-p.y);if(gd<650)groan(1-gd/650)}
S.ang=Math.atan2(M.y/S.zm+S.cy-p.y,M.x/S.zm+S.cx-p.x);if(TAIM!=null){const cu=AIMO!=null?AIMO:S.ang;let df=TAIM-cu;df=Math.atan2(Math.sin(df),Math.cos(df));AIMO=cu+df*(1-Math.exp(-(typeof dt=='number'?dt:.016)*40*Math.pow((SET.ts||100)/100,2)))}else if(TMA!=null&&!(S.aal>S.tm-.12)&&!Object.values(ST).some(q=>!q.L)){const cu=AIMO!=null?AIMO:S.ang;let df=TMA-cu;df=Math.atan2(Math.sin(df),Math.cos(df));AIMO=cu+df*(1-Math.exp(-(typeof dt=='number'?dt:.016)*22))}aaAim(p,dt);if(AIMO!=null)S.ang=AIMO;
const w=p.w[p.cur],def=WP[w.k];p.cd-=dt;
if(p.rt>0){p.rt-=dt;if(p.rt<=0){const n=Math.min(MG(w)-w.mag,w.res);w.mag+=n;if(!w.inf)w.res-=n}}
else if((M.d||TF||GF||FH)&&p.cd<=0&&!dead){if(w.mag>0){shoot();p.bloom=Math.min(1,(p.bloom||0)+Math.min(.22,.03+def.d/700));w.mag--;p.cd=(w.sg&&!w.up?SGR:def.r)*(p.perk.dt?.65:1)}else{if(w.res<=0)snd('empty');reload()}}
p.hurt+=dt;if(p.inv>0)p.inv-=dt;if(S.pw&&(S.pwt||0)<2)S.pwt=(S.pwt||0)+dt;p.bloom=Math.max(0,(p.bloom||0)-dt*1.6);if(p.hurt>(S.hb?9:[3,4,5,6,7][DIFF|0])*(p.perk&&p.perk.iron?.75:1)&&p.hp<p.mh&&p.hp>0)p.hp=Math.min(p.mh,p.hp+45*dt*(S.hb?.4:1));
S.sp-=dt;if(S.left>0&&S.sp<=0&&S.z.length<((DIFF|0)==0?Math.min(26,12+S.round):Math.min(40,16+S.round))){if(spawn()){spawnPost(S.z[S.z.length-1]);S.sp=S.hr?[1.3,1,.85,.7,.6][DIFF|0]:Math.max(.2,1.6-S.round*.07)*((DIFF|0)==0?1.35:1)}}
ffUpdate(dt);stairs(dt);const pr=0;
for(const z of S.z){if(z.bn>0&&!z.dead){z.bn-=dt;z.hp-=(S.ik>0?9e9:z.bd*dt);z.ba=(z.ba||0)+z.bd*dt;if(Math.random()<dt*14)S.fx.push({x:z.x+(Math.random()-.5)*12,y:z.y+(Math.random()-.5)*12,vx:(Math.random()-.5)*30,vy:-40-Math.random()*50,t:.3+Math.random()*.25,s:1,cc:'255,140,40'});if(S.tm-(z.bnt||0)>.5){z.bnt=S.tm;if(SET.dn)S.nm.push({x:z.x+(Math.random()-.5)*10,y:z.y-14,t:.6,v:Math.max(1,Math.round(z.ba)),c:'255,110,40'});z.ba=0}if(z.hp<=0){kill(z);continue}}if(z.frz>0)z.frz-=dt;if(z.win!=null&&LV){z.win=null;z.wt=null;z.cb=null;z.lift=0}if(z.win!=null){const w=S.wins&&S.wins[z.win];if(w&&w.b>0){if(z.wt==null)z.wt=TEAR();z.wt-=dt;z.a=Math.atan2(w.y-z.y,w.x-z.x);z.wk=(z.wk||0)+dt*1.5;if(z.wt<=0){w.b--;z.wt=TEAR();try{sndW('board',w)}catch(e){}for(let j=0;j<6;j++)S.fx.push({x:w.x+(Math.random()-.5)*20,y:w.y+(Math.random()-.5)*10,vx:(Math.random()-.5)*130,vy:(Math.random()-.5)*130,t:.45,s:1,cc:'190,140,70'})}z.cd-=dt;for(const q of PLS()){if(q.hp>0&&!(q.inv>0)&&z.cd<=0&&Math.hypot(q.x-z.x,q.y-z.y)<34){z.cd=1.1;q.hp-=22*PDM(q);q.hurt=0;if(q===S.p){snd('hurt');S.sk=6}}}continue}if(w){if(z.cb==null){z.cb=0;z.cx0=z.x;z.cy0=z.y;z.a=Math.atan2(w.iy-z.y,w.ix-z.x);try{nz(.25,900,300,.12,'lowpass',{rv:.1})}catch(e){}}z.cb=Math.min(1,z.cb+dt/(z.t=='run'||z.t=='dog'?.55:.8));const u=z.cb,e=u*u*(3-2*u);z.x=z.cx0+(w.ix-z.cx0)*e;z.y=z.cy0+(w.iy-z.cy0)*e;z.lift=Math.sin(Math.PI*u);z.wk=(z.wk||0)+dt*2.5;if(u<1)continue;z.lift=0;z.cb=null;for(let j=0;j<8;j++)S.fx.push({x:w.ix+(Math.random()-.5)*24,y:w.iy+(Math.random()-.5)*14,vx:(Math.random()-.5)*90,vy:(Math.random()-.5)*90,t:.4,s:1,cc:'150,130,110'})}z.win=null}const p=MP.on?mpTgt(z):S.p;const zr=0;let tx=p.x,ty=p.y;{z.ct=(z.ct||0)-dt;if(z.ct<=0){z.ct=.2+Math.random()*.15;z.cl=clr(z.x,z.y,p.x,p.y)}if(!z.cl){const n=fdir(z.x,z.y);if(n){tx=n[0];ty=n[1]}}}
if(z.t=='boss')bossAI(z,p,dt);
const a0=Math.atan2(ty-z.y,tx-z.x),a=(z.bs==2&&z.ca!=null)?z.ca:a0,bm=(z.bs==1||z.bs==3)?0:(z.bs==2?3.4:(z.cm>0?3.2:1))*(z.en?1.25:1)*(z.t=='boss'&&z.bk==3&&z.cl&&Math.hypot(p.x-z.x,p.y-z.y)<280?.15:1);const fz=z.frz>0?.35:1;let vx=Math.cos(a)*z.sp*dt*bm*fz,vy=Math.sin(a)*z.sp*dt*bm*fz;
for(const o of S.z)if(o!=z){const d=Math.hypot(z.x-o.x,z.y-o.y);if(d<24&&d>0){vx+=(z.x-o.x)/d*40*dt;vy+=(z.y-o.y)/d*40*dt}}
if(z.bs!=2&&z.t!='bomb'){const sr=(z.t=='boss'?26:z.t=='brute'?24:z.t=='dog'?18:21);for(const o of (MP.on?PLS():[S.p])){if(!o||o.hp<=0)continue;const dx=o.x-z.x,dy=o.y-z.y,dd=Math.hypot(dx,dy);if(dd>0&&dd<sr+6){const ux=dx/dd,uy=dy/dd,dt2=vx*ux+vy*uy;if(dt2>0){vx-=ux*dt2;vy-=uy*dt2}if(dd<sr){const k=(sr-dd)*Math.min(1,dt*10);vx-=ux*k;vy-=uy*k}}}}
if(z.t=='spit'&&zr==pr&&z.cl&&Math.hypot(p.x-z.x,p.y-z.y)<300){vx=vy=0;z.sc=(z.sc||0)-dt;if(z.sc<=0){z.sc=2.4;S.ac.push({x:z.x,y:z.y,vx:Math.cos(a)*260,vy:Math.sin(a)*260,t:2})}}
{let bx=0,by=0;if(!hit(z.x+vx,z.y,13))z.x+=vx;else bx=1;if(!hit(z.x,z.y+vy,13))z.y+=vy;else by=1;if(bx||by){if(z.bs==2){z.bs=3;z.stn=1.6;z.cm=0;S.sk=Math.max(S.sk,10);try{snd('door')}catch(e){}}z.sd=z.sd||(Math.random()<.5?1:-1)}
if(bx&&!by&&Math.abs(vy)<Math.abs(vx)*.6){const mv=Math.abs(vx)*.9;if(!hit(z.x,z.y+z.sd*mv,13))z.y+=z.sd*mv}
if(by&&!bx&&Math.abs(vx)<Math.abs(vy)*.6){const mv=Math.abs(vy)*.9;if(!hit(z.x+z.sd*mv,z.y,13))z.x+=z.sd*mv}
unstick(z,13)}{let da=a-(z.a||0);da=Math.atan2(Math.sin(da),Math.cos(da));z.a=(z.a||0)+da*Math.min(1,dt*9)}z.wk=(z.wk||0)+Math.hypot(vx,vy)*.14;
if(S.hb&&z.t!='boss'&&S.tm-(z.lh||0)>2.5&&z.hp<z.mh)z.hp=Math.min(z.mh,z.hp+z.mh*.08*dt);z.cd-=dt;if(z.t=='bomb'&&Math.hypot(p.x-z.x,p.y-z.y)<34){z.dead=1;S.ex.push({x:z.x,y:z.y,t:.4});snd('boom');S.sk=10;if(Math.hypot(p.x-z.x,p.y-z.y)<95){p.hp-=45*PDM(p);p.hurt=0}}else if(Math.hypot(p.x-z.x,p.y-z.y)<30&&z.cd<=0&&!(p.inv>0)){z.cd=z.t=='dog'?.7:.9;p.hp-=((z.t=='boss'?90:z.t=='brute'?55:z.t=='dog'?18:35)+(S.round>10?Math.min(20,S.round-10)*((DIFF|0)==0?.5:1):0))*(S.hb?1.15:1)*PDM(p);p.hurt=0;if(p===S.p){snd('hurt');S.sk=8}else sndTo(p,'hurt')}}
for(const d of S.dr){d.t-=dt;for(const p of PLS()){if(d.t>0&&p.hp>0&&Math.hypot(p.x-d.x,p.y-d.y)<28){d.t=0;if(d.k=='max')p.w.forEach(w=>{w.mag=MG(w);w.res=RS(w)});else if(d.k=='nuke'){S.z.forEach(q=>{if(q.t!='boss')kill(q)});p.pts+=150;ach('nuke')}else if(d.k=='carp'){for(const w of S.wins||[])w.b=6;for(const o of PLS())o.pts+=200;try{sndW('door')}catch(e){}}else if(d.k=='fs'){S.fs=30}else S[d.k]=20;flash(DN[d.k]);sndW('pu')}}}
S.dr=S.dr.filter(d=>d.t>0);S.ik-=dt;S.dp-=dt;S.hm=Math.max(0,(S.hm||0)-dt);S.hk=Math.max(0,(S.hk||0)-dt);p.gcd-=dt;S.tt-=dt;S.fs=Math.max(0,(S.fs||0)-dt);rbHold(dt);trapTick(dt);wfxTick(dt);for(const n of S.nm){n.t-=dt;n.y-=30*dt}S.nm=S.nm.filter(n=>n.t>0);
if(S.tp!=null&&!MP.on&&!DAILY)tutTick(dt);
for(const q of S.gl){q.t-=dt;const nx=q.x+q.vx*dt,ny=q.y+q.vy*dt;if(hit(nx,q.y,4))q.vx*=-.5;else q.x=nx;if(hit(q.x,ny,4))q.vy*=-.5;else q.y=ny;q.vx*=1-2*dt;q.vy*=1-2*dt;
if(q.t<=0){q.dead=1;snd('boom');S.sk=14;S.ex.push({x:q.x,y:q.y,t:.4});for(const z of S.z)if(!z.dead&&Math.hypot(z.x-q.x,z.y-q.y)<130)hurt(z,z.t=='boss'?900:600,q.x,q.y)}}
S.gl=S.gl.filter(q=>!q.dead);for(const q of S.ac){q.t-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(hit(q.x,q.y,3))q.t=0;else{for(const pl of PLS()){if(pl.hp>0&&Math.hypot(q.x-pl.x,q.y-pl.y)<14){q.t=0;pl.hp-=18*PDM(pl);pl.hurt=0;if(pl===S.p){snd('hurt');S.sk=5}else sndTo(pl,'hurt');break}}}}S.ac=S.ac.filter(q=>q.t>0);for(const e of S.ex)e.t-=dt;S.ex=S.ex.filter(e=>e.t>0);
S.z=S.z.filter(z=>!z.dead);
if(S.left<=0&&!S.z.length&&!(S.zo&&S.zo.length)){if(!S.rend){S.rend=1;sndW('rend')}S.gap-=dt;if(S.mt<=1||S.msg===SHOPM){S.msg=SHOPM;S.mt=1.5}if(S.gap<=0){S.gap=rgap();newRound()}}
for(const f of S.fx){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=1-3*dt;f.vy*=1-3*dt;f.t-=dt}S.fx=S.fx.filter(f=>f.t>0);for(const s of S.stain)if(s.t<1)s.t+=dt*.4;for(const c of S.corp)c.t-=dt;S.corp=S.corp.filter(c=>c.t>0);
for(const c of S.shl){c.t-=dt;if(Math.abs(c.vx)+Math.abs(c.vy)>6){c.x+=c.vx*dt;c.y+=c.vy*dt;c.vx*=1-5*dt;c.vy*=1-5*dt;c.r+=c.vr*dt;c.vr*=1-4*dt;if(hit(c.x,c.y,1))c.vx=c.vy=0}}S.shl=S.shl.filter(c=>c.t>0);
for(const t of S.tr)t.t-=dt;S.tr=S.tr.filter(t=>t.t>0);if(S.amb){const am=S.ev?'snow':MAPS[S.mp].am;for(const a of S.amb){if(S.mp==2&&!S.ev){a.y-=a.sp*dt*1.6;a.x+=Math.sin(S.tm+a.ph)*10*dt;if(a.y<-10){a.y=WH+10;a.x=Math.random()*WW}}else if(am=='snow'){a.y+=a.sp*dt*1.5;a.x+=(Math.sin(S.tm*.8+a.ph)*14+22)*dt;if(a.y>WH+10||a.x>WW+10){a.y=-10;a.x=Math.random()*WW}}else if(am=='spore'){a.y-=a.sp*dt*.5;a.x+=Math.sin(S.tm*.6+a.ph)*9*dt;if(a.y<-10){a.y=WH+10;a.x=Math.random()*WW}}else if(am=='neon'){a.x+=Math.sin(S.tm*.5+a.ph)*12*dt;a.y+=Math.cos(S.tm*.4+a.ph)*9*dt;if(a.x<-20)a.x=WW;if(a.x>WW+20)a.x=0;if(a.y<-20)a.y=WH;if(a.y>WH+20)a.y=0}else{a.x+=a.sp*dt*.6;a.y+=Math.sin(S.tm*.5+a.ph)*4*dt;if(a.x>WW+30){a.x=-30;a.y=Math.random()*WH}}}}S.fl-=dt;S.mt-=dt;
if(MP.on&&MP.host)mpHostTick(dt);try{for(const o of PLS()){const v=o.pts|0;if(o._lp!=null&&v>o._lp)o.ern=(o.ern|0)+(v-o._lp);o._lp=v}if((S.p.ern|0)>=100000)ach('rich')}catch(e){}if(!MP.cl)try{mqTick(dt)}catch(e){}if(DEV&&p.hp<=0)p.hp=p.mh;
if(p.hp<=0&&p.perk.ph){p.perk.ph=0;p.hp=p.mh;p.hurt=0;S.z.forEach(z=>{if(Math.hypot(z.x-p.x,z.y-p.y)<250&&z.t!='boss')z.dead=1});flash('PHOENIX REVIVE!');snd('boom')}
if(p.hp<=0&&!MP.cl&&!mpAlive()){snd('dead');if(MP.on)mpOver();state='over';document.getElementById('t').textContent='YOU WERE OVERRUN';
document.getElementById('s').textContent=(()=>{if(S.round>BEST&&!DAILY&&!DEV){BEST=S.round;try{localStorage.setItem('usBest',BEST)}catch(e){}cloudQ()}const nb=!DEV&&mBestSet(S.round)?1:0;S.nb=nb;return 'You reached round '+S.round+'.'+(nb?' NEW BEST on '+mbLbl()+'!':' Best on '+mbLbl()+': round '+mBest()+'.')})();document.getElementById('b').textContent='Play again';if(!DEV){try{const P=prg();if(P.gp==null){P.gp=HIST.length;P.tt=HIST.reduce((x,y)=>x+(y.tm||0),0);P.rs=HIST.reduce((x,y)=>x+(y.r||0),0)}P.gp=(P.gp|0)+1;P.tt=(P.tt|0)+Math.round(S.tm||0);P.rs=(P.rs|0)+(S.round|0);if(DIFF==3&&!DAILY)P.bh3=Math.max(P.bh3|0,S.round|0);if(S.ev&&(DIFF|0)>=1&&!DAILY&&!DEV){const P0=prg(),e0=P0.evb|0;P0.evb=Math.max(e0,S.round|0);if(e0<15&&P0.evb>=15){try{const e=document.getElementById('s');e.textContent+=' FROSTBITE CAMO UNLOCKED!';snd('perk','q')}catch(e){}}}if(DIFF==4&&!DAILY){const w0=nmBest();P.bh4=Math.max(P.bh4|0,S.round|0);if(w0<20&&(P.bh4|0)>=20){try{const e=document.getElementById('s');e.textContent+=' NIGHTMARE CAMO UNLOCKED for all your guns!';snd('perk','q')}catch(e){}}}P.br=Math.max(P.br|0,S.round|0);chCheck();sv()}catch(e){}try{const wd=wkGame();if(wd.length){const e=document.getElementById('s');e.textContent+=' Weekly challenge done: '+wd.join(', ')+'!'}}catch(e){}}if(S.tp!=null&&S.tu&&S.tu.i>=2)tutDone();if(!DEV)histAdd({t:Date.now(),r:S.round,k:S.kc|0,p:S.p.pts|0,tm:Math.round(S.tm||0),d:DIFF,gm:GMODE|0,m:MAP,dy:DAILY?1:0,nb:S.nb?1:0,mp:MP.on?1:0,sb:MP.on?sbRows().slice(0,4).map(r=>({n:String(r.n).slice(0,14),k:r.k|0,e:r.e|0,me:r.me?1:0})):undefined});if(MP.on)rcpAdd(sbRows());showResults(MP.on?{team:1,sb:sbRows()}:undefined);lbSubmit().then(lbShow)}}
function draw(){if(S&&!S.qset&&state!='menu'){S.qset=1;const q0=S.qs,q1=S.qp,q2=S.qm;try{questSetup()}catch(e){S.qs=0}if(q0!=null&&MP.cl){S.qs=q0;S.qp=q1;S.qm=q2;for(let i=ITM.length-1;i>=0;i--){const o=ITM[i];if(o.t=='qpart'&&((q2>>(o.i|0))&1))ITM.splice(i,1)}}}const p=S.p,z=Math.max(.5,Math.max(.8,H/700)*100/Math.max(60,Math.min(150,SET.fov||100)));g.setTransform(1,0,0,1,0,0);g.fillStyle='#0b0d0c';g.fillRect(0,0,W,H);
const vw=W/z,vh=H/z,cx=vw>=WW?(WW-vw)/2:Math.max(0,Math.min(WW-vw,p.x-vw/2)),cy=vh>=WH?(WH-vh)/2:Math.max(0,Math.min(WH-vh,p.y-vh/2));
S.cx=cx;S.cy=cy;S.zm=z;const k=SET.shk&&S.sk>0?S.sk:0;g.setTransform(z,0,0,z,-cx*z+(Math.random()-.5)*k*z,-cy*z+(Math.random()-.5)*k*z);S.sk=Math.max(0,S.sk-.6);
if(FLC)g.drawImage(FLC,0,0);else FL.forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*600,0,600,WH)});


try{drawScorch()}catch(e){}drawBlood();
g.globalCompositeOperation='lighter';{const pr=S.pw?280:170,pa=S.pw?.34:.16,lc=MAPS[S.mp||0].lc,zm=S.zm||1,vx0=S.cx-pr,vy0=S.cy-pr,vx1=S.cx+W/zm+pr,vy1=S.cy+H/zm+pr;for(const[x,y]of LM){if(x<vx0||x>vx1||y<vy0||y>vy1)continue;g.fillStyle=gRad(x,y,0,pr,['rgba('+lc+','+pa+')','rgba('+lc+',0)']);g.fillRect(x-pr,y-pr,pr*2,pr*2)}}g.globalCompositeOperation='source-over';
if(WLC){if(SET.d3){if(WLC.fc)g.drawImage(WLC.fc,-30,-30);else faces3(walls.concat(pil),12,0);g.drawImage(WLC,-33.6,-42)}else g.drawImage(WLC,-30,-30)}else for(const[a,b,w,h]of walls.concat(pil)){g.fillStyle='#3d433d';g.fillRect(a,b,w,h);g.fillStyle='#4f574f';g.fillRect(a+2,b+2,w-4,h-4);g.fillStyle='rgba(255,255,255,.07)';g.fillRect(a+2,b+2,w-4,2);g.fillRect(a+2,b+2,2,h-4);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(a+2,b+h-4,w-4,2);g.fillRect(a+w-4,b+2,2,h-4);g.strokeStyle='#272b27';g.strokeRect(a+.5,b+.5,w-1,h-1)}
if(SET.d3)faces3(crt,8,1);g.save();if(SET.d3)g.translate(-2.4,-8);for(const[a,b,w,h,c]of crt){g.drawImage(crateImg(w,h,c||'#7a5a30',(a*7+b*13)|0),a,b,w,h)}g.restore();
g.font='bold 11px system-ui';g.textAlign='center';
for(const d of doors)if(!d.open&&!LV){if(SET.d3){faces3([[d.x,d.y,d.w,d.h]],12,0);g.save();g.translate(-3.6,-12)}{const di=doorImg(d.w,d.h,S.mp||0);g.drawImage(di.c,d.x-di.p,d.y-di.p,d.w+di.p*2,d.h+di.p*2)}if(SET.d3)g.restore()}
{const zm=S.zm||1;window.VX0=S.cx-280;window.VY0=S.cy-280;window.VX1=S.cx+W/zm+280;window.VY1=S.cy+H/zm+280}for(const it of ITM){if((it.lv|0)!=LV)continue;if(it.x<VX0||it.x>VX1||it.y<VY0||it.y>VY1)continue;g.font='bold 11px system-ui';if(it.t=='door'){if(!it.d.open){const tx='$'+it.c;g.font='bold 12px system-ui';g.textAlign='center';const tw=g.measureText(tx).width+14;g.fillStyle='rgba(10,12,12,.84)';g.strokeStyle='#e8c070';g.lineWidth=1.2;g.beginPath();if(g.roundRect)g.roundRect(it.x-tw/2,it.y-10,tw,20,5);else g.rect(it.x-tw/2,it.y-10,tw,20);g.fill();g.stroke();g.fillStyle=prcol(it.c);g.textBaseline='middle';g.fillText(tx,it.x,it.y+.5);g.textBaseline='alphabetic'}continue}
if(it.t=='perk'||it.t=='pap'){const m3=mach3d(it,it.t);drawMach(it);if(it.t=='pap'&&S.pp&&S.pp.it===it){try{drawPP(it,S.pp)}catch(e){}}if(m3)g.restore();continue}if(it.t=='box'){const m=S.bmv;if(m){const t=m.t,sc=t<.9?Math.max(.02,1-(t/.9)**2):Math.min(1,(t-.9)/.55+.02);g.save();g.translate(it.x,it.y);g.scale(sc,sc);g.translate(-it.x,-it.y);g.globalAlpha=Math.min(1,sc*1.5)}{const m3=mach3d(it,'box');drawBox(it);if(m3)g.restore()}if(m)g.restore();drawBMove();continue}if(it.t=='power'){const m3=mach3d(it,'power');drawPower(it);if(m3)g.restore();continue}if(it.t=='gren'){const m3=mach3d(it,'gren');drawGren(it);if(m3)g.restore();continue}if(it.t=='win'){try{drawWin(S.wins[it.i])}catch(e){}continue}if(it.t=='trap'){try{drawTrap(it)}catch(e){}continue}if(it.t=='wall'){try{drawWallBuy(it)}catch(e){}continue}if(it.t=='qpart'){try{drawQPart(it)}catch(e){}continue}if(it.t=='qbench'){try{drawQBench(it)}catch(e){}continue}if(it.t=='wwp'){try{drawWWP(it)}catch(e){}continue}g.fillStyle='#262a2e';g.fillRect(it.x-30,it.y-17,60,34);g.strokeStyle=it.col;g.lineWidth=2;g.strokeRect(it.x-30,it.y-17,60,34);g.lineWidth=1;
if(it.t=='wall'){const L=GL[it.w][0];g.save();g.translate(it.x-L/2-2,it.y+1);gun(it.w,0);g.restore();g.fillStyle=prcol(it.c);g.font='bold 8px system-ui';g.fillText('$'+it.c,it.x,it.y+14)}else{g.fillStyle=it.col;g.fillRect(it.x-26,it.y-14,52,28);g.fillStyle='#fff';g.fillText(it.t=='box'?'?':it.n.split(' ')[0],it.x,it.y+4)}}

g.lineCap='round';for(const f of S.fx){const sp=Math.hypot(f.vx,f.vy),a=Math.atan2(f.vy,f.vx);if(f.s){const al=Math.min(1,f.t*6),col=f.cc?f.cc:'255,210,120';g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba('+col+','+al+')';g.lineWidth=f.cc?2.2:1.5;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x-f.vx*.03,f.y-f.vy*.03);g.stroke();g.fillStyle='rgba(255,255,230,'+al+')';g.fillRect(f.x-.7,f.y-.7,1.4,1.4);g.restore()}else{const al=Math.min(1,f.t*3);g.fillStyle='rgba(110,8,8,'+al+')';g.beginPath();g.ellipse(f.x,f.y,1.4+Math.min(3,sp*.012),1.3,a,0,7);g.fill();g.fillStyle='rgba(60,2,2,'+al+')';g.beginPath();g.arc(f.x,f.y,.8,0,7);g.fill()}}
try{drawGrenades()}catch(e){}try{drawFX2()}catch(e){}
for(const q of S.ac){g.fillStyle='rgba(140,255,60,.35)';g.beginPath();g.arc(q.x,q.y,7,0,7);g.fill();g.fillStyle='#8f3';g.beginPath();g.arc(q.x,q.y,4,0,7);g.fill()}drawCorp();for(const q of S.z)drawZ(q);try{drawHMs()}catch(e){}g.save();for(const d of S.dr){const c={max:'#3c6',ik:'#e33',dp:'#fc3',nuke:'#fff',carp:'#d8a060',fs:'#ff8a3a'}[d.k],bob=Math.sin(S.tm*4)*3;g.globalAlpha=d.t<5&&(S.tm*8|0)%2?.3:1;g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(d.x,d.y+9,10,3.5,0,0,7);g.fill();g.globalCompositeOperation='lighter';{const h=c.length==4?'#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]:c,rg=g.createRadialGradient(d.x,d.y-4+bob,4,d.x,d.y-4+bob,26);rg.addColorStop(0,h+'88');rg.addColorStop(1,h+'00');g.fillStyle=rg;g.fillRect(d.x-26,d.y-30+bob,52,52)}g.globalCompositeOperation='source-over';g.fillStyle=c;g.beginPath();g.arc(d.x,d.y-4+bob,12,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1.6;g.stroke();g.fillStyle='#000';g.font='bold 9px system-ui';g.textAlign='center';g.fillText({max:'AMMO',ik:'KILL',dp:'2X',nuke:'NUKE',carp:'FIX',fs:'SALE'}[d.k],d.x,d.y-1+bob);g.globalAlpha=1}g.restore();g.font='bold 12px system-ui';g.textAlign='center';for(const n of S.nm){const al=Math.min(1,n.t*1.6);if(n.big){const pop=1+Math.max(0,n.t-(n.big==2?.85:.75))*2.5;g.save();g.translate(n.x,n.y);g.scale(pop,pop);g.font='900 '+(n.big==2?15:14)+'px system-ui';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,'+al*.8+')';g.strokeText(n.v,0,0);g.fillStyle='rgba('+n.c+','+al+')';g.fillText(n.v,0,0);g.restore();g.font='bold 12px system-ui'}else{g.fillStyle='rgba('+(n.c||'255,230,140')+','+al+')';g.fillText(n.v,n.x,n.y)}}
drawAmb();drawRP();drawP();if(S.p.inv>0)drawInv();
g.lineWidth=1.5;for(const t of S.tr){if(t.pp){drawTr(t);continue}g.strokeStyle=t.c;g.beginPath();g.moveTo(t.x1,t.y1);g.lineTo(t.x2,t.y2);g.stroke()}g.lineWidth=1;
g.setTransform(1,0,0,1,0,0);
if(SET.lit){const sx=(p.x-cx)*z,sy=(p.y-cy)*z,gr=g.createRadialGradient(sx,sy,100*z,sx,sy,560*z);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,'+(S.pw?.22:.6)+')');g.fillStyle=gr;g.fillRect(0,0,W,H)}else try{liteLight(cx,cy,z,p)}catch(e){}if(SET.lit)try{lightPass(cx,cy,z,p)}catch(e){}grain();try{g.save();g.setTransform(z,0,0,z,-cx*z,-cy*z);drawWfx();drawBolts();drawPings();try{drawMelee()}catch(e){}g.restore()}catch(e){}
if(S.bm){g.fillStyle='rgba(130,0,0,'+(.12+Math.sin(S.tm*3)*.04)+')';g.fillRect(0,0,W,H)}if(p.hp<p.mh*.6){g.fillStyle='rgba(150,0,0,'+(1-p.hp/(p.mh*.6))*.4+')';g.fillRect(0,0,W,H)}if(p.hurt<.3){g.fillStyle='rgba(160,0,0,'+(.3-p.hurt)*1.2+')';g.fillRect(0,0,W,H)}
if(S.hr){g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='rgba(140,30,10,.10)';g.fillRect(0,0,W,H);g.restore()}try{drawHUD2(p)}catch(e){console.warn&&console.warn(e)}g.textAlign='right';g.font='16px system-ui';g.fillStyle='#8a9';const TY=(!TRY&&SET.mm==0&&MMR&&MMR[1]<40)?Math.round(MMR[1]+MMR[3]-14):TRY;let ONE=0;if(IM=='touch'){try{let top=1e9;for(const e of document.querySelectorAll('.tb')){if(!e||!e.getClientRects().length||getComputedStyle(e).display=='none')continue;const rc=e.getBoundingClientRect();if(rc.right>W-260&&rc.top>16+TY&&rc.top<top)top=rc.top}if(50+TY+6>top)ONE=1}catch(e){}}if(S.dn){g.textAlign='center';g.font='13px system-ui';g.fillStyle='#fa8';g.fillText('DAILY - '+S.dn,W/2,20)}if(S.tt>0){g.textAlign='center';g.fillStyle='#fc3';g.font='bold 22px system-ui';g.fillText((Object.values(AL).includes(S.toast)?'★ Achievement: ':'')+S.toast,W/2,130)}
g.textAlign='center';if(S.ev)try{drawFrost()}catch(e){}try{drawTut()}catch(e){}try{drawMig()}catch(e){}drawAim();drawMini();if(MP.on){try{drawWay()}catch(e){}drawTeam()}if(MP.on&&S.p.hp<=0)drawDown();const sn=MP.on?-1:stairNear(),it=sn>=0?null:near();if(sn>=0)promptG('use',LV?'Go downstairs':'Go upstairs',PY());if(it){
promptG('use',it.t=='win'?(IM=='touch'?'Hold USE to rebuild the barricade':'Hold '+kl('use')+' to rebuild the barricade'):it.t=='trap'?trapText(it):it.t=='qpart'?'Pick up '+it.n:it.t=='qbench'?qbText():it.t=='wwp'?wwpText(it):it.n+(it.t=='wall'?' ['+wtag(it.w)+']':'')+(it.t=='perk'&&p.perk[it.k]?' – owned':(it.t=='perk'||it.t=='pap')&&!S.pw?' – needs power':it.t=='power'?(S.pw?' – already on':''):(it.t=='pap'&&S.pp?(S.pp.ph?(ppMine()?' – take '+(PP[S.pp.k]?PP[S.pp.k].pn:'your gun'):' – bench busy'):' – overclocking...'):it.t=='box'&&(S.bmv||S.bmvq)?' – moving...':it.t=='box'&&S.bx?(S.bx.ph?' – take '+WP[S.bx.k].n:' – opening...'):' – $'+cost(it))),PY())}
{const w=p.w[p.cur];if(w&&WP[w.k]&&!(p.rt>0)&&p.hp>0&&w.res>0&&w.mag<=Math.max(1,Math.ceil(WP[w.k].m*.3)))promptG('reload',(w.mag<=0?'Reload ':'Low ammo - reload ')+WP[w.k].n,PY()-(it||sn>=0?42:0))}
if(S.mt>0&&S.msg===SHOPM){try{drawShopBan()}catch(e){}}else if(S.mt>0){g.globalAlpha=Math.min(1,S.mt);g.textAlign='center';const tch=IM=='touch',land=W>H,wide=!tch&&W>=700&&MMR,rg=wide?MMR[0]-14:W,cm=W/2,mw=tch?(land?W-400:W-30):(wide?Math.max(280,Math.min(W-60,2*(rg-W/2))):W-40),tu=S.tp!=null,fs0=tu?(tch?17:(W<700?15:19)):tch?26:(W<700?22:30);g.font='bold '+fs0+'px system-ui';
const ws=String(S.msg).split(' ');const ln=[];let cu='';for(const w of ws){const t2=cu?cu+' '+w:w;if(g.measureText(t2).width>mw&&cu){ln.push(cu);cu=w}else cu=t2}ln.push(cu);
g.fillStyle='#e8d0d0';const y0=Math.round(H*(tu?.05:tch&&land?.17:.15))+fs0*.5;ln.forEach((l,i)=>g.fillText(l,cm,y0+i*(fs0+4)));g.globalAlpha=1}}
const SHOPM='\u0001shop';
function drawShopBan(){const tch=IM=='touch',n=Math.max(0,Math.ceil(S.gap||0)),al=Math.min(1,S.mt),urg=n<=5,pu=urg?.5+.5*Math.sin(S.tm*8):0;g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=al;g.textBaseline='middle';
 const t1='UPGRADE SHOP OPEN',a1=(tch?'Tap $':'Press '+kl('shop'))+' to shop  ·  next round in ',a2=n+'s';
 g.font='800 13px system-ui';try{g.letterSpacing='3px'}catch(e){}const w1=g.measureText(t1).width;try{g.letterSpacing='0px'}catch(e){}g.font='600 11.5px system-ui';const w2=g.measureText(a1).width;g.font='800 12px system-ui';const w3=g.measureText(a2).width;
 const w=Math.max(w1+26,w2+w3)+34,h=48,x=Math.round(W/2-w/2),y=Math.round((SAI.t||0)+(tch?8:12));
 g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=14;g.fillStyle='rgba(16,11,10,.86)';g.beginPath();g.roundRect?g.roundRect(x,y,w,h,12):g.rect(x,y,w,h);g.fill();g.shadowBlur=0;
 g.strokeStyle='rgba('+(urg?'255,120,70,':'200,60,45,')+(.55+.4*pu)+')';g.lineWidth=1.2;g.stroke();
 const gl=g.createLinearGradient(x,0,x+w,0);gl.addColorStop(0,'rgba(220,50,40,0)');gl.addColorStop(.5,'rgba(255,90,60,.9)');gl.addColorStop(1,'rgba(220,50,40,0)');g.fillStyle=gl;g.fillRect(x+12,y,w-24,2);
 const ix=W/2-(w1+26)/2+7,iy=y+17;g.strokeStyle='#ffb35a';g.lineWidth=1.7;g.beginPath();g.moveTo(ix-6,iy-3);g.lineTo(ix+6,iy-3);g.lineTo(ix+5,iy+6);g.lineTo(ix-5,iy+6);g.closePath();g.stroke();g.beginPath();g.arc(ix,iy-3,3,Math.PI,0);g.stroke();
 g.textAlign='left';g.font='800 13px system-ui';try{g.letterSpacing='3px'}catch(e){}g.fillStyle='#f4dcc0';g.fillText(t1,ix+12,iy+.5);try{g.letterSpacing='0px'}catch(e){}
 const sx=W/2-(w2+w3)/2;g.font='600 11.5px system-ui';g.fillStyle='#b8ada4';g.fillText(a1,sx,y+35);g.font='800 12px system-ui';g.fillStyle=urg?'#ff7a4a':'#ffb35a';g.fillText(a2,sx+w2,y+35);
 g.restore()}
function drawZ(q){if(q.t=='dog'){drawDog(q);return}if(q.t=='boss')try{bossTele(q)}catch(e){}if(q.lift>0){const h=q.lift;g.save();g.fillStyle='rgba(0,0,0,'+(.3*(1-h*.5))+')';g.beginPath();g.ellipse(q.x+2,q.y+4,14,10,0,0,7);g.fill();g.translate(q.x,q.y-h*12);const k=1+h*.2;g.rotate(q.a);g.scale(k*(1+h*.12),k);g.rotate(-q.a);g.translate(-q.x,-q.y);drawZ2(q);g.restore()}else drawZ2(q);if(q.gd){g.save();g.fillStyle='#ffe0a0';g.font='bold 11px system-ui';g.textAlign='center';g.fillStyle=q.gd==2?'#ffb070':'#ffe0a0';g.fillText(q.gd==2?'THE ABOMINATION':'GUARDIAN',q.x,q.y-46);g.restore()}if(q.bn>0){g.save();g.globalCompositeOperation='lighter';const f=S.tm*18+q.x;for(let i=0;i<4;i++){const a=f+i*1.7,rr=6+Math.sin(a*1.3)*3;g.fillStyle=i%2?'rgba(255,200,60,.5)':'rgba(255,90,20,.55)';g.beginPath();g.arc(q.x+Math.cos(a)*5,q.y-4-Math.abs(Math.sin(a))*8,rr*.6,0,7);g.fill()}g.restore()}}function drawZo(q){if(q.t=='boss')q.col=['#7a4a8a','#8a3a3a','#3a7a8a','#4a7a2a','#3a3a5a'][q.bk%5];if(q.t=='bomb')q.sh=(S.tm*8|0)%2?'#e80':'#a40';const s=q.t=='boss'?2.3:q.t=='brute'?1.4:1,w=Math.sin(S.tm*(q.t=='run'?14:7)+q.ph);g.save();g.translate(q.x,q.y);
g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(2,3,15*s,12*s,0,0,7);g.fill();g.rotate(q.a);g.scale(s,s);
g.fillStyle=q.col;g.fillRect(8+w*3,-15,16,6);g.fillRect(8-w*3,9,16,6);g.fillStyle='#8a1a1a';g.fillRect(21+w*3,-15,3,6);g.fillRect(21-w*3,9,3,6);
g.fillStyle=q.sh;g.beginPath();g.ellipse(-1,0,10,16,0,0,7);g.fill();g.fillStyle='rgba(0,0,0,.3)';g.fillRect(-6,-4,8,2);g.fillRect(-4,5,7,2);
g.fillStyle=q.col;g.beginPath();g.arc(2,0,8,0,7);g.fill();g.fillStyle='#2a1c14';g.beginPath();g.arc(-1,0,6,1.6,4.7);g.fill();
g.fillStyle=q.t=='run'?'#fa0':'#e22';g.fillRect(7,-4,2,2);g.fillRect(7,2,2,2);g.fillStyle='#500';g.fillRect(9,-1,1,3);g.restore();if(q.t=='boss'){g.fillStyle='#400';g.fillRect(q.x-30,q.y-42,60,6);g.fillStyle='#e22';g.fillRect(q.x-30,q.y-42,60*Math.max(0,q.hp)/q.mh,6)}}
function drawInv(){const p=S.p,t=S.tm,a=Math.min(1,p.inv/.6)*(.55+.2*Math.sin(t*9));g.save();g.strokeStyle='rgba(130,210,255,'+a+')';g.fillStyle='rgba(130,210,255,'+a*.18+')';g.lineWidth=2.5;g.beginPath();g.arc(p.x,p.y,24+Math.sin(t*7)*1.5,0,7);g.fill();g.stroke();g.restore()}
function drawP(){drawP2()}function drawPo(){const p=S.p,w=p.w[p.cur],[L,C]=GL[w.k];g.save();g.translate(p.x,p.y);g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(2,3,15,12,0,0,7);g.fill();g.rotate(S.ang);
g.fillStyle=C;g.fillRect(8,-3,L,6);if(w.up){g.fillStyle='#f90';g.fillRect(8,-1,L,2)}if(w.k=='snp'){g.fillStyle='#111';g.fillRect(16,-6,8,3)}
g.fillStyle='#2f4a2f';g.beginPath();g.ellipse(0,0,8,15,0,0,7);g.fill();g.fillStyle='#d9a67a';g.fillRect(4,-9,14,4);g.fillRect(4,5,Math.max(10,L*.6),4);
g.fillStyle='#3a5a3a';g.beginPath();g.arc(0,0,8,0,7);g.fill();g.strokeStyle='#1a2a1a';g.stroke();g.fillStyle='#8cf';g.fillRect(3,-4,3,8);
if(S.fl>0){g.fillStyle=w.k=='plas'?'#4cf':'#ffd070';g.beginPath();g.arc(8+L+6,0,7,0,7);g.fill()}g.restore()}
const SET=Object.assign({vib:1,fs:0,mm:0,mus:1,shk:1,lit:1,d3:1,dn:1,q:2,br:100,cs:100,ts:100,rq:2,mv:100,gore:1,grn:1,shl:1,fps:0,cap:0},(()=>{let o=null;try{o=JSON.parse(localStorage.getItem('usSet'))}catch(e){}if(!o||typeof o!='object')try{o=JSON.parse(localStorage.getItem('usSetBak'))}catch(e){}return o&&typeof o=='object'?o:{}})());if(SET.mm&&typeof SET.mm=='object'){SET.nm=SET.mm;SET.mm=0}if(SET.m!=279){if(!SET.m){SET.lit=1;if(SET.q<1)SET.q=2;try{if(matchMedia('(pointer:coarse)').matches)SET.qa=1}catch(e){}}SET.fs=1;SET.m=279}
if(SET.aa==null){try{SET.aa=(matchMedia('(pointer:coarse)').matches&&!matchMedia('(any-pointer:fine)').matches)?1:0}catch(e){SET.aa=0}}
function sv(){if(SET.mm&&typeof SET.mm=='object'){SET.nm=SET.mm;SET.mm=0}SET.t=Date.now();try{const j=JSON.stringify(SET);localStorage.setItem('usSet',j);localStorage.setItem('usSetBak',j)}catch(e){}cloudQ()}
let CLD=null,CLT=0;
let CLP=0;function cloudQ(){clearTimeout(CLT);CLP=1;CLT=setTimeout(saveNow,1200)}
function saveNow(){CLP=0;cloudPut();exePut()}
const EXE=location.hostname=='127.0.0.1'&&location.protocol=='http:';
let HIST=[];try{HIST=JSON.parse(localStorage.getItem('usHist')||'[]');if(!Array.isArray(HIST))HIST=[]}catch(e){HIST=[]}
function histSave(){try{localStorage.setItem('usHist',JSON.stringify(HIST))}catch(e){}}
function histAdd(r){HIST.unshift(r);HIST.length=Math.min(HIST.length,60);histSave();cloudQ()}
function savePack(){return{set:SET,best:BEST,ach:AH,hist:HIST,tut:TPI()===null?1:0,t:Date.now()}}
async function exePut(){if(!EXE)return;try{await fetch('/__save',{method:'POST',body:JSON.stringify(savePack()),keepalive:true})}catch(e){}}
async function exeGet(){if(!EXE)return;try{const r=await fetch('/__save');if(r.status!=200)return exePut();const d=await r.json();mergeSave(d,false);if((SET.t||0)>((d.set&&d.set.t)||0))exePut()}catch(e){}}
addEventListener('pagehide',()=>{if(CLP){clearTimeout(CLT);saveNow()}});document.addEventListener('visibilitychange',()=>{if(document.hidden&&CLP){clearTimeout(CLT);saveNow()}});
async function cloudRef(){if(CLD)return CLD;try{const db=await claude.use('db'),u=await claude.use('user');if(!db||!u)return null;const id=await u.id();if(!id)return null;return CLD=db.collection('data/users/'+id).doc('save')}catch(e){return null}}
async function cloudPut(){try{const r=await cloudRef();if(!r||DEV)return;await r.set(savePack())}catch(e){}}
function applySave(){try{kbHow()}catch(e){}try{applyCur()}catch(e){}applyBS();VOL=SET.vol==null?.7:SET.vol;SFV=SET.sv==null?1:SET.sv/100;applyBr();rs();if(window.layoutTB)layoutTB();MAP=Math.max(0,Math.min(MAPS.length-1,SET.map|0));DIFF=Math.max(0,Math.min(4,SET.df==null?1:SET.df|0));const a=document.getElementById('b3'),b=document.getElementById('b4');if(a)a.textContent='Map: '+MAPS[MAP].n;if(b)b.textContent='Difficulty: '+['Easy','Normal','Hard','HELLBOUND','NIGHTMARE'][DIFF]}
function mergeSave(d,force){let ch=0;if(d.set&&(force||(d.set.t||0)>(SET.t||0))){Object.assign(SET,d.set);try{localStorage.setItem('usSet',JSON.stringify(SET))}catch(e){}ch=1}if(d.best>BEST){BEST=d.best;try{localStorage.setItem('usBest',BEST)}catch(e){}}if(d.ach){let c2=0;for(const k in d.ach)if(!AH[k]){AH[k]=1;c2=1}if(c2)try{localStorage.setItem('usAch',JSON.stringify(AH))}catch(e){}}if(d.tut)try{localStorage.setItem('usTut',1)}catch(e){}if(Array.isArray(d.hist)&&d.hist.length){const seen=new Set(HIST.map(x=>x.t)),add=d.hist.filter(x=>x&&x.t&&!seen.has(x.t));if(add.length){HIST=HIST.concat(add).sort((a,b)=>b.t-a.t).slice(0,60);histSave();ch=1}}if(ch)applySave();return ch}
async function cloudGet(){try{const r=await cloudRef();if(!r)return;const s=await r.get();if(!s.exists){cloudPut();return}const d=s.data();if(!d)return;mergeSave(d,false);if((SET.t||0)>((d.set&&d.set.t)||0))cloudQ()}catch(e){}}
function saveCode(){return btoa(unescape(encodeURIComponent(JSON.stringify({set:SET,best:BEST,ach:AH,tut:TPI()===null?1:0}))))}
const b64u=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},ub64=t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';const b=atob(t),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
async function zip(str,inv){const cs=inv?new DecompressionStream('deflate-raw'):new CompressionStream('deflate-raw'),w=cs.writable.getWriter();w.write(inv?str:new TextEncoder().encode(str));w.close();const u=new Uint8Array(await new Response(cs.readable).arrayBuffer());return inv?new TextDecoder().decode(u):u}
async function saveCode2(){const o={set:SET,best:BEST,ach:AH,hist:HIST,tut:TPI()===null?1:0};try{if(!window.CompressionStream)throw 0;return 'US2.'+b64u(await zip(JSON.stringify(o)))}catch(e){return saveCode()}}
async function saveRead(v){v=String(v||'').trim();const m=v.match(/US2\.[A-Za-z0-9_-]+/);if(m)return JSON.parse(await zip(ub64(m[0].slice(4)),1));const t=pcode(v);return JSON.parse(decodeURIComponent(escape(atob(t))))}
async function saveExport(){const c=await saveCode2(),m=document.getElementById('scm'),t=document.getElementById('sci');try{await navigator.clipboard.writeText(c);m.textContent='Save code copied. Paste it on your other device in Settings › Save.'}catch(e){t.value=c;t.select();m.textContent='Copy the code from the box and paste it on your other device.'}}
async function saveShare(){const c=await saveCode2();shareTxt('My Undead Siege save. Open Settings › Save on the other device and paste this code:\n\n'+c,document.getElementById('scm'))}
async function saveQR(){qrShow(await saveCode2(),'Your save code')}
function saveScan(){qrScan(v=>{const t=document.getElementById('sci');if(t)t.value=v;SVCF=0;saveImport()})}
let SVCF=0;async function saveImport(){const m=document.getElementById('scm'),v=document.getElementById('sci').value.trim();try{const d=await saveRead(v);if(!d||!d.set)throw 0;const cur=lvOf(prg().xp).L,cp=(prg().pr|0),nl=(()=>{try{return lvOf((d.set.prog||{}).xp|0).L}catch(e){return 1}})(),np=((d.set.prog||{}).pr|0);if(!SVCF){SVCF=1;m.innerHTML=`This device: <b>${cp?'P'+cp+' ':''}Level ${cur}</b> → code: <b>${np?'P'+np+' ':''}Level ${nl}</b>. Tap <b>Load code</b> again to replace this device's progress and settings.`;setTimeout(()=>{SVCF=0},15000);return}SVCF=0;d.set.t=Date.now();mergeSave(d,true);sv();openSet(SETFP,1);const m2=document.getElementById('scm');if(m2)m2.textContent='Loaded! Your progress is on this device now.';try{snd('perk')}catch(e){}}catch(e){SVCF=0;m.textContent='That code does not look right. Copy the whole code and try again.'}}
const TUT=[['Move around',()=>IM=='touch'?'Drag your left thumb to walk':IM=='pad'?'Move with the left stick':'Walk with '+[kc('up'),kc('left'),kc('down'),kc('right')].map(x=>kn(x)).join('')],
 ['Kill a zombie',()=>IM=='touch'?'Drag your right thumb to aim - it shoots by itself':IM=='pad'?'Aim with the right stick, shoot with '+kl('shoot'):'Aim with the mouse, click to shoot'],
 ['Reload',()=>IM=='touch'?'Tap the RELOAD button':'Press '+kl('reload')+' to reload'],
 ['Use your knife',()=>IM=='touch'?'Tap MELEE when a zombie is close - it saves ammo':IM=='pad'?'Press LT when a zombie is close':'Press '+kn(kc('mel'))+' or right-click when a zombie is close'],
 ['Spend your points',()=>'Kills earn points. Walk up to a door, wall gun or perk machine and '+(IM=='touch'?'tap USE':'press '+kl('use'))+' to buy it'],
 ['Survive the round',()=>'Kill every zombie to finish round 1. Between rounds you can open the shop']];
function tutTick(dt){const p=S.p;if(!S.tu)S.tu={i:0,t:0,x0:p.x,y0:p.y,ok:0};const u=S.tu;u.t+=dt;if(u.ok>0){u.ok-=dt;if(u.ok<=0){u.i++;u.t=0;if(u.i>=TUT.length){S.tu=null;S.tp=null;tutDone();S.msg='Tutorial complete - good luck out there!';S.mt=3.5;try{snd('perk')}catch(e){}}}return}
 const i=u.i,dn=i==0?Math.hypot(p.x-u.x0,p.y-u.y0)>160:i==1?(S.kc|0)>=1:i==2?!!S.tuR:i==3?(p.mlc|0)>=1:i==4?(doors.some(d=>d.open)||p.w.length>1||Object.keys(p.perk||{}).some(k=>p.perk[k])||(p.at0!=null)):i==5?S.round>=2:0;if(i==2&&u.t<.05)S.tuR=0;if(dn){u.ok=.9;try{snd('buy')}catch(e){}}}
function tutDone(){try{localStorage.setItem('usTut',1)}catch(e){}}
function tutSkip(){if(S){S.tu=null;S.tp=null}tutDone();try{resume()}catch(e){}}
function tutReplay(){try{localStorage.removeItem('usTut')}catch(e){}pz.style.display='none';DAILY=0;try{if(MP.on)return}catch(e){}init()}
function drawFrost(){g.save();g.setTransform(1,0,0,1,0,0);const r=Math.max(W,H)*.75,gr=g.createRadialGradient(W/2,H/2,r*.55,W/2,H/2,r);gr.addColorStop(0,'rgba(170,215,255,0)');gr.addColorStop(1,'rgba(200,230,255,.22)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}
function drawTut(){const u=S&&S.tu;if(!u||S.tp==null||MP.on||state!='play')return;const t=TUT[Math.min(u.i,TUT.length-1)],w=Math.min(W-40,IM=='touch'?380:420),x=W/2-w/2,ok=u.ok>0;g.save();g.font='12px system-ui';const words=t[1]().split(' '),ln=[''];for(const wd of words){const tr=(ln[ln.length-1]+' '+wd).trim();if(g.measureText(tr).width>w-24&&ln[ln.length-1])ln.push(wd);else ln[ln.length-1]=tr}const L=ln.slice(0,2),h=34+L.length*15,y=PY()-h-(IM=='touch'?24:30);
 g.globalAlpha=.94;g.fillStyle='rgba(10,12,11,.82)';g.strokeStyle=ok?'#6fe08a':'rgba(255,90,77,.7)';g.lineWidth=1.5;g.beginPath();g.roundRect?g.roundRect(x,y,w,h,10):g.rect(x,y,w,h);g.fill();g.stroke();
 g.textAlign='left';g.textBaseline='middle';g.font='800 10px system-ui';g.fillStyle=ok?'#6fe08a':'#ff7a6a';g.fillText('TUTORIAL '+(u.i+1)+'/'+TUT.length,x+12,y+14);g.font='700 14px system-ui';g.fillStyle='#f0e8e0';g.fillText((ok?'✓ ':'')+t[0],x+100,y+14);g.font='12px system-ui';g.fillStyle='#c8cfc9';L.forEach((l,k)=>g.fillText(l,x+12,y+33+k*15));
 for(let k=0;k<TUT.length;k++){g.fillStyle=k<u.i||(k==u.i&&ok)?'#6fe08a':k==u.i?'#ff7a6a':'rgba(255,255,255,.2)';g.fillRect(x+w-12-(TUT.length-k)*11,y+11,8,4)}g.restore()}
function TPM(i){const k=a=>kn(kc(a));if(i==0)return k('up')+k('left')+k('down')+k('right')+' / left stick to move, mouse / right stick to aim and shoot';if(i==1)return 'Hits earn points. Press '+k('use')+' near doors and wall guns to buy them';if(i==2)return k('reload')+' reload \u00b7 '+k('gren')+' grenade \u00b7 '+k('sprint')+' sprint \u00b7 '+k('pause')+' pause \u00b7 '+k('shop')+' shop between rounds';return TP[i]}
const TP=['WASD / left stick to move, mouse / right stick to aim and shoot','Hits earn points. Press E near doors and wall guns to buy them','R reload · G grenade · Shift sprint · P pause · U shop between rounds','Find the Power Switch in the far room to turn the lights on'];
function TPI(){try{return localStorage.getItem('usTut')?null:0}catch(e){return null}}
async function lbSubmit(){try{if(DAILY||DEV||MP.on)return;const db=await claude.use('db'),u=await claude.use('user');if(!db||!u)return;const id=await u.id();if(!id)return;const r=db.collection('scores').doc(id),s=await r.get(),d=s.exists?s.data():null,o=Object.assign({},d||{}),D=DIFF|0;let ch=0;if(!d||S.round>(d.round|0)||(S.round==(d.round|0)&&S.p.pts>(d.pts|0))){o.round=S.round;o.pts=S.p.pts|0;ch=1}if(S.round>(o['r'+D]|0)||(S.round==(o['r'+D]|0)&&S.p.pts>(o['p'+D]|0))){o['r'+D]=S.round;o['p'+D]=S.p.pts|0;ch=1}if(ch){o.t=Date.now();await r.set(o)}}catch(e){}}
let LBD=-1;async function lbShow(){updCheck();try{const db=await claude.use('db'),u=await claude.use('user'),el=document.getElementById('lb');if(!db||!u||!el)return;const F=LBD<0?'round':'r'+LBD,PF=LBD<0?'pts':'p'+LBD;let docs=[];try{docs=(await db.collection('scores').orderBy(F,'desc').limit(25).get()).docs}catch(e){docs=(await db.collection('scores').get()).docs}
 let rows=docs.map(d=>({id:d.id,r:d.data()[F]|0,p:d.data()[PF]|0})).filter(x=>x.r>0).sort((a,b)=>b.r-a.r||b.p-a.p).slice(0,10);const ps=rows.length?await u.profiles(rows.map(x=>x.id)):{};
 const DL=['All','Easy','Normal','Hard','Hellbound','Nightmare'];el.innerHTML=`<div style='font-weight:bold;letter-spacing:2px;margin-bottom:4px'>TOP SURVIVORS</div><div class='lbdt'>${DL.map((l,i)=>`<button class='${LBD==i-1?'on':''}' onclick='LBD=${i-1};lbShow()'>${l}</button>`).join('')}</div>`;
 if(!rows.length){const e=document.createElement('div');e.style.opacity='.7';e.textContent='No scores on '+DL[LBD+1]+' yet. Be the first!';el.appendChild(e)}
 rows.forEach((x,i)=>{const row=document.createElement('div');row.textContent=(i+1)+'. '+((ps[x.id]&&ps[x.id].name)||'Player')+' - round '+x.r+' ($'+x.p+')';el.appendChild(row)})}catch(e){}}
lbShow();
const GC=new Map();
const GSPEC={pistol:{a:'pistol'},mg:{a:'pistol',st:'wire'},deagle:{a:'pistol',big:1},mauler:{a:'pistol',big:1,comp:1},twin:{a:'twin'},rev:{a:'rev'},judge:{a:'rev',big:1,gold:1},plas:{a:'epistol',gl:'#55ddff'},
smg:{a:'smg',st:'fold',opt:'dot'},pdw:{a:'pdw'},hornet:{a:'smg',st:'wire',acc:'#d8c040',opt:'dot'},ghost:{a:'smg',st:'fold',sup:1,opt:'dot'},nail:{a:'nail'},
rifle:{a:'rifle',opt:'acog'},carb:{a:'rifle',short:1,opt:'dot',tan:1},dmr:{a:'rifle',opt:'scope',long:1,wood:1},bpup:{a:'bpup',opt:'dot'},burst:{a:'rifle',opt:'dot',carry:1},
shot:{a:'shot'},sawn:{a:'sawn'},auto:{a:'shot',drum:1,poly:1},slug:{a:'shot',opt:'dot',poly:1},brawl:{a:'shot',poly:1,acc:'#c33'},
lmg:{a:'lmg'},ripper:{a:'lmg',acc:'#c83'},mini:{a:'mini'},tempest:{a:'mini',acc:'#c8a040',n:4},
snp:{a:'snp',wood:1},widow:{a:'snp',tan:1,sup:1},
rail:{a:'energy',gl:'#7ff',rails:1},arc:{a:'energy',gl:'#c8f',orb:1},pulse:{a:'energy',gl:'#5cf',seg:1},tesla:{a:'energy',gl:'#8ef',coil:1},nova:{a:'energy',gl:'#6fffe0',orb:1,ring:1},ww0:{a:'energy',gl:'#bfe8ff',ring:1},ww1:{a:'energy',gl:'#ffe14a',coil:1},ww2:{a:'energy',gl:'#ff7a2a',orb:1},ww3:{a:'energy',gl:'#c08aff',orb:1,ring:1},ww4:{a:'energy',gl:'#9af4ff',seg:1},ww5:{a:'energy',gl:'#ff4ad8',coil:1,ring:1},ww6:{a:'energy',gl:'#9aff5a',orb:1},
falcon:{a:'pistol',comp:1},sheriff:{a:'rev',big:1},razor:{a:'smg',st:'wire',acc:'#e03030',opt:'dot'},sentinel:{a:'rifle',opt:'scope',tan:1,carry:1},breacher:{a:'shot',acc:'#e8a020',opt:'dot'},bastion:{a:'lmg',acc:'#4a88c8'},eagle:{a:'snp',wood:1,tan:1},photon:{a:'energy',gl:'#ffd24a',seg:1,ring:1},ion:{a:'energy',gl:'#ff6a6a',orb:1,rails:1},juggernaut:{a:'mini',acc:'#c04030',n:3},volt:{a:'energy',gl:'#5affc8',coil:1,seg:1},
flame:{a:'flame'},xbow:{a:'xbow'},thump:{a:'thump'},rocket:{a:'rocket'}};

/* ===== Gun finish: bevel light, metal grain, worn edges (baked once per gun/camo) ===== */
function camoShade(cv,B,mild){try{const W=cv.width,H=cv.height,a=B.getContext('2d').getImageData(0,0,W,H).data,cx=cv.getContext('2d'),im=cx.getImageData(0,0,W,H),d=im.data;let sum=0,n=0;for(let i=0;i<a.length;i+=4)if(a[i+3]>200){sum+=a[i]*.3+a[i+1]*.59+a[i+2]*.11;n++}const avg=Math.max(8,sum/Math.max(1,n));
 for(let i=0;i<d.length;i+=4){if(a[i+3]<10)continue;const l=a[i]*.3+a[i+1]*.59+a[i+2]*.11;let f=l/avg;f=f<1?.3+.7*Math.pow(f,.9):1+Math.min(.7,(f-1)*.6);if(mild)f=1+(f-1)*.55;if(f<=1){d[i]*=f;d[i+1]*=f;d[i+2]*=f}else{const t=f-1;d[i]+=(255-d[i])*t;d[i+1]+=(255-d[i+1])*t;d[i+2]+=(255-d[i+2])*t}}cx.putImageData(im,0,0)}catch(e){}}
function gunPass(cv,K,cm){if(!cv||SET.q<1)return;const W=cv.width,H=cv.height,mk=()=>{const t=document.createElement('canvas');t.width=W;t.height=H;return t},S0=mk(),s=S0.getContext('2d');s.drawImage(cv,0,0);s.globalCompositeOperation='source-in';s.fillStyle='#000';s.fillRect(0,0,W,H);
 const c=cv.getContext('2d');c.save();c.setTransform(1,0,0,1,0,0);
 const edge=(dx,dy,col,a,mode)=>{const T=mk(),t=T.getContext('2d');t.drawImage(S0,0,0);t.globalCompositeOperation='destination-out';t.drawImage(S0,dx,dy);t.globalCompositeOperation='source-in';t.fillStyle=col;t.fillRect(0,0,W,H);c.globalCompositeOperation=mode||'source-over';c.globalAlpha=a;c.drawImage(T,0,0)};
 const d=Math.max(1,K*.55);edge(0,d,'#fff',.32,'screen');edge(0,-d,'#000',.38);edge(d*.8,0,'#fff',.12,'screen');
 // grain
 const N=mk(),nx=N.getContext('2d');nx.fillStyle=nx.createPattern(rlNoise(),'repeat');nx.setTransform(Math.max(.5,K/5),0,0,Math.max(.5,K/5),0,0);nx.fillRect(0,0,W*5,H*5);nx.setTransform(1,0,0,1,0,0);nx.globalCompositeOperation='destination-in';nx.drawImage(S0,0,0);c.globalCompositeOperation='overlay';c.globalAlpha=.18;c.drawImage(N,0,0);
 // worn paint on the edges (shows bare metal) for camos
 if(cm&&cm<10){const E=mk(),e2=E.getContext('2d');e2.drawImage(S0,0,0);e2.globalCompositeOperation='destination-out';const r=K*.9;for(let i=0;i<8;i++){const a=i/8*6.283;e2.globalAlpha=.5;e2.drawImage(S0,Math.cos(a)*r,Math.sin(a)*r)}e2.globalAlpha=1;e2.globalCompositeOperation='destination-in';e2.fillStyle=e2.createPattern(rlNoise(),'repeat');const Q=mk(),q=Q.getContext('2d');q.fillStyle=q.createPattern(rlNoise(),'repeat');q.setTransform(K/2,0,0,K/2,0,0);q.fillRect(0,0,W,H);q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-in';q.drawImage(E,0,0);
  c.globalCompositeOperation='source-atop';c.globalAlpha=.55;c.filter&&0;const Z=mk(),z=Z.getContext('2d');z.drawImage(Q,0,0);z.globalCompositeOperation='source-in';z.fillStyle='#9a9c9e';z.fillRect(0,0,W,H);c.drawImage(Z,0,0)}
 c.restore()}
let TGQ=[];
/* Trigger guards are placed last: each one is fitted into the real gap between the grip and whatever sits in front of it (mag, drum, launcher), and hung right under the body, so it never sinks into a mag or the receiver. */
function trigPlace(c,cv){if(!TGQ.length)return;const W=cv.width,H=cv.height;let D;try{const tc=trigPlace.c||(trigPlace.c=document.createElement('canvas'));if(tc.width!=W||tc.height!=H){tc.width=W;tc.height=H}const tx=tc.getContext('2d',{willReadFrequently:true});tx.clearRect(0,0,W,H);tx.drawImage(cv,0,0);D=tx.getImageData(0,0,W,H).data}catch(e){D=null}
for(const[x,m]of TGQ){c.save();c.setTransform(m);
const op=(gx,gy)=>{if(!D)return 0;const px=Math.round(m.a*gx+m.c*gy+m.e),py=Math.round(m.b*gx+m.d*gy+m.f);if(px<0||py<0||px>=W||py>=H)return 0;return D[(py*W+px)*4+3]>60};
// body underside: lowest "ceiling" over the guard zone
let bot=9;for(let gx=x+.6;gx<=x+6.2;gx+=.4){let gy=-1;if(!op(gx,gy))continue;while(gy<9&&op(gx,gy))gy+=.15;bot=Math.min(bot,gy)}
if(bot>6)bot=2;const top=bot-.35,row=top+1.4;
// grip front edge on that row
let r=x-1.2;if(op(r,row)){while(r<x+4&&op(r,row))r+=.1}else{r=x;}
let rear=Math.max(r-.25,x-1.2),f=rear+.6;while(f<rear+6.6&&!op(f,row)&&!op(f,row+1.6))f+=.1;
let w=Math.min(6.2,f-rear-.35);if(w<3.6)w=3.6;const d=Math.min(3.6,1.6+w*.33);
const P=()=>{c.beginPath();c.moveTo(rear,top);c.lineTo(rear,top+d*.55);c.quadraticCurveTo(rear+.3,top+d,rear+w*.5,top+d);c.lineTo(rear+w*.88,top+d*.85);c.quadraticCurveTo(rear+w,top+d*.6,rear+w,top)};
c.lineCap='round';c.lineJoin='round';c.strokeStyle='rgba(200,205,215,.18)';c.lineWidth=1.5;P();c.stroke();c.strokeStyle='#17171a';c.lineWidth=.85;P();c.stroke();
const tx=rear+w*.42;c.strokeStyle='#8a8a90';c.lineWidth=.5;c.beginPath();c.moveTo(tx,top+.1);c.quadraticCurveTo(tx+.6,top+d*.45,tx-.2,top+d*.72);c.stroke();c.restore()}TGQ=[]}
function gBuild(k,up,cm,KK){up=up?1:0;cm=up?0:(cm|0);const hq=SET.q>=2?1:0,key=k+'|'+hq+'|'+up+'|'+cm+(KK?'|K'+KK:'');let e=GC.get(key);if(e)return e;const L=GL[k][0],C=GL[k][1],K=KK||(hq?6:4),x0=-18,y0=-16,w=L+34,h=36;
const cv=document.createElement('canvas');cv.width=Math.ceil(w*K);cv.height=Math.ceil(h*K);const c=cv.getContext('2d');c.setTransform(K,0,0,K,-x0*K,-y0*K);c.lineJoin='round';c.lineCap='round';
try{TGQ=[];gDraw(c,k,L,C,GSPEC[k]||{a:'rifle'},hq,up);gKit(c,k,L,0);gKit2(c,k,L,0);gFx(c,k,L,0,up);if(up)gUp(c,k,L,w,h,x0,y0,hq);trigPlace(c,cv);if(cm){const B=document.createElement('canvas');B.width=cv.width;B.height=cv.height;B.getContext('2d').drawImage(cv,0,0);gCamo(c,k,L,w,h,x0,y0,cm);if(SET.q>=1)camoShade(cv,B,cm>=10)}}catch(x){console.warn&&console.warn('gun',k,x)}
try{gunPass(cv,K,cm)}catch(x){}e={c:cv,x:x0,y:y0,w,h};GC.set(key,e);return e}
function gDraw(c,k,L,C,o,hq,up){const mg=up?1.35:1;
const rr=(x,y,w,h,r)=>{c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,Math.max(0,Math.min(r||0,w/2,h/2)));else c.rect(x,y,w,h)};
const M=(y,h,b)=>zLg(c,0,y,0,y+h,[mixc(b,'#fff',.38),mixc(b,'#fff',.08),b,mixc(b,'#000',.5)]);
const ol=(a)=>{c.strokeStyle='rgba(0,0,0,'+(a||.7)+')';c.lineWidth=.35;c.stroke()};
const box=(x,y,w,h,b,r=.5,a)=>{c.fillStyle=M(y,h,b);rr(x,y,w,h,r);c.fill();ol(a);if(h>1.6){c.fillStyle='rgba(255,255,255,.18)';c.fillRect(x+.3,y+.25,Math.max(0,w-.6),.35)}};
const poly=(pts,b)=>{let y1=1e9,y2=-1e9;for(const p of pts){y1=Math.min(y1,p[1]);y2=Math.max(y2,p[1])}c.fillStyle=M(y1,y2-y1,b);c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();ol()};
const grain=(x,y,w,h)=>{c.save();rr(x,y,w,h,.6);c.clip();c.strokeStyle='rgba(30,15,5,.35)';c.lineWidth=.22;const R=zRng(k.length*91+x*7|0);for(let i=0;i<7;i++){const yy=y+R()*h;c.beginPath();c.moveTo(x,yy);c.bezierCurveTo(x+w*.3,yy+(R()-.5)*1.4,x+w*.6,yy+(R()-.5)*1.4,x+w,yy+(R()-.5));c.stroke()}c.restore()};
const teeth=(x,y,w,col)=>{c.fillStyle=col||'#0d0d0f';for(let i=x;i<x+w-.6;i+=1.3)c.fillRect(i,y,.65,.7)};
const vents=(x,y,w,h,n)=>{c.fillStyle='rgba(0,0,0,.75)';const s=w/n;for(let i=0;i<n;i++){rr(x+i*s+s*.25,y,s*.5,h,.3);c.fill()}};
const glow=(col,f)=>{c.save();c.shadowColor=col;c.shadowBlur=2.2;c.fillStyle=col;f();c.fill();c.restore()};
const trig=(x)=>{TGQ.push([x,c.getTransform()])};
const grip=(x,col,ang)=>{poly([[x,1.4],[x+5.6,1.4],[x+4.6+ang,10],[x-.6+ang,10.4]],col||'#1c1d1f');c.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<14;i++)c.fillRect(x+.8+((i*1.7)%4)+ang*(i/14),2.6+i*.52,.4,.4);c.fillStyle='rgba(0,0,0,.4)';c.fillRect(x-.4+ang,9.4,5.2,.8)};
const pol='#232527',blk='#1a1b1d',stl='#7d8187',dk='#2b2d30',wd='#6b4628',tan='#8a7a5a';
const optic=(t,x)=>{if(t=='dot'){box(x,-6.2,6,2.6,'#1a1b1d',.8);c.fillStyle='#0a0a0a';c.fillRect(x+5.4,-5.9,.8,2);c.fillStyle='rgba(255,60,40,.9)';c.fillRect(x+5.6,-5.3,.4,.6);box(x+1.6,-4,2.4,1,'#111',.2)}
if(t=='acog'){box(x,-7.4,10,3.2,'#2a2b2c',.9);box(x-1,-7.8,2.6,4,'#202122',.8);box(x+8.6,-8,2.8,4.4,'#202122',.8);c.fillStyle=zLg(c,0,-8,0,-3.6,['#9fe3ff','#2a7aa8','#0a2030']);c.fillRect(x+11,-7.6,.6,3.6);c.fillStyle='#c8a040';c.fillRect(x+4,-8,1.6,.8);box(x+2,-4.4,6,1.2,'#111',.2)}
if(t=='scope'){const sl=Math.max(12,L*.42);box(x,-7.6,sl,3,'#151618',1.2);box(x-1.6,-8.6,3.6,5,'#1b1c1e',1);box(x+sl-2.4,-9,4.2,5.8,'#1b1c1e',1);box(x+sl*.4,-9.4,2.2,1.6,'#2a2b2d',.4);c.fillStyle=zLg(c,0,-9,0,-3.4,['#bdf0ff','#2c86b8','#071822']);c.fillRect(x+sl+1.6,-8.6,.6,5);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(x+1,-7.3,sl-2,.5);box(x+2,-4.6,2,1.4,'#111',.2);box(x+sl-5,-4.6,2,1.4,'#111',.2)}};
const muzzle=(x,t)=>{if(t=='brake'){box(x,-1.8,3.2,3.4,'#1a1b1d',.4);c.fillStyle='#000';c.fillRect(x+.8,-1.8,.5,3.4);c.fillRect(x+2,-1.8,.5,3.4)}else if(t=='sup'){box(x,-2.2,L*.32,4.2,'#1c1e1e',1.4);c.strokeStyle='rgba(255,255,255,.08)';c.lineWidth=.3;for(let i=1;i<5;i++){c.beginPath();c.moveTo(x+i*L*.064,-2.1);c.lineTo(x+i*L*.064,1.9);c.stroke()}}else{box(x,-1.3,1.6,2.4,'#101012',.3)}};
const a=o.a;
if(a=='pistol'||a=='epistol'){const sh=o.big?4.4:3.6,col=a=='epistol'?'#2a3a48':C;
if(o.st=='wire'){c.strokeStyle='#2a2a2c';c.lineWidth=.8;c.beginPath();c.moveTo(-1,-1.2);c.lineTo(-8,-1.2);c.lineTo(-8,2.6);c.lineTo(-1,3);c.stroke()}
grip(.4,a=='epistol'?'#1c2830':'#1c1d1f',-.8);if(o.ext||up)box(1.6,9.5,3.6,o.ext?6*mg:3.4,'#18191a',.4);trig(5.4);
box(-1,-.6,L-1.2,2.8,blk,.4);box(-1.6,-sh,L,sh+.2,col,.7);
c.fillStyle='rgba(0,0,0,.55)';for(let i=0;i<5;i++)c.fillRect(-.9+i*.75,-sh+.6,.35,sh-1);
rr(L*.42,-sh+.5,L*.22,1.3,.3);c.fillStyle='rgba(0,0,0,.7)';c.fill();c.fillStyle='#b08a3a';c.fillRect(L*.45,-sh+.75,L*.1,.6);
box(-1.2,-sh-.9,1.4,1,'#111',.2);box(L-3,-sh-.8,.9,.9,'#111',.2);c.fillStyle='#e8e0a0';c.fillRect(L-2.75,-sh-.65,.4,.4);
if(o.comp)box(L-2,-sh,3.2,sh-.4,'#3a3a40',.4);box(L-1.4,-1.6,1.8,1.6,'#0b0b0d',.3);
if(a=='epistol'){glow(o.gl,()=>rr(1,-sh+1.2,L-5,1,.4));glow(o.gl,()=>{c.beginPath();c.arc(L-.4,-sh/2+.2,1.3,0,7)});box(1.2,4,3.4,2.4,'#18323e',.4);glow(o.gl,()=>rr(1.6,4.6,2.6,1.1,.3))}
if(o.big){c.fillStyle='rgba(255,255,255,.22)';c.fillRect(1,-sh+.4,L-4,.4)}}
else if(a=='twin'){for(const yy of[-5.2,3.2]){c.save();c.translate(0,yy);c.scale(.78,.78);grip(.4,'#1c1d1f',-.8);trig(5.4);box(-1,-.6,L-2,2.6,blk,.4);box(-1.6,-3.4,L-1.4,3.4,C,.6);rr(L*.42,-2.8,L*.2,1.1,.3);c.fillStyle='rgba(0,0,0,.7)';c.fill();c.fillStyle='rgba(0,0,0,.55)';for(let i=0;i<4;i++)c.fillRect(-.9+i*.75,-2.8,.35,2.4);c.restore()}}
else if(a=='rev'){const gw=o.gold?'#d6b66a':wd;grip(-.4,gw,-1.4);if(!o.gold)grain(-1,1.4,6,9);trig(4.6);
box(-1.4,-2.6,6.4,4.4,C,.8);box(L*.2,-3.8,L*.3,6.4,o.gold?'#c8a860':stl,1.2);c.fillStyle='rgba(0,0,0,.45)';for(let i=0;i<3;i++)c.fillRect(L*.24+i*L*.08,-3.4,L*.035,5.6);
box(L*.48,-2.8,L*.52,2.8,o.gold?'#b89850':stl,.4);box(L*.48,-3.6,L*.5,.9,'#3a3a3e',.2);box(L*.48,-.2,L*.3,1.6,'#5a5d62',.3);box(L-1.5,-4.4,1,1,'#111',.2);box(-2.4,-3.6,2,1.6,'#222',.3)}
else if(a=='smg'||a=='pdw'||a=='nail'){const col=a=='nail'?'#a08a50':C;
if(a=='pdw'){poly([[-9,-2.8],[L*.7,-2.8],[L*.78,-1],[L*.7,3.6],[L*.3,3.6],[L*.22,6.6],[L*.08,6.6],[L*.1,3.6],[-9,3.6],[-10,.4]],col);box(-6,-4.6,L*.72,2,'#c8b878',.6);c.fillStyle='rgba(0,0,0,.3)';for(let i=0;i<8;i++)c.fillRect(-5.4+i*L*.085,-4.4,.3,1.6);rr(-8.5,-1.8,6,3.6,1.4);c.fillStyle='rgba(0,0,0,.6)';c.fill();box(L*.72,-1.1,L*.3,2.2,'#18191a',.3);optic('dot',L*.1)}
else{if(o.st=='fold'){box(-10,-2.4,2,5.6,blk,.6);c.strokeStyle='#202224';c.lineWidth=1;c.beginPath();c.moveTo(-8,-1.6);c.lineTo(-.6,-1.6);c.moveTo(-8,2.4);c.lineTo(-.6,1.6);c.stroke()}else if(o.st=='wire'){c.strokeStyle='#2a2a2c';c.lineWidth=.8;c.beginPath();c.moveTo(-1,-1.6);c.lineTo(-9,-1.6);c.lineTo(-9,2.6);c.lineTo(-1,2.2);c.stroke()}
grip(L*.1-2.4,pol,-.6);trig(L*.1+2.6);box(L*.1+8.4,2,3.6,(a=='nail'?6:11)*mg,'#17181a',.4);c.fillStyle='rgba(255,255,255,.1)';c.fillRect(L*.1+9,3,.5,a=='nail'?4:9);
box(-1,-3.4,L*.62,5.6,col,.8);teeth(.5,-4.1,L*.5);c.fillStyle='rgba(0,0,0,.65)';rr(L*.32,-2.8,L*.16,1.2,.3);c.fill();box(L*.24,-4.4,1.6,1.2,'#333',.3);
if(o.acc){c.fillStyle=o.acc;c.fillRect(1,-1,L*.5,.8)}
box(L*.6,-2.6,L*.22,4.4,'#232527',.6);vents(L*.62,-1.6,L*.18,2.2,3);
if(o.sup)muzzle(L*.8,'sup');else{box(L*.82,-1.2,L*.16,2.2,'#2a2b2d',.3);muzzle(L*.97,'')}
if(a=='nail'){box(L*.5,-5.4,L*.4,2,'#6a6a70',.4);c.fillStyle='#cfc08a';for(let i=0;i<5;i++)c.fillRect(L*.52+i*L*.07,-5.2,.5,1.6);c.fillStyle='#c33';c.fillRect(1,-3,4,1)}
if(o.opt)optic(o.opt,L*.12)}}
else if(a=='rifle'||a=='bpup'){const col=C,stk=o.wood?wd:o.tan?tan:pol;
if(a=='bpup'){poly([[-12,-3],[L*.55,-3.4],[L*.58,2.8],[L*.3,3],[L*.26,9.6],[L*.18,9.6],[L*.18,3],[-12,4.4],[-13,.6]],col);box(-6,2.6,4,8.6,'#17181a',.4);grip(L*.18-1.6,pol,-.4);trig(L*.18+3.6);vents(-10,-1.6,7,1.6,4);box(L*.55,-2.4,L*.3,4,'#25272a',.6);box(L*.84,-1,L*.16,2,'#2a2b2d',.3);muzzle(L*.98,'brake');teeth(-4,-4,L*.55);optic(o.opt,L*.05)}
else{const ln=o.short?.85:1;
poly([[-13,-2.8],[-1,-2.6],[-1,2.6],[-11,4.8],[-13,4.8]],stk);if(o.wood)grain(-13,-2.8,12,7.6);box(-13.8,-2.6,1.2,7.2,'#111',.4);box(-9,-1.4,8,2.6,'#1e1f21',.6);
grip(L*.14-3,pol,-.8);trig(L*.14+2);
c.fillStyle=M(2,10,'#1a1b1d');c.beginPath();c.moveTo((L*.14+8.6),1.8);c.lineTo((L*.14+8.6)+4,1.8);c.quadraticCurveTo((L*.14+8.6)+4.6,7*mg,(L*.14+8.6)+6.8*mg,11*mg);c.lineTo((L*.14+8.6)+3.2*mg,12*mg);c.quadraticCurveTo((L*.14+8.6)+.8,7.4*mg,(L*.14+8.6),1.8);c.fill();ol();c.strokeStyle='rgba(255,255,255,.08)';c.lineWidth=.3;for(let i=0;i<4;i++){c.beginPath();c.moveTo((L*.14+8.6)+.6+i*.3,3+i*2);c.lineTo((L*.14+8.6)+3.6+i*.5,3+i*2);c.stroke()}
box(-1,-3.4,L*.5,5.2,col,.7);c.fillStyle='rgba(0,0,0,.6)';rr(L*.3,-2.6,L*.14,1.2,.3);c.fill();box(L*.16,-4.4,2,1.2,'#333',.3);c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.arc(L*.12,-.6,.7,0,7);c.fill();
const hg=L*.38*ln;box(L*.48,-3,hg,4.8,'#26282a',.8);vents(L*.5,-1.8,hg-2,2.2,Math.max(3,hg/3|0));teeth(L*.48,-3.7,hg);
const bx=L*.48+hg;box(bx,-1.1,L-bx,2,'#2a2b2d',.3);if(!o.long)box(bx+1,-3.8,1,2.8,'#111',.2);muzzle(L-1,o.long?'':'brake');
if(o.carry){box(L*.02,-7,L*.36,1.4,col,.4);box(L*.04,-6,1.2,2.8,col,.3);box(L*.34,-6,1.2,2.8,col,.3)}
if(o.long){c.strokeStyle='#222';c.lineWidth=.6;c.beginPath();c.moveTo(L*.8,2.8);c.lineTo(L*.95,4.6);c.moveTo(L*.8,2.8);c.lineTo(L*.94,1.6);c.stroke()}
if(o.opt&&!o.carry)optic(o.opt,L*.1);else if(o.opt)optic(o.opt,L*.08)}}
else if(a=='shot'||a=='sawn'){const sw=o.poly?pol:wd;
if(a=='sawn'){poly([[-6,-2],[1,-2.6],[1,3.2],[-1,9.6],[-5,9.6],[-3,3]],wd);grain(-6,-2,7,11.6);box(.6,-3.6,L*.28,6.4,'#4a4a4e',.6);box(L*.27,-3.4,L*.73,2.8,'#2a2a2c',.4);box(L*.27,-.4,L*.73,2.8,'#2a2a2c',.4);c.fillStyle='#000';c.beginPath();c.arc(L-.2,-2,.9,0,7);c.arc(L-.2,1,.9,0,7);c.fill();box(L*.3,1.4,L*.24,2.4,wd,.6);trig(2.6);box(-1,-4.2,2,1.2,'#888',.3)}
else{poly([[-13,-2.4],[0,-2.6],[0,2.8],[-11,4.6],[-13,4.6]],sw);if(!o.poly)grain(-13,-2.4,13,7);box(-13.8,-2.4,1.2,7,'#111',.4);
if(o.poly)grip(L*.06,pol,-.8);box(0,-3.2,L*.32,5.4,C=='#6b4a2a'?'#3a3a3e':C,.6);c.fillStyle='rgba(0,0,0,.6)';rr(L*.1,-2.6,L*.14,1.2,.3);c.fill();trig(2);
box(L*.3,-2.6,L*.7,2,'#2b2c2e',.4);box(L*.3,-.4,L*.58,2,'#202123',.4);box(L*.42,-1.2,L*.26,3.8,o.poly?'#2a2c2e':wd,1);c.fillStyle='rgba(0,0,0,.4)';for(let i=0;i<5;i++)c.fillRect(L*.44+i*L*.05,-1,.35,3.4);if(!o.poly)grain(L*.42,-1.2,L*.26,3.8);
c.fillStyle='#e8e0b0';c.beginPath();c.arc(L-.8,-2.9,.45,0,7);c.fill();box(L-1,-2.8,1.4,2.4,'#101012',.3);
if(o.drum){c.fillStyle=zRg(c,L*.38-1,5,0,5.6,['#4a4a4e','#2a2a2c','#141416']);c.beginPath();c.arc(L*.38,6,5.4,0,7);c.fill();ol();c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=.3;for(let i=0;i<8;i++){const an=i/8*6.28;c.beginPath();c.moveTo(L*.38+Math.cos(an)*2,6+Math.sin(an)*2);c.lineTo(L*.38+Math.cos(an)*4.8,6+Math.sin(an)*4.8);c.stroke()}c.fillStyle='#555';c.beginPath();c.arc(L*.38,6,1.4,0,7);c.fill()}
if(o.acc){c.fillStyle=o.acc;c.fillRect(L*.42+1,-1.5,1.2,.6)}if(o.opt)optic(o.opt,L*.04)}}
else if(a=='lmg'){poly([[-13,-2.8],[-1,-2.8],[-1,2.8],[-11,5],[-13,5]],pol);box(-13.8,-2.8,1.2,7.8,'#111',.4);grip(L*.12-3,pol,-.8);trig(L*.12+2);
box(-1,-3.8,L*.5,6.4,C,.8);box(L*.02,-4.8,L*.4,1.4,'#2a2b2d',.4);c.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<6;i++)c.fillRect(L*.05+i*L*.06,-4.6,.3,1);
box(L*.26,2.8,11,8.4*mg,'#3a3a2c',.8);c.fillStyle='rgba(255,255,255,.08)';c.fillRect(L*.26+1,4,9,.5);c.fillStyle='#c8a040';for(let i=0;i<4;i++)c.fillRect(L*.26+1+i*2.4,2.2,1.4,1.2);if(o.acc){c.fillStyle=o.acc;c.fillRect(L*.26,2.8,11,1.4)}
box(L*.48,-3,L*.4,5.2,'#28292b',1.2);c.fillStyle='rgba(0,0,0,.8)';for(let i=0;i<6;i++){c.beginPath();c.arc(L*.52+i*L*.06,-.4,.7,0,7);c.fill()}box(L*.88,-1.1,L*.12,2,'#2a2b2d',.3);muzzle(L-1,'brake');
c.strokeStyle='#cfcfcf';c.lineWidth=.3;c.strokeStyle='#18191a';c.lineWidth=.9;c.beginPath();c.moveTo(L*.82,1.6);c.lineTo(L*.66,3.2);c.moveTo(L*.82,1.6);c.lineTo(L*.66,.4);c.stroke();
c.strokeStyle=C;c.lineWidth=1.1;c.beginPath();c.moveTo(L*.3,-4.8);c.quadraticCurveTo(L*.38,-8.4,L*.46,-4.8);c.stroke()}
else if(a=='mini'){const n=o.n||6;box(-6,-6,L*.42+6,12,'#3e3f42',1.6);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(-5,-5.2,L*.42+4,.6);vents(-4,-3,L*.3,1.8,5);
box(L*.04,-9,L*.28,2.6,'#2a2a2c',.8);box(L*.08,-8,1.4,2.4,'#222',.3);box(L*.26,-8,1.4,2.4,'#222',.3);
box(-6,5.6,L*.3,6,'#3a3a2c',.6);c.fillStyle='#c8a040';for(let i=0;i<7;i++){c.save();c.translate(L*.24+i*.1,4+i*.4);c.rotate(-.5);c.fillRect(0,0,1.2,2.4);c.restore()}if(o.acc){c.fillStyle=o.acc;c.fillRect(-5,-1,L*.4,1)}
const bs=7.6/(n-1);for(let i=0;i<n;i++)box(L*.42,-3.8+i*bs-.8,L*.58+4,1.6,i%2?'#2c2d30':'#3a3b3f',.4);for(const x of[L*.55,L*.8,L+2.6]){box(x,-5,1.6,10,'#1e1f21',.5)}c.fillStyle='#000';for(let i=0;i<n;i++){c.beginPath();c.arc(L+4,-3.8+i*bs,.5,0,7);c.fill()}}
else if(a=='snp'){const stk=o.wood?wd:o.tan?tan:pol;poly([[-15,-2.6],[0,-2.6],[0,2.4],[-4,2.4],[-6,6.6],[-10,6.6],[-13,4.4],[-15,4.4]],stk);if(o.wood)grain(-15,-2.6,15,9);box(-15.8,-2.6,1.2,7,'#111',.4);trig(-1);
box(0,-3,L*.32,4.6,'#2a2b2e',.6);c.fillStyle=zRg(c,L*.3,4,0,1.6,['#9a9aa0','#4a4a50']);c.beginPath();c.arc(L*.3,3.6,1.4,0,7);c.fill();ol();c.strokeStyle='#4a4a50';c.lineWidth=.8;c.beginPath();c.moveTo(L*.3,1.6);c.lineTo(L*.3,2.6);c.stroke();
box(L*.12,1.6,3.4,4.4,'#17181a',.4);box(L*.3,-2.2,L*.3,3.4,stk,.8);box(L*.58,-1,L*.42,1.8,'#26272a',.3);
if(o.sup)muzzle(L*.78,'sup');else muzzle(L-1.2,'brake');c.strokeStyle='#1a1a1c';c.lineWidth=.8;c.beginPath();c.moveTo(L*.56,2);c.lineTo(L*.7,3.6);c.moveTo(L*.56,2);c.lineTo(L*.7,.6);c.stroke();optic('scope',L*.06)}
else if(a=='energy'){const gl=o.gl;poly([[-8,-2.6],[-1,-3.6],[L*.62,-3.8],[L*.78,-2.4],[L*.78,2.4],[L*.4,3],[L*.32,4.4],[-1,3.6],[-8,3.2],[-9,.4]],C);c.fillStyle='rgba(0,0,0,.35)';rr(-7,-1.2,5,2.4,1);c.fill();grip(L*.12,'#1c2228',-.8);trig(L*.12+5);
box(L*.12+10,1.8,4.2,4.8,'#1b2a33',.6);glow(gl,()=>rr(L*.12+10.8,2.6,2.6,3.2,.4));c.fillStyle='rgba(255,255,255,.18)';c.fillRect(0,-3.2,L*.6,.5);
glow(gl,()=>rr(L*.05,-1,L*.55,.9,.4));
if(o.rails){box(L*.6,-4,L*.42,2.2,'#2a3c44',.4);box(L*.6,1.8,L*.42,2.2,'#2a3c44',.4);glow(gl,()=>rr(L*.6,-1.6,L*.42,3.2,.6));for(let i=0;i<4;i++)box(L*.42+i*L*.07,-5.2,1.6,10.4,'#3a5a66',.3)}
else if(o.coil){box(L*.7,-1.2,L*.32,2.4,'#334',.3);c.strokeStyle=gl;c.lineWidth=.9;c.save();c.shadowColor=gl;c.shadowBlur=2;for(let i=0;i<5;i++){c.beginPath();c.ellipse(L*.74+i*L*.055,0,1,3+i*.35,0,0,7);c.stroke()}c.restore();glow('#fff',()=>{c.beginPath();c.arc(L+.4,0,1.6,0,7)})}
else if(o.seg){box(L*.7,-2.4,L*.32,4.8,'#1e3444',1);for(let i=0;i<4;i++)glow(gl,()=>rr(L*.72+i*L*.075,-1.4,L*.045,2.8,.3));box(L,-2.6,1.4,5.2,'#2a4a5a',.4)}
else if(o.orb){box(L*.72,-1.6,L*.16,3.2,'#2a2440',.4);c.save();c.shadowColor=gl;c.shadowBlur=4;c.fillStyle=zRg(c,L*.92,0,0,4.6,['#fff',gl,mixc(gl,'#000',.5)]);c.beginPath();c.arc(L*.92,0,4.2,0,7);c.fill();c.restore();if(o.ring){c.strokeStyle=gl;c.lineWidth=.6;for(const x of[L*.55,L*.64]){c.beginPath();c.ellipse(x,0,1,5.4,0,0,7);c.stroke()}}}}
else if(a=='flame'){c.fillStyle=zLg(c,0,2.6,0,11,['#e05a2a','#a43a18','#5a1a0a']);rr(-8,2.6,15,8.4,4);c.fill();ol();c.fillStyle='#e8c020';c.fillRect(-4,2.6,1.6,8.4);c.fillStyle='#111';c.fillRect(-2.4,2.6,1,8.4);box(6,4.4,2,4.8,'#555',.4);
grip(L*.18,'#222',-.6);trig(L*.18+5);box(-4,-2.8,L*.55+4,4.6,'#4a4a4e',.8);box(L*.5,-2.2,L*.3,3.6,'#2a2a2c',.4);vents(L*.52,-1.6,L*.26,2.4,4);box(L*.8,-2.8,L*.22,5,'#5a5a60',.8);c.fillStyle='#111';c.beginPath();c.arc(L+.6,-.3,1.2,0,7);c.fill();glow('#5af',()=>{c.beginPath();c.arc(L+.6,2.4,.7,0,7)});c.strokeStyle='#222';c.lineWidth=.8;c.beginPath();c.moveTo(5,3);c.quadraticCurveTo(L*.3,5,L*.4,1.4);c.stroke()}
else if(a=='xbow'){poly([[-12,-2],[L*.4,-2],[L*.4,2],[L*.2,2],[L*.15,7],[L*.05,7],[L*.05,2],[-12,3.6]],wd);grain(-12,-2,L*.4+12,5.6);trig(L*.05+3.6);box(L*.3,-1.2,L*.6,2.4,'#3a3a3e',.4);
c.strokeStyle='#2a2420';c.lineWidth=2;c.beginPath();c.moveTo(L*.66,-11);c.quadraticCurveTo(L*.98,0,L*.66,11);c.stroke();c.strokeStyle='#6a5a48';c.lineWidth=.8;c.stroke();c.strokeStyle='#ddd';c.lineWidth=.45;c.beginPath();c.moveTo(L*.66,-11);c.lineTo(L*.42,0);c.lineTo(L*.66,11);c.stroke();
box(L*.36,-.45,L*.68,.9,'#b0b0b4',.2);c.fillStyle='#c33';c.beginPath();c.moveTo(L*.36,-.45);c.lineTo(L*.32,-1.8);c.lineTo(L*.44,-.45);c.closePath();c.fill();c.fillStyle='#ddd';c.beginPath();c.moveTo(L*1.04,0);c.lineTo(L*.99,-1.2);c.lineTo(L*.99,1.2);c.closePath();c.fill();optic('dot',L*.06)}
else if(a=='thump'){poly([[-10,-2.6],[0,-2.6],[0,2.6],[-9,4.4],[-10,4.4]],pol);grip(L*.06-3.5,pol,-.6);trig(L*.06+1.5);box(0,-3.4,L*.3,6.2,'#3a3a3e',.6);
c.fillStyle=zLg(c,0,-6,0,6,['#6a6a70','#3e3e44','#202024']);rr(L*.28,-5.6,L*.42,11.2,2.4);c.fill();ol();c.fillStyle='rgba(0,0,0,.5)';for(let i=0;i<3;i++)c.fillRect(L*.32+i*L*.12,-5.6,.6,11.2);
box(L*.7,-3.4,L*.34,6.8,'#2a2a2e',1.4);c.fillStyle='#000';c.beginPath();c.arc(L*1.04-.5,0,2.2,0,7);c.fill();box(L*.3,-7.4,4,1.8,'#1a1a1c',.4)}
else if(a=='rocket'){c.fillStyle=zLg(c,0,-5.4,0,5.4,['#7a8a62','#4a5a3a','#2a3420']);rr(L*.02,-5,L*.98,10,1.6);c.fill();ol();c.fillStyle='rgba(0,0,0,.4)';c.fillRect(L*.2,-5,.6,10);c.fillRect(L*.78,-5,.6,10);c.fillStyle='#e8d070';c.fillRect(L*.5,-5,3,10);c.fillStyle='rgba(0,0,0,.6)';c.font='bold 2px system-ui';
box(L*.25,4.6,3.6,6,'#222',.4);trig(L*.25+3.2);box(L*.5,4.6,3,4.6,'#2a2a2c',.4);box(L*.32,-8.2,6,3.2,'#1a1a1c',.6);c.fillStyle='#6cf';c.fillRect(L*.32+5.6,-7.8,.5,2.4);
c.fillStyle=zLg(c,0,-6,0,6,['#e05050','#a02020','#501010']);c.beginPath();c.moveTo(L,-5.6);c.lineTo(L+3.6,-4.4);c.lineTo(L+7,0);c.lineTo(L+3.6,4.4);c.lineTo(L,5.6);c.closePath();c.fill();ol();c.fillStyle='#000';rr(-1,-4.4,2,8.8,.6);c.fill()}
// subtle wear
if(hq){const R=zRng(k.length*13+L);c.globalCompositeOperation='source-atop';for(let i=0;i<18;i++){c.fillStyle=R()<.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.12)';c.fillRect(-12+R()*(L+14),-6+R()*14,.5+R()*1.2,.3)}c.globalCompositeOperation='source-over'}}

/* ===== Unique silhouettes: every gun gets its own stock, mag, handguard, muzzle and extras on top of the shared body ===== */
const GKIT={
/* assault rifles */
carb:{f:'L',sl:11,stock:'skel',mag:'stick',hg:'round',mz:'flash',acc:'#e8a040',sc:'#3a3020'},
burst:{f:'L',sl:13,stock:'brace',mag:'curve',hg:'tri',mz:'split',acc:'#ff4a3a',sc:'#2a2e3a'},
dmr:{f:'L',sl:15,stock:'thumb',mag:'stick',hg:'vent',mz:'long',ug:'bipod',acc:'#d8b24a',sc:'#5a3a20'},
sentinel:{f:'L',sl:15,stock:'heavy',mag:'box',hg:'quad',mz:'brake',acc:'#4aa8ff',sc:'#3a3626'},
bpup:{f:'N',acc:'#e8c040'},
/* shotguns */
slug:{f:'L',sl:15,stock:'heavy',mz:'brake',hg:'shroud',acc:'#d84a2a',sc:'#2a2a2e'},
brawl:{f:'L',sl:12,stock:'none',hg:'shroud',mz:'sup',ug:'grip',acc:'#e04a3a'},
auto:{f:'L',sl:14,stock:'skel',hg:'quad',mz:'flash',acc:'#ff8a2a',sc:'#2a2018'},
breacher:{f:'L',sl:12,stock:'brace',mz:'brake',sc:'#2a2a2e'},
/* LMG / heavy */
ripper:{f:'L',sl:14,stock:'skel',mag:'drum',hg:'vent',mz:'brake',ug:'bipod',acc:'#d89a30'},
bastion:{f:'L',sl:14,stock:'heavy',hg:'quad',mz:'flash',sc:'#202a3a'},
/* snipers */
widow:{f:'L',sl:16,stock:'thumb',mz:'long',ug:'bipod',acc:'#c8c8d0',sc:'#2a2a2e'},
eagle:{f:'L',sl:16,stock:'heavy',mz:'brake',ug:'bipod',acc:'#d8b24a',sc:'#5a3a22'},
/* smgs */
hornet:{f:'S',sl:9,stock:'brace',mag:'curve',mz:'flash',acc:'#e8c040'},
ghost:{f:'S',sl:9,stock:'none',mag:'stick',mz:'sup',acc:'#5a8a8a',sc:'#1a2222'},
razor:{f:'S',sl:9,stock:'skel',mag:'drum',mz:'brake',acc:'#ff3a4a'},
pdw:{f:'P',acc:'#c8b878'},
nail:{f:'N'}
};
function gKit(c,k,L,tp,o0){const K=GKIT[k];if(!K||!K.f||K.f=='N')return;const G=GL[k]||[L,'#333'];c.save();if(tp)c.scale(1,.62);
const dk='#25272a',ac=K.acc||'#c8c8c8',sc=K.sc||'#26282b';
const cut=(x,y,w,h)=>{c.save();c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.fillRect(x,y,w,h);c.restore()};
const M=(y,h,b)=>zLg(c,0,y,0,y+h,[mixc(b,'#fff',.38),mixc(b,'#fff',.08),b,mixc(b,'#000',.5)]);
const ol=()=>{c.strokeStyle='rgba(0,0,0,.7)';c.lineWidth=.35;c.stroke()};
const bx=(x,y,w,h,b,r)=>{c.fillStyle=M(y,h,b);c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,Math.max(0,Math.min(r==null?.5:r,w/2,h/2)));else c.rect(x,y,w,h);c.fill();ol();if(h>1.6){c.fillStyle='rgba(255,255,255,.16)';c.fillRect(x+.3,y+.25,Math.max(0,w-.6),.35)}};
const pl=(pts,b)=>{let y1=1e9,y2=-1e9;for(const p of pts){y1=Math.min(y1,p[1]);y2=Math.max(y2,p[1])}c.fillStyle=M(y1,y2-y1,b);c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();ol()};
const gl=(col,f)=>{c.save();c.shadowColor=col;c.shadowBlur=2.4;c.fillStyle=col;f();c.fill();c.restore()};
const ln=(x1,y1,x2,y2,col,w)=>{c.strokeStyle=col;c.lineWidth=w||.8;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()};
const sl=K.sl||14,long=K.f=='L',rEnd=long?L*.42:L*.58,h0=rEnd+.2,h1=L*(long?.78:.8);
/* stock */
if(K.stock){cut(-sl-2,-6.4,sl+1.8,13);const t=K.stock;
 if(t=='skel'){bx(-sl,-3.8,1.8,5.6,sc,.6);ln(-.2,-2.9,-sl+1.5,-3.3,sc,1);ln(-.2,1.1,-sl+1.5,1.5,sc,1);bx(-sl*.62,-4.6,sl*.5,1,sc,.4);bx(-sl*.2,-3.2,sl*.2,4.2,sc,.3)}
 else if(t=='none'){bx(-4.6,-2.6,4.6,4,sc,.5);bx(-6,-3.2,1.6,5.2,'#17181a',.5)}
 else if(t=='thumb'){pl([[-.2,-3.4],[-sl*.35,-4.7],[-sl,-3.6],[-sl,2.6],[-sl*.55,4],[-.2,2.2]],sc);c.save();c.globalCompositeOperation='destination-out';c.beginPath();c.ellipse(-sl*.4,-.2,2.6,1.5,0,0,7);c.fill();c.restore();c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=.3;c.beginPath();c.ellipse(-sl*.4,-.2,2.6,1.5,0,0,7);c.stroke()}
 else if(t=='heavy'){pl([[-.2,-3.6],[-sl*.5,-5.4],[-sl,-5],[-sl,4.6],[-sl*.5,3.6],[-.2,2.4]],sc);bx(-sl-1.2,-5.4,1.4,10.4,'#101012',.5);bx(-sl*.75,-6.4,sl*.4,1.4,sc,.5);c.fillStyle='rgba(255,255,255,.1)';for(let i=0;i<5;i++)c.fillRect(-sl+1+i*1.2,-4,.4,6)}
 else if(t=='brace'){pl([[-.2,-2.6],[-sl*.9,-4.4],[-sl,-3.8],[-sl*.4,2.4],[-.2,1.4]],sc);bx(-sl-.2,-4.6,1.6,3.6,'#101012',.5);ln(-sl*.5,-.6,-sl*.1,-.1,ac,.6)}}
/* magazine (side only) */
if(!tp&&K.mag){const mx=long?L*.4:L*.1,t=K.mag;if(long)cut(L*.3,2.4,L*.42,14);else cut(-4.4,2.4,L*.1+17,14);
 if(t=='curve'){pl([[mx,2.2],[mx+5.4,2.2],[mx+10,12.4],[mx+4,13.4]],'#1b1c1e');c.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<4;i++)c.fillRect(mx+1.4+i*1.1,4.5+i*1.9,3.2,.4)}
 else if(t=='drum'){const cx=mx+3.8,cy=8.2;c.fillStyle=M(cy-5.6,11.2,'#2a2b2e');c.beginPath();c.arc(cx,cy,5.6,0,7);c.fill();ol();c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=.4;for(let i=0;i<8;i++){const a=i/8*6.283;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*5.2,cy+Math.sin(a)*5.2);c.stroke()}c.fillStyle=ac;c.beginPath();c.arc(cx,cy,1.4,0,7);c.fill();bx(cx-2,2,4,2.4,'#17181a',.3)}
 else if(t=='box'){bx(mx-1,2.4,9.4,9.4,'#3a4030',.8);c.fillStyle='#d8a838';for(let i=0;i<6;i++)c.fillRect(mx+i*1.3,1.6,.9,1.4);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(mx-1,6,9.4,.5)}
 else if(t=='stick'){bx(mx+.4,2.4,4.6,10.4,'#1a1b1d',.5);c.fillStyle='rgba(255,255,255,.1)';for(let i=0;i<5;i++)c.fillRect(mx+1,4+i*1.8,3.4,.35);c.fillStyle=ac;c.fillRect(mx+.4,11.8,4.6,.8)}}
/* handguard */
if(K.hg){const t=K.hg,w=h1-h0;
 if(t=='quad'){bx(h0,-3.6,w,5.8,'#2a2c30',.8);c.fillStyle='rgba(255,255,255,.22)';for(let i=0;i<w/1.3;i++)c.fillRect(h0+.4+i*1.3,-4.2,.7,.7);c.fillStyle='rgba(0,0,0,.6)';for(let i=0;i<4;i++)c.fillRect(h0+1.4+i*w/4.4,-2,w/9,2.4);ln(h0,2.3,h1,2.3,ac,.5)}
 else if(t=='round'){bx(h0,-3,w,4.4,sc,1.6);c.fillStyle='#0a0a0c';for(let i=0;i<5;i++){c.beginPath();c.arc(h0+2+i*(w-3)/4.6,-.8,.8,0,7);c.fill()}ln(h0+.4,-2.4,h1-.4,-2.4,'rgba(255,255,255,.25)',.4)}
 else if(t=='tri'){pl([[h0,-3.8],[h1,-2.6],[h1,.6],[h0,2.4]],'#2b2d32');ln(h0+1,-.8,h1-1,-.5,ac,.6);c.fillStyle='rgba(0,0,0,.5)';for(let i=0;i<3;i++)c.fillRect(h0+1.6+i*w/3.4,-1.6,.5,2.2)}
 else if(t=='vent'){bx(h0,-3.4,w,5,'#2c2e31',.8);c.fillStyle='rgba(0,0,0,.75)';for(let i=0;i<6;i++){c.beginPath();if(c.roundRect)c.roundRect(h0+1+i*(w-2)/6,-2.6,.9,3,.4);else c.rect(h0+1+i*(w-2)/6,-2.6,.9,3);c.fill()}ln(h0,-3.8,h1,-3.8,ac,.5)}
 else if(t=='shroud'){bx(h0,-3.6,w,3.4,'#2a2b2e',1);c.fillStyle='rgba(0,0,0,.55)';for(let i=0;i<8;i++)c.fillRect(h0+1+i*(w-2)/8,-3.2,.5,2.6);ln(h0,-.2,h1,-.2,ac,.6)}}
/* muzzle */
if(K.mz){const t=K.mz,x0=L*.8;
 if(t=='brake'){bx(x0,-2.8,L*.2+1.8,5,'#17181a',.5);c.fillStyle='#000';c.fillRect(x0+1.2,-2.8,.6,5);c.fillRect(x0+2.8,-2.8,.6,5);c.fillRect(x0+4.4,-2.8,.6,5)}
 else if(t=='flash'){for(const yy of[-2.4,-1,.4,1.8]){bx(x0+1,yy-.2,L*.2+2.6,.9,'#18191b',.3)}bx(x0,-2.8,1.4,5.8,'#222',.3)}
 else if(t=='sup'){bx(x0-L*.08,-2.8,L*.28+8,5.2,'#1b1d1d',1.6);c.strokeStyle='rgba(255,255,255,.1)';c.lineWidth=.3;for(let i=1;i<6;i++){c.beginPath();c.moveTo(x0-L*.08+i*(L*.28+8)/6,-2.7);c.lineTo(x0-L*.08+i*(L*.28+8)/6,2.3);c.stroke()}}
 else if(t=='long'){bx(x0,-1.4,10+L*.2,2.4,'#222428',.6);bx(L+8,-3,1.2,4,'#111',.2);bx(x0+3,-2.4,2,4.4,'#222',.3)}
 else if(t=='split'){for(const yy of[-2.6,-.2,2.2]){bx(x0+.5,yy,L*.2+3,1.5,'#17181a',.4)}bx(x0,-3,1.2,6.4,'#222',.3);gl(ac,()=>c.rect(x0+L*.1,-.8,2,.6))}}
/* under-barrel (side only) */
if(!tp&&K.ug){const t=K.ug,ux=L*.58;
 if(t=='grip'){bx(ux,2,2.8,7,'#1c1d1f',.7);c.fillStyle='rgba(255,255,255,.1)';for(let i=0;i<5;i++)c.fillRect(ux+.4,3+i*1.2,2,.3)}
 else if(t=='bipod'){ln(L*.72,2,L*.64,8.4,'#2a2c30',1.1);ln(L*.72,2,L*.82,8.4,'#2a2c30',1.1);bx(L*.7,1.4,3,1.6,'#222',.3);c.fillStyle='#111';c.fillRect(L*.63,8.2,1.6,.8);c.fillRect(L*.81,8.2,1.6,.8)}
 else if(t=='gl'){bx(ux-L*.05,1.8,L*.32,3.8,'#2c2e30',1.4);bx(ux+L*.26,1.4,2.2,4.6,'#17181a',.5);gl('#ff7a3a',()=>c.rect(ux+L*.27,3.2,.8,1));bx(ux+L*.04,5.6,2.4,3.4,'#1c1d1f',.6)}
 else if(t=='laser'){bx(L*.7,1.6,4.6,2.4,'#18181a',.6);gl('#f33',()=>c.arc(L*.7+4.8,2.8,.7,0,7))}}
/* accent stripe */
if(long||K.f=='S'){c.fillStyle=ac;c.fillRect(.6,-3.2,rEnd-1.2,.45)}
c.restore()}

const GKIT2={
mg:{f:'P',grip:'rub',slide:'ported',acc:'#5ad87a'},
deagle:{f:'P',slide:'wide',bar:'tri',grip:'pearl',acc:'#ffd24a'},
mauler:{f:'P',grip:'wood',bar:'long',acc:'#c8c8d0'},
falcon:{f:'P',grip:'rub',slide:'ported',bar:'long',acc:'#e6c25a'},
judge:{f:'R',bar:'shroud',grip:'skull',acc:'#f0d080'},
sheriff:{f:'R',bar:'long',grip:'star',acc:'#e8c060'},
rev:{f:'R',bar:'rod',acc:'#9aa0a8'},
plas:{f:'E',fins:1,gl:'#55ddff'},
rail:{f:'E',stock:7,fins:2,prongs:9,gl:'#7ff'},
arc:{f:'E',horns:1,gl:'#c8f'},
pulse:{f:'E',stock:5,vent:1,gl:'#5cf'},
tesla:{f:'E',ant:3,gl:'#8ef'},
nova:{f:'E',wings:1,fins:3,gl:'#6fffe0'},
photon:{f:'E',prism:1,vent:1,stock:4,gl:'#ffd24a'},
ion:{f:'E',stock:9,fins:2,cone:1,gl:'#ff6a6a'},
volt:{f:'E',ant:2,stock:3,gl:'#5affc8'},
ww0:{f:'E',crown:1,stock:6,gl:'#bfe8ff'},
ww1:{f:'E',teeth:1,wings:1,gl:'#ffe14a'},
ww2:{f:'E',cone:1,cracks:1,gl:'#ff7a2a'},
ww3:{f:'E',wings:1,ringx:1,stock:6,gl:'#c08aff'},
ww4:{f:'E',spikes:1,prongs:6,stock:5,gl:'#9af4ff'},
ww5:{f:'E',teeth:1,loop:1,fins:2,gl:'#ff4ad8'},
ww6:{f:'E',cap:1,gl:'#9aff5a'},
tempest:{f:'H',tubes:1,fins:1,acc:'#c8a040'},
juggernaut:{f:'H',cannon:1,acc:'#ff5a2a'}
};
function gKit2(c,k,L,tp){const K=GKIT2[k];if(!K)return;c.save();if(tp)c.scale(1,.62);const o=GSPEC[k]||{},gc=K.gl||o.gl||'#7cf',acc=K.acc||gc;
const M=(y,h,b)=>zLg(c,0,y,0,y+h,[mixc(b,'#fff',.38),mixc(b,'#fff',.08),b,mixc(b,'#000',.5)]);
const ol=()=>{c.strokeStyle='rgba(0,0,0,.7)';c.lineWidth=.35;c.stroke()};
const bx=(x,y,w,h,b,r)=>{c.fillStyle=M(y,h,b);c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,Math.max(0,Math.min(r==null?.5:r,w/2,h/2)));else c.rect(x,y,w,h);c.fill();ol();if(h>1.6){c.fillStyle='rgba(255,255,255,.16)';c.fillRect(x+.3,y+.25,Math.max(0,w-.6),.35)}};
const pl=(pts,b)=>{let y1=1e9,y2=-1e9;for(const p of pts){y1=Math.min(y1,p[1]);y2=Math.max(y2,p[1])}c.fillStyle=M(y1,y2-y1,b);c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();ol()};
const gl=(col,f)=>{c.save();c.shadowColor=col;c.shadowBlur=2.6;c.fillStyle=col;f();c.fill();c.restore()};
const ln=(x1,y1,x2,y2,col,w,g)=>{c.save();c.strokeStyle=col;c.lineWidth=w||.8;if(g){c.shadowColor=col;c.shadowBlur=2.6}c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()};
const cut=(x,y,w,h)=>{c.save();c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.fillRect(x,y,w,h);c.restore()};
const hx=q=>{const m=String(q).match(/\d+/g);return m&&m.length>=3&&/rgb/.test(q)?'#'+m.slice(0,3).map(n=>(+n).toString(16).padStart(2,'0')).join(''):q},dk=hx(mixc(gc,'#000',.62)),md=hx(mixc(gc,'#000',.38));
if(K.f=='P'||K.f=='R'){const sh=(o.big?4.4:3.6);
 if(!tp&&K.grip){const t=K.grip,pts=K.f=='R'?[[-.4,1.4],[5.2,1.4],[3.8,10],[-1.8,10.4]]:[[.4,1.4],[6,1.4],[4.2,10],[-.2,10.4]],col=t=='wood'?'#6b4628':t=='pearl'?'#e8e4d8':t=='star'?'#5a3a22':t=='skull'?'#2a2a2e':'#1c1d1f';pl(pts,col);
  if(t=='wood'||t=='star'){c.save();c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();c.strokeStyle='rgba(30,15,5,.4)';c.lineWidth=.25;for(let i=0;i<6;i++){c.beginPath();c.moveTo(-1,2.4+i*1.4);c.lineTo(6,2.9+i*1.4);c.stroke()}c.restore()}
  if(t=='rub'){c.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<5;i++)for(let j=0;j<3;j++)c.fillRect(.8+j*1.4+i*.1,3+i*1.4,.5,.5)}
  if(t=='pearl'){ln(.6,2.4,3.6,9,'rgba(160,150,130,.5)',.3)}
  if(t=='star'){c.fillStyle='#e8c060';c.beginPath();for(let i=0;i<10;i++){const r=i%2?.7:1.7,a=-1.57+i*.628;c.lineTo(2.2+Math.cos(a)*r,5+Math.sin(a)*r)}c.fill()}
  if(t=='skull'){c.fillStyle='#e8e4d8';c.beginPath();c.arc(2.2,4.6,1.5,0,7);c.fill();c.fillRect(1.4,5.6,1.6,1.2);c.fillStyle='#111';c.fillRect(1.4,4.3,.55,.7);c.fillRect(2.5,4.3,.55,.7)}}
 if(!tp&&K.mag){bx(1.6,9.8,3.8,K.mag,'#18191a',.4);c.fillStyle=acc;c.fillRect(1.6,9.8+K.mag-.8,3.8,.8)}
 if(K.slide=='ported'){c.fillStyle='rgba(0,0,0,.8)';for(let i=0;i<3;i++)c.fillRect(L*.64+i*1.6,-sh+.5,.7,sh-1.2);c.fillStyle=acc;c.fillRect(1,-sh+.2,L*.5,.4)}
 if(K.slide=='wide'){bx(-1.6,-sh-1.8,L-.4,2.2,'#d8dade',.6);c.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<6;i++)c.fillRect(L*.2+i*1.5,-sh-1.5,.5,1.5);ln(.4,-sh-.6,L-3,-sh-.6,acc,.5)}
 if(K.bar=='long'){bx(L-1.8,-2.6,7,1.9,'#34363a',.5);bx(L+4.4,-3.6,.9,1.2,'#111',.2);c.fillStyle=acc;c.fillRect(L+4.5,-3.3,.5,.5)}
 if(K.bar=='tri'){pl([[L-3.4,-sh-1.4],[L+3.6,-sh+.4],[L+3.6,.2],[L-3.4,.6]],'#2e3034');c.fillStyle='#000';c.fillRect(L+3,-1.8,.7,1.8);ln(L-2,-sh-.4,L+3,-sh+.6,'rgba(255,255,255,.3)',.4)}
 if(K.bar=='shroud'){bx(L*.46,-4,L*.58,5.2,'#c8a860',1);c.fillStyle='rgba(0,0,0,.55)';for(let i=0;i<5;i++)c.fillRect(L*.52+i*1.9,-3.4,.8,4);bx(L*1.02,-3,1.4,3.2,'#111',.3)}
 if(K.bar=='rod'){bx(L*.46,.2,L*.42,1.5,'#4a4d52',.4);bx(L*.1,-4.8,L*.2,1,'#222',.3)}
 if(!tp&&K.lt=='laser'){bx(L*.42,2.2,L*.42,1.5,'#18181a',.5);gl('#f33',()=>c.arc(L*.84,3,.7,0,7))}
 if(!tp&&K.lt=='light'){bx(L*.4,2.2,L*.46,2.4,'#222428',.8);gl('#fff6c0',()=>c.rect(L*.86,2.6,.8,1.6))}
 if(K.f=='R'&&K.bar=='long'){ln(L,-3.6,L+8,-3.6,'#9aa0a8',1.4);bx(L+8,-4.4,1.2,1.6,'#111',.2)}}
else if(K.f=='E'){const bl=o.gl||gc;
 if(K.stock){const n=K.stock;cut(-9-n-1,-6,n+1.2,10);pl([[-8.6,-3.8],[-9-n,-4.8],[-9.4-n,1.4],[-8.6,1.9]],md);ln(-8.8,-1.6,-8.6-n,-1.8,gc,.6,1);bx(-9.8-n,-5,1.4,6.8,dk,.4)}
 if(K.fins){for(let i=0;i<K.fins;i++){const x=-4+i*(L*.5/K.fins)+2;pl([[x,-3.2],[x+3.4,-8.2-i*.4],[x+6,-3.2]],dk);ln(x+3.4,-7.8,x+3.4,-4.2,gc,.4,1)}}
 if(K.ant){for(let i=0;i<K.ant;i++){const x=L*.35+i*3.2;ln(x,-3.4,x+.6,-9.4-i*.7,'#aab',.5);gl(gc,()=>c.arc(x+.6,-9.6-i*.7,.55,0,7))}}
 if(!tp&&K.cells){for(let i=0;i<K.cells;i++){bx(L*.3+i*4.2,2.2,3.4,2.4,dk,.5);gl(gc,()=>c.rect(L*.3+i*4.2+.6,2.9,2.2,1))}}
 if(K.vent){c.fillStyle=gc;for(let i=0;i<5;i++){c.globalAlpha=.9;c.fillRect(-3+i*2.2,-4.2,1.2,.7)}c.globalAlpha=1}
 if(K.prongs){const n=K.prongs;bx(L,-2.6,n,1,dk,.3);bx(L,.6,n,1,dk,.3);ln(L+1,-1.4,L+n,-1.4,gc,.8,1);ln(L+1,.2,L+n,.2,gc,.8,1)}
 if(K.horns){ln(L-3,-1.8,L+2,-6.8,'#d8b8ff',1.1,1);ln(L-3,.6,L+2,5.4,'#d8b8ff',1.1,1);gl('#fff',()=>{c.arc(L+2.2,-7,.8,0,7);c.arc(L+2.2,5.6,.8,0,7)})}
 if(K.wings){pl([[-5,-3.2],[-8,-8],[-1,-3.2]],dk);pl([[L*.55,-3.2],[L*.55-3,-8.6],[L*.55+4,-3.2]],dk);ln(-7.4,-7.2,-2,-4,gc,.5,1)}
 if(K.prism){pl([[L-4,-4.4],[L+3.2,-.6],[L-4,3]],hx(mixc('#ffffff',gc,.45)));ln(L-4,-4.4,L+3.2,-.6,'#fff',.5,1);ln(L-4,3,L+3.2,-.6,gc,.6,1)}
 if(K.tank&&!tp){c.fillStyle=M(2,4.4,dk);c.beginPath();if(c.roundRect)c.roundRect(L*.22,1.8,L*.46,4.6,2.2);else c.rect(L*.22,1.8,L*.46,4.6);c.fill();ol();gl(gc,()=>{c.beginPath();if(c.roundRect)c.roundRect(L*.26,2.8,L*.38,2.4,1.2);else c.rect(L*.26,2.8,L*.38,2.4)})}
 if(K.cone){pl([[L-3,-3.4],[L+3.4,-4.6],[L+3.4,2.6],[L-3,1.6]],dk);gl(gc,()=>c.rect(L+2.6,-3.4,.7,5.4));ln(L-1,-.8,L+3,-.8,gc,1,1)}
 if(K.cracks){ln(1,-2.6,4,-1,'#ffd080',.5,1);ln(4,-1,3,1.4,'#ffd080',.5,1);ln(L*.5,-2.8,L*.5+3,-1.2,'#ffd080',.5,1);ln(L*.5+3,-1.2,L*.5+2,1,'#ffd080',.5,1)}
 if(K.crown){for(let i=0;i<5;i++){const x=L*.12+i*L*.15;ln(x,-3.4,x+1.2,-8-(i%2)*2.4,'#e8f6ff',.9,1);ln(x+1.2,-8-(i%2)*2.4,x+.2,-10.6-(i%2)*2,'#e8f6ff',.7,1)}}
 if(K.teeth&&!tp){for(let i=0;i<9;i++)pl([[L*.1+i*2.2,2.2],[L*.1+i*2.2+2.1,2.2],[L*.1+i*2.2+1.05,4.6]],'#c8c8d0');ln(L*.1,2,L*.1+19.8,2,gc,.7,1)}
 if(K.teeth&&tp){for(let i=0;i<9;i++)c.fillRect(L*.1+i*2.2,2.6,1.2,.9)}
 if(K.loop){c.save();c.strokeStyle=gc;c.lineWidth=.8;c.shadowColor=gc;c.shadowBlur=3;c.beginPath();c.ellipse(L*.7,-.8,3.4,4.6,0,0,7);c.stroke();c.beginPath();c.ellipse(L*.7+3,-.8,2.4,3.4,0,0,7);c.stroke();c.restore()}
 if(K.ringx){c.save();c.strokeStyle=gc;c.lineWidth=.6;c.shadowColor=gc;c.shadowBlur=3;for(let i=0;i<3;i++){c.beginPath();c.ellipse(L-1+i*2.4,-.8,1.4,4.2+i*1.1,0,0,7);c.stroke()}c.restore()}
 if(K.spikes){for(let i=0;i<6;i++){const x=L*.3+i*2.6;pl([[x,-3.2],[x+1.1,-8-(i%3)*1.5],[x+2.2,-3.2]],'#cffaff')}}
 if(K.cap){pl([[L*.15,-3.6],[L*.15+2,-9.2],[L*.45,-10],[L*.62,-8.6],[L*.7,-3.6]],'#6a8a2a');c.fillStyle='#cfff8a';for(const [x,y] of [[L*.3,-8],[L*.46,-7.4],[L*.22,-6.6]]){c.beginPath();c.arc(x,y,.7,0,7);c.fill()}ln(L*.3,-3.6,L*.3,-2.4,'#6a8a2a',1.3)}}
else if(K.f=='H'){
 if(K.cannon){cut(L*.4,-8,L,17);bx(L*.4,-4.4,L*.42,8,'#2c2e31',1.4);for(let i=0;i<3;i++)bx(L*.44+i*2.4,-3.6,.9,6.4,'#101113',.2);bx(L*.8,-3,L*.2+4,5.4,'#3a3c40',.8);bx(L+3.4,-3.8,2.6,7,'#17181a',.4);c.fillStyle='#000';c.fillRect(L+4.2,-1.6,1.8,2.4);ln(L*.42,-5.4,L*.8,-5.4,acc,.8,1);for(let i=0;i<4;i++)ln(L*.45+i*2.6,3.8,L*.45+i*2.6+1.6,5,acc,.7)}
 if(K.tubes){for(let i=0;i<3;i++)ln(2+i*3,-5.6,2+i*3+2,-9,'#7a7d82',1.1);ln(2,-9,8,-9.6,'#7a7d82',1.1);gl('#ffd070',()=>c.rect(L*.5,-6.2,6,.7))}
 if(K.fins){for(let i=0;i<4;i++)bx(L*.35+i*3.4,-6.4,1.2,2,'#3a3c40',.2)}}
c.restore()}

/* ===== Extra detailing for the newer guns (drawn on top of the shared body, both side and top views) ===== */
const GFXK={falcon:1,sheriff:1,razor:1,sentinel:1,breacher:1,bastion:1,eagle:1,photon:1,ion:1,juggernaut:1,volt:1};
function gFx(c,k,L,tp,up){if(!GFXK[k])return;c.save();const R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},G=(x,y,w,h,f,b)=>{c.shadowColor=b||f;c.shadowBlur=3;c.fillStyle=f;c.fillRect(x,y,w,h);c.shadowBlur=0},E=(x,y,rx,ry,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()},S=(pts,f)=>{c.fillStyle=f;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()},LN=(x1,y1,x2,y2,f,w)=>{c.strokeStyle=f;c.lineWidth=w||.5;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()};
const y=tp?0:-1.6;
if(k=='falcon'){const gd='#e6c25a';R(L*.1,tp?-1.3:-3.3,L*.62,.45,gd);R(L*.1,tp?1:-3.3+.05,L*.62,.1,'rgba(0,0,0,.35)');E(L+.1,tp?0:-1.9,.9,tp?1.6:1.2,gd);R(L*.42,tp?-.3:-2.1,.45,.45,'#3cf');R(L*.7,tp?-.3:-2.1,.45,.45,'#3cf');if(!tp)R(L*.14,-1.7,L*.2,.5,'rgba(255,255,255,.18)')}
else if(k=='sheriff'){const br='#c8a050';if(!tp){E(L*.34,-1.2,1.1,1.1,br);for(let i=0;i<4;i++)R(L*.2+i*1.7,-3.6,.5,5,'rgba(0,0,0,.28)');R(L*.5,-3.4,L*.42,.5,br)}else{R(L*.1,-.3,L*.8,.5,br);E(L*.34,0,L*.1,1.5,'rgba(200,160,80,.5)')}}
else if(k=='razor'){const rd='#ff3a4a';if(!tp){for(let i=0;i<4;i++)G(L*.64+i*1.5,-2.6,.7,1.7,rd,'#f22');R(L*.04,-3.8,L*.5,.4,'rgba(255,255,255,.16)')}else{for(let i=0;i<4;i++)G(L*.62+i*1.5,-1.6,.7,1.2,rd,'#f22');G(L*.12,-.3,L*.3,.5,rd,'#f22')}}
else if(k=='sentinel'){const tn='#cdb88a';if(!tp){R(L*.34,-2.8,1.1,4.6,tn);R(L*.5,-2.8,.5,4.6,'rgba(0,0,0,.3)');for(let i=0;i<6;i++)R(L*.52+i*1.4,-4.3,.7,.7,'rgba(255,255,255,.28)');R(L*.12,-1.3,L*.2,.5,'#4aa8ff');R(L*.12,-.5,L*.14,.3,'rgba(255,255,255,.2)')}else{R(L*.34,-2.2,1.1,4.4,tn);R(L*.1,-.2,L*.22,.5,'#4aa8ff')}}
else if(k=='breacher'){const am='#e8a020';if(!tp){for(let i=0;i<4;i++){R(L*.38+i*1.9,1.9,1.4,3.2,'#c8381e');R(L*.38+i*1.9,4.1,1.4,1.1,am)}R(L*.82,-2.9,.8,.6,am);R(L*.88,-2.9,.8,.6,am)}else{for(let i=0;i<4;i++){R(L*.4+i*1.9,1.4,1.4,1.6,'#c8381e');R(L*.4+i*1.9,2.6,1.4,.6,am)}R(L*.84,-1.5,.8,3,am)}}
else if(k=='bastion'){const bl='#4a88c8';if(!tp){LN(L*.72,2.2,L*.6,6.6,'#303846',.9);LN(L*.72,2.2,L*.84,6.6,'#303846',.9);R(L*.46,-3.6,L*.3,.55,bl);R(L*.12,-.4,5,.5,bl);for(let i=0;i<5;i++)R(-8+i*1.6,-2.2,1.1,3.4,'rgba(255,255,255,.07)')}else{R(L*.46,-2.8,L*.3,.5,bl);LN(L*.74,0,L*.66,3.2,'#303846',.8);LN(L*.74,0,L*.82,-3.2,'#303846',.8)}}
else if(k=='eagle'){const br='#d8b24a';R(L*.46,tp?-2.2:-2.9,.8,tp?4.4:5.2,br);R(L*.58,tp?-2.2:-2.9,.5,tp?4.4:5.2,br);R(L*.7,tp?-2.2:-2.9,.5,tp?4.4:5.2,br);if(!tp){E(L*.4,.1,1.2,1.2,br);R(-9,-1,2,.5,'rgba(255,255,255,.25)');R(L*.05,-5.3,L*.4,.4,br)}else{E(L*.34,2.6,1.2,1.2,br)}}
else if(k=='photon'){if(!tp){G(L-1.5,-1.2,3.2,2.4,'#fff8c0','#ffd24a');for(let i=0;i<3;i++)G(L*.2+i*3.6,-2.1,2.4,.5,'#ffe870','#ffd24a');G(L*.1,1.2,L*.4,.4,'#ffd24a')}else{G(L-1.4,-1.3,3,2.6,'#fff8c0','#ffd24a');for(let i=0;i<3;i++)G(L*.2+i*3.6,-2.3,2.4,.5,'#ffe870','#ffd24a')}}
else if(k=='ion'){if(!tp){for(let i=0;i<5;i++)G(L*.3+i*2.6,1.2,1.4,.5,'#ff8a8a','#f33');G(L-7,-.3,5.4,.7,'#fff','#f55');LN(L*.28,-3.3,L*.72,-3.3,'#ffb0b0',.5)}else{for(let i=0;i<5;i++)G(L*.3+i*2.6,-2.6,1.4,.5,'#ff8a8a','#f33');G(L-7,-.4,5.4,.8,'#fff','#f55')}}
else if(k=='juggernaut'){const rd='#e0482a';if(!tp){for(let i=0;i<4;i++)S([[-6+i*3.4,-3.4],[-4.2+i*3.4,-3.4],[-5.2+i*3.4,-2.2],[-7+i*3.4,-2.2]],i%2?'#1a1a1a':'#e8b020');for(let i=0;i<7;i++){R(-3+i*1.5,6,1.1,2.1,'#d8a838');R(-3+i*1.5,8,1.1,.7,'#8a5a20')}G(L*.66,-.6,2,1.2,'#ff7a3a','#f50')}else{for(let i=0;i<4;i++)R(-6+i*3.4,-2.4,1.7,1.2,i%2?'#1a1a1a':'#e8b020');G(L*.66,-.5,2,1,'#ff7a3a','#f50')}}
else if(k=='volt'){const zl='#8affe8';const zz=(x0,yy,n,a)=>{c.strokeStyle=zl;c.lineWidth=.45;c.shadowColor='#2fe';c.shadowBlur=3;c.beginPath();c.moveTo(x0,yy);for(let i=1;i<=n;i++)c.lineTo(x0+i*1.4,yy+(i%2?-a:a));c.stroke();c.shadowBlur=0};if(!tp){zz(L*.18,-.3,7,.8);zz(L*.45,1,5,.6);G(L-2.6,-1,.6,2,'#dfffff','#2fe')}else{zz(L*.18,-.2,7,.8);G(L-2.6,-1.1,.6,2.2,'#dfffff','#2fe')}}
c.restore()}
function gTopBuild(k,up,cm){up=up?1:0;cm=up?0:(cm|0);const hq=SET.q>=2?1:0,key='T|'+k+'|'+hq+'|'+up+'|'+cm;let e=GC.get(key);if(e)return e;const L=GL[k][0],C=GL[k][1],K=hq?6:4,x0=-18,y0=-14,w=L+34,h=28;
const cv=document.createElement('canvas');cv.width=Math.ceil(w*K);cv.height=Math.ceil(h*K);const c=cv.getContext('2d');c.setTransform(K,0,0,K,-x0*K,-y0*K);c.lineJoin='round';c.lineCap='round';
try{gTop(c,k,L,C,GSPEC[k]||{a:'rifle'});gKit(c,k,L,1);gKit2(c,k,L,1);gFx(c,k,L,1,up);if(up)gUp(c,k,L,w,h,x0,y0,hq);if(cm){const B=document.createElement('canvas');B.width=cv.width;B.height=cv.height;B.getContext('2d').drawImage(cv,0,0);gCamo(c,k,L,w,h,x0,y0,cm);if(SET.q>=1)camoShade(cv,B,cm>=10)}}catch(x){}
try{gunPass(cv,K,cm)}catch(x){}e={c:cv,x:x0,y:y0,w,h};GC.set(key,e);return e}
function gTop(c,k,L,C,o){
// seen from above: long axis = barrel, y = width. Light comes from the top-left.
const rr=(x,y,w,h,r)=>{c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,Math.max(0,Math.min(r||0,w/2,h/2)));else c.rect(x,y,w,h)};
const M=(y,h,b)=>zLg(c,0,y,0,y+h,[mixc(b,'#fff',.32),b,mixc(b,'#000',.45)]);
const part=(x,wd,len,b,r)=>{c.fillStyle=M(-wd/2,wd,b);rr(x,-wd/2,len,wd,r==null?wd*.35:r);c.fill();c.strokeStyle='rgba(0,0,0,.65)';c.lineWidth=.3;c.stroke();c.fillStyle='rgba(255,255,255,.16)';c.fillRect(x+.4,-wd/2+.35,Math.max(0,len-.8),.3)};
const tube=(x,y,len,d,b)=>{c.fillStyle=zLg(c,0,y-d/2,0,y+d/2,[mixc(b,'#fff',.4),b,mixc(b,'#000',.55)]);rr(x,y-d/2,len,d,d/2);c.fill();c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=.3;c.stroke()};
const glow=(col,f)=>{c.save();c.shadowColor=col;c.shadowBlur=2.2;c.fillStyle=col;f();c.fill();c.restore()};
const scope=(x,len,d)=>{tube(x,0,len,d||2.6,'#141516');tube(x-1.2,0,2.4,(d||2.6)+1,'#1c1d1f');tube(x+len-1.4,0,2.8,(d||2.6)+1.4,'#1c1d1f');c.fillStyle='#6cf';c.globalAlpha=.8;c.beginPath();c.ellipse(x+len+1.4,0,.5,((d||2.6)+.6)/2,0,0,7);c.fill();c.globalAlpha=1;c.fillStyle='#2a2b2d';c.fillRect(x+len*.45,-(d||2.6)/2-1,1.6,(d||2.6)+2)};
const dot=(x)=>{part(x,2.6,5,'#1a1b1d',.8);c.fillStyle='rgba(255,60,40,.9)';c.fillRect(x+4.6,-.3,.4,.6)};
const pol='#232527',wd='#6b4628',tan='#8a7a5a',stl='#7d8187',a=o.a;
const stock=(len,col,wide)=>{c.fillStyle=M(-(wide||3.4)/2,wide||3.4,col);c.beginPath();c.moveTo(0,-1.6);c.lineTo(-len,-(wide||3.4)/2);c.lineTo(-len,(wide||3.4)/2);c.lineTo(0,1.6);c.closePath();c.fill();c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=.3;c.stroke();c.fillStyle='#111';c.fillRect(-len-.8,-(wide||3.4)/2,1,wide||3.4)};
if(a=='pistol'||a=='epistol'||a=='rev'){const big=o.big?1:0,col=a=='epistol'?'#2a3a48':a=='rev'?stl:C,wv=big?3.6:3;
if(o.st=='wire'){c.strokeStyle='#2a2a2c';c.lineWidth=.6;c.strokeRect(-7,-1.2,6.6,2.4)}
part(-1.6,wv,L,col,.8);if(a=='rev'){c.fillStyle=zRg(c,L*.32,0,0,3.2,[mixc(col,'#fff',.4),col,mixc(col,'#000',.5)]);c.beginPath();c.ellipse(L*.32,0,L*.16,2.6,0,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=.3;c.stroke();if(o.gold){c.fillStyle='#d6b66a';c.fillRect(-1.6,-1.6,3,3.2)}}
else{c.fillStyle='rgba(0,0,0,.55)';for(let i=0;i<5;i++)c.fillRect(-1+i*.75,-wv/2+.4,.35,wv-.8);c.fillStyle='rgba(0,0,0,.6)';c.fillRect(L*.42,wv/2-1.1,L*.22,.9)}
c.fillStyle='#111';c.fillRect(L-2.6,-.35,.8,.7);c.fillRect(-1.4,-.8,.8,1.6);if(o.comp)part(L-2,wv+.6,3,'#3a3a40',.5);
if(a=='epistol')glow(o.gl,()=>rr(1,-.4,L-4,.8,.3))}
else if(a=='twin'){for(const yy of[-3.4,3.4]){c.save();c.translate(0,yy);part(-1.4,2.6,L-1,C,.6);c.fillStyle='rgba(0,0,0,.55)';for(let i=0;i<4;i++)c.fillRect(-.9+i*.75,-.9,.35,1.8);c.restore()}}
else if(a=='smg'||a=='pdw'||a=='nail'){const col=a=='nail'?'#a08a50':C;
if(a=='pdw'){c.fillStyle=M(-2.6,5.2,col);rr(-9,-2.6,L*.75+9,5.2,2.2);c.fill();c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=.3;c.stroke();part(-6,2.2,L*.66,'#c8b878',.8);tube(L*.72,0,L*.3,1.8,'#18191a');dot(L*.2)}
else{if(o.st=='fold'){c.strokeStyle='#202224';c.lineWidth=.8;c.strokeRect(-9,-1.4,8.4,2.8)}else if(o.st=='wire'){c.strokeStyle='#2a2a2c';c.lineWidth=.6;c.strokeRect(-9,-1.4,8.4,2.8)}
part(-1,3.8,L*.62,col,.8);c.fillStyle='rgba(0,0,0,.5)';c.fillRect(L*.3,1,L*.16,.8);part(L*.6,3.2,L*.22,'#232527',.6);if(o.sup)tube(L*.8,0,L*.32,2.8,'#1c1e1e');else tube(L*.82,0,L*.18,1.4,'#2a2b2d');
if(a=='nail'){part(L*.5,1.6,L*.4,'#6a6a70',.3)}if(o.acc){c.fillStyle=o.acc;c.fillRect(1,-.3,L*.5,.6)}if(o.opt)dot(L*.12)}}
else if(a=='rifle'||a=='bpup'){const stk=o.wood?wd:o.tan?tan:pol;
if(a=='bpup'){part(-12,4,L*.62+12,C,1.4);c.fillStyle='rgba(0,0,0,.4)';for(let i=0;i<4;i++)c.fillRect(-10+i*2,-1.2,.6,2.4);part(L*.55,3.2,L*.3,'#25272a',.6);tube(L*.84,0,L*.16,1.4,'#2a2b2d');part(L-1,2.2,3,'#1a1b1d',.4);dot(L*.05)}
else{stock(13,stk,o.wood?3.8:3.2);tube(-9,0,8,2,'#1e1f21');part(-1,4,L*.5,C,.8);c.fillStyle='rgba(0,0,0,.55)';c.fillRect(L*.3,1.1,L*.14,.8);
const hg=L*.38*(o.short?.85:1);part(L*.48,3.6,hg,'#26282a',.8);c.fillStyle='rgba(0,0,0,.6)';for(let i=0;i<Math.max(3,hg/3|0);i++)c.fillRect(L*.5+i*3,-1.9,1.4,.5);const bx=L*.48+hg;tube(bx,0,L-bx,1.5,'#2a2b2d');if(!o.long)part(L-1,2.4,3,'#1a1b1d',.4);
if(o.carry)part(L*.04,1.4,L*.34,C,.4);if(o.opt=='scope')scope(L*.08,Math.max(12,L*.42));else if(o.opt=='acog'){tube(L*.1,0,10,2.8,'#2a2b2c');c.fillStyle='#c8a040';c.fillRect(L*.1+4,-.5,1.2,1)}else if(o.opt)dot(L*.1)}}
else if(a=='shot'||a=='sawn'){const sw=o.poly?pol:wd;
if(a=='sawn'){c.fillStyle=M(-2,4,wd);c.beginPath();c.moveTo(1,-2);c.lineTo(-6,-1.2);c.lineTo(-6,1.2);c.lineTo(1,2);c.fill();part(.6,4.6,L*.28,'#4a4a4e',.6);tube(L*.27,-1.15,L*.73,2.2,'#2a2a2c');tube(L*.27,1.15,L*.73,2.2,'#2a2a2c')}
else{stock(13,sw,3.8);part(0,4.2,L*.32,C=='#6b4a2a'?'#3a3a3e':C,.6);tube(L*.3,-.3,L*.7,1.9,'#2b2c2e');part(L*.42,3.8,L*.26,o.poly?'#2a2c2e':wd,1);c.fillStyle='rgba(0,0,0,.4)';for(let i=0;i<5;i++)c.fillRect(L*.44+i*L*.05,-1.9,.35,3.8);c.fillStyle='#e8e0b0';c.beginPath();c.arc(L-.8,-.3,.4,0,7);c.fill();
if(o.drum){c.fillStyle=zRg(c,L*.38,0,0,5,['#4a4a4e','#2a2a2c','#141416']);c.beginPath();c.ellipse(L*.38,2.4,4.6,3,0,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.6)';c.stroke()}if(o.acc){c.fillStyle=o.acc;c.fillRect(L*.44,-.3,1.2,.6)}if(o.opt)dot(L*.04)}}
else if(a=='lmg'){stock(13,pol,3.6);part(-1,5,L*.5,C,.8);part(L*.03,2.6,L*.38,'#2a2b2d',.4);c.fillStyle='#3a3a2c';rr(L*.26,2.4,9,4.2,.8);c.fill();c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=.3;c.stroke();if(o.acc){c.fillStyle=o.acc;c.fillRect(L*.26,2.4,9,1)}c.fillStyle='#c8a040';for(let i=0;i<4;i++)c.fillRect(L*.26+1+i*2,1.6,1.2,.8);
part(L*.48,3.8,L*.4,'#28292b',1.2);c.fillStyle='rgba(0,0,0,.8)';for(let i=0;i<6;i++){c.beginPath();c.arc(L*.52+i*L*.06,0,.6,0,7);c.fill()}tube(L*.88,0,L*.12,1.6,'#2a2b2d');part(L-1,2.6,3,'#1a1b1d',.4);c.strokeStyle=C;c.lineWidth=.9;c.beginPath();c.moveTo(L*.3,-2.6);c.quadraticCurveTo(L*.38,-4,L*.46,-2.6);c.stroke()}
else if(a=='mini'){const n=o.n||6;part(-6,8,L*.42+6,'#3e3f42',2);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(-5,-3.6,L*.4,.5);part(L*.04,2.6,L*.28,'#2a2a2c',.6);c.fillStyle='#c8a040';for(let i=0;i<6;i++)c.fillRect(-4+i*1.6,4,1.2,1.6);
for(let i=0;i<n;i++){const yy=-2.6+i*5.2/(n-1);tube(L*.42,yy,L*.58+4,1.3,i%2?'#2c2d30':'#3a3b3f')}for(const x of[L*.55,L*.8,L+2.6])part(x,6.8,1.6,'#1e1f21',.5);if(o.acc){c.fillStyle=o.acc;c.fillRect(-5,-.4,L*.4,.8)}}
else if(a=='snp'){const stk=o.wood?wd:o.tan?tan:pol;stock(15,stk,3.8);part(0,3.4,L*.32,'#2a2b2e',.6);c.fillStyle=zRg(c,L*.3,2.6,0,1.4,['#9a9aa0','#4a4a50']);c.beginPath();c.arc(L*.3,2.8,1.2,0,7);c.fill();c.strokeStyle='#4a4a50';c.lineWidth=.7;c.beginPath();c.moveTo(L*.3,1.2);c.lineTo(L*.3,2);c.stroke();
part(L*.3,3,L*.3,stk,.8);tube(L*.58,0,L*.42,1.5,'#26272a');if(o.sup)tube(L*.78,0,L*.32,2.8,'#1c1e1e');else part(L-1.2,2.4,3,'#1a1b1d',.4);scope(L*.06,Math.max(12,L*.42),2.8)}
else if(a=='energy'){c.fillStyle=M(-3,6,C);c.beginPath();c.moveTo(-8,-2);c.lineTo(L*.62,-3);c.lineTo(L*.78,-1.8);c.lineTo(L*.78,1.8);c.lineTo(L*.62,3);c.lineTo(-8,2);c.quadraticCurveTo(-10,0,-8,-2);c.fill();c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=.3;c.stroke();glow(o.gl,()=>rr(L*.05,-.45,L*.55,.9,.4));
if(o.rails){part(L*.6,1.6,L*.42,'#2a3c44',.4);c.save();c.translate(0,-2.4);part(L*.6,1.4,L*.42,'#2a3c44',.4);c.restore();c.save();c.translate(0,2.4);part(L*.6,1.4,L*.42,'#2a3c44',.4);c.restore();glow(o.gl,()=>rr(L*.6,-.5,L*.42,1,.4))}
else if(o.coil){tube(L*.7,0,L*.32,1.8,'#334');c.strokeStyle=o.gl;c.lineWidth=.7;for(let i=0;i<5;i++){c.beginPath();c.ellipse(L*.74+i*L*.055,0,.8,2.2+i*.25,0,0,7);c.stroke()}glow('#fff',()=>{c.beginPath();c.arc(L+.4,0,1.2,0,7)})}
else if(o.seg){part(L*.7,3.6,L*.32,'#1e3444',1);for(let i=0;i<4;i++)glow(o.gl,()=>rr(L*.72+i*L*.075,-1,L*.045,2,.3))}
else if(o.orb){tube(L*.72,0,L*.16,2.4,'#2a2440');c.save();c.shadowColor=o.gl;c.shadowBlur=4;c.fillStyle=zRg(c,L*.92,0,0,3.4,['#fff',o.gl,mixc(o.gl,'#000',.5)]);c.beginPath();c.arc(L*.92,0,3.2,0,7);c.fill();c.restore()}}
else if(a=='flame'){c.fillStyle=zLg(c,0,-3,0,3,['#e05a2a','#a43a18','#5a1a0a']);rr(-8,1.4,14,5,2.5);c.fill();part(-4,3.6,L*.55+4,'#4a4a4e',.8);part(L*.5,2.8,L*.3,'#2a2a2c',.4);part(L*.8,3.6,L*.22,'#5a5a60',.8);glow('#5af',()=>{c.beginPath();c.arc(L+.6,1.4,.6,0,7)})}
else if(a=='xbow'){stock(12,wd,3.2);part(0,3,L*.4,wd,.6);part(L*.3,1.8,L*.6,'#3a3a3e',.4);c.strokeStyle='#2a2420';c.lineWidth=1.6;c.beginPath();c.moveTo(L*.6,-11);c.quadraticCurveTo(L*.92,0,L*.6,11);c.stroke();c.strokeStyle='#6a5a48';c.lineWidth=.6;c.stroke();c.strokeStyle='#ddd';c.lineWidth=.4;c.beginPath();c.moveTo(L*.6,-11);c.lineTo(L*.4,0);c.lineTo(L*.6,11);c.stroke();tube(L*.36,0,L*.68,.8,'#b0b0b4');c.fillStyle='#ddd';c.beginPath();c.moveTo(L*1.04,0);c.lineTo(L*.99,-1);c.lineTo(L*.99,1);c.closePath();c.fill();dot(L*.06)}
else if(a=='thump'){stock(10,pol,3.4);part(0,4.4,L*.3,'#3a3a3e',.6);c.fillStyle=zRg(c,L*.49,0,0,5,['#6a6a70','#3e3e44','#202024']);c.beginPath();c.ellipse(L*.49,0,L*.21,4.6,0,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=.3;c.stroke();tube(L*.7,0,L*.34,5,'#2a2a2e');c.fillStyle='#000';c.beginPath();c.arc(L*1.04-.5,0,1.8,0,7);c.fill()}
else if(a=='rocket'){tube(L*.02,0,L*.98,8,'#4a5a3a');c.fillStyle='#e8d070';c.fillRect(L*.5,-4,3,8);c.fillStyle='rgba(0,0,0,.4)';c.fillRect(L*.2,-4,.6,8);c.fillRect(L*.78,-4,.6,8);part(L*.32,2.4,6,'#1a1a1c',.6);c.fillStyle=zLg(c,0,-4.4,0,4.4,['#e05050','#a02020','#501010']);c.beginPath();c.moveTo(L,-4.4);c.lineTo(L+3,-3.4);c.lineTo(L+6,0);c.lineTo(L+3,3.4);c.lineTo(L,4.4);c.closePath();c.fill();c.fillStyle='#000';c.beginPath();c.ellipse(0,0,1,3.4,0,0,7);c.fill()}}
/* ===== Dark Matter v2: living galaxy masked to the gun + black hole, gravity pulse, shooting stars ===== */
let DMNEB=null,DMST=null;const DML=new Map();
function dmTex(){if(DMNEB)return;const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};const R=zRng(4242);
 DMNEB=mk(256,128);let x=DMNEB.getContext('2d');
 for(let i=0;i<30;i++){const px=R()*256,py=R()*128,r=12+R()*34,col=['170,70,255','255,80,210','80,130,255','40,10,90','255,150,245'][i%5],a=.35+R()*.4;for(const dx of[-256,0,256]){const g2=x.createRadialGradient(px+dx,py,0,px+dx,py,r);g2.addColorStop(0,'rgba('+col+','+a+')');g2.addColorStop(1,'rgba('+col+',0)');x.fillStyle=g2;x.fillRect(px+dx-r,py-r,r*2,r*2)}}
 for(let i=0;i<5;i++){x.strokeStyle='rgba(220,170,255,.18)';x.lineWidth=2+R()*4;x.beginPath();const y=R()*128;x.moveTo(-10,y);for(let k=0;k<=8;k++)x.lineTo(k*34,y+Math.sin(k*1.3+i)*10);x.stroke()}
 DMST=mk(256,128);x=DMST.getContext('2d');for(let i=0;i<230;i++){const px=R()*256,py=R()*128,s=R()<.8?1.4:2.6;x.fillStyle=['#ffffff','#f0d8ff','#ffd0f4','#c8d4ff'][i%4];x.globalAlpha=.5+R()*.5;x.fillRect(px,py,s,s)}x.globalAlpha=1}
function dmLive(e,t,full){if(SET.q<1)return e.c;dmTex();const KEY=full?'F':'H';let o=DML.get(e.c)&&DML.get(e.c)[KEY];const S2=full?1:.5,W=Math.max(1,Math.round(e.c.width*S2)),H=Math.max(1,Math.round(e.c.height*S2));if(!o){o=document.createElement('canvas');o.width=W;o.height=H;const m=DML.get(e.c)||{};m[KEY]=o;DML.set(e.c,m);if(DML.size>24)DML.delete(DML.keys().next().value)}
 const c=o.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,W,H);c.drawImage(e.c,0,0,W,H);c.globalCompositeOperation='source-atop';
 const sc=H/128*1.6;const scroll=(x0,img,sp,a)=>{c.globalAlpha=a;const tw=256*sc,off=-((t*sp)%tw);for(let x=off;x<W;x+=tw)c.drawImage(img,x,0,tw,H)};
 c.globalCompositeOperation='source-atop';scroll(0,DMNEB,22*sc,.8);c.globalCompositeOperation='source-atop';scroll(0,DMST,9*sc,1);scroll(0,DMST,30*sc,.7);
 // slow swirl highlight
 const sx=W*(.5+.4*Math.sin(t*.7)),gr=c.createRadialGradient(sx,H*.45,0,sx,H*.45,H*.9);gr.addColorStop(0,'rgba(255,200,255,.16)');gr.addColorStop(1,'rgba(255,200,255,0)');c.globalAlpha=1;c.fillStyle=gr;c.fillRect(0,0,W,H);
 return o}
function dmFx2(c,L,t,sc){sc=sc||1;c.save();c.globalCompositeOperation='lighter';const hs=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
 // soft violet aura
 const pu=.5+.5*Math.sin(t*1.9),gr=c.createLinearGradient(-8,0,L+4,0);gr.addColorStop(0,'rgba(90,30,200,0)');gr.addColorStop(.4,'rgba(130,60,255,'+(.08+.07*pu)+')');gr.addColorStop(.75,'rgba(220,90,255,'+(.06+.06*(1-pu))+')');gr.addColorStop(1,'rgba(90,30,200,0)');c.fillStyle=gr;c.beginPath();c.ellipse(L/2-2,0,L/2+12,10,0,0,7);c.fill();
 // gravity pulse ring every ~3s
 const gp=(t/3)%1;if(gp<.6){const r=gp/.6,a=(1-r)*.32;c.strokeStyle='rgba(200,150,255,'+a+')';c.lineWidth=1.1*(1-r)+.3;c.beginPath();c.ellipse(L/2-2,0,(L/2+6)*(.4+r*.9),7*(.4+r*1.3),0,0,7);c.stroke()}
 // shooting stars
 for(let i=0;i<2;i++){const per=2.6+i*1.3,ph=((t+i*1.1)%per)/per;if(ph>.28)continue;const k=Math.floor((t+i*1.1)/per)+i*17,u=ph/.28,y0=(hs(k)-.5)*12,x0=-10+u*(L+24),x1=x0-10;const g3=c.createLinearGradient(x1,y0-2,x0,y0);g3.addColorStop(0,'rgba(255,220,255,0)');g3.addColorStop(1,'rgba(255,240,255,'+(1-u*.6)+')');c.strokeStyle=g3;c.lineWidth=.8;c.beginPath();c.moveTo(x1,y0-2.4);c.lineTo(x0,y0);c.stroke();c.fillStyle='rgba(255,255,255,'+(1-u*.5)+')';c.fillRect(x0-.6,y0-.6,1.2,1.2)}
 // black hole orbiting the gun
 const an=t*1.2,bx=L/2-2+Math.cos(an)*(L/2+8),by=Math.sin(an)*9;
 for(let i=0;i<5;i++){const a2=t*3+i*1.25,r1=5-((t*2+i*.4)%1)*3.4;c.strokeStyle='rgba(230,180,255,'+(.1+.3*((t*2+i*.4)%1))+')';c.lineWidth=.3;c.beginPath();c.arc(bx,by,r1,a2,a2+.8);c.stroke()}
 c.globalCompositeOperation='source-over';c.fillStyle=gRadC(c,bx,by,0,2.4,['rgba(0,0,0,1)','rgba(5,0,15,.9)','rgba(10,0,30,0)']);c.beginPath();c.arc(bx,by,2.4,0,7);c.fill();
 c.globalCompositeOperation='lighter';c.save();c.translate(bx,by);c.rotate(t*2.4);c.fillStyle=gRadC(c,0,0,0,4.5,['rgba(200,140,255,.25)','rgba(200,140,255,0)']);c.beginPath();c.arc(0,0,4.5,0,7);c.fill();c.strokeStyle='rgba(255,200,245,.9)';c.lineWidth=.35;c.beginPath();c.ellipse(0,0,2.3,.75,0,0,7);c.stroke();c.strokeStyle='rgba(170,120,255,.45)';c.lineWidth=.8;c.beginPath();c.ellipse(0,0,2.8,1,0,0,7);c.stroke();c.restore();
 // twinkles
 for(let i=0;i<8;i++){const sx=-6+((i*0.618)%1)*(L+6),sy=(((i*0.379)%1)-.5)*8,a=Math.max(0,Math.sin(t*(2.2+i%4)+i*1.7));if(a<.3)continue;const z=(.3+a*.6);c.fillStyle='rgba(255,230,255,'+a+')';c.fillRect(sx-z*1.6,sy-z*.22,z*3.2,z*.44);c.fillRect(sx-z*.22,sy-z*1.6,z*.44,z*3.2)}
 c.restore()}

function plFx(c,L,t,sc){sc=sc||1;c.save();c.globalCompositeOperation='lighter';const pu=.5+.5*Math.sin(t*3.1),hs=(n)=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
 // breathing energy aura
 const gr=c.createLinearGradient(-8,0,L+4,0);gr.addColorStop(0,'rgba(20,90,255,0)');gr.addColorStop(.35,'rgba(40,150,255,'+(.1+.1*pu)+')');gr.addColorStop(.7,'rgba(60,220,255,'+(.08+.08*(1-pu))+')');gr.addColorStop(1,'rgba(20,90,255,0)');c.fillStyle=gr;c.beginPath();c.ellipse(L/2-2,0,L/2+10,8.5,0,0,7);c.fill();
 // energy pulse travelling up the barrel
 const ph=(t*1.4)%1,px=-6+ph*(L+10);c.fillStyle=gRadC(c,px,0,0,5,['rgba(220,250,255,.9)','rgba(60,190,255,.45)','rgba(20,90,255,0)']);c.beginPath();c.ellipse(px,0,5,4,0,0,7);c.fill();
 // crackling arcs (re-shaped ~14 times a second)
 const f=Math.floor(t*14);for(let a=0;a<3;a++){if(hs(f*3+a)<.25)continue;const pink=a==2;const y0=(hs(f+a*7)-.5)*6;let x=-4+hs(f*5+a)*L*.25,y=y0;const pts=[[x,y]];const n=5+(hs(f+a)*4|0);for(let j=0;j<n;j++){x+=(L*.9)/n*(.6+hs(f*11+a*3+j)*.8);y=y0+(hs(f*13+a*5+j)-.5)*5.5;pts.push([x,y])}
  for(const[w,col]of[[1.6,pink?'rgba(255,80,220,.3)':'rgba(40,170,255,.3)'],[.6,pink?'rgba(255,150,240,.85)':'rgba(120,230,255,.9)'],[.25,'rgba(255,255,255,.9)']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach(([X,Y],i)=>i?c.lineTo(X,Y):c.moveTo(X,Y));c.stroke()}
  if(hs(f*17+a)<.5){const[X,Y]=pts[(hs(f*19+a)*pts.length)|0];c.strokeStyle='rgba(180,240,255,.8)';c.lineWidth=.4;c.beginPath();c.moveTo(X,Y);c.lineTo(X+(hs(f+a*9)-.5)*6,Y+(hs(f*2+a)<.5?-1:1)*(3+hs(f*3+a)*3));c.stroke()}}
 // sparks jumping off the gun
 for(let i=0;i<8;i++){const life=(t*1.8+i*.137)%1,sd=hs(i*3.1+Math.floor(t*1.8+i*.137)),sx=-4+sd*(L+4),dir=hs(sd*7)<.5?-1:1,sy=dir*(2+life*7),a=1-life;if(a<.1)continue;c.fillStyle='rgba('+(i%3?'160,235,255':'255,160,240')+','+a+')';c.fillRect(sx+life*3,sy,.9,.9)}
 // hex cells flickering on
 for(let i=0;i<5;i++){const k=Math.floor(t*6)+i*31,a=Math.max(0,Math.sin(t*9+i*2.3));if(a<.5)continue;const hx=-2+hs(k)*(L-2),hy=(hs(k*1.7)-.5)*5;c.strokeStyle='rgba(140,220,255,'+(a*.8)+')';c.lineWidth=.35;c.beginPath();for(let j=0;j<6;j++){const an=j*1.047+.52;c.lineTo(hx+Math.cos(an)*1.3,hy+Math.sin(an)*1.3)}c.closePath();c.stroke()}
 c.restore()}
function dmFx(c,L,t,sc){sc=sc||1;c.save();c.globalCompositeOperation='lighter';const pu=.5+.5*Math.sin(t*2.3);
 const gr=c.createLinearGradient(-8,0,L+4,0);gr.addColorStop(0,'rgba(90,30,200,0)');gr.addColorStop(.3,'rgba(130,60,255,'+(.08+.08*pu)+')');gr.addColorStop(.7,'rgba(200,90,255,'+(.06+.07*(1-pu))+')');gr.addColorStop(1,'rgba(90,30,200,0)');c.fillStyle=gr;c.beginPath();c.ellipse(L/2-2,0,L/2+10,9,0,0,7);c.fill();
 for(let i=0;i<14;i++){const sx=-6+((i*0.618)%1)*(L+6),sy=(((i*0.379)%1)-.5)*8,a=Math.max(0,Math.sin(t*(2.2+i%4)+i*1.7));if(a<.15)continue;const z=(.35+a*.75);c.fillStyle='rgba('+(i%3==0?'255,200,255':i%3==1?'190,150,255':'255,255,255')+','+a+')';c.fillRect(sx-z*1.6,sy-z*.25,z*3.2,z*.5);c.fillRect(sx-z*.25,sy-z*1.6,z*.5,z*3.2)}
 for(let i=0;i<4;i++){const an=t*(1.6+i*.35)+i*1.57,ox=L/2-2+Math.cos(an)*(L/2+6),oy=Math.sin(an)*7.5;c.fillStyle=gRadC(c,ox,oy,0,2.6,['rgba(240,200,255,.95)','rgba(150,70,255,0)']);c.beginPath();c.arc(ox,oy,2.6,0,7);c.fill()}
 if(((t*3)|0)%4==0){c.strokeStyle='rgba(230,190,255,'+(.5+.5*Math.sin(t*40))+')';c.lineWidth=.5;c.beginPath();let x=L*.2,y=(Math.sin(t*7)*2);c.moveTo(x,y);for(let j=0;j<5;j++){x+=L*.12;y+=(Math.sin(t*31+j*2.1))*2.2;c.lineTo(x,y)}c.stroke()}
 c.restore()}
function gRadC(c,x,y,r0,r1,st){const r=c.createRadialGradient(x,y,r0,x,y,r1);st.forEach((v,i)=>r.addColorStop(i/(st.length-1),v));return r}
function gunTop(k,up,cm){const e=gTopBuild(k,up,cm);g.drawImage(e.c,e.x,e.y,e.w,e.h);if(up)papDeco(k,GL[k][0],(S&&S.tm)||0)}
function gun(k,up,cm){const e=gBuild(k,up,cm);g.drawImage(e.c,e.x,e.y,e.w,e.h);if(up)papDeco(k,GL[k][0],(S&&S.tm)||0)}


const _mx={};function mixc(a,b,t){const k=a+b+t;if(_mx[k])return _mx[k];const f=h=>{h=String(h).replace('#','');if(h.length==3)h=h.split('').map(c=>c+c).join('');return[parseInt(h.slice(0,2),16)||0,parseInt(h.slice(2,4),16)||0,parseInt(h.slice(4,6),16)||0]},A=f(a),B=f(b);return _mx[k]='rgb('+A.map((v,i)=>v+(B[i]-v)*t|0).join(',')+')'}
const GRC=new Map();function grK(t,a,st){return t+a.join(',')+'|'+st.join('|')}function grPut(k,r){if(GRC.size>600)GRC.clear();GRC.set(k,r);return r}
function gLin(x0,y0,x1,y1,st){const k=grK('L',[x0,y0,x1,y1],st),h=GRC.get(k);if(h)return h;const r=g.createLinearGradient(x0,y0,x1,y1);st.forEach((c,i)=>r.addColorStop(i/(st.length-1),c));return grPut(k,r)}
function gRad(x,y,r0,r1,st){const k=grK('R',[x,y,r0,r1],st),h=GRC.get(k);if(h)return h;const r=g.createRadialGradient(x,y,r0,x,y,r1);st.forEach((c,i)=>r.addColorStop(i/(st.length-1),c));return grPut(k,r)}
const PC=new Map();
function pCH(){return[{v:'#3a4a3a',v2:'#2a342a',arm:'#33432f',h:'#46583f',b:'#4a4a34',vis:'#14202a',gl:'#2a2a2a',pt:'#2e3a2a'},{v:'#d86a10',v2:'#b85a10',arm:'#3a5070',h:'#e8c020',b:'#555',vis:'#8899aa',gl:'#6a4a2a',pt:'#2c3a50'},{v:'#3a3a3e',v2:'#25252a',arm:'#6a4a2a',h:'#555',b:'#2a2a2a',vis:'#222',gl:'#4a3220',pt:'#2a2622'},{v:'#2f4a68',v2:'#223850',arm:'#3a4650',h:'#4a5a6a',b:'#2a3036',vis:'#7acaff',gl:'#222',pt:'#262c33'},{v:'#d6e4ee',v2:'#a8bccb',arm:'#4a6a8a',h:'#e8f0f6',b:'#6a7a88',vis:'#5a7a9a',gl:'#8a5a3a',pt:'#3a4a5a'},{v:'#8a3a7a',v2:'#5a2a5a',arm:'#2a8a9a',h:'#c8a8d8',b:'#3a2a44',vis:'#ff9ae8',gl:'#2a2a2a',pt:'#2a2236'},{v:'#4a5a2a',v2:'#343f1e',arm:'#5a4a2a',h:'#5f6a3a',b:'#3a3a22',vis:'#99aa66',gl:'#3a3220',pt:'#33301e'},{v:'#17191d',v2:'#0d0e11',arm:'#1e2126',h:'#202329',b:'#141518',vis:'#ff2a2a',gl:'#101012',pt:'#121316'},{v:'#b8261c',v2:'#7a1610',arm:'#2a2a2e',h:'#f0c020',b:'#3a3a3e',vis:'#ffb040',gl:'#2a2420',pt:'#1e1e22'},{v:'#c8ccd2',v2:'#9aa0a8',arm:'#7e858e',h:'#e2e6ea',b:'#8a9098',vis:'#7ae8ff',gl:'#5a6068',pt:'#6a7078'},{v:'#3a3e44',v2:'#262a30',arm:'#4a4e56',h:'#565b63',b:'#2a2d32',vis:'#ff8a20',gl:'#1e2024',pt:'#24272c'},{v:'#151515',v2:'#0a0a0a',arm:'#1c1c1c',h:'#1a1a1a',b:'#101010',vis:'#40ff70',gl:'#0e0e0e',pt:'#0c0c0c'},{v:'#2a1450',v2:'#1a0c34',arm:'#3a1e66',h:'#4a2a80',b:'#1c0e38',vis:'#d080ff',gl:'#140a28',pt:'#180c30'},{v:'#c8a040',v2:'#8a6a1a',arm:'#6a5020',h:'#e8c860',b:'#5a4418',vis:'#40d0ff',gl:'#3a2a10',pt:'#4a3a18'},{v:'#e8e8ec',v2:'#b02020',arm:'#c8c8d0',h:'#f4f4f8',b:'#8a1414',vis:'#ff3030',gl:'#2a2a2a',pt:'#3a3a40'}]}
const CHARS=[['Rook','Soldier',2],['Dutch','Dock Worker',4],['Cinder','Smelter',6],['Vega','Engineer',9],['Frost','Researcher',13],['Neon','Mall Guard',17],['Moss','Trapper',21],['Viper','Spec Ops',28],['Blaze','Firefighter',35],['Wraith','Recon',42],['Titan','Juggernaut',50],['Reaper','Hellwalker',0,'hb'],['Phantom','Void Hunter',0,'dm'],['Warden','Guardian Slayer',0,'gq'],['Apex','Last One Standing',0,'r50']],CGEAR=[0,1,2,3,4,5,6,0,1,3,2,4,3,0,3],CHAU={11:'64,255,112',12:'190,110,255',13:'255,210,90',14:'255,60,60'};
function chProg(k){const P=prg();if(k=='hb'){const b=Math.max(P.bh3|0,P.bh4|0,...HIST.filter(x=>x.d>=3).map(x=>x.r|0),0);return[b,30,'Reach round 30 on Hellbound or Nightmare','Best Hellbound round']}if(k=='dm'){const g=P.gk||{};let m=0;for(const x in g)m=Math.max(m,g[x]|0);return[m,7500,'Earn Dark Matter on any gun (7,500 kills)','Most kills with one gun']}if(k=='gq'){const n=Object.keys(P.gq||{}).length;return[n,MAPS.length,'Beat the Guardian on all '+MAPS.length+' maps','Maps beaten']}if(k=='r50'){return[Math.max(BEST|0,P.br|0),50,'Survive to round 50','Best round']}return[0,1,'','']}
function chOwn(i){const P=prg(),c=CHARS[i];if(!c)return 0;if(P.chu&&P.chu[i])return 1;return !c[3]&&lvOf(P.xp).L>=c[2]?1:0}
function chCheck(){if(DEV)return;const P=prg();P.chu=P.chu||{};const L=lvOf(P.xp).L;let nw=[];P.sku=P.sku||{};const C2S={11:15,12:16,13:17,14:18};for(const k in C2S)if(P.chu[k])P.sku[C2S[k]]=1;SKINS.forEach((x,i)=>{if(P.sku[i])return;if(x[3]){const[v,n]=chProg(x[3]);if(v>=n){P.sku[i]=1;nw.push(x[0])}}else if(L>=x[2]||(P.pr|0)>0&&x[2]<=50)P.sku[i]=1});if(nw.length){sv();try{if(S){S.toast='NEW OUTFIT UNLOCKED: '+nw.join(', ');S.tt=5;snd('perk','q')}}catch(e){}}return nw}
const FULLSK={2:1,3:1,4:1,6:1,8:1,10:1,11:1,12:1,13:1};
function myChar(){return -1;try{const P=prg(),c=P.ch;if(c==null||c<0||!CHARS[c])return -1;return (DEV||chOwn(c))?c:-1}catch(e){return -1}}
function chName(i){const c=CHARS[i];return c?c[0]+' - '+c[1]:''}
const CHT={};function chThumb(ci){const k=ci+'|'+effSk();if(CHT[k])return CHT[k];const E=pBuild(ci,effSk()),c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.translate(48,48);x.rotate(-Math.PI/2);x.drawImage(E.b,-78,-78,156,156);x.drawImage(E.h,-39,-39,78,78);return CHT[k]=c.toDataURL()}

/* ===== Realism pass: soft inner shading, grain, volume light (baked once per sprite) ===== */
let RLN=null;function rlNoise(){if(RLN)return RLN;const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d'),d=x.createImageData(96,96);for(let i=0;i<d.data.length;i+=4){const v=118+((Math.random()+Math.random()+Math.random())/3-.5)*230;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);return RLN=c}
function rlPass(cv,o){if(!cv||!cv.width||SET.q<1)return;o=o||{};const W=cv.width,H=cv.height,K=o.k||W/48,mk=()=>{const t=document.createElement('canvas');t.width=W;t.height=H;return t};
const S0=mk(),s=S0.getContext('2d');s.drawImage(cv,0,0);s.globalCompositeOperation='source-in';s.fillStyle='#000';s.fillRect(0,0,W,H);
// inner shadow: darken near the silhouette edge (manual blur works on every browser)
const T=mk(),t=T.getContext('2d');t.fillStyle='#000';t.fillRect(0,0,W,H);t.globalCompositeOperation='destination-out';const r=(o.ao||2.6)*K,n=14;t.globalAlpha=1/n*1.9;for(let i=0;i<n;i++){const a=i/n*6.283;t.drawImage(S0,Math.cos(a)*r,Math.sin(a)*r)}t.globalAlpha=1;t.globalCompositeOperation='destination-in';t.drawImage(S0,0,0);
const c=cv.getContext('2d');c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=o.aoa||.5;c.drawImage(T,0,0);
// fine surface grain
const N=mk(),nx=N.getContext('2d');nx.fillStyle=nx.createPattern(rlNoise(),'repeat');nx.setTransform(o.gs||Math.max(.6,K/4),0,0,o.gs||Math.max(.6,K/4),0,0);nx.fillRect(0,0,W*4,H*4);nx.setTransform(1,0,0,1,0,0);nx.globalCompositeOperation='destination-in';nx.drawImage(cv,0,0);
c.globalCompositeOperation='overlay';c.globalAlpha=o.gr==null?.22:o.gr;c.drawImage(N,0,0);
// volume light: soft dome highlight
const L=mk(),lx=L.getContext('2d'),cx=W*(o.lx==null?.5:o.lx),cy=H*(o.ly==null?.5:o.ly),gr=lx.createRadialGradient(cx,cy,0,cx,cy,Math.max(W,H)*(o.lr||.34));gr.addColorStop(0,'rgba(255,255,255,'+(o.sp==null?.55:o.sp)+')');gr.addColorStop(.55,'rgba(255,255,255,.08)');gr.addColorStop(1,'rgba(0,0,0,.35)');lx.fillStyle=gr;lx.fillRect(0,0,W,H);lx.globalCompositeOperation='destination-in';lx.drawImage(cv,0,0);
c.globalCompositeOperation='soft-light';c.globalAlpha=1;c.drawImage(L,0,0);c.restore()}
