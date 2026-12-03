/* ===== Daily challenge: new map + two modifiers every local day ===== */
const DMODS=[
['Fast & Furious','zombies run 30% faster',0,(S,p)=>{S.zs*=1.3}],
['Glass Cannon','50 HP but +40% damage',1,(S,p)=>{p.mh=p.hp=50;p.dl=5}],
['Rich Start','start with $3000, tougher zombies',2,(S,p)=>{p.pts=3000;S.zh*=1.4}],
['Double Trouble','50% more zombies',3,(S,p)=>{S.zc*=1.5}],
['Tank','250 HP, tougher zombies',1,(S,p)=>{p.mh=p.hp=250;S.zh*=1.3}],
['Bullet Sponge','zombies have double health',2,(S,p)=>{S.zh*=2}],
['Skeleton Crew','fewer but much tougher zombies',3,(S,p)=>{S.zc*=.6;S.zh*=1.6}],
['Swarm','twice the zombies, half the health',3,(S,p)=>{S.zc*=2;S.zh*=.6}],
['Broke','start with $0',4,(S,p)=>{p.pts=0}],
['Grenade Party','8 grenades to start',5,(S,p)=>{p.gr=8}],
['Sprinters','zombies much faster but fragile',0,(S,p)=>{S.zs*=1.5;S.zh*=.8}],
['Armed','start with a Ranger AR',6,(S,p)=>{p.w=[mk('rifle'),mk('pistol')];p.cur=0}],
['Slow Burn','slower zombies, more of them',0,(S,p)=>{S.zs*=.75;S.zc*=1.4}],
['Paper Thin','30 HP, slower zombies',1,(S,p)=>{p.mh=p.hp=30;S.zs*=.8}],
['Gold Rush','double points all game',7,(S,p)=>{S.dp=9e9}],
['Marathon','tough zombies, double points',2,(S,p)=>{S.zh*=1.5;S.dp=9e9}]];
function dayN(){const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)}
function dRnd(n){let x=(n*2654435761)>>>0;x^=x>>>15;x=Math.imul(x,2246822519)>>>0;x^=x>>>13;x=Math.imul(x,3266489917)>>>0;x^=x>>>16;return x>>>0}
function dailyInfo(day){day=day==null?dayN():day;const N=DMODS.length;if(!dailyInfo.P){const P=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(DMODS[i][2]!=DMODS[j][2])P.push([i,j]);P.sort((u,v)=>dRnd(u[0]*31+u[1]*7+3)-dRnd(v[0]*31+v[1]*7+3));dailyInfo.P=P}
const P=dailyInfo.P,pr=P[((day%P.length)+P.length)%P.length],perm=wk=>{const a=[0,1,2,3,4,5,6].slice(0,MAPS.length);for(let i=a.length-1;i>0;i--){const j=dRnd(wk*97+i*13+1)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const wk=Math.floor(day/7),pw=perm(wk),pp=perm(wk-1);if(pw[0]==pp[pp.length-1]){[pw[0],pw[1]]=[pw[1],pw[0]]}
const mp=pw[((day%7)+7)%7%pw.length];
return{mp,a:pr[0],b:pr[1],name:DMODS[pr[0]][0]+' + '+DMODS[pr[1]][0],desc:DMODS[pr[0]][1]+'; '+DMODS[pr[1]][1]}}
function dailyLbl(){try{const i=dailyInfo(),e=document.getElementById('b2');if(e)e.innerHTML='Daily Challenge<br><small style="font-size:10px;letter-spacing:.8px;opacity:.75;text-transform:none">'+esc(i.name)+' · '+esc(MAPS[i.mp].n)+'</small>'}catch(e){}}
function mods(){const day=dayN(),DI=DAILY?dailyInfo(day):null,mp=DAILY?DI.mp:MAP,p=S.p,M2=MAPS[mp];S.mp=mp;
const D=[[.72,1,.65],[1,1,1],[1.12,1,1.2],[1.25,1,1.4],[1.38,1,1.6]][DIFF]||[1,1,1];S.zs=D[0];S.zh=D[1];S.zc=D[2];S.hb=DIFF>=3;LV=0;FFd=null;BLK=[null,null];WW=M2.W;WH=M2.H;NC=WW/NS;NR=WH/NS;const G=genMap(mp);M2.lay=G.lay;M2.adj=G.adj;S.wins=(G.wins||[]).map(w=>Object.assign({},w));S.traps=(G.traps||[]).map(t=>Object.assign({},t));S.wfx=[];for(let i=ITM.length-1;i>=0;i--)if(ITM[i].t=='win'||ITM[i].t=='trap')ITM.splice(i,1);walls.length=0;walls.push([0,-20,WW,20],[0,WH,WW,20],[-20,0,20,WH],[WW,0,20,WH],...G.walls);doors.length=0;for(let i=ITM.length-1;i>=0;i--)if(ITM[i].t=='door')ITM.splice(i,1);G.doors.forEach(d=>{doors.push(d.o);ITM.push({t:'door',d:d.o,x:d.x,y:d.y,c:d.c,n:'Open Door',lv:0})});pil.length=0;pil.push(...G.pil);crt.length=0;crt.push(...G.crt);LM.length=0;LM.push(...lamps(mp));
LVD=[{w:walls.slice(),p:pil.slice(),c:crt.slice(),l:LM.slice()},null];if(M2.u){const U=M2.u,R=U.r;LVD[1]={w:walls.slice(0,4).concat([[R[0]-20,R[1]-20,R[2]+40,20],[R[0]-20,R[1]+R[3],R[2]+40,20],[R[0]-20,R[1],20,R[3]],[R[0]+R[2],R[1],20,R[3]]],U.xw||[]),p:(U.pil||[]).slice(),c:(U.crt||[]).slice(),l:U.lm.slice()}}
for(const it of ITM){if(it.t=='win'||it.t=='trap')continue;it.lv=0;if(it.t=='wall'){const[w,c]=M2.wm[it.sk];it.w=w;it.c=it.sk=='rev'?500:gprice(w);it.n=WP[w].n}const kk=ik(it),pp=kk&&M2.lay&&M2.lay[kk];if(pp){it.x=pp[0];it.y=pp[1];it.lv=pp[2]|0}}S.qs=null;S.qset=0;for(let i=ITM.length-1;i>=0;i--)if(ITM[i].t=='qpart'||ITM[i].t=='qbench'||ITM[i].t=='wwp')ITM.splice(i,1);S.wins.forEach((w,i)=>ITM.push({t:'win',i,x:w.px,y:w.py,c:0,n:'Barricade',lv:0}));S.traps.forEach((t,i)=>ITM.push({t:'trap',i,x:t.x,y:t.y,c:[750,1000,1000,1250,1500][DIFF|0],n:t.k=='fire'?'Fire Trap':'Electric Trap',lv:0}));
p.x=M2.sp[0];p.y=M2.sp[1];FL=M2.fl;FLCs=[null,null];WLCs=[null,null];
if(LVD[1]){setLV(1);FLCs[1]=buildFloorU(mp);WLCs[1]=buildWallsF(mp)}
setLV(0);FLCs[0]=buildFloor(mp);WLCs[0]=buildWallsF(mp);setLV(0);S.amb=Array.from({length:S.ev?240:mp==2?60:40},()=>({x:Math.random()*WW,y:Math.random()*WH,sp:10+Math.random()*24,ph:Math.random()*9,r:Math.random()*1.5}));
if(DAILY){S.dn=DI.name+' · '+M2.n;DMODS[DI.a][3](S,p);DMODS[DI.b][3](S,p)}}
const AL={quest:'Map Goal Complete',fb:'First Blood',c100:'Centurion (100 kills)',boss:'Boss Slayer',r10:'Survivor (round 10)',r20:'Veteran (round 20)',pap:'Overclocked',nuke:'Kaboom',all:'Fully Perked (4 perks)',r30:'Hardened (round 30)',k1000:'Exterminator (1,000 kills)',hound:'Dog Catcher (finish a hound round)',reb:'Carpenter (rebuild 30 boards)',trap:'Trapper (25 kills with one trap)',ww:'Wonder Weapon',rev:'Lifesaver (revive a teammate)',fs:'Bargain Hunter (Fire Sale crate)',mast:'Master (Plasma mastery camo)',prest:'Prestige',nm20:'Nightmare Survivor (round 20 on Nightmare)',spl:'Splitter Smasher (kill 100 Splitters)',mvp:'Team Captain (MVP in 10 co-op games)',mig:'Never Give Up (keep playing after the host left)',rich:'$100k Club (earn $100,000 in one game)',qc:'Team Talk (send a quick chat)'};
let AH={};try{AH=JSON.parse(localStorage.getItem('usAch')||'{}')}catch(e){}
function ach(k){if(AH[k]||DEV)return;AH[k]=1;try{if(S)(S.an=S.an||[]).push(AL[k])}catch(e){}try{localStorage.setItem('usAch',JSON.stringify(AH))}catch(e){}cloudQ();if(S){S.toast=AL[k];S.tt=4}else try{flash&&0}catch(e){}try{snd('rnd')}catch(e){}}
const pz=document.getElementById('pz');let VOL=(SET.vol==null?.7:SET.vol),SFV=(SET.sv==null?1:SET.sv/100),BEST=0;try{BEST=+localStorage.getItem('usBest')||0}catch(e){}
function showPz(h){pz.innerHTML=h;pz.style.display='flex';pzFit()}
let PZF=0;const PZMO=new MutationObserver(()=>{if(!PZF){PZF=1;requestAnimationFrame(()=>{PZF=0;pzFit()})}});
function pzFit(){if(!window.pz||pz.style.display=='none')return;const c=[...pz.children].find(e=>e.classList&&e.classList.contains('card')&&e.style.display!='none');if(!c)return;c.style.zoom='';const cs=getComputedStyle(pz);const ah=pz.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-2,aw=pz.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);const h=c.offsetHeight,w=c.offsetWidth;const uz=Math.max(.8,Math.min(1.3,(SET.ui||100)/100)),bg=matchMedia('(pointer:fine)').matches?Math.max(1,Math.min(1.4,innerWidth/1366,innerHeight/800)):1;let z=Math.min(uz*bg,ah/h,aw/w);if(Math.abs(z-1)>.02){if(z<1)z=Math.max((innerHeight<520?.68:.8)*Math.min(1,uz),z);c.style.zoom=z.toFixed(3)}PZMO.takeRecords()}
try{PZMO.observe(document.getElementById('pz')||document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','hidden']})}catch(e){}
addEventListener('resize',()=>pzFit());addEventListener('orientationchange',()=>setTimeout(pzFit,200));
function resume(){pz.style.display='none';clearIn();if(S&&S.shp&&MP.cl)try{mpAct('shopc')}catch(e){}if(S)S.shp=0;if(S&&state!='over'&&state!='menu')state='play'}
let RSLOCK=0;
function showResults(o){o=o||{};const p=S&&S.p,rd=o.rd||(S?S.round:0),tm=Math.max(0,S&&S.tm||0),mm=Math.floor(tm/60),ss=String(Math.floor(tm%60)).padStart(2,'0'),nb=!o.team&&S&&S.nb,
 pk={iron:'Ironblood',q:'Quickhands',dt:'Doubletap',mule:'Packrat',ph:'Phoenix',st:'Stamina Rush',ds:'Deadeye',sr:'Shock Reload'},
 wp=p?p.w.map(w=>`<span class='rch'>${WP[w.k].n}${w.up?' <b>PaP</b>':''}</span>`).join(''):'',
 pr=p?Object.keys(pk).filter(k=>p.perk[k]).map(k=>`<span class='rch pk'>${pk[k]}</span>`).join(''):'',
 an=S&&S.an&&S.an.length?S.an.map(x=>`<span class='rch ac'>&#9733; ${x}</span>`).join(''):'',
 st=[['Kills',S?S.kc|0:0,'cu'],['Points',p?p.pts|0:0,'cu'],['Time survived',mm+':'+ss],['Difficulty',['Easy','Normal','Hard','Hellbound','Nightmare'][DIFF]||'Normal']];
const cell=([l,v,c,pre])=>`<div class='rst'><b${c?` class='cu' data-v='${v}'${pre?` data-pre='${pre}'`:''}`:''}>${c?(pre||'')+0:v}</b><span>${l}</span></div>`,me=o.team&&o.sb?o.sb.find(r=>r.me):null,_mv=(()=>{try{if(me&&o.sb.length>1&&!DEV&&(me.k|0)>0&&(me.k|0)>=Math.max(...o.sb.map(r=>r.k|0))){const P=prg();P.mvp=(P.mvp|0)+1;if(P.mvp>=10)ach('mvp');sv()}}catch(e){}})(),mst=me?[['Your kills',me.k|0,'cu'],['Money earned',(me.e!=null?me.e:me.p)|0,'cu','$'],['Downs',me.d|0,'cu'],['Revives',me.r|0,'cu']]:null;
RSLOCK=performance.now()+900;PGUARD=1;let xpH='';try{xpH=progAward()}catch(e){}
showPz(`<div class='card res'><div class='rcl'><div class='rk'>${o.team?'THE TEAM FELL':'RUN ENDED'}</div><h2>${o.team?'YOUR TEAM WAS OVERRUN':'YOU WERE OVERRUN'}</h2><div class='rbig'><span>ROUND</span><b class='cu' data-v='${rd}'>0</b>${nb?`<i class='rnb'>NEW BEST</i>`:`<i class='rbs'>Best on ${mbLbl()}: round ${mBest()}</i>`}</div>${o.team?(mst?`<div class='rsec' style='margin-top:6px'>Your game</div><div class='rgrid'>${mst.map(cell).join('')}</div>`:''):`<div class='rgrid'>${st.map(cell).join('')}</div>`}</div><div class='rcr'>${o.team?'':`${wp||pr?`<div class='rsec'>Loadout</div><div class='rchs'>${wp}${pr}</div>`:''}${an?`<div class='rsec'>Unlocked this run</div><div class='rchs'>${an}</div>`:''}`}${o.sb&&o.sb.length?`<div class='rsec'>Team scoreboard · ${['Easy','Normal','Hard','Hellbound','Nightmare'][DIFF]||'Normal'}${tm>0?' · '+mm+':'+ss:''}</div>${sbHtml(o.sb,1)}${sbAwards(o.sb)}`:''}${xpH}<div class='rbt'><button class='pri' id='rmenu'>Main menu</button><button id='ragain'>Play again</button></div></div></div>`);
const go=f=>()=>{if(performance.now()<RSLOCK)return;f()};
document.getElementById('rmenu').onclick=go(toMenu);document.getElementById('ragain').onclick=go(()=>playAgain());
const t0=performance.now();const tick=()=>{const k=Math.min(1,(performance.now()-t0)/1100),e=1-Math.pow(1-k,3);document.querySelectorAll('.res .cu').forEach(el=>{el.textContent=(el.dataset.pre||'')+Math.round((+el.dataset.v)*e).toLocaleString()});if(k<1&&document.querySelector('.res'))requestAnimationFrame(tick)};requestAnimationFrame(tick)}
function toMenu(){mpLeave();setTimeout(()=>{try{menuLv()}catch(e){}},0);pz.style.display='none';state='menu';S=null;g.setTransform(1,0,0,1,0,0);g.fillStyle='#0b0d0c';g.fillRect(0,0,W,H);{const _t=document.getElementById('t');if(!_t)return;_t.textContent='UNDEAD SIEGE'}document.getElementById('s').textContent='Survive as many rounds as you can. Earn points for hits and kills, open doors, buy weapons off the walls, gamble on the Mystery Crate and grab perks.';document.getElementById('b').textContent='Play';ov.style.display='flex';dailyLbl();lbShow()}
function restart(){pz.style.display='none';init()}
function playAgain(){const a=PAGN;PAGN=null;if(a&&Date.now()-a.t<30*60000){if(a.p2p){toMenu();mpMenu();return}if(a.h&&MP.host&&MP.r){clearInterval(MP.ovT);MP.on=0;MP.mig=null;MP.gone={};try{if(S)S.rp={}}catch(e){}state='menu';pz.style.display='none';mpLobby();return}if(!a.h&&a.c){toMenu();mpRejoin(a.c);return}}if(MP.on){toMenu();return}restart()}
function pause(){if(state=='play'){if(!MP.on)state='pause';showPz(`<div class='card' style='max-height:92vh;overflow:auto'><h2>Paused</h2><p>Best on ${mbLbl()}: round ${mBest()}${MP.on?` · <span style='color:#e8c070'>the game keeps running in multiplayer</span>`:''}</p><button class='pri' style='font-size:18px;padding:15px' onclick='resume()'>Resume</button><button onclick='openSet(1)'>Settings</button>${!MP.on&&S&&S.tu?`<button onclick='tutSkip()'>Skip tutorial</button>`:''}${MP.on?'':`<button onclick='restart()'>Restart</button>`}${frPauseJoin()}<button onclick='toMenu()'>${MP.on?'Leave game':'Main Menu'}</button>${MP.on?mpPauseExtra():''}<details class='achd'><summary>Achievements ${Object.keys(AH).filter(k=>AL[k]).length} / ${Object.keys(AL).length}</summary><p style='font-size:12px'>${Object.keys(AL).map(k=>(AH[k]?'★ ':'☆ ')+AL[k]).join(' · ')}</p></details></div>`)}else if(state=='pause'||state=='shop')resume()}
const UP=[['dl','Damage +10%',i=>1500*(i+1),5],['sl','Move speed +5%',i=>1000*(i+1),3],['hl','Max HP +25',i=>1200*(i+1),4]];
function shop(){if(!S)return;if(MP.on&&S.p.hp<=0)return;if(state=='shop'||(MP.on&&S.shp&&pz.style.display!='none'))return resume();if(state!='play')return;if(S.left>0||S.z.length||(S.zo&&S.zo.length))return flash('Shop opens between rounds');if(!MP.on)state='shop';S.shp=1;if(MP.cl)try{mpAct('shopo')}catch(e){}drawShop()}
function drawShop(keep){const p=S.p,st0=keep?pz.scrollTop:0,bs=[...pz.querySelectorAll('button')],ix=keep?bs.indexOf(bs.includes(PNE)?PNE:document.activeElement):-1;drawShop0();if(keep){const nb=pz.querySelectorAll('button')[ix];if(nb&&ix>=0){if(PNE&&bs.includes(PNE)){PNE=nb;nb.classList.add('padf')}}pz.scrollTop=st0;requestAnimationFrame(()=>{pz.scrollTop=st0})}}
function drawShop0(){const p=S.p;let h=`<h1>UPGRADE SHOP</h1><p>$ ${p.pts}</p><div class='shg'>`;UP.forEach(([k,n,c,m],j)=>{const l=p[k];h+=l>=m?`<button disabled>${n} (MAX)</button>`:`<button onclick='buyU(${j})'>${n} - $${c(l)} (lvl ${l}/${m})</button>`});
h+=`<button onclick='buyU(3)'>Grenades +2 - $400</button><button onclick='buyU(4)'>Refill all ammo - $800</button>${attHtml(p)}<button class='shc' onclick='resume()'>Close</button></div>`;showPz(h)}
const ATT=[['Extended Mag','+50% magazine and spare ammo',1,750],['Quick Reload','30% faster reload',2,1000],['Stabilizer','40% less spread',4,1250],['Hollow Points','+15% damage',8,2000]];
function attHtml(p){let h='';p.w.forEach((w,wi)=>{if(!w||w.loan||!WP[w.k]||WP[w.k].ww)return;h+=`<div class='atth'>Attachments · ${w.up&&PP[w.k]?PP[w.k].pn:WP[w.k].n}</div>`+ATT.map((a,i)=>(w.at&a[2])?`<button class='atb' disabled>✓ ${a[0]}</button>`:`<button class='atb' onclick='buyA(${wi},${i})'>${a[0]} – $${a[3]}<small>${a[1]}</small></button>`).join('')});return h}
function buyA(wi,i,quiet){if(!quiet&&ATT[i]&&(S.p.pts|0)<ATT[i][3]&&!((S.p.w[wi]||{}).at&ATT[i][2]))return noMoney();if(MP.cl){mpAct('buya',wi*10+i);setTimeout(()=>{if(S&&S.shp&&pz.style.display!='none')drawShop(1)},350);return}const p=S.p,w=p.w[wi],a=ATT[i];if(!w||!a||((w.at|0)&a[2])||p.pts<a[3])return;p.pts-=a[3];const rb=RS(w);w.at=(w.at|0)|a[2];if(a[2]==1){w.mag=MG(w);w.res=Math.min(RS(w),(w.res|0)+(RS(w)-rb))}if(quiet)return;snd('buy');drawShop(1)}
function buyU(j,quiet){if(!quiet){try{const p0=S.p;let c0=j<3?UP[j][2](p0[UP[j][0]]):j==3?400:800;if(j<3&&p0[UP[j][0]]>=UP[j][3])c0=0;if(c0&&(p0.pts|0)<c0)return noMoney()}catch(e){}}if(MP.cl){mpAct('buy',j);setTimeout(()=>{if(S&&S.shp&&pz.style.display!='none')drawShop(1)},350);return}const p=S.p;let c;if(j<3){const[k,,f,m]=UP[j];c=f(p[k]);if(p.pts<c||p[k]>=m)return;p[k]++;if(k=='hl'){p.mh+=25;p.hp=p.mh}}else if(j==3){c=400;if(p.pts<c)return;p.gr=Math.min(8,p.gr+2)}else{c=800;if(p.pts<c)return;p.w.forEach(w=>{w.mag=MG(w);w.res=RS(w)})}p.pts-=c;if(quiet)return;snd('buy');drawShop(1)}
onblur=()=>{if(state=='play')pause()};
let KSPR=0;function kbRun(){return SET.ksp?!!KSPR:!!(K[kc('sprint')]||(kc('sprint')=='ShiftLeft'&&K.ShiftRight))}
function sprSync(){try{const e=document.querySelector('.tb[data-k=run]');if(e)e.classList.toggle('lk',!!SPR)}catch(x){}}
const ST={};let PT=0,PS={x:0,y:0},AC,TM={x:0,y:0},GM={x:0,y:0},TF=0,FH=0,GF=0,GS=0,GU=0,TU=0,SPR=0,AIMO=null,TAIM=null,TMA=null,gp0={};
let BUS=null;
function bus(){if(BUS&&BUS.ctx===AC)return BUS;
const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=26;
const ls=AC.createBiquadFilter();ls.type='lowshelf';ls.frequency.value=110;ls.gain.value=3.5;
const hs=AC.createBiquadFilter();hs.type='highshelf';hs.frequency.value=5500;hs.gain.value=-5;
const ws=AC.createWaveShaper(),cu=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;cu[i]=Math.tanh(1.6*x)/Math.tanh(1.6)}ws.curve=cu;try{ws.oversample='2x'}catch(e){}
const c=AC.createDynamicsCompressor();c.threshold.value=-16;c.knee.value=18;c.ratio.value=5;c.attack.value=.003;c.release.value=.18;
const m=AC.createGain();m.gain.value=.7;m.connect(hp);hp.connect(ls);ls.connect(hs);const lpm=AC.createBiquadFilter();lpm.type='lowpass';lpm.frequency.value=10500;lpm.Q.value=.5;hs.connect(lpm);lpm.connect(ws);ws.connect(c);c.connect(AC.destination);
const cv=AC.createConvolver(),sr=AC.sampleRate,len=sr*1.9|0,ib=AC.createBuffer(2,len,sr);
for(let ch=0;ch<2;ch++){const d=ib.getChannelData(ch);let y=0;for(let i=0;i<len;i++){const t=i/len,a=.5*Math.pow(1-t,1.6)+.035,x=(Math.random()*2-1)*Math.pow(1-t,2.3);y+=a*(x-y);d[i]=y*2.4}
[[.011,.5],[.017,.38],[.029,.3],[.041,.22],[.058,.15]].forEach(([tm,am])=>{d[(tm*sr|0)+ch*17]+=am*(Math.random()<.5?-1:1)})}
cv.buffer=ib;const rg=AC.createGain();rg.gain.value=.4;cv.connect(rg);rg.connect(c);return BUS={ctx:AC,m,cv}}
let OUTX=null,RLGN=null;function rlStop(){const g=RLGN;RLGN=null;if(!g||!AC)return;try{g.gain.setTargetAtTime(0,AC.currentTime,.012);setTimeout(()=>{try{g.disconnect()}catch(e){}},400)}catch(e){}}
function outTo(node,rv,pan){if(OUTX){node.connect(OUTX);return}const B=bus();let src=node;if(pan&&AC.createStereoPanner){const P=AC.createStereoPanner();P.pan.value=Math.max(-1,Math.min(1,pan));node.connect(P);src=P}src.connect(B.m);if(rv>0){const s=AC.createGain();s.gain.value=rv;src.connect(s);s.connect(B.cv)}}
let AVN=0,AVP=0,SLB=0,SLK=0;const AVPK={shot:1,hit:1,kill:1,slash:1,swap:1,hurt:1,buy:1,reload:1,boom:1,gthrow:1};function tone(f,d,ty,v,sl,o){if(!AC||AVN>(AVP?40:22))return;o=o||{};if(!o.lp&&(ty=='square'||ty=='sawtooth')){o=Object.assign({},o,{lp:ty=='square'?2200:3000})}const n=AC.currentTime+(o.at||0),os=AC.createOscillator(),q=AC.createGain(),a=o.a||.003;os.type=ty;os.frequency.setValueAtTime(f,n);if(sl&&sl!=1)os.frequency.exponentialRampToValueAtTime(Math.max(20,f*sl),n+d);q.gain.setValueAtTime(.0001,n);q.gain.linearRampToValueAtTime(Math.max(.001,v*VOL*SFV),n+Math.min(a,d*.5));q.gain.exponentialRampToValueAtTime(.0001,n+d);let t=os;if(o.lp){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;os.connect(fl);t=fl}t.connect(q);outTo(q,o.rv==null?.2:o.rv,o.pan);AVN++;os.onended=()=>{AVN=Math.max(0,AVN-1);try{q.disconnect()}catch(e){}};os.start(n);os.stop(n+d+.05)}
function nz(dur,f0,f1,v,type,o){if(!AC||AVN>(AVP?40:22))return;const b=nbuf();if(!b)return;o=o||{};const n=AC.currentTime+(o.at||0),s=AC.createBufferSource(),fl=AC.createBiquadFilter(),q=AC.createGain();s.buffer=b;if(dur>.55)s.loop=true;fl.type=type||'lowpass';if(o.q)fl.Q.value=o.q;fl.frequency.setValueAtTime(f0,n);fl.frequency.exponentialRampToValueAtTime(Math.max(40,f1),n+dur);q.gain.setValueAtTime(.0001,n);q.gain.linearRampToValueAtTime(Math.max(.001,v*VOL*SFV),n+(o.a?Math.min(o.a,dur*.5):Math.min(.004,dur*.3)));q.gain.exponentialRampToValueAtTime(.0001,n+dur);s.connect(fl);fl.connect(q);outTo(q,o.rv==null?.15:o.rv,o.pan);AVN++;s.onended=()=>{AVN=Math.max(0,AVN-1);try{q.disconnect()}catch(e){}};s.start(n,Math.random()*.4);s.stop(n+dur+.02)}
const mf=m=>440*Math.pow(2,(m-69)/12);
function bell(f,at,v,d){tone(f,d||1.1,'sine',v,1,{at,rv:.55});tone(f*2.01,.4,'sine',v*.3,1,{at,rv:.5})}
function arp(notes,st,at0,ty,v,d,rv){notes.forEach((n,i)=>{tone(mf(n),d||.5,ty||'triangle',v||.16,1,{at:at0+i*st,rv:rv==null?.35:rv});tone(mf(n)*2,(d||.5)*.6,'sine',(v||.16)*.3,1,{at:at0+i*st,rv:rv==null?.35:rv})})}
const PMEL={iron:[[57,60,64,69,72],.13],q:[[72,76,79,84,79,84,88],.07],dt:[[64,64,67,67,69,69,71,76],.09],mule:[[60,64,67,72,67,64,67,76],.12],ph:[[69,72,76,81,84,88],.11]};
/* per-weapon reload sounds */
const rk={
click:(at,v,f)=>{nz(.012,5200,2600,.5*v,'bandpass',{at,rv:.04,q:1.2});tone(f||2400,.018,'triangle',.07*v,.6,{at,rv:.03})},
clack:(at,v,f)=>{nz(.03,3200,900,.7*v,'bandpass',{at,rv:.08,q:1.1});tone(f||190,.07,'sine',.35*v,.55,{at,rv:.05});nz(.015,7500,4000,.25*v,'highpass',{at,rv:.04})},
thud:(at,v,f)=>{tone(f||110,.1,'sine',.55*v,.5,{at,rv:.05});nz(.05,900,150,.35*v,'lowpass',{at,rv:.05})},
slide:(at,d,v,up)=>{nz(d,up?900:2600,up?2600:900,.28*v,'bandpass',{at,rv:.05,q:1.8})},
tink:(at,v,f)=>{tone(f||2700,.07,'triangle',.12*v,.8,{at,rv:.15});nz(.012,6500,3000,.2*v,'highpass',{at,rv:.08})},
whir:(at,d,v,f0,f1)=>{tone(f0,d,'sine',.14*v,f1/f0,{at,rv:.2,a:d*.5});tone(f0*2,d,'triangle',.05*v,f1/f0,{at,rv:.2,a:d*.5,lp:3000})},
rattle:(at,n,v,gap)=>{for(let i=0;i<n;i++)rk.tink(at+i*gap+Math.random()*.02,v*(.5+Math.random()*.5),2200+Math.random()*1500)},
mag:(at,v,f)=>{rk.slide(at,.09,.5*v,0);rk.thud(at+.1,.9*v,f||130);rk.click(at+.12,.6*v)}
};
const RLM={pistol:'pistol',deagle:'deagle',smg:'smg',pdw:'smg',mg:'smg',carb:'carb',rifle:'rifle',dmr:'dmr',lmg:'lmg',mini:'mini',shot:'pump',auto:'autosg',sawn:'sawn',rev:'rev',snp:'bolt',xbow:'xbow',thump:'thump',plas:'plas',arc:'plas',flame:'flame',rail:'rail',bpup:'rifle',burst:'rifle',hornet:'smg',slug:'pump',brawl:'pump',pulse:'plas',rocket:'thump',widow:'bolt',twin:'pistol',tempest:'mini',nail:'smg',judge:'rev',ghost:'smg',tesla:'plas',mauler:'deagle',ripper:'lmg',nova:'plas',falcon:'pistol',sheriff:'rev',razor:'smg',sentinel:'rifle',breacher:'pump',bastion:'lmg',eagle:'bolt',photon:'plas',ion:'plas',juggernaut:'mini',volt:'plas'};
const RLQ={
pistol:R=>{rk.click(R*.06,.9);rk.slide(R*.1,.12,.5);rk.slide(R*.42,.1,.5,1);rk.thud(R*.52,.9,130);rk.click(R*.56,.6);rk.slide(R*.78,.1,.7,1);rk.clack(R*.82,.9,230);rk.clack(R*.9,.8,170)},
deagle:R=>{rk.click(R*.07,1,1900);rk.slide(R*.11,.14,.6);rk.slide(R*.45,.12,.6,1);rk.thud(R*.55,1.2,95);rk.clack(R*.6,.6,150);rk.slide(R*.78,.12,.8,1);rk.clack(R*.83,1.2,160);rk.clack(R*.92,1,120)},
smg:R=>{rk.click(R*.08,.8,2800);rk.slide(R*.12,.08,.45);rk.slide(R*.5,.07,.45,1);rk.thud(R*.58,.7,150);rk.click(R*.6,.7,3000);rk.clack(R*.85,.8,260);rk.click(R*.9,.6,2600)},
carb:R=>{rk.click(R*.08,.8);rk.slide(R*.12,.1,.5);rk.mag(R*.5,.9,140);rk.clack(R*.82,.9,220);rk.clack(R*.9,.7,170)},
rifle:R=>{rk.click(R*.08,.9,2100);rk.slide(R*.12,.12,.55);rk.thud(R*.2,.4,160);rk.slide(R*.46,.12,.55,1);rk.thud(R*.56,1.1,105);rk.click(R*.6,.7);rk.clack(R*.76,.9,200);rk.slide(R*.79,.08,.5,1);rk.clack(R*.9,1.1,150)},
dmr:R=>{rk.click(R*.08,.9,1900);rk.slide(R*.12,.12,.55);rk.mag(R*.5,1.1,110);rk.click(R*.72,.9,1700);rk.clack(R*.8,1.2,130);rk.slide(R*.85,.1,.4,1)},
lmg:R=>{rk.clack(R*.06,1.2,110);rk.slide(R*.1,.15,.5);rk.rattle(R*.22,6,.5,.045);rk.thud(R*.5,1.3,85);rk.rattle(R*.55,5,.4,.04);rk.clack(R*.74,1.3,95);rk.clack(R*.88,1.3,200);rk.slide(R*.91,.1,.6,1);rk.clack(R*.96,1,140)},
mini:R=>{rk.clack(R*.05,1.3,90);rk.rattle(R*.15,10,.5,.05);rk.thud(R*.45,1.4,75);rk.rattle(R*.5,7,.4,.045);rk.clack(R*.78,1.3,100);rk.whir(R*.82,Math.min(.5,R*.15),.6,220,900);rk.click(R*.97,.8)},
pump:R=>{const n=Math.max(2,Math.min(4,Math.floor(R/.55)));for(let i=0;i<n;i++){rk.tink(R*(.1+i*.55/n),.9,2300+Math.random()*500);rk.click(R*(.1+i*.55/n)+.03,.5,1700)}rk.slide(R*.72,.1,.7);rk.clack(R*.76,1.1,150);rk.slide(R*.86,.1,.7,1);rk.clack(R*.9,1.2,125)},
autosg:R=>{rk.click(R*.08,.9);rk.slide(R*.12,.12,.5);rk.mag(R*.5,1.1,100);rk.slide(R*.74,.1,.7);rk.clack(R*.78,1.1,150);rk.clack(R*.88,1.2,120)},
sawn:R=>{rk.click(R*.08,1.1,1500);rk.clack(R*.12,.8,170);rk.slide(R*.18,.1,.4);rk.tink(R*.4,1,2500);rk.tink(R*.55,.9,2800);rk.slide(R*.7,.1,.5,1);rk.clack(R*.8,1.3,140);rk.click(R*.84,.8,1900)},
rev:R=>{rk.click(R*.08,1,1800);rk.clack(R*.12,.8,200);rk.rattle(R*.25,5,.5,.03);for(let i=0;i<3;i++)rk.tink(R*(.4+i*.1),.9,2400+i*180);rk.click(R*.7,.7,1500);rk.clack(R*.82,1.2,160);rk.click(R*.9,.6,2300)},
bolt:R=>{rk.click(R*.08,1,1400);rk.slide(R*.12,.16,.6);rk.clack(R*.2,1,180);rk.tink(R*.4,1,2600);rk.tink(R*.5,.9,2900);rk.slide(R*.62,.16,.6,1);rk.clack(R*.74,1.2,150);rk.click(R*.8,.9,1300);rk.thud(R*.82,.7,120)},
xbow:R=>{nz(R*.5,300,1800,.24,'bandpass',{at:R*.08,q:2.5,rv:.1});for(let i=0;i<8;i++)rk.click(R*(.1+i*.055),.4,900+i*130);rk.tink(R*.6,1,2000);rk.thud(R*.68,.8,100);rk.clack(R*.8,1.1,130)},
thump:R=>{rk.click(R*.1,1,1400);rk.clack(R*.14,.9,150);rk.slide(R*.2,.14,.4);rk.thud(R*.45,1.1,90);rk.tink(R*.5,1.2,1800);rk.slide(R*.7,.14,.5,1);rk.clack(R*.8,1.3,110);rk.click(R*.86,.9,1500)},
plas:R=>{rk.click(R*.08,.8,3000);rk.whir(R*.14,R*.3,.9,300,1400);rk.thud(R*.5,.6,160);rk.whir(R*.55,R*.38,1,500,2600);tone(3200,.28,'sine',.12,1,{at:R*.92,rv:.4});tone(4800,.2,'sine',.06,1,{at:R*.94,rv:.4})},
flame:R=>{rk.clack(R*.1,1.1,100);rk.slide(R*.14,.14,.4);nz(R*.18,6000,1500,.2,'highpass',{at:R*.35,rv:.1});rk.thud(R*.55,1,80);for(let i=0;i<4;i++)rk.click(R*(.78+i*.05),.7,2000+i*300);nz(.25,4500,800,.18,'bandpass',{at:R*.97,rv:.1})},
rail:R=>{rk.clack(R*.08,1.2,120);rk.click(R*.14,.8,1600);rk.whir(R*.2,R*.5,1.1,200,2400);rk.thud(R*.74,1.2,70);rk.clack(R*.78,1.1,110);tone(2900,.4,'sine',.14,1,{at:R*.9,rv:.5});tone(4300,.3,'sine',.07,1,{at:R*.92,rv:.5})}
};
const SN={shot:()=>gunSnd(),boom:()=>boomSnd(),
kill:()=>{tone(110,.35,'sawtooth',.3,.35,{lp:600,rv:.3});nz(.22,1300,150,.45,'lowpass',{rv:.2})},
hurt:()=>{nz(.12,1800,200,.5,'bandpass',{q:1.2,rv:.1});tone(72,.25,'sine',.55,.5);voice(rr(150,185),.28,'o',.55,{gl:.62,vd:.012,a:.02,rv:.2})},
buy:()=>{nz(.03,6000,2000,.2,'highpass',{rv:.05});tone(1976,.55,'sine',.16,1,{rv:.3});tone(2637,.75,'sine',.14,1,{at:.08,rv:.35});tone(5300,.3,'sine',.04,1,{at:.08});for(let i=0;i<5;i++)tone(3000+Math.random()*1800,.08,'triangle',.05,1.2,{at:.16+i*.04,rv:.2})},
no:()=>{tone(130,.18,'square',.12,.8,{lp:900,rv:.05});tone(115,.24,'square',.12,.8,{at:.2,lp:900,rv:.05})},
rl:()=>{const w=S&&S.p?S.p.w[S.p.cur]:null,d=w?WP[w.k]:null,R=(d?d.rl:1.5)*(S.p&&S.p.perk&&S.p.perk.q?.5:1);rlStop();let g=null;try{g=AC.createGain();g.connect(bus().m);OUTX=g;RLGN=g}catch(e){}try{(RLQ[RLM[w&&w.k]||'rifle']||RLQ.rifle)(R)}finally{OUTX=null}},
rnd:()=>{tone(55,2.4,'sawtooth',.2,.7,{a:.3,lp:350,rv:.4});tone(82.4,2.4,'sawtooth',.12,.7,{a:.4,lp:300,rv:.4});tone(116.5,2.2,'sawtooth',.1,.7,{a:.5,lp:300,rv:.4});bell(mf(45),0,.3,2);bell(mf(45),.95,.26,2);nz(2,400,3000,.14,'bandpass',{rv:.5})},
door:()=>{nz(.4,500,80,.5,'lowpass',{rv:.3});tone(70,.5,'sine',.5,.5);tone(180,.7,'sawtooth',.05,2.2,{lp:600,a:.15,at:.05});nz(.1,2500,300,.3,'lowpass',{at:.55,rv:.3});tone(60,.3,'sine',.5,.4,{at:.55})},
cock:()=>{for(let i=0;i<2;i++){tone(1400,.04,'square',.08,.5,{at:i*.14,rv:.1});nz(.05,3500,1200,.22,'bandpass',{at:i*.14,rv:.05})}tone(300,.12,'square',.06,.5,{at:.26})},
perk:k=>{const m=PMEL[k]||[[60,64,67,72],.12];nz(.12,1800,200,.45,'lowpass',{rv:.2});tone(80,.3,'sine',.5,.4);tone(3200,.25,'sine',.05,1,{at:.05,rv:.4});arp(m[0],m[1],.22,k=='q'?'square':'triangle',k=='q'?.07:.17,.55);tone(mf(m[0][0]-12),.7,'sine',.16,1,{at:.22,rv:.3});if(k=='ph')nz(.9,500,5000,.18,'bandpass',{at:.25,rv:.5,q:1.5})},
pap:()=>{nz(1.3,300,5000,.32,'bandpass',{q:2,rv:.4});for(let i=0;i<10;i++){tone(55,.09,'square',.22,.6,{at:i*.1,lp:300,rv:.1});nz(.05,2000,400,.15,'bandpass',{at:i*.1+.02,rv:.1})}tone(80,1.2,'sawtooth',.12,3,{a:.4,lp:500});arp([72,76,79,84,88,91],.09,1.15,'sine',.16,.9,.5);nz(.5,6000,800,.3,'lowpass',{at:1.1,rv:.6});tone(60,.8,'sine',.6,.5,{at:1.1})},
bxs:()=>{nz(.15,1200,150,.45,'lowpass',{rv:.2});tone(70,3.4,'sine',.1,1,{a:.5});const ml=[76,79,83,81,79,76,74,76,79,76,74,72,71,74,72,71];ml.forEach((n,i)=>bell(mf(n),.12+i*.205,.1,.9));for(let i=0;i<8;i++)nz(.04,3000,900,.05,'bandpass',{at:i*.43,rv:.1})},
bxt:()=>{nz(.03,5000,2500,.2,'bandpass',{rv:.05})},
boxok:()=>{[79,84,88,91].forEach((n,i)=>bell(mf(n),i*.08,.16,1.2));tone(mf(52),1,'triangle',.18,1,{rv:.4});nz(.35,7000,1200,.14,'lowpass',{rv:.4})},
boxbye:()=>{[79,76,72,67].forEach((n,i)=>bell(mf(n),i*.16,.09,.9));nz(.2,900,100,.35,'lowpass',{at:.6,rv:.2});tone(65,.3,'sine',.4,.5,{at:.6})},
power:()=>{nz(.5,3000,100,.5,'lowpass');tone(48,.5,'square',.3,.5,{lp:300});tone(55,2.4,'sawtooth',.12,4,{a:.8,lp:400});for(let i=0;i<14;i++)nz(.03,6000,2000,.12,'highpass',{at:.1+Math.random()*1.3,rv:.1});tone(110,1.5,'sine',.15,2,{at:.6,a:.6});arp([60,67,72],.12,1.6,'triangle',.1,.8)},
pu:()=>{arp([84,88,91,96],.06,0,'sine',.12,.6,.5);nz(.3,9000,3000,.06,'highpass',{rv:.3})},
sel:()=>{tone(880,.07,'triangle',.06,1.06,{a:.006,rv:.08});tone(1320,.05,'sine',.025,1,{a:.006,at:.012,rv:.06})},swap:()=>{nz(.05,3000,800,.3,'bandpass',{rv:.05});tone(500,.05,'square',.1,.6,{at:.05,rv:.05})}};
const SNT={};let SFQ=[],NMQ=[];function sfxSer(a){if(a==null)return null;if(typeof a=='number'||typeof a=='string')return a;if(typeof a=='object'&&isFinite(a.x))return {x:Math.round(a.x),y:Math.round(a.y)};return null}
function sfxQ(to,k,a){if(SFQ.length<48)SFQ.push([to,k,sfxSer(a)])}
/* a sound everyone in the game should hear (doors, crate, round start...) */
function sndW(k,a){snd(k,a,1);if(MP.on&&MP.host)sfxQ('*',k,a)}
/* a sound for one player: play it here if it is me, otherwise send it to them */
function sndTo(o,k,a){if(!o||o===S.p)return snd(k,a);if(MP.on&&MP.host&&o.id)sfxQ(o.id,k,a)}
function snd(k,a,wd){if(!wd&&MP.on&&MP.host&&window.ASP&&S&&S.p&&S.p.id){if(k!='swap'&&k!='slash')sfxQ(S.p.id,k,a);return}if(k=='swap'&&state=='play'){const t=performance.now();if(t-(SNT.sw||0)<90)return;SNT.sw=t}if(k=='ui'||k=='sel'||(k=='swap'&&state!='play')){const t=performance.now(),g=k=='ui'?45:70;if(t-(SNT[k]||0)<g)return;SNT[k]=t}try{haptic(k)}catch(e){}const pv=AVP;if(AVPK[k])AVP=1;try{SN[k](a)}catch(e){}AVP=pv}
const GSNT={};function gunSnd(){const w=S&&S.p?S.p.w[S.p.cur]:null,d=w?WP[w.k]:null;{const id=(S&&S.p&&S.p.id)||'me',t=performance.now();if(d&&d.r<.11&&t-(GSNT[id]||0)<62)return;GSNT[id]=t}gunSnd0();if(w&&w.up&&d)papShot(d,w)}
let PSC=0;
function papShot(d,w){const fast=d.r<.13,j=1+(Math.random()-.5)*.08,h=Math.min(1,d.d/160);PSC++;
tone(2600*j,fast?.05:.08,'sawtooth',fast?.07:.06,.22,{lp:3600,rv:.15,a:.001});
tone(1300*j,fast?.07:.12,'square',fast?.07:.05,.3,{lp:2600,rv:.15,a:.001});
nz(fast?.06:.12,9000,2500,.12,'bandpass',{q:1.4,rv:.15});
if(!fast||PSC%3==0){nz(.22,700,6500,.12,'bandpass',{q:2.2,rv:.5,at:.02});tone(mf(91)*j,.45,'sine',.09,1,{at:.03,rv:.6});tone(mf(98)*j,.35,'sine',.05,1,{at:.06,rv:.6})}
if(!fast){tone(62,.32,'sine',.45+h*.2,.45,{rv:.2,at:.01});for(let i=0;i<5;i++)nz(.018,6500,2500,.07,'highpass',{at:.03+Math.random()*.14,rv:.2})}else for(let i=0;i<2;i++)nz(.015,7000,3000,.05,'highpass',{at:.01+Math.random()*.05,rv:.15})}
function gunSnd0(){const w=S&&S.p?S.p.w[S.p.cur]:null,d=w?WP[w.k]:null;if(!d){nz(.2,4000,300,.5,'lowpass');return}const k=w.k,h=Math.min(1,d.d/160),fast=d.r<.13;
if(k=='nova'){tone(2000,.3,'sawtooth',.28,.12,{lp:5200,rv:.4});tone(1000,.32,'square',.14,.18,{lp:3200,rv:.4});tone(2800,.18,'sine',.12,.5,{at:.04,rv:.5});nz(.14,9000,2000,.2,'bandpass',{rv:.3});tone(90,.25,'sine',.4,.5,{rv:.2});return}
if(k=='photon'){tone(2700,.1,'sawtooth',.17,.3,{lp:5600,rv:.2});tone(1350,.09,'square',.08,.5,{lp:3000,rv:.2});nz(.04,8000,2500,.12,'bandpass');return}
if(k=='ion'){tone(1100,.4,'sawtooth',.22,.15,{lp:4200,rv:.4});tone(70,.6,'sine',.7,.4,{rv:.3});nz(.35,5000,260,.3,'bandpass',{rv:.4});return}
if(k=='volt'){tone(1900,.07,'sawtooth',.16,.35,{lp:5200,rv:.15});for(let i=0;i<3;i++)nz(.012,7000,1800,.12,'bandpass',{at:i*.02,rv:.2,q:2});tone(520,.06,'square',.06,.5,{lp:2000});return}
if(k=='ghost'){nz(.03,5200,1400,.32,'bandpass',{rv:.05});nz(.06,1500,260,.22,'lowpass',{rv:.05});tone(780,.04,'square',.04,.5,{lp:1800});return}
if(k=='pulse'){tone(2300,.11,'sawtooth',.2,.3,{lp:5200,rv:.2});tone(720,.1,'square',.1,.5,{lp:2400,rv:.2});nz(.05,7000,2000,.15,'bandpass');return}
if(k=='tesla'){tone(160,.16,'sawtooth',.2,.5,{lp:1800,rv:.2});for(let i=0;i<5;i++)nz(.015+Math.random()*.02,7500,1500,.17,'bandpass',{at:i*.018+Math.random()*.01,rv:.25,q:2});tone(1200+Math.random()*900,.09,'square',.08,.4,{lp:3200,rv:.3});return}
if(k=='rocket'){nz(.38,3200,260,.45,'bandpass',{rv:.4,q:.9});tone(95,.55,'sine',.9,.4,{rv:.3});nz(.55,900,90,.4,'lowpass',{rv:.5});return}
if(k=='widow'){gshot({crack:1,body:1.5,bass:1.6,tail:1.5,pitch:.6,slap:1.3});return}
if(k=='twin'){const o={crack:.8,body:.8,bass:.7,tail:.5,pitch:1.1,slap:.4,short:1};gshot(o);setTimeout(()=>{try{gshot(o)}catch(e){}},55);return}
if(k=='nail'){nz(.03,6000,2000,.34,'bandpass',{rv:.1});tone(320,.07,'square',.14,.4,{lp:1800,rv:.1});nz(.05,2200,420,.28,'lowpass',{rv:.1});return}
if(d.fire){nz(.14,2600,500,.4,'bandpass',{rv:.05});nz(.1,900,200,.3,'lowpass',{rv:.05});return}
if(k=='rail'){tone(1800,.5,'sawtooth',.14,.08,{rv:.5});tone(90,.9,'sine',.6,.3,{rv:.4});nz(.5,7000,300,.25,'bandpass',{rv:.5});return}
if(k=='plas'||k=='arc'){tone(1500,.22,'sawtooth',.3,.18,{rv:.35,lp:5000});tone(600,.3,'square',.15,.4,{rv:.35,lp:3000});nz(.1,8000,1500,.25,'bandpass');return}
if(k=='thump'){tone(140,.28,'sine',.5,.4);nz(.25,1800,200,.35,'lowpass',{rv:.3});return}
if(k=='xbow'){tone(420,.12,'triangle',.5,.5);nz(.06,5000,1500,.35,'bandpass');return}
if(d.p>=6){gshot({crack:.9,body:1.6,bass:1.3,tail:.95,pitch:.8,slap:.9});if(d.r>.5){nz(.03,2500,900,.2,'bandpass',{at:.4,rv:.05});tone(220,.05,'square',.08,.6,{at:.4});nz(.03,2000,800,.16,'bandpass',{at:.56,rv:.05})}return}
if(fast){gshot({crack:1,body:.5+h*.7,bass:.3+h*.6,tail:.2+h*.3,pitch:1.15-h*.35,slap:.25,short:1});return}
gshot({crack:.8+h*.45,body:.7+h*.6,bass:.5+h*.8,tail:.4+h*1.2,pitch:1.05-h*.35,slap:.4+h*.8})}
function gshot(o){const v0=VOL;VOL=v0*1.3;try{gshot0(o)}finally{VOL=v0}}
function gshot0(o){const j=1+(Math.random()-.5)*.1,sh=o.short?.6:1;nz(.007,14000,7000,.9,'highpass',{rv:0});nz((.035+.02*o.crack)*sh,8000*j,1700,.95*o.crack,'bandpass',{q:.9,rv:.1});nz((.09+.15*o.body)*sh,3000*j,240,1.05*o.body,'lowpass',{q:.8,rv:.16});tone(170*j*o.pitch,(.12+.1*o.bass)*sh,'sine',.95*o.bass,.26,{rv:.08,a:.002});tone(100*j*o.pitch,(.16+.14*o.bass)*sh,'triangle',.5*o.bass,.35,{rv:.1,a:.003});if(o.slap)nz(.1+.12*o.slap,1900,260,.3*o.slap,'lowpass',{at:.085,rv:.55});nz(.4+.7*o.tail,1700,110,.2*o.tail,'lowpass',{at:.03,rv:.95})}
function boomSnd(){nz(.008,14000,8000,1,'highpass',{rv:0});nz(.2,6500,420,1,'bandpass',{q:.8,rv:.2});tone(130,.9,'sine',1,.2,{rv:.3,a:.003});tone(72,1.5,'sine',.85,.32,{at:.02,rv:.4});nz(1.7,1900,45,1,'lowpass',{at:.02,rv:.75,q:.7});for(let i=0;i<16;i++)nz(.03+Math.random()*.05,2500+Math.random()*4500,700,.17,'bandpass',{at:.14+Math.random()*1.0,rv:.35,q:1.5});tone(46,2,'sine',.5,.6,{at:.1,rv:.5})}
