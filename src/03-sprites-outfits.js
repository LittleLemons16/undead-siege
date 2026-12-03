/* ===== Outfit designs: each outfit adds its own gear and pattern on top of the colours ===== */
const NOPACK={1:1,2:1,3:1,4:1,5:1,6:1,7:1},HEADX={1:1,2:1,3:1,4:1,5:1,6:1,8:1,9:1,10:1,11:1,12:1,13:1,14:1,15:1,16:1,17:1,18:1,19:1},HAIRC=['#2a1c12','#5a3a1e','#c8a060','#1a1210','#8a4a20','#3a2a1a','#d8d0c0','#1a1a1a','#6a3a18','#a07040','#0e0c0a','#4a3020','#e0c890','#2a2420','#7a5a3a'],SKTN=['#c8946a','#8a5a3a','#d8a878','#6a4028','#e0b090','#a8704a','#5a3a22','#c08060','#e8b898','#7a4a30','#b8845a','#6a4a3a','#d8b090','#9a6040','#e0c0a0'];
function oHeadFull(c,sk,CH,ci){const hr=HAIRC[ci%HAIRC.length],hrL=mixc(hr,'#fff',.25),hrD=mixc(hr,'#000',.4),sn=SKTN[ci%SKTN.length],snD=mixc(sn,'#000',.4),snL=mixc(sn,'#fff',.25),hD=mixc(CH.h,'#000',.45),hL=mixc(CH.h,'#fff',.25),rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)};
 c.fillStyle=zRg(c,-1.2,.8,2,10,['rgba(0,0,0,.45)','rgba(0,0,0,.2)','rgba(0,0,0,0)']);c.beginPath();c.arc(-1,.8,10,0,7);c.fill();
 if(sk==1){// URBAN: short hair, headset with mic
  for(const sd of[-1,1]){c.fillStyle=snD;c.beginPath();c.ellipse(.6,sd*6.5,1.5,2,0,0,7);c.fill()}
  c.fillStyle='rgba(10,8,6,.8)';c.beginPath();c.ellipse(.3,0,7.4,6.7,0,0,7);c.fill();
  c.fillStyle=zRg(c,-1.2,-1.6,.5,7.4,[snL,sn,snD]);c.beginPath();c.ellipse(.3,0,6.9,6.2,0,0,7);c.fill();
  c.fillStyle=zRg(c,-2.5,-1.5,.5,7,[hrL,hr,hrD]);c.beginPath();c.ellipse(-1.2,0,5.9,6.1,0,0,7);c.fill();
  c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=.3;const R=zRng(31+ci);for(let i=0;i<26;i++){const y=(R()-.5)*10.5;c.beginPath();c.moveTo(3.4,y*.55);c.lineTo(-6.4,y);c.stroke()}
  c.strokeStyle=hrL;c.globalAlpha=.4;for(let i=0;i<10;i++){const y=(R()-.5)*8;c.beginPath();c.moveTo(2.4,y*.55);c.lineTo(-4.5,y);c.stroke()}c.globalAlpha=1;
  c.strokeStyle='#1a1c20';c.lineWidth=1.1;c.beginPath();c.arc(.2,0,6.6,-1.75,1.75,true);c.stroke();
  c.fillStyle='#2a2d32';for(const sd of[-1,1]){c.beginPath();c.ellipse(.4,sd*6.8,1.8,1.4,0,0,7);c.fill()}
  c.strokeStyle='#2a2d32';c.lineWidth=.6;c.beginPath();c.moveTo(.8,6.8);c.quadraticCurveTo(5,6.4,6.6,3);c.stroke();c.fillStyle='#111';c.beginPath();c.arc(6.7,2.8,.7,0,7);c.fill()}
 else if(sk==4){// NIGHT OPS: knit balaclava, goggles pushed up on a strap
  c.fillStyle='rgba(10,8,6,.8)';c.beginPath();c.ellipse(.3,0,7.6,6.9,0,0,7);c.fill();
  c.fillStyle=zRg(c,-1.4,-1.8,.5,7.6,['#3a3c42','#1c1e22','#0c0d10']);c.beginPath();c.ellipse(.3,0,7.1,6.4,0,0,7);c.fill();
  c.strokeStyle='rgba(255,255,255,.06)';c.lineWidth=.45;for(let i=-6;i<=6;i+=1.1){c.beginPath();c.moveTo(-6.5,i);c.quadraticCurveTo(0,i*1.05,6,i*.9);c.stroke()}
  c.fillStyle=sn;c.beginPath();c.ellipse(6.4,0,1,3.6,0,0,7);c.fill();c.fillStyle='#0a0a0a';for(const sd of[-1,1]){c.beginPath();c.ellipse(6.6,sd*1.5,.5,.8,0,0,7);c.fill()}
  c.strokeStyle='#0a0b0d';c.lineWidth=1;c.beginPath();c.arc(.3,0,6.4,-1.9,1.9,true);c.stroke();
  for(const sd of[-1,1]){c.fillStyle='#222';c.beginPath();c.roundRect?c.roundRect(1.2,sd*2.4-1.4,3.6,2.8,1):c.rect(1.2,sd*2.4-1.4,3.6,2.8);c.fill();c.fillStyle='rgba(80,255,120,.9)';c.beginPath();c.arc(4.6,sd*2.4,1,0,7);c.fill();c.fillStyle='rgba(80,255,120,.22)';c.beginPath();c.arc(4.8,sd*2.4,2.2,0,7);c.fill()}}
 else if(sk==2){// boonie hat
  c.fillStyle='rgba(10,8,6,.6)';c.beginPath();c.arc(.2,.3,10.9,0,7);c.fill();
  c.fillStyle=zRg(c,-2,-2,1,11,['#c8b488','#a08a5a','#6e5c38']);c.beginPath();c.arc(0,0,10.5,0,7);c.fill();
  c.strokeStyle='rgba(60,45,20,.6)';c.lineWidth=.35;c.setLineDash([.8,.6]);c.beginPath();c.arc(0,0,9.3,0,7);c.stroke();c.setLineDash([]);
  c.fillStyle='#4a3a22';c.beginPath();c.arc(0,0,6.9,0,7);c.fill();
  c.fillStyle=zRg(c,-1.6,-1.6,.5,6.4,['#d8c498','#b09a68','#806c44']);c.beginPath();c.arc(-.2,0,6.2,0,7);c.fill();
  c.strokeStyle='rgba(60,45,20,.45)';c.lineWidth=.4;for(const a of[0,1.57,3.14,4.71]){c.beginPath();c.moveTo(-.2,0);c.lineTo(-.2+Math.cos(a)*6,Math.sin(a)*6);c.stroke()}
  c.fillStyle='#111';for(const sd of[-1,1]){c.beginPath();c.ellipse(9.9,sd*2,.9,1.6,0,0,7);c.fill()}}
 else if(sk==3){// fur parka hood with goggles
  for(let i=0;i<26;i++){const a=i/26*6.283;c.fillStyle=i%2?'#ece6da':'#c9bfac';c.beginPath();c.ellipse(Math.cos(a)*8.6,Math.sin(a)*8.3,2.3,1.7,a,0,7);c.fill()}
  c.fillStyle=zRg(c,-2,-2,1,8,[hL,CH.h,hD]);c.beginPath();c.ellipse(-.8,0,7.4,7.1,0,0,7);c.fill();
  c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=.45;c.beginPath();c.moveTo(-7.5,0);c.lineTo(3,0);c.stroke();
  c.fillStyle='#1a1614';c.beginPath();c.ellipse(5,0,3.6,5.2,0,-1.57,1.57);c.fill();
  c.fillStyle=sn;c.beginPath();c.ellipse(5.2,0,2.4,3.8,0,-1.57,1.57);c.fill();
  c.fillStyle='#0c0c0e';rr(5.6,-4,2.4,8,1.1);c.fill();c.fillStyle=zLg(c,6,-3.5,7.8,3.5,['#ffd070','#e07818','#7a3008']);rr(6,-3.5,1.6,7,.8);c.fill();c.fillStyle='rgba(255,255,255,.6)';c.fillRect(6.3,-2.8,.5,1.6)}
 else if(sk==5){// shaved head, red mohawk, shades
  for(const sd of[-1,1]){c.fillStyle=snD;c.beginPath();c.ellipse(.6,sd*6.6,1.6,2.1,0,0,7);c.fill()}
  c.fillStyle='rgba(10,8,6,.8)';c.beginPath();c.ellipse(.4,0,7.6,6.8,0,0,7);c.fill();
  c.fillStyle=zRg(c,-1.4,-1.8,.5,7.6,[snL,sn,snD]);c.beginPath();c.ellipse(.4,0,7.1,6.3,0,0,7);c.fill();
  c.fillStyle='rgba(40,25,15,.35)';const R=zRng(55);for(let i=0;i<60;i++){const a=R()*6.283,r=R()*6;c.fillRect(.4+Math.cos(a)*r,Math.sin(a)*r*.88,.3,.3)}
  c.fillStyle=zLg(c,0,-2,0,2,['#ff4a3a','#b01810','#600808']);c.beginPath();c.moveTo(-7.6,0);for(let i=0;i<7;i++){const x=-7+i*1.9;c.lineTo(x,-1.7-(i%2?0:1.3));}c.lineTo(5.6,-.6);c.lineTo(5.6,.6);for(let i=6;i>=0;i--){const x=-7+i*1.9;c.lineTo(x,1.7+(i%2?0:1.3))}c.closePath();c.fill();
  c.strokeStyle='rgba(255,200,180,.35)';c.lineWidth=.3;c.beginPath();c.moveTo(-7,0);c.lineTo(5,0);c.stroke();
  c.fillStyle='#0a0a0c';rr(5.6,-4.2,1.6,8.4,.8);c.fill();c.fillStyle='rgba(120,180,255,.35)';c.fillRect(5.9,-3.6,.5,2.2);c.fillStyle='#d0d4da';c.beginPath();c.arc(.8,-6.6,.5,0,7);c.fill()}
 else if(sk==6){// hazmat hood with big visor
  c.fillStyle='rgba(10,8,6,.7)';c.beginPath();c.ellipse(-.4,0,9,8.6,0,0,7);c.fill();
  c.fillStyle=zRg(c,-2,-2.5,1,9,[hL,CH.h,hD]);c.beginPath();c.ellipse(-.6,0,8.5,8.1,0,0,7);c.fill();
  c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=.5;c.beginPath();c.moveTo(-9,0);c.quadraticCurveTo(-3,.6,2,0);c.stroke();
  for(let i=0;i<4;i++){c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=.4;c.beginPath();c.arc(-3-i*1.4,0,7.4-i*.2,1.9,4.4);c.stroke()}
  c.fillStyle='#1a1e18';c.beginPath();c.ellipse(3.6,0,5,6.6,0,-1.45,1.45);c.fill();
  c.fillStyle=zLg(c,4,-5,8,5,['#9ae8d8','#2a6a6a','#0a2a2a']);c.beginPath();c.ellipse(4,0,4.2,5.8,0,-1.4,1.4);c.fill();
  c.fillStyle='rgba(255,255,255,.45)';c.beginPath();c.ellipse(5.6,-2.4,1,2,.3,0,7);c.fill();
  c.fillStyle='#2a2e24';c.beginPath();c.arc(8.6,0,1.4,0,7);c.fill();c.fillStyle='#c0ff40';c.beginPath();c.arc(8.6,0,.5,0,7);c.fill()}}
function oBack(c,sk,CH){// replacement gear where the backpack used to be
 if(sk==2){c.fillStyle='#3a3e2a';c.beginPath();c.ellipse(-9,5.5,3,2.6,0,0,7);c.fill();c.fillStyle='#22241a';c.fillRect(-9.6,3,1.2,1);c.fillStyle='#5a4a30';c.beginPath();c.roundRect?c.roundRect(-10,-8.4,4.4,5,1.2):c.rect(-10,-8.4,4.4,5);c.fill()}
 else if(sk==4){c.fillStyle='#16181c';c.beginPath();c.roundRect?c.roundRect(-10,-4,3.6,8,1.2):c.rect(-10,-4,3.6,8);c.fill();c.strokeStyle='#0a0b0d';c.lineWidth=.6;c.beginPath();c.moveTo(-8,-4);c.lineTo(-11,-10);c.stroke()}
 else if(sk==5){c.save();c.globalCompositeOperation='source-atop';c.fillStyle='#d8d0c0';c.beginPath();c.arc(-4.2,0,3.4,0,7);c.fill();c.fillStyle='#1a0a0a';for(const sd of[-1,1]){c.beginPath();c.arc(-3.6,sd*1.2,.8,0,7);c.fill()}c.fillRect(-6,-.8,.8,1.6);c.strokeStyle='#7a1414';c.lineWidth=.6;c.beginPath();c.arc(-4.2,0,4.4,0,7);c.stroke();c.restore()}}

const CLOTH={1:1,2:1,3:1,5:1,8:1,9:1,10:1,11:1,12:1,13:1,14:1,15:1,16:1,17:1,18:1,19:1},SKAU={15:'64,255,112',16:'190,110,255',17:'255,210,90',18:'255,60,60'};
function oTorsoFull(c,sk,CH){const R=zRng(sk*53+3),v=CH.v,vD=mixc(v,'#000',.45),vL=mixc(v,'#fff',.18),rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)};
 const path=()=>{c.beginPath();c.ellipse(-.6,0,6.9,12.7,0,0,7);c.moveTo(4.8,-10);c.ellipse(.4,-10,4.5,4.3,0,0,7);c.moveTo(4.8,10);c.ellipse(.4,10,4.5,4.3,0,0,7)};
 // hood / collar behind
 if(sk==1){c.fillStyle=zRg(c,-7,0,1,6,[vL,v,vD]);c.beginPath();c.ellipse(-6.2,0,4.4,6.4,0,0,7);c.fill();c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(-5.6,0,2.6,4.4,0,0,7);c.fill()}
 c.save();c.translate(-.4,0);c.scale(1.05,1.04);path();c.fillStyle='rgba(6,6,6,.5)';c.fill();c.restore();
 path();c.fillStyle=zRg(c,-2.5,-3.5,1,15,[vL,v,vD]);c.fill();
 c.save();path();c.clip();
 for(let i=0;i<70;i++){c.fillStyle=R()<.5?'rgba(0,0,0,.07)':'rgba(255,255,255,.05)';c.fillRect(-9+R()*16,(R()-.5)*28,.6,.6)}
 // soft fabric folds
 c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=.5;for(let i=0;i<5;i++){const y=(R()-.5)*18;c.beginPath();c.moveTo(-6,y);c.quadraticCurveTo(-1,y+(R()-.5)*3,4,y+(R()-.5)*2);c.stroke()}
 if(sk==1){// hoodie: kangaroo pocket seam, centre seam, drawstrings
  c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=.45;c.beginPath();c.moveTo(-6.8,0);c.lineTo(5,0);c.stroke();
  c.strokeStyle='rgba(255,255,255,.1)';c.beginPath();c.arc(.4,-10,3.2,-1,1);c.stroke();c.beginPath();c.arc(.4,10,3.2,-1,1);c.stroke()}
 else if(sk==2){// button shirt: placket, two chest pockets, rolled sleeves line
  c.strokeStyle='rgba(60,45,25,.55)';c.lineWidth=.45;c.beginPath();c.moveTo(-6.6,0);c.lineTo(5.6,0);c.stroke();c.fillStyle='#e8dcc0';for(let x=-4;x<5;x+=2.4){c.beginPath();c.arc(x,.5,.35,0,7);c.fill()}
  for(const sd of[-1,1]){c.strokeStyle='rgba(60,45,25,.5)';c.lineWidth=.4;rr(1.4,sd*4.6-1.8,3.4,3.6,.6);c.stroke();c.beginPath();c.moveTo(1.4,sd*4.6-.8);c.lineTo(4.8,sd*4.6-.8);c.stroke()}
  c.fillStyle=mixc(v,'#000',.2);for(const sd of[-1,1])c.fillRect(-1.4,sd*13-1,5,1.4)}
 else if(sk==3){// puffer parka: quilted bands + zipper
  for(let y=-12;y<=12;y+=3.2){c.fillStyle='rgba(0,0,0,.14)';c.fillRect(-9,y-.35,16,.7);c.fillStyle='rgba(255,255,255,.16)';c.fillRect(-9,y+.6,16,.6)}
  c.strokeStyle='#5a646e';c.lineWidth=.7;c.beginPath();c.moveTo(-6.8,0);c.lineTo(6,0);c.stroke();c.fillStyle='#c8d0d8';c.fillRect(3,-.6,1.2,1.2)}
 else if(sk==5){// leather biker jacket: sheen, offset zip, lapels
  c.fillStyle='rgba(255,255,255,.13)';c.beginPath();c.ellipse(-2.4,-4,2.2,6,-.3,0,7);c.fill();c.beginPath();c.ellipse(-2.4,5,1.6,4,.3,0,7);c.fill();
  c.strokeStyle='#c8ccd2';c.lineWidth=.45;c.beginPath();c.moveTo(-6.4,2);c.lineTo(5.4,-2.4);c.stroke();
  c.fillStyle=mixc(v,'#000',.3);for(const sd of[-1,1]){c.beginPath();c.moveTo(2.4,sd*.8);c.lineTo(6.2,sd*5.4);c.lineTo(4,sd*6.6);c.closePath();c.fill()}
  c.fillStyle='#c8ccd2';c.fillRect(-1,-9.6,.8,.8);c.fillRect(-1,8.8,.8,.8)}
 c.restore();
 // collar / neck
 if(sk==1){c.strokeStyle='#e8e8e8';c.lineWidth=.45;for(const sd of[-1,1]){c.beginPath();c.moveTo(3.6,sd*1.6);c.quadraticCurveTo(5.6,sd*2,6.6,sd*1.2);c.stroke()}}
 if(sk==2){c.save();c.beginPath();c.ellipse(1.6,0,5.4,6.8,0,0,7);c.fillStyle='#d8c8a0';c.fill();c.clip();c.strokeStyle='rgba(120,40,30,.75)';c.lineWidth=.55;for(let i=-8;i<8;i+=1.4){c.beginPath();c.moveTo(-6,i);c.lineTo(8,i);c.stroke();c.beginPath();c.moveTo(i,-8);c.lineTo(i,8);c.stroke()}c.restore()}
 if(sk==3){for(let i=0;i<22;i++){const a=i/22*6.283,r=6.2+R()*.8;c.fillStyle=i%2?'#e8e2d6':'#cfc6b4';c.beginPath();c.ellipse(1.8+Math.cos(a)*r*.75,Math.sin(a)*r,1.4,1.1,a,0,7);c.fill()}}
 if(sk==5){c.fillStyle=mixc(v,'#000',.35);c.beginPath();c.ellipse(1.8,0,4.2,5.4,0,0,7);c.fill();c.fillStyle='#d0d4da';for(const sd of[-1,1])for(let i=0;i<5;i++){const a=-1.3+i*.65,x=.4+Math.cos(a)*3.3,y=sd*10+Math.sin(a)*3.1;c.beginPath();c.moveTo(x-.7,y);c.lineTo(x+.6,y-.6);c.lineTo(x+.6,y+.6);c.fill()}
  c.strokeStyle='#9aa0a6';c.lineWidth=.45;for(let i=0;i<6;i++){c.beginPath();c.ellipse(-7.6+i*.9,6.6+i*.9,.6,.4,.6,0,7);c.stroke()}}
 c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=.45;path();c.stroke()}

function oPath(c){c.beginPath();c.ellipse(-.6,0,6.9,12.7,0,0,7);c.moveTo(4.8,-10);c.ellipse(.4,-10,4.5,4.3,0,0,7);c.moveTo(4.8,10);c.ellipse(.4,10,4.5,4.3,0,0,7)}
function oTorsoX(c,sk,CH){const R=zRng(sk*71+9),v=CH.v,vD=mixc(v,'#000',.45),rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)},clip=f=>{c.save();oPath(c);c.clip();f();c.restore()};
 if(sk==8){// HUNTER: flannel sleeves/shoulders under a blaze-orange vest, shell loops
  clip(()=>{for(const sd of[-1,1]){c.save();c.beginPath();c.ellipse(.4,sd*10,4.6,4.4,0,0,7);c.clip();c.fillStyle='#8a1a14';c.fillRect(-5,sd*10-5,11,10);c.strokeStyle='rgba(10,8,8,.7)';c.lineWidth=.9;for(let x=-5;x<6;x+=2.2){c.beginPath();c.moveTo(x,sd*10-5);c.lineTo(x,sd*10+5);c.stroke()}for(let y=-5;y<5;y+=2.2){c.beginPath();c.moveTo(-5,sd*10+y);c.lineTo(6,sd*10+y);c.stroke()}c.restore()}
   c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=.5;c.beginPath();c.moveTo(-6.6,0);c.lineTo(5.4,0);c.stroke();for(let i=0;i<6;i++){c.fillStyle='#c8a040';c.fillRect(2.6,-6+i*2.2,1.6,1);c.fillStyle='#7a1a14';c.fillRect(4.2,-6+i*2.2,.8,1)}})}
 else if(sk==9){// MEDIC: red cross on the back, armband, medical pouch
  clip(()=>{c.fillStyle='#fff';c.beginPath();c.arc(-4,0,3.4,0,7);c.fill();c.fillStyle='#d01818';c.fillRect(-5.1,-2.6,2.2,5.2);c.fillRect(-6.6,-1.1,5.2,2.2);
   for(const sd of[-1,1]){c.fillStyle='#fff';c.fillRect(-1.6,sd*10-3.6,3,7.2);c.fillStyle='#d01818';c.fillRect(-.6,sd*10-1.6,1,3.2);c.fillRect(-1.2,sd*10-.5,2.2,1)}
   c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=.45;c.beginPath();c.moveTo(1,-6);c.lineTo(5.6,0);c.lineTo(1,6);c.stroke()});
  c.fillStyle='#2a6a6a';rr(-12,5,4.6,4.2,1.2);c.fill();c.fillStyle='#fff';c.fillRect(-10.2,6.2,1,2);c.fillRect(-10.7,6.7,2,1)}
 else if(sk==10){// PILOT: bomber jacket, sheepskin collar, shoulder patch
  clip(()=>{c.fillStyle='rgba(255,255,255,.1)';c.beginPath();c.ellipse(-2.6,-3,2,6,-.3,0,7);c.fill();c.fillStyle=mixc(v,'#000',.3);c.fillRect(-8,-13,16,1.6);c.fillRect(-8,11.4,16,1.6);c.strokeStyle='#c8ccd2';c.lineWidth=.4;c.beginPath();c.moveTo(-6.8,0);c.lineTo(5.8,0);c.stroke();
   c.fillStyle='#2a4a8a';c.beginPath();c.arc(.4,-10,1.8,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(.4,-11.2);c.lineTo(.8,-10.2);c.lineTo(1.6,-10);c.lineTo(.8,-9.6);c.lineTo(.4,-8.6);c.lineTo(0,-9.6);c.lineTo(-.8,-10);c.lineTo(0,-10.2);c.fill()});
  for(let i=0;i<20;i++){const a=i/20*6.283,r=5.4+R()*.6;c.fillStyle=i%2?'#e8dcc4':'#cbbc9c';c.beginPath();c.ellipse(1.8+Math.cos(a)*r*.78,Math.sin(a)*r,1.2,1,a,0,7);c.fill()}}
 else if(sk==11){// COWBOY: leather vest over a shirt, bandana, sheriff star
  clip(()=>{c.fillStyle='#6a90b8';for(const sd of[-1,1]){c.beginPath();c.ellipse(.4,sd*10,4.6,4.4,0,0,7);c.fill()}c.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<5;i++)c.fillRect(-8,-12+i*5,16,.4);
   c.strokeStyle='#2a160a';c.lineWidth=.6;c.beginPath();c.moveTo(-6.8,-1);c.lineTo(5.6,-1);c.moveTo(-6.8,1);c.lineTo(5.6,1);c.stroke()});
  c.fillStyle='#a01818';c.beginPath();c.ellipse(1.8,0,4.4,5.6,0,0,7);c.fill();c.fillStyle='#fff';for(let i=0;i<8;i++){const a=i/8*6.283;c.beginPath();c.arc(1.8+Math.cos(a)*3,Math.sin(a)*3.9,.35,0,7);c.fill()}
  c.save();c.translate(3.4,-6.4);c.fillStyle='#e8c040';c.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283-1.57,r=i%2?.7:1.6;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();c.restore()}
 else if(sk==12){// GHILLIE: shaggy leafy strands over everything
  const cols=['#3a4a22','#4a5a2a','#5a5030','#2a3618','#6a6a3a'];for(let i=0;i<150;i++){const a=R()*6.283,rx=R()*7.5,ry=R()*13.5,x=-.6+Math.cos(a)*rx,y=Math.sin(a)*ry,l=2+R()*2.6,an=a+(R()-.5)*1.4;c.strokeStyle=cols[i%5];c.lineWidth=.6+R()*.5;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(an)*l,y+Math.sin(an)*l);c.stroke()}
  for(let i=0;i<14;i++){c.fillStyle=cols[i%5];c.beginPath();c.ellipse(-8+R()*15,(R()-.5)*24,1.2,.6,R()*3,0,7);c.fill()}}
 else if(sk==13){// RONIN: wrapped kimono, obi sash, katana on the back
  clip(()=>{c.strokeStyle=mixc(v,'#fff',.25);c.lineWidth=1.4;c.beginPath();c.moveTo(4.6,-4);c.lineTo(-3,6);c.moveTo(4.6,4);c.lineTo(1,-1);c.stroke();c.fillStyle='#8a1a18';c.fillRect(-2.2,-14,2.4,28);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-2.2,-14,.5,28);
   c.strokeStyle='rgba(0,0,0,.22)';c.lineWidth=.45;for(let i=0;i<5;i++){const y=-12+i*5.5;c.beginPath();c.moveTo(-7,y);c.quadraticCurveTo(-4,y+1.5,-2.6,y+.6);c.stroke()}});
  c.save();c.rotate(-.55);c.fillStyle='#14100c';rr(-9,-1.4,22,2.4,1);c.fill();c.fillStyle='#e8c040';c.fillRect(-9.4,-1.6,.8,2.8);c.fillStyle='#2a1a10';rr(-15.5,-1,6.4,1.8,.6);c.fill();c.fillStyle='#d8c8a0';for(let x=-15;x<-9.5;x+=1.2)c.fillRect(x,-1,.5,1.8);c.restore()}
 else if(sk==19){// FIREFIGHTER: turnout coat with reflective stripes, air pack, axe
  clip(()=>{for(const y of[-7,7]){c.fillStyle='#e8d020';c.fillRect(-9,y-1.3,18,2.6);c.fillStyle='#d8dce0';c.fillRect(-9,y-.5,18,1)}c.fillStyle='#e8d020';for(const sd of[-1,1]){c.fillRect(-1.6,sd*10-3.8,1.2,7.6)}c.strokeStyle='#1a1610';c.lineWidth=.5;for(let x=-5;x<5;x+=2.6){c.beginPath();c.moveTo(x,-1.4);c.lineTo(x,1.4);c.stroke()}});
  c.fillStyle='rgba(0,0,0,.4)';rr(-15.2,-3,4.8,6.6,2.2);c.fill();c.fillStyle=zLg(c,-15,0,-10.6,0,['#e8e8ea','#a0a4aa','#50545a']);rr(-15,-3.3,4.4,6.6,2.2);c.fill();c.strokeStyle='#222';c.lineWidth=.35;c.stroke();
  c.save();c.rotate(-.5);c.fillStyle='#6a4020';rr(-12,4.4,12,1.1,.4);c.fill();c.fillStyle=zLg(c,-13,3,-13,7,['#e04040','#901010']);c.beginPath();c.moveTo(-12.4,3);c.lineTo(-14.6,3.6);c.lineTo(-14.6,6.2);c.lineTo(-12.4,6.8);c.closePath();c.fill();c.restore()}
 else if(sk==14){// NEON PUNK: black jacket with glowing neon stripes
  clip(()=>{c.fillStyle='rgba(255,255,255,.08)';c.beginPath();c.ellipse(-2.4,-3,2,6,-.3,0,7);c.fill();
   for(const[y,col]of[[-6,'#ff2ad8'],[6,'#2ae8ff']]){c.shadowColor=col;c.shadowBlur=3;c.strokeStyle=col;c.lineWidth=.9;c.beginPath();c.moveTo(-7,y);c.quadraticCurveTo(-1,y*1.1,5,y*.8);c.stroke()}c.shadowBlur=0;
   c.strokeStyle='#c8ccd2';c.lineWidth=.4;c.beginPath();c.moveTo(-6.6,2);c.lineTo(5.4,-2.4);c.stroke()});
  c.save();c.translate(-4.2,0);c.shadowColor='#ff2ad8';c.shadowBlur=3;c.strokeStyle='#ff2ad8';c.lineWidth=.7;c.beginPath();c.moveTo(-1.6,-2);c.lineTo(1.4,-2);c.lineTo(-1.4,2);c.lineTo(1.6,2);c.stroke();c.restore()}}
function oHeadX(c,sk,CH,ci){const sn=SKTN[ci%SKTN.length],snD=mixc(sn,'#000',.4),snL=mixc(sn,'#fff',.25),hr=HAIRC[ci%HAIRC.length],hrL=mixc(hr,'#fff',.25),hrD=mixc(hr,'#000',.4),h=CH.h,hD=mixc(h,'#000',.45),hL=mixc(h,'#fff',.25),rr=(x,y,w,hh,r)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,hh,r):c.rect(x,y,w,hh)};
 const skull=(hair)=>{for(const sd of[-1,1]){c.fillStyle=snD;c.beginPath();c.ellipse(.6,sd*6.5,1.5,2,0,0,7);c.fill()}c.fillStyle='rgba(10,8,6,.8)';c.beginPath();c.ellipse(.3,0,7.4,6.7,0,0,7);c.fill();c.fillStyle=zRg(c,-1.2,-1.6,.5,7.4,[snL,sn,snD]);c.beginPath();c.ellipse(.3,0,6.9,6.2,0,0,7);c.fill();
  if(hair){const hc=hair===1?hr:hair;c.fillStyle=zRg(c,-2.5,-1.5,.5,7,[mixc(hc,'#fff',.25),hc,mixc(hc,'#000',.4)]);c.beginPath();c.ellipse(-1.2,0,5.9,6.1,0,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=.3;const Q=zRng(ci*7+sk);for(let i=0;i<22;i++){const y=(Q()-.5)*10.5;c.beginPath();c.moveTo(3.4,y*.55);c.lineTo(-6.4,y);c.stroke()}}};
 c.fillStyle=zRg(c,-1.2,.8,2,10,['rgba(0,0,0,.45)','rgba(0,0,0,.2)','rgba(0,0,0,0)']);c.beginPath();c.arc(-1,.8,10,0,7);c.fill();
 if(sk==8){skull(1);c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(.2,0,6.6,6.2,0,0,7);c.fill();c.fillStyle=zRg(c,-1.5,-1.5,.5,6.6,['#ffa040','#e86010','#8a3008']);c.beginPath();c.ellipse(-.2,0,6.2,5.9,0,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=.35;for(const a of[0,1.05,-1.05,2.1,-2.1]){c.beginPath();c.moveTo(-.2,0);c.lineTo(-.2+Math.cos(Math.PI+a)*6,Math.sin(Math.PI+a)*5.8);c.stroke()}c.fillStyle='#b84a0a';c.beginPath();c.ellipse(6.2,0,3.4,5,0,-1.57,1.57);c.fill();c.fillStyle='#fff';c.fillRect(-3,-1.2,2.4,2.4)}
 else if(sk==9){skull(1);c.fillStyle='#8ac8d8';rr(5.4,-3.6,1.8,7.2,.8);c.fill();c.strokeStyle='#e8f4f8';c.lineWidth=.35;for(const sd of[-1,1]){c.beginPath();c.moveTo(5.6,sd*3.2);c.lineTo(.6,sd*6.4);c.stroke()}}
 else if(sk==10){c.fillStyle='rgba(10,8,6,.8)';c.beginPath();c.ellipse(.3,0,7.6,7,0,0,7);c.fill();c.fillStyle=zRg(c,-1.5,-1.8,.5,7.6,['#9a6a3a','#6a4020','#3a2010']);c.beginPath();c.ellipse(.1,0,7.1,6.6,0,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=.4;c.beginPath();c.moveTo(-7,0);c.lineTo(5,0);c.stroke();
  for(const sd of[-1,1]){c.fillStyle='#4a2a14';c.beginPath();c.ellipse(.6,sd*6.8,2.4,1.8,0,0,7);c.fill();c.fillStyle='#e8dcc4';c.beginPath();c.ellipse(.6,sd*7.6,2,.8,0,0,7);c.fill();c.fillStyle='#2a2a2a';c.beginPath();c.arc(3.4,sd*2.6,1.9,0,7);c.fill();c.fillStyle=zLg(c,2,sd*2,4.6,sd*3,['#c0e8ff','#4a8ab0']);c.beginPath();c.arc(3.4,sd*2.6,1.3,0,7);c.fill()}c.strokeStyle='#2a2a2a';c.lineWidth=.6;c.beginPath();c.moveTo(3.4,-.8);c.lineTo(3.4,.8);c.stroke()}
 else if(sk==11){c.fillStyle='rgba(10,8,6,.6)';c.beginPath();c.ellipse(.3,.3,10.4,11.4,0,0,7);c.fill();c.fillStyle=zRg(c,-2,-2,1,11,['#a87a4a','#7a5028','#4a2e14']);c.beginPath();c.ellipse(0,0,10,11,0,0,7);c.fill();c.strokeStyle='rgba(40,20,8,.6)';c.lineWidth=.4;c.beginPath();c.ellipse(0,0,9,10,0,0,7);c.stroke();
  c.fillStyle='#2a1a0c';c.beginPath();c.ellipse(-.4,0,6,5.4,0,0,7);c.fill();c.fillStyle=zRg(c,-1.6,-1.6,.5,5.4,['#b88a58','#8a5e30','#5a3a18']);c.beginPath();c.ellipse(-.6,0,5.3,4.8,0,0,7);c.fill();c.strokeStyle='rgba(30,15,5,.6)';c.lineWidth=.6;c.beginPath();c.moveTo(-5,0);c.lineTo(3.6,0);c.stroke()}
 else if(sk==12){c.fillStyle='rgba(10,8,6,.6)';c.beginPath();c.arc(0,0,8,0,7);c.fill();const Q=zRng(ci+300),cols=['#3a4a22','#4a5a2a','#5a5030','#2a3618','#6a6a3a'];c.fillStyle='#2e3a1c';c.beginPath();c.arc(0,0,7,0,7);c.fill();for(let i=0;i<70;i++){const a=Q()*6.283,r=Q()*6.5,x=Math.cos(a)*r,y=Math.sin(a)*r,l=1.8+Q()*2.4,an=a+(Q()-.5)*1.6;c.strokeStyle=cols[i%5];c.lineWidth=.55+Q()*.4;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(an)*l,y+Math.sin(an)*l);c.stroke()}}
 else if(sk==13){skull('#141010');c.fillStyle=zRg(c,-6,0,0,2.4,['#3a3030','#141010']);c.beginPath();c.arc(-5.6,0,2.3,0,7);c.fill();c.strokeStyle='#e8e0d0';c.lineWidth=.4;c.beginPath();c.arc(-5.6,0,1.4,0,7);c.stroke();c.strokeStyle='#c01818';c.lineWidth=1.3;c.beginPath();c.ellipse(.6,0,5.4,6.1,0,-1.75,1.75);c.stroke();c.strokeStyle='#c01818';c.lineWidth=.8;c.beginPath();c.moveTo(-4.4,1.2);c.lineTo(-8.2,3.2);c.moveTo(-4.4,-1.2);c.lineTo(-8,-2.6);c.stroke()}
 else if(sk==19){c.fillStyle='rgba(10,8,6,.6)';c.beginPath();c.ellipse(-1.4,0,11.2,9.2,0,0,7);c.fill();c.fillStyle=zRg(c,-3,-2,1,11,['#ff5040','#c81818','#6a0808']);c.beginPath();c.moveTo(6,-6);c.quadraticCurveTo(-4,-9.6,-11.6,-6);c.quadraticCurveTo(-13,0,-11.6,6);c.quadraticCurveTo(-4,9.6,6,6);c.quadraticCurveTo(8,0,6,-6);c.fill();
  c.fillStyle=zRg(c,-1.5,-1.5,.5,6.4,['#ff6a5a','#d02020','#7a0a0a']);c.beginPath();c.ellipse(-.6,0,6.4,6,0,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=.45;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(-6.4,i*1.8);c.lineTo(5,i*1.8*.8);c.stroke()}
  c.fillStyle='#e8c040';c.beginPath();c.moveTo(6.6,0);c.lineTo(4.4,-2.2);c.lineTo(3.2,0);c.lineTo(4.4,2.2);c.closePath();c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(-2.6,-2.6,2.4,1.2,-.4,0,7);c.fill();c.fillStyle='#e8d020';c.fillRect(-11.2,-1,1.6,2)}
 else if(sk==14){skull(0);c.shadowColor='#2ae8ff';c.shadowBlur=3;for(let i=0;i<9;i++){const a=Math.PI*.55+i*(Math.PI*.9/8),x=-1+Math.cos(a)*1.5,y=Math.sin(a)*1.5,tx=-1+Math.cos(a)*8.6,ty=Math.sin(a)*8.6;c.fillStyle=i%2?'#2ae8ff':'#7af4ff';c.beginPath();c.moveTo(x-Math.sin(a)*1.6,y+Math.cos(a)*1.6);c.lineTo(tx,ty);c.lineTo(x+Math.sin(a)*1.6,y-Math.cos(a)*1.6);c.closePath();c.fill()}c.shadowBlur=0;
  c.strokeStyle='#1a1a1e';c.lineWidth=1;c.beginPath();c.arc(.3,0,6.6,-1.7,1.7,true);c.stroke();for(const sd of[-1,1]){c.shadowColor='#ff2ad8';c.shadowBlur=4;c.fillStyle='#ff2ad8';c.beginPath();c.ellipse(.4,sd*6.9,1.9,1.6,0,0,7);c.fill();c.shadowBlur=0;c.fillStyle='#1a1a1e';c.beginPath();c.ellipse(.4,sd*6.9,1,.8,0,0,7);c.fill()}}}

function oTorsoC(c,sk,CH){const R=zRng(sk*91+5),rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)},clip=f=>{c.save();oPath(c);c.clip();f();c.restore()};
 if(sk==15){// REAPER: tattered black cloak, bone shoulder, scythe
  c.save();c.globalCompositeOperation='destination-over';c.fillStyle='#0a0a0a';c.beginPath();c.moveTo(-2,-13.5);c.quadraticCurveTo(-11,-15,-16,-11);for(let i=0;i<=8;i++){const y=-11+i*2.75;c.lineTo(i%2?-14:-17.5-R()*1.5,y)}c.quadraticCurveTo(-11,15,-2,13.5);c.closePath();c.fill();c.restore();
  clip(()=>{c.fillStyle='rgba(60,255,110,.08)';c.fillRect(-9,-15,18,30);c.strokeStyle='rgba(255,255,255,.05)';c.lineWidth=.5;for(let i=0;i<6;i++){const y=-12+i*5;c.beginPath();c.moveTo(-7,y);c.quadraticCurveTo(-1,y+1.5,5,y);c.stroke()}});
  c.fillStyle='#d8d0bc';c.beginPath();c.ellipse(.6,-10,3.2,2.8,0,0,7);c.fill();c.fillStyle='#1a1a14';c.fillRect(-.2,-10.6,.6,1.2);c.fillRect(1.2,-10.6,.6,1.2);
  c.save();c.rotate(.5);c.fillStyle='#3a2a1a';rr(-15,-.6,26,1.2,.5);c.fill();c.fillStyle=zLg(c,10,-6,14,0,['#e8e8ea','#8a8e94','#3a3e44']);c.beginPath();c.moveTo(10,-.6);c.quadraticCurveTo(15,-7,8,-11);c.quadraticCurveTo(12,-6,9.4,-.6);c.fill();c.restore()}
 else if(sk==16){// PHANTOM: void robe full of stars, glowing rune sash
  clip(()=>{c.fillStyle='#0c0618';c.fillRect(-9,-15,18,30);for(let i=0;i<45;i++){c.fillStyle=['#fff','#d8b0ff','#a070ff'][i%3];c.globalAlpha=.4+R()*.6;c.fillRect(-9+R()*17,-14+R()*28,.5,.5)}c.globalAlpha=1;
   for(let i=0;i<3;i++){const g2=c.createRadialGradient(-6+R()*10,-10+R()*20,0,-6+R()*10,-10+R()*20,6);g2.addColorStop(0,'rgba(150,70,255,.35)');g2.addColorStop(1,'rgba(150,70,255,0)');c.fillStyle=g2;c.fillRect(-9,-15,18,30)}
   c.shadowColor='#c080ff';c.shadowBlur=3;c.strokeStyle='#c080ff';c.lineWidth=.8;c.beginPath();c.moveTo(-6,-12);c.lineTo(4,10);c.stroke();c.shadowBlur=0;c.fillStyle='#f0d8ff';for(let i=0;i<5;i++){const t=.15+i*.17;c.fillRect(-6+t*10-.4,-12+t*22-.4,.8,.8)}});
  c.save();c.globalCompositeOperation='destination-over';c.fillStyle='rgba(120,60,220,.35)';c.beginPath();c.ellipse(-8,0,7,13,0,0,7);c.fill();c.restore()}
 else if(sk==17){// WARDEN: gold plate armour, shield on the back
  c.save();c.globalCompositeOperation='destination-over';c.fillStyle=zLg(c,-17,0,-7,0,['#5a4010','#c89a30','#7a5a18']);c.beginPath();c.moveTo(-7,-8);c.lineTo(-15,-8);c.quadraticCurveTo(-18,0,-15,8);c.lineTo(-7,8);c.closePath();c.fill();c.strokeStyle='#e8d080';c.lineWidth=.6;c.stroke();c.fillStyle='#8a1418';c.fillRect(-13.4,-1,6,2);c.fillRect(-11,-5,2,10);c.restore();
  clip(()=>{c.fillStyle=zLg(c,-8,0,6,0,['#7a5a18','#e8c050','#a07a20']);c.fillRect(-9,-15,18,30);for(let y=-12;y<=12;y+=4){c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-9,y,18,.6);c.fillStyle='rgba(255,240,180,.35)';c.fillRect(-9,y+.6,18,.4)}c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.ellipse(-2,-3,2,7,-.2,0,7);c.fill()});
  for(const sd of[-1,1]){c.fillStyle=zRg(c,-.5,sd*9.5,.5,5,['#fff0b0','#d8a830','#6a4a10']);c.beginPath();c.ellipse(.4,sd*10,5,4.7,0,0,7);c.fill();c.strokeStyle='#4a3008';c.lineWidth=.4;c.stroke();c.strokeStyle='rgba(0,0,0,.3)';for(let i=1;i<3;i++){c.beginPath();c.arc(.4,sd*10,i*1.5,0,7);c.stroke()}}}
 else if(sk==18){// APEX: champion's red and white jacket with chevrons, crown emblem
  clip(()=>{c.fillStyle='#c81818';c.fillRect(-9,-15,18,30);c.fillStyle='#f4f4f4';for(const sd of[-1,1]){c.beginPath();c.moveTo(-9,sd*4);c.lineTo(-1,sd*9);c.lineTo(-9,sd*14);c.closePath();c.fill()}c.fillStyle='#f4f4f4';c.fillRect(-9,-1,16,2);c.fillStyle='#1a1a1a';c.fillRect(-9,-.4,16,.8);
   c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.ellipse(-2.4,-4,2,6,-.3,0,7);c.fill()});
  for(const sd of[-1,1]){c.fillStyle='#f4f4f4';c.beginPath();c.ellipse(.4,sd*10,4.5,4.3,0,0,7);c.fill();c.fillStyle='#c81818';c.beginPath();c.ellipse(.4,sd*10,2.4,2.2,0,0,7);c.fill()}
  c.save();c.translate(-4.6,0);c.fillStyle='#ffd040';c.beginPath();c.moveTo(-2,1.6);c.lineTo(-2,-1.4);c.lineTo(-1,0);c.lineTo(0,-1.8);c.lineTo(1,0);c.lineTo(2,-1.4);c.lineTo(2,1.6);c.closePath();c.fill();c.restore()}}
function oHeadC(c,sk,CH,ci){const sn=SKTN[ci%SKTN.length],snD=mixc(sn,'#000',.4),snL=mixc(sn,'#fff',.25);
 c.fillStyle=zRg(c,-1.2,.8,2,10,['rgba(0,0,0,.45)','rgba(0,0,0,.2)','rgba(0,0,0,0)']);c.beginPath();c.arc(-1,.8,10,0,7);c.fill();
 if(sk==15){c.fillStyle='#050505';c.beginPath();c.ellipse(-1,0,9,8.4,0,0,7);c.fill();c.fillStyle=zRg(c,-2,-2,1,8,['#2a2a2a','#141414','#050505']);c.beginPath();c.ellipse(-1.4,0,8.4,7.8,0,0,7);c.fill();
  c.fillStyle='#e0d8c4';c.beginPath();c.ellipse(4,0,3.6,4.8,0,-1.6,1.6);c.fill();c.fillStyle='#0a0a0a';for(const sd of[-1,1]){c.beginPath();c.ellipse(5,sd*1.9,1.2,1,0,0,7);c.fill()}c.shadowColor='#40ff70';c.shadowBlur=4;c.fillStyle='#40ff70';for(const sd of[-1,1]){c.beginPath();c.arc(5.2,sd*1.9,.55,0,7);c.fill()}c.shadowBlur=0;c.fillStyle='#0a0a0a';for(let i=-2;i<=2;i++)c.fillRect(6.8,i*.9-.15,.8,.3)}
 else if(sk==16){c.fillStyle='rgba(120,60,220,.3)';c.beginPath();c.arc(-.5,0,10,0,7);c.fill();c.fillStyle=zRg(c,-2,-2,1,8.5,['#2a1650','#140a2c','#06030e']);c.beginPath();c.ellipse(-1,0,8.6,8,0,0,7);c.fill();
  const R=zRng(808);for(let i=0;i<14;i++){c.fillStyle='#e0c8ff';c.globalAlpha=.4+R()*.6;c.fillRect(-8+R()*12,-6+R()*12,.45,.45)}c.globalAlpha=1;
  c.fillStyle='#000';c.beginPath();c.ellipse(4,0,3.8,5.2,0,-1.6,1.6);c.fill();c.shadowColor='#d080ff';c.shadowBlur=5;c.fillStyle='#d080ff';c.fillRect(5,-3.4,.9,6.8);c.shadowBlur=0}
 else if(sk==17){c.fillStyle='rgba(10,8,6,.7)';c.beginPath();c.ellipse(.2,0,8.2,7.6,0,0,7);c.fill();c.fillStyle=zRg(c,-2,-2,1,8,['#fff0b0','#d8a830','#6a4a10']);c.beginPath();c.ellipse(0,0,7.7,7.1,0,0,7);c.fill();
  c.fillStyle='#1a1208';c.fillRect(3.6,-3.6,3.6,1);c.fillRect(4.6,-3.6,1,7.2);c.fillStyle='#8a1418';c.beginPath();c.moveTo(-8.6,0);c.quadraticCurveTo(-3,-2.2,3,-1);c.lineTo(3,1);c.quadraticCurveTo(-3,2.2,-8.6,0);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(-2,-3,2.6,1.2,-.4,0,7);c.fill()}
 else if(sk==18){for(const sd of[-1,1]){c.fillStyle=snD;c.beginPath();c.ellipse(.6,sd*6.5,1.5,2,0,0,7);c.fill()}c.fillStyle='rgba(10,8,6,.8)';c.beginPath();c.ellipse(.3,0,7.4,6.7,0,0,7);c.fill();c.fillStyle=zRg(c,-1.2,-1.6,.5,7.4,[snL,sn,snD]);c.beginPath();c.ellipse(.3,0,6.9,6.2,0,0,7);c.fill();
  c.fillStyle=zRg(c,-2.5,-1.5,.5,7,['#ffffff','#e8e8ec','#a8a8b0']);c.beginPath();c.ellipse(-1.6,0,5.4,5.8,0,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=.3;for(let i=0;i<14;i++){const y=-5+i*.75;c.beginPath();c.moveTo(2.6,y*.6);c.lineTo(-6.4,y);c.stroke()}
  c.strokeStyle='#d01818';c.lineWidth=.9;for(const sd of[-1,1]){c.beginPath();c.moveTo(4,sd*2.6);c.lineTo(6.6,sd*1.6);c.stroke()}
  c.fillStyle='#ffd040';c.beginPath();c.moveTo(-3,-4.4);c.lineTo(-3,4.4);c.lineTo(-1.2,3.2);c.lineTo(-1.8,1.6);c.lineTo(-.6,0);c.lineTo(-1.8,-1.6);c.lineTo(-1.2,-3.2);c.closePath();c.fill()}}

function oBody(c,fn){c.save();c.globalCompositeOperation='source-atop';c.beginPath();c.ellipse(-.8,0,7.6,13.6,0,0,7);c.moveTo(5.4,-10.6);c.ellipse(.4,-10.6,5,4.8,0,0,7);c.moveTo(5.4,10.6);c.ellipse(.4,10.6,5,4.8,0,0,7);c.clip();fn();c.restore()}
function oTorso(c,sk,CH,hq){const R=zRng(sk*131+7),rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)};
 if(sk==1){// URBAN: digital camo + armoured shoulder pads + knee-style elbow pads
  oBody(c,()=>{for(let x=-9;x<9;x+=1.3)for(let y=-16;y<16;y+=1.3){const v=R();if(v<.42){c.fillStyle=v<.14?'rgba(20,22,26,.55)':v<.28?'rgba(120,126,134,.45)':'rgba(70,74,80,.5)';c.fillRect(x,y,1.3,1.3)}}});
  for(const sd of[-1,1]){c.fillStyle=zLg(c,-3,sd*8,5,sd*14,['#6a7078','#40444a','#24272b']);rr(-3.6,sd*10.6-3.6,8,7.2,2.4);c.fill();c.strokeStyle='#111';c.lineWidth=.5;c.stroke();c.fillStyle='rgba(255,255,255,.18)';c.fillRect(-2.8,sd*10.6-3,6.2,.6);c.fillStyle='#9aa0a8';for(const x of[-2,2.6]){c.beginPath();c.arc(x,sd*10.6,.45,0,7);c.fill()}}}
 else if(sk==2){// DESERT: blotch camo + shemagh scarf
  oBody(c,()=>{const cols=['rgba(140,110,70,.55)','rgba(90,70,40,.45)','rgba(200,180,130,.4)'];for(let i=0;i<22;i++){c.fillStyle=cols[i%3];c.beginPath();c.ellipse(-9+R()*17,(R()-.5)*30,1.5+R()*2.6,1+R()*1.8,R()*3,0,7);c.fill()}});
  c.save();c.beginPath();c.ellipse(1.6,0,5.6,7,0,0,7);c.fillStyle='#d8c8a0';c.fill();c.clip();c.strokeStyle='rgba(120,40,30,.75)';c.lineWidth=.55;for(let i=-8;i<8;i+=1.4){c.beginPath();c.moveTo(-6,i);c.lineTo(8,i);c.stroke();c.beginPath();c.moveTo(i,-8);c.lineTo(i,8);c.stroke()}c.restore();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=.5;c.beginPath();c.ellipse(1.6,0,5.6,7,0,0,7);c.stroke();
  c.fillStyle='#c8b890';c.beginPath();c.moveTo(-3,4);c.lineTo(-9,7.5);c.lineTo(-8,9.5);c.lineTo(-2,6);c.fill()}
 else if(sk==3){// ARCTIC: snow camo + fur collar + snow on shoulders
  oBody(c,()=>{for(let i=0;i<26;i++){c.fillStyle=i%2?'rgba(150,165,180,.45)':'rgba(255,255,255,.5)';c.beginPath();c.ellipse(-9+R()*17,(R()-.5)*30,1.3+R()*2.4,.8+R()*1.6,R()*3,0,7);c.fill()}});
  for(let i=0;i<22;i++){const a=i/22*6.283,r=6.3+R()*.9;c.fillStyle=i%2?'#e8e2d6':'#cfc6b4';c.beginPath();c.ellipse(1.8+Math.cos(a)*r*.75,Math.sin(a)*r,1.4,1.1,a,0,7);c.fill()}
  c.fillStyle='rgba(255,255,255,.85)';for(const sd of[-1,1])for(let i=0;i<5;i++){c.beginPath();c.arc(-1+R()*5,sd*(9+R()*4),.5+R()*.6,0,7);c.fill()}}
 else if(sk==4){// NIGHT OPS: tactical webbing harness, grenades, glowing strobe
  c.strokeStyle='#0a0b0d';c.lineWidth=2.2;c.beginPath();c.moveTo(-7,-11);c.lineTo(5,9);c.moveTo(-7,11);c.lineTo(5,-9);c.stroke();c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=.4;c.stroke();
  c.fillStyle='#3a3e30';for(const[x,y]of[[-4,-6],[-4,6]]){c.beginPath();c.arc(x,y,1.7,0,7);c.fill();c.fillStyle='#22241c';c.fillRect(x-.4,y-2.4,.8,1);c.fillStyle='#3a3e30'}
  c.fillStyle='#5a5e66';c.fillRect(-.6,-1.2,2.2,2.4);}
 else if(sk==5){// CRIMSON: biker leather - studded shoulders, ammo bandolier, chains
  oBody(c,()=>{c.strokeStyle='rgba(255,255,255,.09)';c.lineWidth=.6;for(let i=0;i<6;i++){c.beginPath();c.moveTo(-8,-12+i*5);c.quadraticCurveTo(0,-11+i*5,8,-12+i*5+1);c.stroke()}});
  c.strokeStyle='#2a1a10';c.lineWidth=2.4;c.beginPath();c.moveTo(-6,-12.5);c.lineTo(6,11);c.stroke();for(let i=0;i<8;i++){const t=i/7,x=-6+t*12,y=-12.5+t*23.5;c.fillStyle=zLg(c,x-1,y,x+1,y,['#e8c060','#a07020']);c.fillRect(x-.6,y-1.1,1.2,2.2)}
  c.fillStyle='#d0d4da';for(const sd of[-1,1])for(let i=0;i<5;i++){const a=-1.3+i*.65,x=.4+Math.cos(a)*3.6,y=sd*10.6+Math.sin(a)*3.4;c.beginPath();c.moveTo(x-.7,y);c.lineTo(x+.6,y-.6);c.lineTo(x+.6,y+.6);c.fill()}
  c.strokeStyle='#9aa0a6';c.lineWidth=.45;for(let i=0;i<6;i++){c.beginPath();c.ellipse(-8+i*.9,7+i*.9,.6,.4,.6,0,7);c.stroke()}}
 else if(sk==6){// TOXIC: hazmat suit - hazard stripes, oxygen tanks, hose
  oBody(c,()=>{c.save();c.beginPath();c.rect(-1.5,-16,3.2,32);c.clip();for(let y=-16;y<16;y+=2.4){c.fillStyle='#1a1a10';c.beginPath();c.moveTo(-2,y);c.lineTo(-.4,y);c.lineTo(2.2,y+2.4);c.lineTo(.6,y+2.4);c.fill()}c.restore();c.fillStyle='rgba(255,255,255,.12)';for(const sd of[-1,1]){c.beginPath();c.ellipse(-2,sd*6,4,2,0,0,7);c.fill()}});
  c.fillStyle='rgba(0,0,0,.4)';rr(-15.6,-3.4,5.2,7.6,2.5);c.fill();c.fillStyle=zLg(c,-15,0,-10.5,0,['#e4eaf0','#9aa4ae','#4a525a']);rr(-15.4,-3.8,4.8,7.6,2.4);c.fill();c.strokeStyle='#222';c.lineWidth=.35;c.stroke();c.fillStyle='#e8d020';c.fillRect(-15.4,-.5,4.8,1);c.fillStyle='#3a3e44';c.fillRect(-13.6,-5,1.4,1.4);c.strokeStyle='#2a2a2a';c.lineWidth=.8;c.beginPath();c.moveTo(-12.9,-5);c.quadraticCurveTo(-9,-9.5,-2,-8);c.stroke();c.save();c.translate(-3.6,-4.8);c.scale(.7,.7);c.fillStyle='#e8d020';c.beginPath();c.arc(0,0,2.6,0,7);c.fill();c.fillStyle='#1a1a10';for(let i=0;i<3;i++){const a=i*2.094-1.57;c.beginPath();c.moveTo(0,0);c.arc(0,0,2.2,a-.45,a+.45);c.closePath();c.fill()}c.fillStyle='#e8d020';c.beginPath();c.arc(0,0,.7,0,7);c.fill();c.fillStyle='#1a1a10';c.beginPath();c.arc(0,0,.4,0,7);c.fill();c.restore()}
 else if(sk==7){// GOLD ELITE: royal cape, engraved filigree, crest medal
  c.save();c.globalCompositeOperation='destination-over';c.fillStyle=zLg(c,-6,0,-22,0,['#8a1018','#5a0810','#3a050a']);c.beginPath();c.moveTo(-3,-12.5);c.quadraticCurveTo(-10,-14,-15,-10.5);c.lineTo(-15,10.5);c.quadraticCurveTo(-10,14,-3,12.5);c.closePath();c.fill();c.strokeStyle='#e8c040';c.lineWidth=.6;c.stroke();c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=.5;for(const y of[-6,0,6]){c.beginPath();c.moveTo(-6,y*.9);c.quadraticCurveTo(-10,y*1.1,-14.4,y*1.25);c.stroke()}c.restore();
  oBody(c,()=>{c.strokeStyle='rgba(255,240,180,.55)';c.lineWidth=.35;for(let i=0;i<5;i++){c.beginPath();c.arc(-1,0,3+i*2.2,-1.2,1.2);c.stroke()}for(const sd of[-1,1]){c.beginPath();c.arc(.4,sd*10.6,3.2,0,7);c.stroke()}});
  c.fillStyle=gRadC(c,2.2,-3,0,2.2,['#fff6c0','#e8b830','#7a5010']);c.beginPath();c.arc(2.2,-3,1.9,0,7);c.fill();c.fillStyle='#c01020';c.beginPath();c.arc(2.2,-3,.8,0,7);c.fill()}}
function oHead(c,sk,CH){const rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)};
 if(sk==1){c.save();c.globalCompositeOperation='source-atop';const R=zRng(91);for(let x=-9;x<5;x+=1.2)for(let y=-9;y<9;y+=1.2){const v=R();if(v<.35){c.fillStyle=v<.12?'rgba(20,22,26,.5)':'rgba(120,126,134,.4)';c.fillRect(x,y,1.2,1.2)}}c.restore();c.fillStyle='#2a2d32';rr(-1,-8.8,4,2,1);c.fill();rr(-1,6.8,4,2,1);c.fill()}
 else if(sk==2){c.save();c.globalCompositeOperation='destination-over';c.fillStyle=zRg(c,-1,0,4,11,['#c8b080','#a08a5a','#6a5a38']);c.beginPath();c.arc(-.5,0,11,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=.5;c.beginPath();c.arc(-.5,0,8.6,0,7);c.stroke();c.restore();c.strokeStyle='#5a4428';c.lineWidth=1.1;c.beginPath();c.arc(-.5,0,6.6,0,7);c.stroke()}
 else if(sk==3){c.save();c.globalCompositeOperation='destination-over';for(let i=0;i<24;i++){const a=i/24*6.283;c.fillStyle=i%2?'#ece6da':'#cbc2b0';c.beginPath();c.ellipse(Math.cos(a)*9,Math.sin(a)*8.6,2,1.5,a,0,7);c.fill()}c.restore()}
 else if(sk==4){c.fillStyle='#16181c';rr(2.5,-4.6,4,9.2,1.4);c.fill();for(const sd of[-1,1]){c.fillStyle='#222';c.beginPath();c.roundRect?c.roundRect(5.5,sd*2.4-1.4,4.2,2.8,1):c.rect(5.5,sd*2.4-1.4,4.2,2.8);c.fill();c.fillStyle='rgba(80,255,120,.95)';c.beginPath();c.arc(9.6,sd*2.4,1.15,0,7);c.fill();c.fillStyle='rgba(80,255,120,.25)';c.beginPath();c.arc(9.8,sd*2.4,2.4,0,7);c.fill()}}
 else if(sk==5){c.fillStyle='#c8ccd2';for(let i=0;i<6;i++){const x=-5.5+i*1.9;c.beginPath();c.moveTo(x-.9,-.9);c.lineTo(x+.9,0);c.lineTo(x-.9,.9);c.closePath();c.fill()}c.fillStyle='#7a1414';rr(-7.8,-1.6,3,3.2,1);c.fill();c.strokeStyle='#300';c.lineWidth=.5;c.beginPath();c.moveTo(-7.5,1.4);c.lineTo(-9.5,3.6);c.moveTo(-7.5,-1.4);c.lineTo(-9.5,-3.4);c.stroke()}
 else if(sk==6){c.fillStyle='#2a2e24';rr(4,-3.2,4.5,6.4,2);c.fill();for(const sd of[-1,1]){c.fillStyle=zLg(c,5,sd*4,9,sd*6,['#5a6050','#2a2e24']);c.beginPath();c.arc(6.6,sd*4.8,2.2,0,7);c.fill();c.strokeStyle='#111';c.lineWidth=.4;c.stroke();c.fillStyle='#c0ff40';c.beginPath();c.arc(6.6,sd*4.8,.7,0,7);c.fill()}c.fillStyle='rgba(200,255,100,.5)';c.fillRect(7.2,-1.6,1,3.2)}
 else if(sk==7){c.fillStyle=zLg(c,-8,0,4,0,['#600a12','#c01828','#e83040']);c.beginPath();c.moveTo(-8.5,0);c.quadraticCurveTo(-3,-1.8,3.5,-.9);c.lineTo(3.5,.9);c.quadraticCurveTo(-3,1.8,-8.5,0);c.fill();c.fillStyle='#e8c040';c.beginPath();c.arc(4.2,0,1.2,0,7);c.fill();c.strokeStyle='rgba(255,240,180,.7)';c.lineWidth=.4;c.beginPath();c.arc(0,0,7.4,-2.4,2.4);c.stroke()}}
const SKQ=[];let SKR=0;function skFill(){if(SKR||!SKQ.length)return;SKR=1;const st=()=>{const t0=performance.now();while(SKQ.length&&performance.now()-t0<12){const i=SKQ.shift();let u='';try{u=skThumb(i)}catch(e){}document.querySelectorAll("img[data-sq='"+i+"']").forEach(im=>{im.src=u;im.style.opacity=1})}if(SKQ.length)requestAnimationFrame(st);else SKR=0};requestAnimationFrame(st)}
const SKT={};function skThumb(i){const ch=0,k=ch+'|'+i;if(SKT[k])return SKT[k];const E=pBuild(ch,i),c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.translate(48,52);x.rotate(-Math.PI/2);x.drawImage(E.b,-78,-78,156,156);x.drawImage(E.h,-39,-39,78,78);return SKT[k]=c.toDataURL()}

function pBuild(ci,sk,KK){sk=sk|0;const hq=SET.q>=2?1:0,key=ci+'|'+hq+'|'+sk+(KK?'|K'+KK:'');let e=PC.get(key);if(e)return e;const CH=pSkinI(pCH()[ci]||pCH()[0],sk),K=KK||(hq?4:3),mp=CGEAR[ci]!=null?CGEAR[ci]:0;
const mk=(sz,f)=>{const cv=document.createElement('canvas');cv.width=cv.height=Math.ceil(sz*K);const c=cv.getContext('2d');c.setTransform(K,0,0,K,sz*K/2,sz*K/2);c.lineCap='round';c.lineJoin='round';try{f(c)}catch(x){}return cv};
e={b:mk(48,c=>{if(CLOTH[sk]){try{oTorsoFull(c,sk,CH);if(sk>=15&&sk<=18)oTorsoC(c,sk,CH);else if(sk>=8)oTorsoX(c,sk,CH);oBack(c,sk,CH)}catch(x){}}else{pTorso(c,CH,mp,hq,!!NOPACK[sk]);if(sk)try{oTorso(c,sk,CH,hq);oBack(c,sk,CH)}catch(x){}}}),h:mk(24,c=>{if(HEADX[sk]){try{if(sk>=15&&sk<=18)oHeadC(c,sk,CH,ci);else if(sk>=8)oHeadX(c,sk,CH,ci);else oHeadFull(c,sk,CH,ci)}catch(x){}}else{pHead(c,CH,mp,hq);if(sk)try{oHead(c,sk,CH)}catch(x){}}})};try{rlPass(e.b,{ao:2.4,aoa:.55,sp:.5});rlPass(e.h,{ao:1.8,aoa:.5,sp:.75,lr:.42,lx:.44,ly:.44,k:e.h.width/24})}catch(x){}PC.set(key,e);return e}
function pTorso(c,CH,mp,hq,np){const R=zRng(mp*97+5),vD=mixc(CH.v,'#000',.5),vL=mixc(CH.v,'#fff',.16),v2D=mixc(CH.v2,'#000',.45),v2L=mixc(CH.v2,'#fff',.12),bD=mixc(CH.b,'#000',.5),bL=mixc(CH.b,'#fff',.15);
if(!np){
// backpack
c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.roundRect?c.roundRect(-18.5,-9.8,12,19.6,3.5):c.rect(-18.5,-9.8,12,19.6);c.fill();
c.fillStyle=zLg(c,-18,-9,-7,9,[bL,CH.b,bD]);c.beginPath();c.roundRect?c.roundRect(-18,-9.2,11,18.4,3.2):c.rect(-18,-9.2,11,18.4);c.fill();
c.fillStyle=bD;c.beginPath();c.roundRect?c.roundRect(-18,-8,4.5,16,2):c.rect(-18,-8,4.5,16);c.fill();
c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=.6;for(const y of[-4,4]){c.beginPath();c.moveTo(-16,y);c.lineTo(-8.5,y);c.stroke()}
c.fillStyle=mixc(CH.b,'#000',.25);c.beginPath();c.roundRect?c.roundRect(-13,-6.5,4.5,13,1.5):c.rect(-13,-6.5,4.5,13);c.fill();c.strokeStyle='rgba(0,0,0,.45)';c.stroke();
c.fillStyle='rgba(255,255,255,.1)';c.fillRect(-17.3,-8.4,9.6,1);
if(mp==1){c.fillStyle='#e8e8e8';c.fillRect(-16,-3.4,8,1.5);c.fillRect(-16,2,8,1.5)}
// rolled mat on top of pack
if(mp==0||mp==6){c.fillStyle=zLg(c,-20,0,-17,0,['#2a2e22','#4a5038','#2a2e22']);c.beginPath();c.roundRect?c.roundRect(-20.5,-10,3.4,20,1.6):c.rect(-20.5,-10,3.4,20);c.fill();c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=.5;c.beginPath();c.moveTo(-20.5,-6);c.lineTo(-17,-6);c.moveTo(-20.5,6);c.lineTo(-17,6);c.stroke()}
}
// shoulders / upper body
const path=()=>{c.beginPath();c.ellipse(-.8,0,7.6,13.6,0,0,7);c.moveTo(5.4,-10.6);c.ellipse(.4,-10.6,5,4.8,0,0,7);c.moveTo(5.4,10.6);c.ellipse(.4,10.6,5,4.8,0,0,7)};
c.save();c.translate(-.5,0);c.scale(1.05,1.04);path();c.fillStyle='rgba(6,6,6,.55)';c.fill();c.restore();
path();c.fillStyle=zRg(c,-2.5,-3.5,1,16,[vL,CH.v,vD]);c.fill();
c.save();path();c.clip();
// fabric texture
for(let i=0;i<(hq?80:35);i++){c.fillStyle=R()<.5?'rgba(0,0,0,.08)':'rgba(255,255,255,.05)';c.fillRect(-9+R()*16,(R()-.5)*30,.6+R()*.7,.6+R()*.7)}
if(mp==0){c.fillStyle='rgba(20,28,16,.28)';for(let i=0;i<9;i++){c.beginPath();c.ellipse(-8+R()*14,(R()-.5)*26,1.5+R()*2.5,1+R()*1.6,R()*3,0,7);c.fill()}}
// plate carrier
c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.roundRect?c.roundRect(-7.6,-9.4,14.2,18.8,3):c.rect(-7.6,-9.4,14.2,18.8);c.fill();
c.fillStyle=zLg(c,-7,-9,5,9,[v2L,CH.v2,v2D]);c.beginPath();c.roundRect?c.roundRect(-7.2,-9,13.4,18,2.6):c.rect(-7.2,-9,13.4,18);c.fill();
c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=.55;for(let y=-7;y<=7;y+=2.4){c.beginPath();c.moveTo(-6.6,y);c.lineTo(-1.5,y);c.stroke()}
// shoulder straps
c.fillStyle=v2D;for(const sd of[-1,1]){c.beginPath();c.roundRect?c.roundRect(-6,sd*8.6-1.6,10,3.2,1.2):c.rect(-6,sd*8.6-1.6,10,3.2);c.fill()}
if(mp==1){c.fillStyle='#ececec';c.fillRect(-7.2,-2.4,13.4,1.5);c.fillRect(-7.2,1.4,13.4,1.5);c.fillStyle='rgba(255,255,255,.4)';c.fillRect(-7.2,-2.4,13.4,.5)}
else if(mp==2){c.fillStyle=zLg(c,2,0,6,0,['#6a4a2a','#4a3018']);c.fillRect(1.6,-8.4,4.4,16.8);c.strokeStyle='#2a1a0a';c.lineWidth=.6;c.strokeRect(1.6,-8.4,4.4,16.8);c.fillStyle='#b0a070';c.fillRect(2.6,-1,2.4,2)}
else if(mp==4){c.fillStyle='#f2f6f8';for(const sd of[-1,1]){c.beginPath();c.moveTo(2.5,sd*2.6);c.lineTo(7,sd*6.4);c.lineTo(3.4,sd*8);c.closePath();c.fill()}c.fillStyle='#3a6a9a';c.fillRect(-3,4.5,3,2.2)}
else if(mp==5){c.fillStyle='#d8c060';c.beginPath();c.arc(3.4,-5,1.4,0,7);c.fill();c.fillStyle='#1a1a1a';c.fillRect(-1,4.2,3.2,4.2);c.fillStyle='#4a4a4a';c.fillRect(-.4,3,.6,1.5)}
else if(mp==6){c.fillStyle='#6a5a40';for(let i=0;i<18;i++){const an=-1.3+i*.15;c.beginPath();c.arc(1.8+Math.cos(an)*4.6,Math.sin(an)*5.4,1.1,0,7);c.fill()}}
// front mag pouches
if(mp!=2&&mp!=4){for(const y of[-6.6,-2,2.6]){c.fillStyle=zLg(c,2,y,6,y+4,['#4a5160','#262b35']);c.beginPath();c.roundRect?c.roundRect(2.4,y,3.8,4,.8):c.rect(2.4,y,3.8,4);c.fill();c.strokeStyle='#121418';c.lineWidth=.5;c.stroke();c.fillStyle='rgba(255,255,255,.18)';c.fillRect(2.8,y+.4,3,.5)}}
// radio + antenna
if(mp==0||mp==3){c.fillStyle='#1a1d20';c.fillRect(-6,-10.2,3.4,2.6);c.strokeStyle='#111';c.lineWidth=.6;c.beginPath();c.moveTo(-4.3,-10);c.lineTo(-10,-13);c.stroke()}
c.restore();
// collar
c.fillStyle=vD;c.beginPath();c.ellipse(1.8,0,4.2,5.4,0,0,7);c.fill();
c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=.5;path();c.stroke()}
function pHead(c,CH,mp,hq){const hD=mixc(CH.h,'#000',.5),hL=mixc(CH.h,'#fff',.3);
c.fillStyle=zRg(c,-1.2,.8,2,9.5,['rgba(0,0,0,.45)','rgba(0,0,0,.2)','rgba(0,0,0,0)']);c.beginPath();c.arc(-1,.8,9.5,0,7);c.fill();
c.fillStyle='rgba(8,8,8,.75)';c.beginPath();c.ellipse(0,0,8.6,8.1,0,0,7);c.fill();
if(mp==1){// hard hat with brim
c.fillStyle=hD;c.beginPath();c.ellipse(.6,0,9.4,8.8,0,0,7);c.fill();c.fillStyle=zRg(c,-1.5,-2.5,1,9,[hL,CH.h,hD]);c.beginPath();c.ellipse(-.2,0,7.6,7.2,0,0,7);c.fill();c.fillStyle='rgba(0,0,0,.2)';c.fillRect(-7,-1,14,2);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(-6.4,-.9,12.8,.6);c.fillStyle='rgba(255,255,255,.3)';c.beginPath();c.ellipse(-2.4,-3,3,1.6,-.4,0,7);c.fill();return}
c.fillStyle=zRg(c,-1.6,-2.6,1,9.4,[hL,CH.h,hD]);c.beginPath();c.ellipse(0,0,8.2,7.8,0,0,7);c.fill();
c.strokeStyle=mixc(CH.h,'#000',.7);c.lineWidth=.6;c.stroke();
if(mp==0){c.save();c.beginPath();c.ellipse(0,0,8.2,7.8,0,0,7);c.clip();c.strokeStyle='rgba(30,38,22,.5)';c.lineWidth=.7;for(let x=-9;x<9;x+=1.6){c.beginPath();c.moveTo(x,-9);c.lineTo(x+3,9);c.stroke()}c.restore();c.fillStyle='#22261e';c.fillRect(4.2,-1.5,3.6,3);c.strokeStyle='#0f120d';c.lineWidth=.5;c.strokeRect(4.2,-1.5,3.6,3)}
if(mp==2){c.fillStyle='#16161a';for(const sd of[-1,1]){c.beginPath();c.roundRect?c.roundRect(-3.6,sd*8.4-1.6,5.2,3.2,1.2):c.rect(-3.6,sd*8.4-1.6,5.2,3.2);c.fill()}c.strokeStyle='#111';c.lineWidth=1.2;c.beginPath();c.arc(0,0,7.4,-1.6,1.6,true);c.stroke()}
if(mp==4){c.fillStyle=mixc(CH.h,'#000',.15);c.beginPath();c.ellipse(-2.5,0,5.6,7.6,0,0,7);c.fill()}
if(mp==6){c.fillStyle='#4a3c28';c.beginPath();c.ellipse(.6,0,10,9.4,0,0,7);c.fill();c.fillStyle=zRg(c,-1.5,-2.5,1,8,['#7a6a4a','#5a4a30','#3a2e1e']);c.beginPath();c.ellipse(-.4,0,6.6,6.2,0,0,7);c.fill();c.strokeStyle='#2a2014';c.lineWidth=.8;c.beginPath();c.ellipse(-.4,0,6.6,6.2,0,0,7);c.stroke()}
// side straps & highlight
c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=.8;c.beginPath();c.arc(0,0,7.2,1.25,1.75);c.stroke();c.beginPath();c.arc(0,0,7.2,-1.75,-1.25);c.stroke();
c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.ellipse(-2.6,-3,3.4,1.6,-.5,0,7);c.fill();
// goggles / visor
c.fillStyle='#0b0e10';c.beginPath();c.roundRect?c.roundRect(4.4,-5.8,4.6,11.6,2):c.rect(4.4,-5.8,4.6,11.6);c.fill();
c.fillStyle=zLg(c,5,-5,8.5,5,[mp==2?'#4a1a10':'#5f93b0',CH.vis,'#06090b']);c.beginPath();c.roundRect?c.roundRect(5.1,-5,3.3,10,1.5):c.rect(5.1,-5,3.3,10);c.fill();
c.fillStyle=mp==2?'rgba(255,70,40,.8)':'rgba(170,225,255,.7)';c.fillRect(5.7,-3.6,.8,mp==2?7.2:3.6);c.fillStyle='rgba(255,255,255,.3)';c.fillRect(5.4,-4.4,.6,2.2)}
function pIK(sx,sy,hx,hy,U,F,out){let dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy);const m=U+F-.05;if(d>m){hx=sx+dx/d*m;hy=sy+dy/d*m;d=m}d=Math.max(d,.1);const a=Math.acos(Math.max(-1,Math.min(1,(U*U+d*d-F*F)/(2*U*d)))),b=Math.atan2(dy,dx)+a*out;return[sx+Math.cos(b)*U,sy+Math.sin(b)*U,hx,hy]}
function knP(p){const mu=S.tm-(p.mlv==null?-9:p.mlv);if(mu<0||mu>=.4)return null;const u=mu/.4,a=Math.min(1,u/.6),e=a<.5?2*a*a:1-Math.pow(-2*a+2,2)/2,th=-1.7+3.2*e,kk=Math.sin(Math.PI*Math.min(1,u/.75)),R=13+9*Math.sin(Math.PI*a),r=Math.max(0,(u-.62)/.38);return[Math.cos(th)*R+4,Math.sin(th)*R,th,kk,u,r]}
function knDraw(K){const[x,y,th,kk,u]=K;g.save();g.translate(x,y);
 if(u<.55){for(let j=5;j>=1;j--){g.save();g.rotate(th-j*.17);g.globalAlpha=(.32-.06*j)*(1-u);g.fillStyle='#e8f0ff';g.beginPath();g.moveTo(2,-1.3);g.lineTo(15,-.3);g.lineTo(2,1.3);g.closePath();g.fill();g.restore()}g.globalAlpha=1}
 g.rotate(th);g.fillStyle='#1b1b1d';g.beginPath();g.roundRect?g.roundRect(-6.5,-1.7,7.5,3.4,1.2):g.rect(-6.5,-1.7,7.5,3.4);g.fill();g.fillStyle='#3a3a3e';for(let i=0;i<3;i++)g.fillRect(-5.6+i*2,-1.7,.6,3.4);g.fillStyle='#8d9196';g.fillRect(1,-2.8,1.5,5.6);
 const bl=g.createLinearGradient(0,-1.6,0,1.6);bl.addColorStop(0,'#f4f7fa');bl.addColorStop(.5,'#b8bec6');bl.addColorStop(1,'#6e747c');g.fillStyle=bl;g.beginPath();g.moveTo(2.5,-1.6);g.lineTo(12.5,-1.1);g.quadraticCurveTo(15.5,-.4,16.2,.5);g.lineTo(2.5,1.5);g.closePath();g.fill();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=.5;g.beginPath();g.moveTo(3,1.3);g.lineTo(15.8,.5);g.stroke();g.restore()}
const GRR={pistol:-2,smg:-9.5,shot:-14,rifle:-14,lmg:-14,rev:-2,snp:-16,plas:-2,flame:-8,xbow:-13,pdw:-9,dmr:-15,carb:-14,auto:-14,sawn:-6,mg:-7.5,deagle:-2,mini:-6,rail:-17,arc:-9,thump:-11,bpup:-12,burst:-13.5,hornet:-9.5,slug:-16.5,brawl:-6,pulse:-15,rocket:-1,widow:-16,twin:-1.5,tempest:-6,nail:-1,judge:-2,ghost:-6,tesla:-9,mauler:-2,ripper:-14,nova:-9,falcon:-2,sheriff:-2,razor:-9,sentinel:-16.5,breacher:-12.5,bastion:-15.5,eagle:-17.5,photon:-14,ion:-18,juggernaut:-6,volt:-13,ww0:-16,ww1:-9,ww2:-9,ww3:-16,ww4:-15,ww5:-9,ww6:-9};
function drawP2(){const p=S.p,KN=knP(p),G=p.gs||p,me=!!p.perk,chs=me?myChar():(p.chx==null?-1:p.chx),mp=chs>=0?chs:(S.mp||0),ski=me?effSk():(p.skx|0),CH=pSkinI(pCH()[mp]||pCH()[0],ski),w=p.w[p.cur],k=w.k,L=GL[k][0],low=SET.q<1,t=S.tm,E=pBuild(mp,ski);
// gait from actual movement
const dtt=Math.max(0,Math.min(.1,t-(G._gt==null?t:G._gt)));G._gt=t;let mx=0,my=0;if(G._gx!=null){mx=p.x-G._gx;my=p.y-G._gy;if(Math.hypot(mx,my)>40){mx=my=0}}G._gx=p.x;G._gy=p.y;const mv=Math.hypot(mx,my);
if(dtt>0){const sp=mv/dtt;G._gs=(G._gs||0)+(sp-(G._gs||0))*Math.min(1,dtt*9);if(mv>.01){G._mdx=(G._mdx||0)+(mx/mv-(G._mdx||0))*Math.min(1,dtt*10);G._mdy=(G._mdy||0)+(my/mv-(G._mdy||0))*Math.min(1,dtt*10)}
G._kk=Math.max(S.fl>0?1:0,(G._kk||0)-dtt*14);G._rl=(G._rl||0)+((p.rt>0?1:0)-(G._rl||0))*Math.min(1,dtt*10)}
const amp=Math.min(1.25,(G._gs||0)/190);G._gw=(G._gw||0)+mv*.058;const gw=G._gw,sw=Math.sin(gw),rel=Math.atan2(G._mdy||0,G._mdx||1)-S.ang,rc=Math.cos(rel),rs=Math.sin(rel);
const kick=-3.4*(G._kk||0),rl=G._rl||0,rlw=Math.sin(t*9)*rl,shG=['pistol','rev','plas'].includes(k)||L<22,bkG=shG?0:Math.min(9,L*.2),rr0=GRR[k]!=null?GRR[k]:-L*.4,GX=Math.max(Math.max(10-bkG,-6-rr0)+kick-rl*3,-8.5-rr0),GY=3+rl*(2.4+rlw*.9),fx=shG?7:L*.5,twist=.07*amp*sw;
g.save();g.translate(p.x,p.y);
if(SKAU[ski]&&!low){const pu=.5+.5*Math.sin(t*2.4),au=SKAU[ski];g.fillStyle=gRad(0,0,0,30,['rgba('+au+','+(.22+.12*pu)+')','rgba('+au+',.06)','rgba('+au+',0)']);g.beginPath();g.arc(0,0,30,0,7);g.fill();for(let i=0;i<3;i++){const a=t*1.5+i*2.09,rr=20+3*Math.sin(t*3+i);g.fillStyle='rgba('+au+',.8)';g.fillRect(Math.cos(a)*rr-.8,Math.sin(a)*rr-.8,1.6,1.6)}}
if(low){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(2,3,18,14,0,0,7);g.fill()}else g.drawImage(zShadow(),2-21,3-18,42,36);
g.rotate(S.ang);if(KN)g.translate(KN[3]*3.5,0);{const hu=p.hurt==null?9:p.hurt;if(hu<.22&&p.hp>0){const f=1-hu/.22;g.translate(-2.6*f*f,0);g.rotate(.07*f*Math.sin(hu*60))}}g.lineCap='round';g.lineJoin='round';
// legs: step along the real movement direction (forward, back or strafing)
for(const sd of[-1,1]){const ph=gw+(sd>0?Math.PI:0),st=Math.sin(ph)*8*amp,lift=Math.max(0,Math.cos(ph))*amp,hx=-1.5,hy=sd*5.4,fx2=hx+rc*st+1.2,fy2=hy+rs*st*.8+sd*.4*lift;
if(!low){g.strokeStyle='rgba(6,6,6,.8)';g.lineWidth=6.8;g.beginPath();g.moveTo(hx,hy);g.lineTo(fx2,fy2);g.stroke()}g.strokeStyle=CH.pt;g.lineWidth=5.6;g.beginPath();g.moveTo(hx,hy);g.lineTo(fx2,fy2);g.stroke();
g.save();g.translate(fx2+2,fy2);g.rotate(Math.max(-.5,Math.min(.5,rs*.5*amp))+sd*.08);const sc=1+.1*lift;g.scale(sc,sc);g.fillStyle='#151617';g.beginPath();g.ellipse(0,0,5,2.9,0,0,7);g.fill();if(!low){g.fillStyle='#2a2b2d';g.beginPath();g.ellipse(.6,-.2,3.6,2,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.ellipse(1.2,-.9,2.4,.7,0,0,7);g.fill()}g.restore()}
// torso (cached) with gait twist
g.save();g.rotate(twist);g.translate(-kick*.15,0);g.drawImage(E.b,-24,-24,48,48);g.restore();
// arms: two-bone IK so hands actually hold the gun
const gox=KN?-5*KN[3]:0,goy=KN?4*KN[3]:0,h1x=GX+(shG?5:Math.max(5,L*.18))+gox,h1y=GY+1+goy,h2x=KN?KN[0]*(1-KN[5])+(GX+fx)*KN[5]:GX+fx,h2y=KN?KN[1]*(1-KN[5])+(GY-1)*KN[5]:GY-1,sh1=[.6+Math.cos(twist)*.0,10.6+twist*4],sh2=[2.4,-9.2+twist*4],RLH=rl>.3&&!KN,U2=8.8,F2=10.2,m2=U2+F2-.4;const TU=(p.gtt!=null&&!KN)?(S.tm-p.gtt)/.42:9,TH=TU>=0&&TU<1;let t2x=RLH?GX+L*.36+rlw*1.5:h2x,t2y=RLH?GY+4.5+Math.abs(rlw)*2:h2y;if(TH){const b=Math.min(1,TU/.5),eb=1-Math.pow(1-b,3),r=TU>.5?(TU-.5)/.5:0,x=-6+23*eb,y=-13+7*eb;t2x=x+(h2x-x)*r*r*(3-2*r);t2y=y+(h2y-y)*r*r*(3-2*r)}if(!KN&&!RLH&&!TH){const d2y=t2y-sh2[1];if(Math.hypot(t2x-sh2[0],d2y)>m2&&Math.abs(d2y)<m2)t2x=Math.max(h1x+3.5,sh2[0]+Math.sqrt(m2*m2-d2y*d2y))}
const A1=pIK(sh1[0],sh1[1],h1x,h1y,7.6,8,1),A2=pIK(sh2[0],sh2[1],t2x,t2y,U2,F2,-1),aD=mixc(CH.arm,'#000',.45),aL=mixc(CH.arm,'#fff',.14);
const seg=(x0,y0,x1,y1,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()};
for(const[S0,A]of[[sh1,A1],[sh2,A2]]){if(!low){seg(S0[0],S0[1],A[0],A[1],6.8,'rgba(6,6,6,.75)');seg(A[0],A[1],A[2],A[3],6,'rgba(6,6,6,.75)')}seg(S0[0],S0[1],A[0],A[1],5.4,CH.arm);seg(A[0],A[1],A[2],A[3],4.7,CH.arm);
g.fillStyle=aD;g.beginPath();g.arc(A[0],A[1],2.6,0,7);g.fill();if(!low){g.globalAlpha=.25;seg(S0[0]-.6,S0[1]-.6,A[0]-.6,A[1]-.6,1,aL);seg(A[0]-.5,A[1]-.6,A[2]-.5,A[3]-.6,.9,aL);g.globalAlpha=1}}
// gun (tilts while reloading)
g.save();g.translate(GX+gox,GY+goy);if(KN)g.rotate(.45*KN[3]);if(rl>0)g.rotate(.32*rl);{const cmv=me?gunCm(k):(p.cmx|0);if(cmv==11&&!w.up){const e=gTopBuild(k,0,11);try{g.drawImage(dmLive(e,S.tm),e.x,e.y,e.w,e.h)}catch(x){g.drawImage(e.c,e.x,e.y,e.w,e.h)}}else gunTop(k,w.up,cmv);if(cmv==11&&!w.up)try{dmFx2(g,GL[k][0],S.tm,1)}catch(e){}if(cmv==10&&!w.up)try{plFx(g,GL[k][0],S.tm,1)}catch(e){}}g.restore();
// gloves on the grip and the support hand (support hand pulls the mag while reloading)
if(KN&&KN[5]<.8)try{g.save();g.globalAlpha=1-KN[5]*1.2;knDraw([h2x,h2y,KN[2],KN[3],KN[4]]);g.restore()}catch(e){}const gp=[[A1[2],A1[3]],[A2[2],A2[3]]];if(TH&&TU<.14){g.save();g.translate(A2[2]+1.5,A2[3]);g.fillStyle='#4a5a2c';g.beginPath();g.ellipse(0,0,3.6,3.1,0,0,7);g.fill();g.fillStyle='#22280f';g.fillRect(2.6,-1.1,1.6,2.2);g.fillStyle='#9a9a9e';g.fillRect(3,-2,.9,1.8);g.restore()}
for(const[x,y]of gp){g.fillStyle=low?CH.gl:gRad(x-.6,y-.9,0,4,[mixc(CH.gl,'#fff',.22),CH.gl,mixc(CH.gl,'#000',.5)]);g.beginPath();g.ellipse(x,y,3.4,3.1,0,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=.6;g.stroke();if(!low){g.fillStyle='rgba(255,255,255,.2)';for(let i=-1;i<=1;i++){g.beginPath();g.arc(x+1.8,y+i*1.2,.5,0,7);g.fill()}}}
// head: turns slightly toward the aim and bobs with the steps
g.save();g.translate(.8+.4*amp*Math.cos(gw*2)-kick*.1,.5*amp*sw);g.rotate(-twist*.6);g.drawImage(E.h,-12,-12,24,24);g.restore();
if(S.fl>0){const tx=GX+L+.5,up=w.up,en=['plas','rail','arc','pulse','tesla','nova','photon','ion','volt'].includes(k),c=up?PP[w.k].c1:en?'#4cf':'#ffb040',c2=up?PP[w.k].c2:en?'#dff':'#fff2c0',big=['shot','sawn','auto','slug','brawl','lmg','mini','ripper','tempest','widow','snp','deagle','judge','mauler','rocket','thump'].includes(k),sz=(big?1.15:.85)*(up?1.12:1),rot=(Math.random()-.5)*.5,len=(8+Math.random()*5)*sz;
g.save();g.translate(tx,GY);g.globalCompositeOperation='lighter';g.fillStyle=gRad(2,0,0,11*sz,[c2,c,'rgba(0,0,0,0)']);g.globalAlpha=.42;g.fillRect(-11*sz,-11*sz,24*sz,22*sz);g.globalAlpha=.8;g.rotate(rot);
const pet=(an,l,wd)=>{g.save();g.rotate(an);g.fillStyle=gLin(0,0,l,0,[c2,c,'rgba(0,0,0,0)']);g.beginPath();g.moveTo(0,-wd);g.quadraticCurveTo(l*.45,-wd*1.3,l,0);g.quadraticCurveTo(l*.45,wd*1.3,0,wd);g.closePath();g.fill();g.restore()};
pet(0,len,1.9*sz);pet(.75,len*.4,1.1*sz);pet(-.75,len*.4,1.1*sz);if(up){pet(.35,len*.6,.9*sz);pet(-.35,len*.6,.9*sz)}
g.globalAlpha=.85;g.fillStyle='#fff';g.beginPath();g.arc(1,0,1.5*sz,0,7);g.fill();g.globalAlpha=1;g.restore()}
g.restore()}
const ZC=new Map();let ZSHD=null;
function zRng(s){s=(s>>>0)||1;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296}}
function zLg(c,x0,y0,x1,y1,st){const r=c.createLinearGradient(x0,y0,x1,y1);st.forEach((q,i)=>r.addColorStop(i/(st.length-1),q));return r}
function zRg(c,x,y,r0,r1,st){const r=c.createRadialGradient(x,y,r0,x,y,r1);st.forEach((q,i)=>r.addColorStop(i/(st.length-1),q));return r}
const ZSK=['#8d977f','#9aa18b','#7e8a74','#a59c88','#8b9086','#97a28f','#a8a08e','#7a8470'],ZHR=['#1b1512','#2b1f17','#3a2a1c','#4a3b2a','#5e4c38','#1c1c1e','#6e675c'],
ZCL={tee:['#4f5a68','#6a4a3c','#3d5a44','#7a6a50','#4a4f63','#7a3434','#5c5c5c','#2f3d52','#8a7f6a'],flannel:['#7a2a26','#2f4a6a','#3d5a36','#6a5a2a','#5a2a4a'],hoodie:['#3a3f46','#5a3a4a','#2d3a2d','#6a6a6a','#2a2a33','#6a3a24'],jacket:['#3a2c22','#2f3a4a','#4a4a3e','#1f1f22','#4a3a2a'],scrubs:['#3e7a86','#4a6aa0','#5a8a6a'],suit:['#2a2c30','#3a3530','#23262e']};
const ZPOOL={norm:24,run:12,crawl:6,bomb:6,spit:6,brute:6,armor:6,split:6,boss:2},ZPT=Object.keys(ZPOOL);
function zLook(q){const g0=SET.gore?1:0,hq=SET.q>=2?1:0;if(q.lk&&q.lk.t==q.t&&q.lk.bq===q.bk&&q.lk.g==g0&&q.lk.hq==hq&&q.lk.gd==(q.gd?1:0))return q.lk;
const zpN=ZPOOL[q.t]||6,zpI=q.id!=null?((q.id%zpN)+zpN)%zpN:null,sd=zpI!=null?Math.imul(zpI+1+(ZPT.indexOf(q.t)+1)*101,2654435761)>>>0:(Math.floor((q.ph||0)*99991)+7)>>>0,R=zRng(sd),pk=a=>a[R()*a.length|0];R();R();
let v=pk(['tee','tee','tee','flannel','hoodie','hoodie','jacket','tank','scrubs','suit']);
if(q.t=='armor')v='riot';else if(q.t=='bomb')v='bomb';else if(q.t=='brute')v='brute';else if(q.t=='spit')v='bloat';else if(q.t=='boss')v='boss';else if(q.t=='run'&&v=='suit')v='tee';
const L={t:q.t,bk:q.t=='boss'?q.bk|0:0,bq:q.bk,g:g0,hq,v,sk:(()=>{const k=pk(ZSK);return q.t=='split'?'#9a74b4':k})(),cl:pk(ZCL[v]||ZCL.tee),hr:pk(ZHR),pants:pk(['#2c2f36','#3a3328','#26303a','#3b3b38','#2a2622','#3a4250'])};
L.hs=v=='riot'?'helmet':(q.t=='boss'||q.t=='brute')?pk(['bald','bald','patchy']):pk(['bald','short','short','long','long','patchy','cap']);
L.sl=(v=='tank'||v=='brute'||v=='bloat'||v=='boss')?0:(v=='tee'||v=='scrubs'||v=='bomb')?.5:1;
if(v=='boss'){if(q.gd){L.sl=1;L.cl='#b08420'}else if((q.bk|0)==2){L.sl=1;L.cl='#2a1c40'}else if((q.bk|0)==1){L.sl=.5;L.cl='#6a2a22'}else if((q.bk|0)==3){L.sl=.5;L.cl='#3c5a1e'}else if((q.bk|0)==4){L.sl=1;L.cl='#16161f'}}
L.pose=(q.t=='boss'||q.t=='crawl'||q.t=='run')?'reach':pk(['reach','reach','reach','low','dangle']);
L.ds=R()<.5?-1:1;L.limp=(q.t=='run'||q.t=='crawl'||q.t=='boss')?0:(R()<.35?(R()<.5?-1:1):0);
L.miss=(g0&&q.t!='boss'&&q.t!='armor'&&R()<.08)?(R()<.5?-1:1):0;if(L.miss&&L.pose=='dangle'&&L.ds==L.miss)L.pose='reach';
L.ws=R()*6|0;L.cap=pk(['#7a2020','#20406a','#2e4a2e','#3a3a3a','#b0a080']);
L.pus=[];if(v=='bloat'){const r2=zRng(sd^77);for(let i=0;i<7;i++)L.pus.push([-5+r2()*8,(r2()-.5)*20,1.2+r2()*1.6])}
L.gd=q.gd?1:0;L.key=[L.t,L.bk,g0,hq,v,L.sk,L.cl,L.hr,L.hs,L.ws,L.miss,L.cap,L.gd].join('|');q.lk=L;return L}
function zSkin(L){return L.t=='boss'?(['#6e4a7e','#7e3a3a','#3a6e7e','#5a7a3a','#5a5a78'][L.bk%5]||'#6e4a7e'):L.v=='bloat'?'#8fa26a':L.sk}
function zBuild(L,s){let e=ZC.get(L.key);if(e)return e;
const K=Math.min(10,(SET.q>=2?4:3)*Math.max(1,s)),bc=document.createElement('canvas');bc.width=bc.height=Math.ceil(44*K);const c=bc.getContext('2d');c.setTransform(K,0,0,K,22*K,22*K);c.lineCap='round';c.lineJoin='round';
try{zBody(c,L)}catch(x){}
const hc=document.createElement('canvas');hc.width=hc.height=Math.ceil(24*K);const h=hc.getContext('2d');h.setTransform(K,0,0,K,12*K,12*K);h.lineCap='round';h.lineJoin='round';
try{zHead(h,L)}catch(x){}
try{rlPass(bc,{ao:2.6,aoa:.6,sp:.45,gr:.28,k:bc.width/44});rlPass(hc,{ao:1.6,aoa:.55,sp:.6,lr:.4,gr:.3,k:hc.width/24})}catch(x){}e={b:bc,h:hc};ZC.set(L.key,e);if(ZC.size>200)ZC.delete(ZC.keys().next().value);return e}
function bossBody(c,L){const R=zRng(L.bk*31+(L.gd?99:0)),sk=zSkin(L),gd=L.gd,bk=L.bk|0;
const plate=(x,y,rx,ry,col,rot)=>{c.save();c.translate(x,y);c.rotate(rot||0);c.fillStyle=zRg(c,-rx*.3,-ry*.3,0,Math.max(rx,ry)*1.2,[mixc(col,'#fff',.35),col,mixc(col,'#000',.55)]);c.beginPath();c.ellipse(0,0,rx,ry,0,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=.5;c.stroke();c.restore()};
if(gd){// Guardian: gold armour, glowing core, rune bands
for(const sd of[-1,1])plate(.4,sd*12.4,5.6,5.2,'#c89a2a');plate(-2,0,6.4,9.5,'#b08420');c.strokeStyle='#5a4010';c.lineWidth=.6;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(-8,i*3.4);c.lineTo(4,i*3.4);c.stroke()}
c.save();c.shadowColor='#5ff';c.shadowBlur=4;c.fillStyle=zRg(c,-1,0,0,3.2,['#fff','#7ff','#0aa']);c.beginPath();c.arc(-1,0,2.8,0,7);c.fill();c.restore();c.strokeStyle='rgba(120,255,255,.8)';c.lineWidth=.5;for(const sd of[-1,1]){c.beginPath();c.arc(.4,sd*12.4,3.4,0,7);c.stroke()}return}
if(bk==0){// Behemoth: stone-like armour plates, chains, huge shoulders
for(const sd of[-1,1]){plate(.6,sd*12.6,6,5.6,'#5a5260',sd*.2);c.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<3;i++){c.beginPath();c.arc(.6+(R()-.5)*5,sd*12.6+(R()-.5)*4,.8,0,7);c.fill()}}
for(let i=0;i<3;i++)plate(-4+i*.5,(i-1)*6.2,3.4,2.8,'#4a4450');c.strokeStyle='#8a8a90';c.lineWidth=.9;c.setLineDash([1.2,.8]);c.beginPath();c.moveTo(-7,-11);c.quadraticCurveTo(-1,0,-7,11);c.stroke();c.setLineDash([]);
c.strokeStyle='rgba(60,0,0,.55)';c.lineWidth=.6;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-6+R()*8,(R()-.5)*16);c.lineTo(-6+R()*8,(R()-.5)*16);c.stroke()}}
else if(bk==1){// Charger: armoured hump and shoulder pads, bone ridge
for(const sd of[-1,1])plate(1.6,sd*11,5.4,4.4,'#6a2a22',sd*.3);for(let i=0;i<6;i++){const x=-8+i*2.2;c.fillStyle='#d8ccb0';c.beginPath();c.moveTo(x,-1.6);c.lineTo(x-2.2,0);c.lineTo(x,1.6);c.closePath();c.fill()}
c.strokeStyle='rgba(30,0,0,.5)';c.lineWidth=.5;for(const sd of[-1,1]){c.beginPath();c.moveTo(-6,sd*4);c.quadraticCurveTo(-1,sd*8,3,sd*5);c.stroke()}}
else{// Summoner: hooded robe with glowing runes
c.fillStyle=zRg(c,-2,-2,1,15,['#3a2a5a','#241838','#120a1e']);c.beginPath();c.ellipse(-1.5,0,8,14.4,0,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=.5;c.stroke();
c.strokeStyle='#120a1e';c.lineWidth=1;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(-9,i*4);c.quadraticCurveTo(-4,i*4.4,3,i*3.6);c.stroke()}
c.save();c.shadowColor='#c8f';c.shadowBlur=3;c.strokeStyle='#d8a0ff';c.lineWidth=.5;for(let i=0;i<6;i++){const x=-7+R()*8,y=(R()-.5)*20;c.beginPath();c.moveTo(x,y-1.2);c.lineTo(x,y+1.2);c.moveTo(x,y);c.lineTo(x+1,y-.8);c.stroke()}c.restore()}}
function bossHead(c,L){const gd=L.gd,bk=L.bk|0;
if(gd){c.fillStyle='#d8aa30';for(let i=0;i<7;i++){const a=Math.PI/2+i/6*Math.PI;c.beginPath();c.moveTo(.3+Math.cos(a)*5.6,Math.sin(a)*5);c.lineTo(.3+Math.cos(a)*8.6,Math.sin(a)*7.8);c.lineTo(.3+Math.cos(a+.18)*5.6,Math.sin(a+.18)*5);c.closePath();c.fill()}c.strokeStyle='#8a6010';c.lineWidth=1.2;c.beginPath();c.ellipse(.3,0,5.8,5.1,0,0,7);c.stroke();return}
if(bk==0){c.fillStyle='rgba(30,20,30,.6)';c.beginPath();c.ellipse(4,0,2.6,5.4,0,0,7);c.fill();c.fillStyle='#4a4450';c.beginPath();c.ellipse(-1.5,0,4,5.2,0,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=.4;c.stroke()}
else if(bk==1){for(const sd of[-1,1]){c.fillStyle=zLg(c,0,sd*3,0,sd*12,['#e8dcc0','#a89878','#6a5a40']);c.beginPath();c.moveTo(3,sd*4);c.quadraticCurveTo(8,sd*9,12,sd*7);c.quadraticCurveTo(8,sd*7,4.5,sd*2.2);c.closePath();c.fill();c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=.4;c.stroke()}c.fillStyle=zLg(c,-2,0,7,0,['#7a3a2a','#5a2418']);c.beginPath();c.ellipse(1.6,0,5.4,4.6,0,0,7);c.fill()}
else{c.fillStyle=zRg(c,-1.5,-1.5,1,8,['#3a2a5a','#241838','#0e0818']);c.beginPath();c.ellipse(-.5,0,7.2,6.6,0,0,7);c.fill();c.fillStyle='#05030a';c.beginPath();c.ellipse(3.6,0,3.6,4.2,0,0,7);c.fill()}}
function zBody(c,L){const R=zRng(L.ws*977+L.key.length*31+13),hq=L.hq,sk=zSkin(L),skD=mixc(sk,'#000',.45),skL=mixc(sk,'#fff',.2),
big=L.v=='brute'||L.v=='boss',crawl=L.t=='crawl',W=big?14:12.8,
cl=L.v=='riot'?'#262b33':L.v=='bomb'?'#d0701c':(L.v=='brute'||L.v=='bloat'||L.v=='boss')?sk:L.cl,clD=mixc(cl,'#000',.5),clL=mixc(cl,'#fff',.16),blood=['#4a0606','#5e0a0a','#3a0404'];
const path=()=>{c.beginPath();if(crawl){c.ellipse(-4,0,11,9.5,0,0,7)}else c.ellipse(-.8,0,7,W,0,0,7);const dy=crawl?9.6:W-2.2;c.moveTo(5.2,-dy);c.ellipse(.4,-dy,4.8,4.6,0,0,7);c.moveTo(5.2,dy);c.ellipse(.4,dy,4.8,4.6,0,0,7)};
// boss bone spikes
if(L.v=='boss'&&!L.gd&&(L.bk|0)!=2&&(L.bk|0)!=4){for(let i=-2;i<=2;i++){c.fillStyle=zLg(c,-6,i*5,-17,i*5,['#d8d0bf','#a89f8c','#6e6656']);c.beginPath();c.moveTo(-5,i*5-2.6);c.lineTo(-17+Math.abs(i)*1.5,i*5.6);c.lineTo(-5,i*5+2.6);c.closePath();c.fill();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=.5;c.stroke()}}
// crawl: dragged torn lower body
if(crawl){c.fillStyle=L.pants;c.beginPath();c.ellipse(-13,0,4.5,7,0,0,7);c.fill();if(L.g){c.fillStyle='#4a0808';c.beginPath();c.ellipse(-16.5,0,3.4,6,0,0,7);c.fill();c.strokeStyle='#d8cfb8';c.lineWidth=1.6;c.beginPath();c.moveTo(-14,0);c.lineTo(-19,0);c.stroke();c.strokeStyle='#5a1414';c.lineWidth=1.2;for(let i=0;i<2;i++){c.beginPath();c.moveTo(-15,(i-.5)*3);c.quadraticCurveTo(-18,(i-.5)*4+1,-19.5,(i-.5)*4.5);c.stroke()}}else{c.fillStyle=mixc(L.pants,'#000',.4);c.beginPath();c.ellipse(-16.5,0,2.4,5.5,0,0,7);c.fill()}}
// dark rim
c.save();c.translate(-.6,0);c.scale(1.05,1.04);path();c.fillStyle='rgba(8,8,8,.45)';c.fill();c.restore();
// base fill
path();c.fillStyle=zRg(c,-2.5,-3,1,16,[clL,cl,clD]);c.fill();
c.save();path();c.clip();
// bare skin areas for tank top
if(L.v=='tank'){c.fillStyle=zRg(c,-2.5,-3,1,16,[skL,sk,skD]);c.fillRect(-20,-20,40,40);c.fillStyle=zRg(c,-2.5,-3,1,12,[clL,cl,clD]);c.beginPath();c.ellipse(-1.4,0,6.6,7.6,0,0,7);c.fill();c.strokeStyle=clD;c.lineWidth=2.2;for(const sd of[-1,1]){c.beginPath();c.moveTo(-4,sd*5);c.lineTo(4.5,sd*5.6);c.stroke()}}
// variant details
if(L.v=='flannel'){c.globalAlpha=.32;c.strokeStyle=clD;c.lineWidth=1.5;for(let x=-20;x<20;x+=3.4){c.beginPath();c.moveTo(x,-20);c.lineTo(x,20);c.stroke()}c.lineWidth=1.2;for(let y=-20;y<20;y+=3.4){c.beginPath();c.moveTo(-20,y);c.lineTo(20,y);c.stroke()}c.strokeStyle=clL;c.lineWidth=.5;c.globalAlpha=.25;for(let x=-18.3;x<20;x+=3.4){c.beginPath();c.moveTo(x,-20);c.lineTo(x,20);c.stroke()}c.globalAlpha=1}
if(L.v=='brute'){c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.4;c.beginPath();c.moveTo(-7,0);c.lineTo(3,0);c.stroke();c.fillStyle='rgba(0,0,0,.16)';for(const sd of[-1,1]){c.beginPath();c.ellipse(-2,sd*5.5,4.4,3.2,0,0,7);c.fill()}c.strokeStyle='rgba(255,255,255,.1)';c.lineWidth=1;for(const sd of[-1,1]){c.beginPath();c.arc(.4,sd*11.8,3.4,-1.2,1.2);c.stroke()}c.strokeStyle='#3a2418';c.lineWidth=2.4;c.beginPath();c.moveTo(-6,-12);c.lineTo(5,9);c.stroke();c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=.5;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-5+i*2,4+i*1.2);c.lineTo(-4+i*2,2.6+i*1.2);c.stroke()}}
if(L.v=='bloat'){c.strokeStyle='rgba(40,70,20,.45)';c.lineWidth=.6;for(let i=0;i<6;i++){let x=-6+R()*10,y=(R()-.5)*20;c.beginPath();c.moveTo(x,y);for(let k=0;k<3;k++){x+=(R()-.5)*5;y+=(R()-.5)*5;c.lineTo(x,y)}c.stroke()}for(const[x,y,r]of L.pus){c.fillStyle=zRg(c,x-r*.3,y-r*.3,0,r,['#f4ffb0','#b8e050','#6a9a20']);c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle='rgba(40,60,10,.6)';c.lineWidth=.4;c.stroke()}}
if(L.v=='riot'){for(const sd of[-1,1]){c.fillStyle=zLg(c,-3,sd*8,4,sd*14,['#5a636e','#363c44','#1c2026']);c.beginPath();c.ellipse(.4,sd*(W-2.2),5,4.8,0,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=.6;c.beginPath();c.arc(.4,sd*(W-2.2),3.6,-2.4,-.6);c.stroke()}c.fillStyle=zLg(c,-7,0,3,0,['#3a414a','#2a3038','#1c2026']);c.beginPath();c.roundRect?c.roundRect(-7,-7.5,9,15,2):c.rect(-7,-7.5,9,15);c.fill();c.strokeStyle='#111';c.lineWidth=.6;c.stroke();c.fillStyle='#c9b23a';c.fillRect(-5.5,-6.5,1.3,13);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(-6.5,-7,7.5,1.5)}
if(L.v=='bomb'){c.fillStyle='rgba(230,230,220,.75)';c.fillRect(-6,-20,1.6,40);c.fillRect(2,-20,1.6,40);c.fillStyle='#2a2a2a';c.fillRect(-8,-7.5,7,15);for(let i=-1;i<=1;i++){c.fillStyle=zLg(c,-7.5,0,-1.5,0,['#6a1a1a','#c03030','#6a1a1a']);c.fillRect(-7.5,i*4.8-1.8,6,3.6);c.fillStyle='#b8a878';c.fillRect(-5.2,i*4.8-1.9,1.2,3.8)}c.strokeStyle='#2a6ad0';c.lineWidth=.6;c.beginPath();c.moveTo(-1.5,-4);c.quadraticCurveTo(2,-2,1,1);c.stroke();c.strokeStyle='#d03a2a';c.beginPath();c.moveTo(-1.5,4);c.quadraticCurveTo(2,3,1,1);c.stroke();c.fillStyle='#222';c.fillRect(-.2,-.2,2.4,2.4)}
if(L.v=='hoodie'){c.fillStyle=clD;c.beginPath();c.ellipse(-3.6,0,4.4,6.6,0,0,7);c.fill();c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(-3.2,0,3,4.8,0,0,7);c.fill();c.strokeStyle=clL;c.lineWidth=.7;for(const sd of[-1,1]){c.beginPath();c.moveTo(4.8,sd*2);c.lineTo(6.8,sd*2.4);c.stroke()}}
if(L.v=='jacket'){c.fillStyle=clD;for(const sd of[-1,1]){c.beginPath();c.moveTo(.5,sd*2.5);c.lineTo(6.5,sd*4.5);c.lineTo(3.8,sd*5.8);c.closePath();c.fill()}c.fillStyle='rgba(255,255,255,.07)';c.beginPath();c.ellipse(-3,-4,2.4,6,.3,0,7);c.fill()}
if(L.v=='suit'){c.fillStyle='#ddd8cc';for(const sd of[-1,1]){c.beginPath();c.moveTo(3,sd*1.2);c.lineTo(6.6,sd*3.2);c.lineTo(5,sd*3.8);c.closePath();c.fill()}c.fillStyle='#5a1a1a';c.fillRect(5,-.7,2,1.4)}
if(L.v=='scrubs'){c.strokeStyle=clD;c.lineWidth=.9;c.beginPath();c.moveTo(6.6,-3.6);c.lineTo(4,0);c.lineTo(6.6,3.6);c.stroke()}
if(L.v=='tee'||L.v=='bomb'||L.v=='scrubs'||L.v=='flannel'){c.strokeStyle=clD;c.lineWidth=.8;for(const sd of[-1,1]){c.beginPath();c.arc(.6,sd*(W-2.2),4.2,sd>0?-2.2:.9,sd>0?-.9:2.2);c.stroke()}}
// neck
c.fillStyle=skD;c.beginPath();c.ellipse(2.6,0,3.4,4.2,0,0,7);c.fill();c.fillStyle=sk;c.beginPath();c.ellipse(2.8,0,2.6,3.4,0,0,7);c.fill();
// fabric texture / grime
c.globalAlpha=1;for(let i=0;i<(hq?70:30);i++){c.fillStyle=R()<.5?'rgba(0,0,0,.09)':'rgba(255,255,255,.05)';c.fillRect(-12+R()*20,(R()-.5)*30,.6+R()*.8,.6+R()*.8)}
c.fillStyle='rgba(30,20,10,.16)';for(let i=0;i<3;i++){c.beginPath();c.ellipse(-6+R()*10,(R()-.5)*20,2+R()*3,1.5+R()*2.5,R()*3,0,7);c.fill()}
// tears showing skin
if(!(L.v=='brute'||L.v=='bloat'||L.v=='boss')){for(let i=0;i<1+(R()*2|0);i++){const x=-6+R()*9,y=(R()-.5)*18,r=1+R()*1.3;c.fillStyle=mixc(sk,'#000',.25);c.beginPath();for(let k=0;k<8;k++){const an=k/8*6.283,rr=r*(.6+R()*.6);c.lineTo(x+Math.cos(an)*rr*1.3,y+Math.sin(an)*rr*.8)}c.closePath();c.fill();c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=.35;c.stroke()}}
// blood
if(L.g){for(let i=0;i<2+(R()*3|0);i++){const x=-5+R()*10,y=(R()-.5)*18,r=1.5+R()*3;c.fillStyle=zRg(c,x,y,0,r,['rgba(70,6,6,.85)','rgba(90,10,10,.55)','rgba(90,10,10,0)']);c.beginPath();c.arc(x,y,r,0,7);c.fill()}
if(R()<.55&&L.v!='riot'){const sd=R()<.5?-1:1,x=-1+R()*3,y=sd*(W-4);c.fillStyle='rgba(58,5,5,.9)';c.beginPath();c.ellipse(x,y,2.4,1.8,.4,0,7);c.fill();c.fillStyle='rgba(120,30,30,.8)';c.beginPath();c.ellipse(x+.3,y-.2,1.4,.9,.4,0,7);c.fill()}}
c.restore();
// missing arm stump
if(L.miss){const y=L.miss*(crawl?9.6:W-2.2);c.fillStyle=L.g?'#3a0505':clD;c.beginPath();c.ellipse(1,y+L.miss*1.2,2,1.7,0,0,7);c.fill();if(L.g){c.fillStyle='rgba(200,190,165,.8)';c.beginPath();c.arc(1.1,y+L.miss*1.4,.5,0,7);c.fill()}}
c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=.5;path();c.stroke();if(L.v=='boss')try{bossBody(c,L)}catch(e){}}
function zHead(c,L){const R=zRng(L.ws*131+L.key.length*7+5),sk=zSkin(L),skD=mixc(sk,'#000',.45),skL=mixc(sk,'#fff',.22),hr=L.hr,hrL=mixc(hr,'#fff',.18);
c.fillStyle=zRg(c,-1.5,.6,2,8.2,['rgba(0,0,0,.42)','rgba(0,0,0,.2)','rgba(0,0,0,0)']);c.beginPath();c.arc(-1.5,.6,8.2,0,7);c.fill();
for(const sd of[-1,1]){c.fillStyle=skD;c.beginPath();c.ellipse(.2,sd*5.6,1.7,2.2,0,0,7);c.fill();c.fillStyle=sk;c.beginPath();c.ellipse(.4,sd*5.5,1,1.4,0,0,7);c.fill()}
c.fillStyle='rgba(10,8,6,.8)';c.beginPath();c.ellipse(.3,0,7.1,6.2,0,0,7);c.fill();
c.fillStyle=zRg(c,-1.2,-1.6,.5,7.5,[skL,sk,skD]);c.beginPath();c.ellipse(.3,0,6.6,5.8,0,0,7);c.fill();
// face front: sockets, brow, nose
c.fillStyle='rgba(20,8,8,.75)';for(const sd of[-1,1]){c.beginPath();c.ellipse(5,sd*2.15,1.5,1.15,0,0,7);c.fill()}
c.strokeStyle=skD;c.lineWidth=.8;c.beginPath();c.arc(1.6,0,4.2,-.75,.75);c.stroke();
c.fillStyle=skD;c.beginPath();c.ellipse(6.6,0,1.1,1.25,0,0,7);c.fill();c.fillStyle=sk;c.beginPath();c.ellipse(6.4,-.2,.8,.9,0,0,7);c.fill();
c.save();c.beginPath();c.ellipse(.3,0,6.6,5.8,0,0,7);c.clip();
const hs=L.hs;
if(hs=='bald'||hs=='patchy'){c.fillStyle='rgba(90,40,70,.14)';for(let i=0;i<4;i++){c.beginPath();c.ellipse(-4+R()*6,(R()-.5)*8,.8+R()*1.6,.6+R()*1.2,R()*3,0,7);c.fill()}c.strokeStyle='rgba(60,20,50,.3)';c.lineWidth=.35;for(let i=0;i<3;i++){let x=-3+R()*4,y=(R()-.5)*6;c.beginPath();c.moveTo(x,y);for(let k=0;k<3;k++){x+=(R()-.5)*2.6;y+=(R()-.5)*2.6;c.lineTo(x,y)}c.stroke()}c.fillStyle='rgba(255,255,255,.14)';c.beginPath();c.ellipse(-1.4,-1.8,2.2,1.4,.4,0,7);c.fill()}
if(hs=='patchy'){c.strokeStyle=hr;c.globalAlpha=.85;c.lineWidth=2.4;c.beginPath();c.arc(.3,0,5.6,1.75,4.53);c.stroke();c.globalAlpha=.4;c.lineWidth=.35;c.strokeStyle='#000';for(let i=0;i<10;i++){const an=1.8+i*.27;c.beginPath();c.moveTo(.3+Math.cos(an)*4.6,Math.sin(an)*4.6);c.lineTo(.3+Math.cos(an)*6.4,Math.sin(an)*6.4);c.stroke()}c.globalAlpha=1}
if(hs=='short'||hs=='long'){c.fillStyle=hr;c.beginPath();c.ellipse(-1.2,0,5.6,6,0,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=.35;for(let i=0;i<(L.hq?22:12);i++){const y=(R()-.5)*10;c.beginPath();c.moveTo(3,y*.6);c.lineTo(-6,y);c.stroke()}c.strokeStyle=hrL;c.globalAlpha=.4;for(let i=0;i<8;i++){const y=(R()-.5)*8;c.beginPath();c.moveTo(2,y*.6);c.lineTo(-4,y);c.stroke()}c.globalAlpha=1}
if(hs=='cap'){c.fillStyle=zRg(c,-1.5,-1.5,.5,6.5,[mixc(L.cap,'#fff',.2),L.cap,mixc(L.cap,'#000',.5)]);c.beginPath();c.ellipse(-.3,0,6.1,5.9,0,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=.4;for(const a of[0,1.05,-1.05]){c.beginPath();c.moveTo(-.3,0);c.lineTo(-.3+Math.cos(Math.PI+a)*6,Math.sin(Math.PI+a)*5.8);c.stroke()}c.fillStyle=mixc(L.cap,'#000',.3);c.beginPath();c.arc(-.3,0,.7,0,7);c.fill()}
if(hs=='helmet'){c.fillStyle=zRg(c,-1.5,-2,.5,7,['#5a6470','#2e343c','#14181c']);c.beginPath();c.ellipse(.2,0,6.8,6.2,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.ellipse(-1.6,-2.2,2.6,1.2,.4,0,7);c.fill()}
if(L.g&&hs!='helmet'&&R()<.4){const x=-3.5+R()*2,y=(R()<.5?-1:1)*(1.5+R()*2.5);c.fillStyle='rgba(70,6,6,.55)';c.beginPath();c.ellipse(x,y,2,1.1,R()*3,0,7);c.fill();c.strokeStyle='rgba(60,4,4,.6)';c.lineWidth=.4;c.beginPath();c.moveTo(x-1.5,y);c.lineTo(x+1.5,y+.4);c.stroke()}
c.restore();
if(hs=='long'){c.strokeStyle=L.hr;c.globalAlpha=.75;c.lineWidth=.7;for(let i=0;i<14;i++){const y=(i-6.5)*.75;c.beginPath();c.moveTo(-3,y);c.quadraticCurveTo(-6,y*1.25+(R()-.5)*1.4,-7.5-R()*1.5,y*1.35+(R()-.5)*1.6);c.stroke()}c.globalAlpha=1}
if(hs=='cap'){c.fillStyle=mixc(L.cap,'#000',.35);c.beginPath();c.ellipse(6.2,0,2.6,4.8,0,-1.57,1.57);c.fill()}
if(hs=='helmet'){c.fillStyle='rgba(120,170,210,.5)';c.beginPath();c.ellipse(5.2,0,2,5,0,-1.4,1.4);c.fill();c.strokeStyle='#0c0e10';c.lineWidth=.7;c.beginPath();c.ellipse(.2,0,6.8,6.2,0,0,7);c.stroke()}if(L.v=='boss')try{bossHead(c,L)}catch(e){}}
function zShadow(){if(ZSHD)return ZSHD;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle=zRg(x,32,32,2,32,['rgba(0,0,0,.55)','rgba(0,0,0,.28)','rgba(0,0,0,0)']);x.fillRect(0,0,64,64);return ZSHD=c}
function zArm(q,L,sd,gw,amp,t,big,low){if(L.miss==sd)return;const sk=zSkin(L),skD=mixc(sk,'#000',.45),cl=L.v=='riot'?'#262b33':L.v=='bomb'?'#d0701c':L.cl,clD=mixc(cl,'#000',.5),crawl=L.t=='crawl';
const sx=.8,sy=sd*(crawl?9.6:(big?11.8:10.6));let U=7,F=6.9,a1=sd*.3,a2=-sd*.2;
const sway=.14*Math.sin(t*1.6+q.ph+sd*1.3)+.12*amp*Math.sin(gw+(sd>0?0:Math.PI));
let pose=L.pose;if(pose=='dangle'&&sd!=L.ds)pose='reach';
if(crawl){const p=gw*.9+(sd>0?0:Math.PI),r=Math.sin(p)*Math.min(1,amp+.15);U=7.6;F=7.6+r*3.4;a1=sd*(.6-r*.5);a2=-sd*(.15+r*.35)}
else if(pose=='low'){U=5.6;F=6;a1=sd*.55+sway;a2=sd*.05+sway}
else if(pose=='dangle'){U=3.4;F=3.8;a1=sd*1.65+sway*.4;a2=sd*2+sway*.5}
else{a1+=sway;a2+=sway*1.4}
const atk=q.cd>.6?Math.min(1,(q.cd-.6)/.4):0;if(atk&&pose!='dangle'){a1-=sd*.3*atk;a2-=sd*.45*atk*Math.sin(atk*3.14);U+=1.6*atk;F+=1.4*atk}
const ex=sx+Math.cos(a1)*U,ey=sy+Math.sin(a1)*U,hx=ex+Math.cos(a2)*F,hy=ey+Math.sin(a2)*F;
const ln=(x0,y0,x1,y1,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()};
if(!low){ln(sx,sy,ex,ey,5.8,'rgba(10,8,8,.85)');ln(ex,ey,hx,hy,5,'rgba(10,8,8,.85)')}
ln(sx,sy,ex,ey,4.5,sk);ln(ex,ey,hx,hy,3.7,sk);
if(L.sl>0){const f=L.sl>=1?1:.85,mx=sx+(ex-sx)*f,my=sy+(ey-sy)*f;ln(sx,sy,mx,my,5.4,clD);ln(sx,sy,mx,my,4.4,cl);if(L.sl>=1){const fx=ex+(hx-ex)*.72,fy=ey+(hy-ey)*.72;ln(ex,ey,fx,fy,4.9,clD);ln(ex,ey,fx,fy,3.9,cl);ln(fx-Math.cos(a2)*.3,fy-Math.sin(a2)*.3,fx,fy,4.6,clD)}}
if(!low){g.globalAlpha=.35;ln(sx+sd*.9,sy+sd*.9,ex+sd*.9,ey+sd*.9,1.3,skD);ln(ex+sd*.8,ey+sd*.8,hx+sd*.6,hy+sd*.6,1.1,skD);g.globalAlpha=.2;ln(sx-sd*.7,sy-sd*.7,ex-sd*.7,ey-sd*.7,1,'#fff');ln(ex-sd*.6,ey-sd*.6,hx-sd*.5,hy-sd*.5,.8,'#fff');g.globalAlpha=1}
// hand
const ca=Math.cos(a2),sa=Math.sin(a2);g.fillStyle=sk;g.beginPath();g.ellipse(hx+ca*.8,hy+sa*.8,2.5,2.1,a2,0,7);g.fill();if(!low){g.strokeStyle=skD;g.lineWidth=.6;g.stroke()}
const crl=.25+.2*Math.sin(t*2.3+q.ph+sd)+(atk?.4*atk:0);
g.strokeStyle=sk;g.lineWidth=1.05;g.beginPath();const tips=[];for(const f of[-1.4,-.47,.47,1.4]){const bx=hx+ca*2-sa*f*.95,by=hy+sa*2+ca*f*.95,fa=a2+f*.16-sd*crl*.4,fl=2.8-Math.abs(f)*.35,tx=bx+Math.cos(fa)*fl,ty=by+Math.sin(fa)*fl;g.moveTo(bx,by);g.lineTo(tx,ty);tips.push(tx,ty)}
{const ta=a2-sd*1.1,bx=hx+ca*.6-sa*sd*1.8,by=hy+sa*.6+ca*sd*1.8;g.moveTo(bx,by);g.lineTo(bx+Math.cos(ta)*2,by+Math.sin(ta)*2)}g.stroke();
if(!low){g.fillStyle='#2a1a12';for(let i=0;i<tips.length;i+=2){g.fillRect(tips[i]-.4,tips[i+1]-.4,.8,.8)}}}
function drawZ2(q){if(q.t=='boss')q.col=['#7a4a8a','#8a3a3a','#3a7a8a','#4a7a2a','#3a3a5a'][q.bk%5];const t=S.tm,L=zLook(q),s=q.t=='split'?1.2:q.t=='boss'?2.3:q.t=='brute'?1.4:q.t=='crawl'?.9:q.t=='armor'?1.15:1,E=zBuild(L,s),low=SET.q<1,big=L.v=='brute'||L.v=='boss';
// gait from real movement (smooth start/stop, no moonwalking against walls)
const dtt=Math.max(0,Math.min(.1,t-(q._gt==null?t:q._gt)));q._gt=t;let mv=0;if(q._gx!=null){mv=Math.hypot(q.x-q._gx,q.y-q._gy);if(mv>30)mv=0}q._gx=q.x;q._gy=q.y;
if(dtt>0){const sp=mv/dtt;q._gs=(q._gs||0)+(sp-(q._gs||0))*Math.min(1,dtt*7)}
const amp=Math.min(1.15,(q._gs||0)/(50*s));q._gw=(q._gw==null?q.ph||0:q._gw)+mv*(q.t=='run'?.16:.13)/s;
const gw=q._gw,sw=Math.sin(gw),idle=Math.sin(t*1.3+q.ph),sway=1.5*amp*sw+.35*idle,tw=.1*amp*sw+.03*Math.sin(t*.8+q.ph);
if(q._hp!=null&&q.hp<q._hp-.5){q._hf=1;const P=S.p,dx=q.x-P.x,dy=q.y-P.y,dl=Math.hypot(dx,dy)||1;q._hx=dx/dl;q._hy=dy/dl;q._hs=Math.random()<.5?-1:1;if(SET.gore&&S.fx.length<400){for(let i=0;i<3;i++){const an=Math.atan2(dy,dx)+(Math.random()-.5)*1.1,v=70+Math.random()*130;S.fx.push({x:q.x-q._hx*6,y:q.y-q._hy*6,vx:Math.cos(an)*v,vy:Math.sin(an)*v,t:.25+Math.random()*.2})}}}q._hp=q.hp;
const hf=q._hf||0;if(hf>0)q._hf=Math.max(0,hf-dtt*6);const kb=hf*hf*3.4*s;
g.save();g.translate(q.x+(q._hx||0)*kb,q.y+(q._hy||0)*kb);if(q.t=='split'){const pu=.5+.5*Math.sin(t*4+(q.ph||0));g.fillStyle='rgba(180,70,255,'+(.16+.14*pu)+')';g.beginPath();g.arc(0,0,23,0,7);g.fill();g.strokeStyle='rgba(210,140,255,'+(.35+.3*pu)+')';g.lineWidth=1.5;g.beginPath();g.arc(0,0,19+pu*3,0,7);g.stroke()}
if(low){g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(2,3,15*s,13*s,0,0,7);g.fill()}else g.drawImage(zShadow(),2-18*s,3-16*s,36*s,32*s);
g.rotate(q.a+hf*.16*(q._hs||1));{const ak=q.cd>.6?Math.min(1,(q.cd-.6)/.35):0;if(ak)g.translate(3.2*s*Math.sin(Math.PI*ak),0)}g.scale(s,s);g.lineCap='round';g.lineJoin='round';
// legs and shoes
if(q.t!='crawl'){for(const sd of[-1,1]){const p=gw+(sd>0?Math.PI:0),lf=L.limp==sd?.45:1,fx=amp*(8.6*Math.sin(p)*lf-2.4)-(L.limp==sd?1.8:0),lift=Math.max(0,Math.cos(p))*amp*lf,fy=sd*(6.1+.5*lift)+sway*.4;
if(!low){g.strokeStyle='rgba(8,8,8,.8)';g.lineWidth=6.4;g.beginPath();g.moveTo(-1.5,sd*5);g.lineTo(fx,fy);g.stroke()}g.strokeStyle=L.pants;g.lineWidth=5.2;g.beginPath();g.moveTo(-1.5,sd*5);g.lineTo(fx,fy);g.stroke();
g.save();g.translate(fx+1.8,fy);g.rotate(sd*.12+(L.limp==sd?sd*.5:0));const sc=1+.1*lift;g.scale(sc,sc);g.fillStyle='#1c1916';g.beginPath();g.ellipse(0,0,4.3,2.5,0,0,7);g.fill();if(!low){g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.ellipse(.8,-.8,2.4,.8,0,0,7);g.fill()}g.restore()}}
// torso (cached), arms
g.save();g.translate(0,sway);g.rotate(tw);g.drawImage(E.b,-22,-22,44,44);if(hf>.05){g.globalCompositeOperation='lighter';g.globalAlpha=hf*.45;g.drawImage(E.b,-22,-22,44,44);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
if(L.v=='bomb'&&(t*6|0)%2){g.fillStyle='#ff3a2a';g.beginPath();g.arc(1,1,1.1,0,7);g.fill();if(!low){g.fillStyle='rgba(255,60,40,.28)';g.beginPath();g.arc(1,1,5,0,7);g.fill()}}
if(L.v=='bloat'&&!low){g.globalCompositeOperation='lighter';for(const[x,y,r]of L.pus){g.fillStyle='rgba(170,255,70,'+(.12+.1*Math.sin(t*4+x*3))+')';g.beginPath();g.arc(x,y,r*1.9,0,7);g.fill()}g.globalCompositeOperation='source-over'}
zArm(q,L,-1,gw,amp,t,big,low);zArm(q,L,1,gw,amp,t,big,low);
{const dm=1-Math.max(0,q.hp)/(q.mh||1);if(dm>.15&&q.t!='boss'){g.fillStyle='rgba(110,8,8,'+Math.min(.5,dm*.65)+')';g.beginPath();g.ellipse(-1,0,7,12,0,0,7);g.fill()}}
g.restore();
if(q.t=='boss'&&(q.bk==2||q.bk==4||q.gd)){g.save();g.globalCompositeOperation='lighter';const oc=q.gd==2?'255,120,60':q.gd?'120,255,255':q.bk==4?'170,200,255':'200,140,255';for(let i=0;i<3;i++){const a=t*2.2+i*2.094,ox=Math.cos(a)*15,oy=Math.sin(a)*15;g.fillStyle='rgba('+oc+',.35)';g.beginPath();g.arc(ox,oy,4.2,0,7);g.fill();g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(ox,oy,1.4,0,7);g.fill()}g.restore()}
// head: hunched forward, bobs with the gait and lolls
const hx=(q.t=='run'?5.6:q.t=='crawl'?4.6:4.1)+(q.cd>.6?1.4:0)+.5*amp*Math.cos(gw),hy=sway*.55+.7*amp*Math.sin(gw+.8)+.45*idle;
g.save();g.translate(hx-hf*2.6,hy);g.rotate(.15*Math.sin(t*.9+q.ph*1.7)+tw-hf*.3*(q._hs||1));g.drawImage(E.h,-12,-12,24,24);if(S.ev&&q.t!='boss'&&q.t!='armor')zHat(.5*Math.sin(t*1.7+q.ph)+.6*sway/1.5,low);if(hf>.05){g.globalCompositeOperation='lighter';g.globalAlpha=hf*.4;g.drawImage(E.h,-12,-12,24,24);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
const ec=q.t=='run'?'255,190,60':q.t=='spit'?'160,255,80':q.t=='boss'?'255,60,60':'215,205,130',ea=.6+.3*Math.sin(t*3+q.ph);g.fillStyle='rgba('+ec+','+ea+')';g.beginPath();g.arc(5.3,-2.15,.85,0,7);g.arc(5.3,2.15,.85,0,7);g.fill();if(!low){g.fillStyle='rgba('+ec+',.13)';g.beginPath();g.arc(5.3,-2.15,2.8,0,7);g.arc(5.3,2.15,2.8,0,7);g.fill()}
if(q.t=='spit'){g.fillStyle='rgba(170,255,90,.5)';g.beginPath();g.ellipse(7.2,0,1.4+.4*Math.sin(t*5),1,0,0,7);g.fill()}
g.restore();
g.restore();if(q.t=='boss'){g.fillStyle='#400';g.fillRect(q.x-30,q.y-42,60,6);g.fillStyle='#e22';g.fillRect(q.x-30,q.y-42,60*Math.max(0,q.hp)/q.mh,6)}}
function zHat(fl,low){const sd=fl>=0?1:-1;g.save();g.translate(-1.6,0);g.scale(.88,.88);g.translate(1.6,0);
 g.fillStyle='#8e1116';g.beginPath();g.moveTo(-4.5,-4.2);g.quadraticCurveTo(-9.5,-2+fl*2,-11.2,3.2*sd+fl*2.2);g.quadraticCurveTo(-8,1.6*sd+fl,-4.5,4.2);g.closePath();g.fill();
 g.fillStyle='#b5161c';g.beginPath();g.ellipse(-1.6,0,5.4,5.9,0,0,7);g.fill();
 if(!low){g.fillStyle='rgba(255,120,110,.45)';g.beginPath();g.ellipse(-.4,-1.8,2.6,2.2,-.4,0,7);g.fill();g.fillStyle='rgba(60,0,0,.35)';g.beginPath();g.ellipse(-3.2,1.6,3,2.6,.3,0,7);g.fill()}
 g.strokeStyle='#ecebe6';g.lineWidth=2.4;g.beginPath();g.ellipse(-1.6,0,5.6,6.1,0,-1.35,1.35);g.stroke();if(!low){g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=.8;g.beginPath();g.ellipse(-1.2,0,5.9,6.4,0,-1.1,.6);g.stroke()}
 const px=-11.2,py=3.2*sd+fl*2.2;g.fillStyle='#e8e8e2';g.beginPath();g.arc(px,py,2.4,0,7);g.fill();if(!low){g.fillStyle='#fff';g.beginPath();g.arc(px+.6,py-.7,1.1,0,7);g.fill()}g.restore()}
function drawCorpZ(c){const L=c.lk,E=zBuild(L,c.s),sk=zSkin(L),age=(c.t0||16)-c.t,f0=Math.min(1,Math.max(0,age/.5)),f=1-Math.pow(1-f0,3),lp=(a,b)=>a+(b-a)*f;
if(!c._b){c._b=1;if(SET.gore&&S.fx.length<400){const ka=c.ka==null?c.a:c.ka;for(let i=0;i<9;i++){const an=ka+(Math.random()-.5)*1.4,v=90+Math.random()*170;S.fx.push({x:c.x,y:c.y,vx:Math.cos(an)*v,vy:Math.sin(an)*v,t:.35+Math.random()*.25})}}}
const ka=c.ka==null?c.a:c.ka,sl=10*f;g.save();g.globalAlpha=Math.min(1,c.t/3)*.95;g.translate(c.x+Math.cos(ka)*sl,c.y+Math.sin(ka)*sl);g.rotate(c.a+.35*f);const bump=1+.1*Math.sin(f0*Math.PI);g.scale(c.s*bump,c.s*bump);g.lineCap='round';
g.drawImage(zShadow(),-17,-15,34,30);
if(L.t!='crawl')for(const sd of[-1,1]){const ex=lp(0,-12.5),ey=sd*lp(6,6.5+(sd>0?3:1)),bx=lp(2,-15),by=sd*lp(6,7+(sd>0?3.4:1.2));g.strokeStyle=L.pants;g.lineWidth=5.2;g.beginPath();g.moveTo(lp(-1.5,-3),sd*5);g.lineTo(ex,ey);g.stroke();g.fillStyle='#1c1916';g.beginPath();g.ellipse(bx,by,lp(4.3,2.6),lp(2.5,4.2),lp(0,sd*.3),0,7);g.fill()}
g.drawImage(E.b,-22,-22,44,44);
for(const sd of[-1,1]){if(L.miss==sd)continue;const sy=sd*10.6,ex=lp(7,4),ey=sd*lp(11,sd>0?18:16),hx=lp(13,sd>0?11:-2),hy=sd*lp(8,sd>0?20:22);g.strokeStyle=sk;g.lineWidth=4.4;g.beginPath();g.moveTo(.8,sy);g.lineTo(ex,ey);g.stroke();g.lineWidth=3.6;g.beginPath();g.moveTo(ex,ey);g.lineTo(hx,hy);g.stroke();g.fillStyle=sk;g.beginPath();g.arc(hx,hy,2.3,0,7);g.fill()}
g.save();g.translate(lp(4.1,6.5),lp(0,2.5));g.rotate(lp(0,.75));g.drawImage(E.h,-12,-12,24,24);g.restore();if(S.ev&&L.t!='boss'&&L.t!='armor'&&L.v!='riot'){g.save();const hf=Math.min(1,f0*1.6);g.translate(lp(4.1,6.5)-hf*9,lp(0,2.5)-hf*7);g.rotate(lp(0,.75)+hf*1.2);zHat(.4,SET.q<1);g.restore()}
if(f0<.25){g.globalCompositeOperation='lighter';g.globalAlpha=(1-f0/.25)*.35;g.drawImage(E.b,-22,-22,44,44);g.globalCompositeOperation='source-over'}
g.globalAlpha=Math.min(1,c.t/3)*.95*f;g.fillStyle='rgba(25,0,0,.3)';g.beginPath();g.ellipse(-1,0,8,13,0,0,7);g.fill();g.restore()}
const BW={mg:10,rev:10,smg:10,pdw:9,carb:9,sawn:9,shot:8,rifle:8,deagle:4,lmg:3,dmr:3,auto:3,snp:1.8,xbow:1.8,plas:1.4,flame:1.4,arc:1,mini:.6,thump:.6,rail:.25,bpup:5,burst:3.5,hornet:7,slug:3,brawl:6,pulse:2,rocket:.5,widow:1.2,twin:5,tempest:.5,nail:4,judge:3,ghost:6,tesla:1.5,mauler:7,ripper:3,nova:.15,falcon:6,sheriff:5,razor:5,sentinel:2.5,breacher:4,bastion:2.5,eagle:2,photon:1.5,ion:.6,juggernaut:.5,volt:3}; const WCLS={pistol:'Pistol',rev:'Pistol',deagle:'Pistol',mauler:'Pistol',twin:'Pistol',judge:'Pistol',mg:'SMG',smg:'SMG',pdw:'SMG',hornet:'SMG',ghost:'SMG',nail:'SMG',rifle:'Assault Rifle',carb:'Assault Rifle',bpup:'Assault Rifle',burst:'Assault Rifle',dmr:'Marksman',lmg:'LMG',ripper:'LMG',mini:'Heavy',tempest:'Heavy',shot:'Shotgun',auto:'Shotgun',sawn:'Shotgun',brawl:'Shotgun',slug:'Shotgun',snp:'Sniper',widow:'Sniper',xbow:'Special',plas:'Energy',arc:'Energy',pulse:'Energy',tesla:'Energy',rail:'Energy',flame:'Flame',thump:'Launcher',rocket:'Launcher',nova:'Energy',falcon:'Pistol',sheriff:'Pistol',razor:'SMG',sentinel:'Assault Rifle',breacher:'Shotgun',bastion:'LMG',eagle:'Sniper',photon:'Energy',ion:'Energy',juggernaut:'Heavy',volt:'Energy',ww0:'Wonder',ww1:'Wonder',ww2:'Wonder',ww3:'Wonder',ww4:'Wonder',ww5:'Wonder',ww6:'Wonder'},RARC={Starter:'#bfc7c2',Common:'#bfc7c2',Uncommon:'#5fd36f',Rare:'#4aa8ff',Epic:'#b46bff',Legendary:'#ffb020',Mythic:'#ff4a9a',Wonder:'#40ffd0'};
function rar(k){if(WP[k]&&WP[k].ww)return 'Wonder';const b=BW[k];return b==null?'Starter':b<.2?'Mythic':b>=5?'Common':b>=3.5?'Uncommon':b>=1.6?'Rare':b>=.7?'Epic':'Legendary'}
function wdmg(k){const d=WP[k];return Math.round(GDM*d.d*(BF[k]||.7))+(d.p>1?'x'+d.p:'')}
function wtag(k){return (WCLS[k]||'Gun')+' · '+rar(k)+' · DMG '+wdmg(k)}
function bpick(){if(GMODE==1&&S&&Math.random()<.015)return WWK[(S.mp|0)%WWK.length];let t=0;for(const k in BW)t+=BW[k];let r=Math.random()*t;for(const k in BW){r-=BW[k];if(r<=0)return k}return 'smg'}
function decor(){const nm=MAPS[S.mp].rn;g.textAlign='center';g.font='bold 38px system-ui';
for(let r=0;r<4;r++){const x=r*600;g.fillStyle='rgba(255,255,255,.06)';g.fillText(nm[r],x+300,470);
if(r==0){g.fillStyle='rgba(90,130,90,.16)';g.fillRect(x+160,330,280,240);g.strokeStyle='rgba(255,255,255,.1)';g.strokeRect(x+170,340,260,220)}
if(r==1){g.fillStyle='rgba(210,180,110,.09)';g.fillRect(x+40,100,520,60);g.fillRect(x+40,740,520,60)}
if(r==2){g.strokeStyle='rgba(240,210,50,.25)';g.setLineDash([28,18]);g.lineWidth=3;for(const y of[250,650]){g.beginPath();g.moveTo(x+30,y);g.lineTo(x+570,y);g.stroke()}g.setLineDash([]);g.lineWidth=1;g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.arc(x+200,450,34,0,7);g.fill();g.beginPath();g.arc(x+420,520,22,0,7);g.fill()}
if(r==3){g.save();g.beginPath();g.rect(x,380,70,140);g.clip();g.strokeStyle='rgba(240,200,0,.3)';g.lineWidth=8;for(let i=-160;i<160;i+=24){g.beginPath();g.moveTo(x+i,380);g.lineTo(x+i+140,520);g.stroke()}g.restore();g.lineWidth=1;g.fillStyle='rgba(60,210,240,.1)';g.fillRect(x+230,360,140,180)}}}
let FL=['#1c2220','#232019','#1b2026','#201a22'],MAP=0,DAILY=0,DIFF=1,DEV=0,TC=0;
const MAPS=[
{n:'Compound',fc:'#2c312c',dk:'3,4,7',lc:'255,220,150',pt:[['plank','#33261a'],['checker','#2b2f2d'],['asphalt','#1e2022'],['labtile','#2a3136']],fl:['#1c2220','#232019','#1b2026','#201a22'],W:3200,H:1700,sp:[420,880],seed:11,cd:62000,
cs:[[110,50,'#4a5a8a'],[50,110,'#4a5a8a'],[60,60,'#8a6a40'],[100,70,'#6a2a2a'],[60,110,'#2a6a7a'],[110,60,'#8a6a40'],[60,60,0]],
rooms:[[100,600,640,560,'BARRACKS',0],[740,440,620,480,'MESS HALL',1],[100,100,640,500,'ARMORY',3],[1360,300,900,700,'MOTOR POOL',2],[740,920,620,380,'COMMAND POST',0],[2260,560,840,600,'LAB',3],[1360,1000,900,500,'GENERATOR HALL',2],[2260,1160,840,440,'VAULT',1],[1360,60,900,240,'ROOFTOP YARD',2],[740,100,620,340,'SUPPLY YARD',1]],
ops:[[740,760,'v',120,750],[300,600,'h',120,1000],[740,270,'v',130,0],[1050,440,'h',120,900],[1360,700,'v',120,1250],[1050,920,'h',120,1500],[1360,1150,'v',130,0],[2260,780,'v',120,2000],[1800,1000,'h',120,1750],[2680,1160,'h',120,2500],[2260,1330,'v',120,2200],[1800,300,'h',120,1800],[1360,200,'v',130,0]],
it:{rev:[0,'W',.3],sawn:[0,'S',.65],gren:[0,'N',.75],smg:[1,'N',.15],box:[1,'C',.5,.55],iron:[2,'W',.5],rifle:[2,'N',.5],dt:[9,'N',.5],lmg:[3,'N',.2],snp:[3,'S',.15],q:[3,'E',.2],mule:[4,'S',.5],mini:[6,'S',.5],ph:[6,'E',.25],pap:[5,'E',.5],rail:[5,'N',.5],power:[8,'N',.5]},
wm:{rev:['plas',500],sawn:['sawn',700],smg:['smg',1000],rifle:['rifle',1300],lmg:['lmg',2000],snp:['snp',2200],mini:['mini',3500],rail:['rail',4000]}},
{n:'Warehouse',fc:'#2a2d33',dk:'9,7,4',lc:'235,240,215',pt:[['slab','#2b2a27'],['plank','#2a2118'],['gravel','#2b2822'],['carpet','#1f2430']],fl:['#1f1c18','#1a1f1c','#1c1a20','#221c1a'],W:3400,H:1750,sp:[500,1100],seed:21,cd:56000,
cs:[[200,70,'#a04a2a'],[200,70,'#2a5a8a'],[70,200,'#c9a020'],[70,200,'#a04a2a'],[100,50,'#6a5a4a'],[60,60,'#9a7a4a'],[40,90,0]],
rooms:[[150,800,800,600,'LOADING DOCK',0],[950,1000,500,400,'STOCKROOM',1],[950,300,1100,700,'CONTAINER YARD',2],[150,300,800,500,'OFFICES',3],[1450,1000,600,500,'LOADING BAY',0],[2050,600,700,600,'COLD STORAGE',0],[2050,1200,700,400,'FREIGHT OFFICE',3],[2750,700,500,700,'SHIPPING ROOM',1],[2050,150,700,450,'WORKSHOP',2]],
ops:[[950,1200,'v',120,700],[550,800,'h',120,900],[950,550,'v',130,0],[1200,1000,'h',120,1200],[1450,1200,'v',120,1500],[1750,1000,'h',120,1400],[2050,800,'v',120,1800],[2050,1100,'v',120,1600],[2050,450,'v',120,2000],[2400,600,'h',130,0],[2050,1350,'v',120,2200],[2400,1200,'h',120,2500],[2750,900,'v',120,2600],[2750,1300,'v',120,2800]],
it:{rev:[0,'W',.4],sawn:[0,'S',.7],gren:[0,'N',.8],iron:[3,'W',.5],smg:[3,'N',.5],box:[2,'C',.35,.6],dt:[1,'S',.5],rifle:[1,'E',.05],lmg:[4,'S',.7],q:[4,'S',.15],snp:[2,'N',.5],mule:[5,'N',.3],ph:[8,'N',.5],mini:[6,'S',.5],power:[7,'E',.5],rail:[1150,640,1],pap:[1850,640,1]},
st:[{a:[1100,400,1100,470],b:[1060,420,1130,420]}],
u:{n:'MEZZANINE',r:[1000,350,1000,600],pt:['carpet','#1f2430'],xw:[[1480,350,16,230],[1480,720,16,230]],pil:[[1700,620,40,60]],crt:[[1100,470,100,50,'#6a5a4a'],[1100,820,100,50,'#6a5a4a'],[1800,420,100,50,'#6a5a4a'],[1800,850,100,50,'#6a5a4a']],lm:[[1200,500],[1700,650]]},
wm:{rev:['plas',500],sawn:['shot',900],smg:['carb',1100],rifle:['dmr',1800],lmg:['auto',1600],snp:['xbow',1800],mini:['arc',2800],rail:['thump',3200]}},
{n:'Foundry',fc:'#1d110d',dk:'14,3,2',lc:'255,125,50',pt:[['grate','#1c1210'],['sand','#3a2a1c'],['gravel','#2b1f1a'],['hexp','#271715']],fl:['#241512','#2a1a14','#1f1512','#2b1810'],W:3000,H:1900,sp:[380,1400],seed:31,cd:66000,
cs:[[110,80,'#7a3a1a'],[100,60,'#555'],[80,110,'#555'],[80,80,0],[60,60,0],[120,70,'#7a3a1a']],
rooms:[[150,1100,700,600,'SMELTER',0],[850,1300,700,500,'CASTING HALL',1],[150,500,700,600,'SLAG YARD',2],[850,500,900,600,'FURNACE CORE',3],[850,1100,700,200,'CRUCIBLE',0],[1550,1100,800,700,'MOLD SHOP',1],[1750,500,600,600,'COOLING TOWER',2],[2350,700,500,500,'CONTROL ROOM',3],[2350,1200,500,600,'LAVA CHAMBER',0],[850,150,1500,350,'OVERLOOK',2],[150,150,700,350,'ORE STORE',1]],
ops:[[850,1500,'v',120,600],[500,1100,'h',120,800],[850,1200,'v',130,0],[1200,1100,'h',120,1000],[1200,1300,'h',120,1200],[850,800,'v',120,1300],[1550,1550,'v',120,1500],[1550,1200,'v',120,1700],[1750,800,'v',120,1800],[2050,1100,'h',120,2000],[2350,900,'v',120,2300],[2350,1500,'v',120,2400],[2600,1200,'h',120,2600],[1300,500,'h',120,1900],[500,500,'h',120,1500],[850,330,'v',130,0],[2050,500,'h',120,2100]],
it:{rev:[0,'W',.3],sawn:[0,'S',.6],gren:[0,'N',.85],smg:[4,'N',.15],iron:[2,'W',.5],box:[0,'C',.55,.45],rifle:[1,'S',.5],dt:[3,'N',.2],q:[10,'N',.5],lmg:[3,'E',.2],mule:[9,'N',.5],snp:[5,'S',.3],mini:[8,'S',.5],ph:[6,'N',.8],pap:[2050,330,1],rail:[1500,350,1],power:[10,'W',.5]},
st:[{a:[1650,440,1650,380],b:[1250,300,1320,300]}],
u:{n:'GANTRY',r:[1200,200,1000,300],pt:['grate','#1c1210'],xw:[[1560,200,16,90],[1900,410,16,90]],pil:[[1750,330,40,40]],crt:[[1260,420,80,50,'#555'],[1760,230,70,50,'#7a3a1a'],[2100,430,80,50,'#555']],lm:[[1400,320],[1750,320],[2100,320]]},
wm:{rev:['plas',500],sawn:['sawn',700],smg:['pdw',800],rifle:['deagle',1100],lmg:['flame',2200],snp:['dmr',1800],mini:['mini',3500],rail:['rail',4000]}},
{n:'Bunker',fc:'#2d3338',dk:'2,5,10',lc:'150,215,255',pt:[['slab','#23282d'],['checker','#1c2226'],['grate','#1a1f24'],['labtile','#22292f']],fl:['#1b2227','#20262b','#171c21','#1d242a'],W:3000,H:1800,sp:[400,900],seed:41,cd:64000,
cs:[[110,60,'#556a7a'],[60,110,'#556a7a'],[70,70,'#6a6a4a'],[80,80,0],[60,60,0],[100,70,'#7a4a3a']],
rooms:[[100,600,600,600,'ENTRY HALL',0],[700,600,700,600,'COMMAND HUB',1],[100,100,600,500,'BARRACKS',2],[700,100,700,500,'ARMORY',3],[100,1200,600,500,'MEDBAY',1],[700,1200,700,500,'GENERATOR',0],[1400,600,700,600,'CORRIDOR',2],[1400,100,700,500,'COMMS',3],[1400,1200,700,500,'STORAGE',0],[2100,600,800,600,'REACTOR',3],[2100,100,800,500,'CELLS',2],[2100,1200,800,500,'VAULT',1]],
ops:[[700,900,'v',120,0],[400,600,'h',120,0],[400,1200,'h',120,0],[1050,600,'h',120,500],[1050,1200,'h',120,500],[1400,900,'v',120,500],[1400,350,'v',120,750],[1400,1450,'v',120,750],[2100,900,'v',120,750],[2100,350,'v',120,1000],[2100,1450,'v',120,1000],[2500,600,'h',120,1000],[2500,1200,'h',120,1000]],
it:{'rev':[0,'W',0.5],'sawn':[0,'S',0.2],'smg':[1,'N',0.2],'gren':[2,'N',0.5],'box':[1,'C',0.5,0.5],'iron':[3,'N',0.5],'rifle':[5,'N',0.2],'dt':[7,'N',0.5],'q':[8,'N',0.5],'lmg':[10,'N',0.5],'snp':[11,'N',0.2],'power':[9,'N',0.2],'mule':[10,'N',0.2],'ph':[11,'N',0.8],'mini':[10,'N',0.8],'pap':[11,'S',0.5],'rail':[9,'N',0.8]},
th:'bunker',am:'dust',
wm:{'rev':['plas',500],'sawn':['brawl',900],'smg':['hornet',1000],'rifle':['bpup',1300],'lmg':['ripper',1900],'snp':['slug',1700],'mini':['tempest',3200],'rail':['tesla',3000]}},
{n:'Frozen Outpost',fc:'#46525e',dk:'4,9,16',lc:'200,230,255',pt:[['gravel','#3a4a5a'],['slab','#2c3844'],['sand','#4a5865'],['plank','#2e3a46']],fl:['#2b3743','#26323d','#303d49','#222d38'],W:3500,H:1700,sp:[450,800],seed:52,cd:70000,
cs:[[110,70,'#7a8a9a'],[70,110,'#7a8a9a'],[80,80,'#5a6a7a'],[70,70,0],[100,60,'#8a6a4a'],[60,60,0]],
rooms:[[100,500,700,600,'MAIN HALL',0],[100,100,700,400,'KENNELS',2],[100,1100,700,500,'DORMS',3],[800,500,600,600,'MESS HALL',1],[800,100,600,400,'RADIO ROOM',3],[800,1100,600,500,'GARAGE',2],[1400,100,800,1000,'ICE CAVE',0],[1400,1100,800,500,'FUEL DEPOT',2],[2200,100,700,600,'HELIPAD',2],[2200,700,700,500,'COLD STORE',1],[2200,1200,700,400,'GENERATOR',3],[2900,300,500,800,'OBSERVATORY',1],[2900,1100,500,500,'BUNKER',3]],
ops:[[450,500,'h',120,0],[450,1100,'h',120,0],[800,800,'v',120,0],[800,300,'v',120,500],[800,1350,'v',120,500],[1400,800,'v',120,500],[1400,1350,'v',120,750],[2200,400,'v',120,750],[2200,900,'v',120,750],[2200,1400,'v',120,1000],[2900,500,'v',120,1000],[2900,1400,'v',120,1250],[2900,900,'v',120,1000],[1400,300,'v',120,750]],
it:{'rev':[0,'W',0.5],'sawn':[0,'S',0.2],'smg':[1,'N',0.5],'gren':[2,'N',0.8],'box':[1,'C',0.5,0.5],'iron':[4,'N',0.5],'rifle':[5,'N',0.5],'dt':[7,'N',0.5],'q':[8,'N',0.5],'lmg':[10,'N',0.5],'snp':[11,'N',0.5],'power':[9,'N',0.5],'mule':[12,'N',0.5],'ph':[12,'S',0.5],'mini':[12,'E',0.5],'pap':[12,'E',0.2],'rail':[10,'N',0.2]},
th:'ice',am:'snow',
wm:{'rev':['plas',500],'sawn':['slug',1000],'smg':['ghost',1000],'rifle':['burst',1500],'lmg':['ripper',1800],'snp':['widow',2400],'mini':['pulse',2200],'rail':['rocket',3800]}},
{n:'Dead Mall',fc:'#3a2f45',dk:'8,3,12',lc:'255,150,225',pt:[['checker','#2d2538'],['carpet','#2a2036'],['slab','#262030'],['labtile','#2f2a3c']],fl:['#2a2236','#241d30','#2e2640','#201a2b'],W:3600,H:1900,sp:[400,1100],seed:63,cd:68000,
cs:[[110,60,'#8a4a7a'],[60,110,'#4a8a8a'],[70,70,'#9a7a3a'],[80,80,0],[60,60,0],[100,70,'#5a4a8a']],
rooms:[[100,800,600,600,'ENTRANCE',0],[700,600,1000,1000,'ATRIUM',1],[700,100,1000,500,'FOOD COURT',0],[100,1400,600,400,'PARKING',2],[100,300,600,500,'SECURITY',3],[1700,100,700,500,'ARCADE',3],[1700,600,700,500,'CINEMA',2],[1700,1100,700,500,'FASHION WING',0],[2400,100,600,600,'ELECTRONICS',3],[2400,700,600,500,'TOY STORE',1],[2400,1200,600,400,'STOCK ROOM',2],[3000,400,500,800,'FOUNTAIN COURT',1]],
ops:[[700,1100,'v',120,0],[400,1400,'h',120,0],[400,800,'h',120,0],[1200,600,'h',120,500],[1700,850,'v',120,500],[1700,1350,'v',120,500],[1700,350,'v',120,750],[2400,900,'v',120,750],[2400,1400,'v',120,750],[2400,350,'v',120,1000],[3000,950,'v',120,1000],[700,450,'v',120,500],[3000,550,'v',120,1250]],
it:{'rev':[0,'W',0.5],'sawn':[0,'S',0.2],'smg':[1,'N',0.2],'gren':[3,'N',0.8],'box':[1,'C',0.5,0.5],'iron':[2,'N',0.5],'rifle':[6,'N',0.5],'dt':[5,'N',0.5],'q':[9,'N',0.5],'lmg':[8,'N',0.5],'snp':[11,'N',0.5],'power':[10,'N',0.5],'mule':[8,'N',0.12],'ph':[11,'S',0.5],'mini':[8,'N',0.88],'pap':[11,'E',0.5],'rail':[10,'N',0.12]},
th:'mall',am:'neon',
wm:{'rev':['plas',500],'sawn':['brawl',900],'smg':['nail',1100],'rifle':['pulse',1600],'lmg':['dmr',1800],'snp':['widow',2400],'mini':['mini',3500],'rail':['rocket',3600]}},
{n:'Swamp',fc:'#26382a',dk:'2,8,3',lc:'160,255,130',pt:[['plank','#2a2a1c'],['sand','#243322'],['gravel','#1e2b1f'],['hexp','#22301f']],fl:['#1f2c1f','#243322','#1b271c','#28301f'],W:3100,H:1800,sp:[450,950],seed:74,cd:60000,
cs:[[110,70,'#5a4a2a'],[70,110,'#3a5a3a'],[80,80,0],[60,60,0],[100,60,'#6a5a3a']],
rooms:[[100,700,700,500,'BOARDWALK',0],[100,200,700,500,'SHACK',3],[100,1200,700,500,'DOCK',0],[800,500,700,700,'MUD PIT',1],[800,100,700,400,'GREENHOUSE',2],[800,1200,700,500,'BOG',1],[1500,100,800,600,'OLD LAB',3],[1500,700,800,500,'CRYPT',2],[1500,1200,800,500,'CHAPEL',0],[2300,300,700,700,'GRAVEYARD',1],[2300,1000,700,700,'WATCHTOWER',3]],
ops:[[450,700,'h',120,0],[450,1200,'h',120,0],[800,950,'v',120,0],[800,350,'v',120,500],[800,1450,'v',120,500],[1500,950,'v',120,500],[1500,300,'v',120,750],[1500,1450,'v',120,750],[2300,850,'v',120,750],[2300,1450,'v',120,1000],[1900,700,'h',120,750],[2300,500,'v',120,1000]],
it:{'rev':[0,'W',0.5],'sawn':[0,'S',0.2],'smg':[1,'N',0.5],'gren':[2,'N',0.8],'box':[1,'C',0.5,0.5],'iron':[4,'N',0.5],'rifle':[5,'N',0.5],'dt':[6,'N',0.5],'q':[8,'N',0.5],'lmg':[10,'N',0.5],'snp':[10,'N',0.2],'power':[9,'N',0.5],'mule':[10,'N',0.8],'ph':[10,'S',0.5],'mini':[10,'S',0.2],'pap':[10,'S',0.8],'rail':[9,'N',0.2]},
th:'swamp',am:'spore',
wm:{'rev':['plas',500],'sawn':['sawn',700],'smg':['twin',900],'rifle':['bpup',1300],'lmg':['tesla',2400],'snp':['xbow',1800],'mini':['flame',2200],'rail':['thump',3200]}}
];
function genMap(mp){const M2=MAPS[mp],R=M2.rooms,r0=rng(M2.seed|0);let W=[];
for(const[x,y,w,h]of R)W.push([x-10,y-10,w+20,20],[x-10,y+h-10,w+20,20],[x-10,y-10,20,h+20],[x+w-10,y-10,20,h+20]);
const dr=[],adj=[],inR=(px,py)=>R.findIndex(([x,y,w,h])=>px>=x&&px<=x+w&&py>=y&&py<=y+h);
for(const[x,y,o,len,c0]of M2.ops){const c=c0>0?Math.min(2800,Math.max(500,50*Math.round((300+.8*Math.hypot(x-M2.sp[0],y-M2.sp[1]))/50))):0,v=o=='v',nw=[];
for(const q of W){const[a,b,w,h]=q;if(v&&w==20&&Math.abs(a+10-x)<1&&b<y+len/2&&b+h>y-len/2){const y0=y-len/2,y1=y+len/2;if(y0>b+1)nw.push([a,b,20,y0-b]);if(y1<b+h-1)nw.push([a,y1,20,b+h-y1])}else if(!v&&h==20&&Math.abs(b+10-y)<1&&a<x+len/2&&a+w>x-len/2){const x0=x-len/2,x1=x+len/2;if(x0>a+1)nw.push([a,b,x0-a,20]);if(x1<a+w-1)nw.push([x1,b,a+w-x1,20])}else nw.push(q)}W=nw;
adj.push([inR(v?x-30:x,v?y:y-30),inR(v?x+30:x,v?y:y+30),c>0?dr.length:-1]);
if(c>0)dr.push({o:{x:v?x-10:x-len/2,y:v?y-len/2:y-10,w:v?20:len,h:v?len:20,open:false},x,y,c})}
const lay={};for(const k in M2.it){const s=M2.it[k];if(typeof s[1]!='string'){lay[k]=s.slice();continue}const[ri,sd,t,u]=s,[x,y,w,h]=R[ri];let px,py;if(sd=='N'){px=x+60+t*(w-120);py=y+44}else if(sd=='S'){px=x+60+t*(w-120);py=y+h-44}else if(sd=='W'){px=x+44;py=y+60+t*(h-120)}else if(sd=='E'){px=x+w-44;py=y+60+t*(h-120)}else{px=x+w*t;py=y+h*(u==null?.5:u)}lay[k]=[Math.round(px),Math.round(py)]}
{const inRm=(px,py,m)=>R.some(([x,y,w,h])=>px>=x+m&&px<=x+w-m&&py>=y+m&&py<=y+h-m),tk=[];for(const k in lay)if(!lay[k][2])tk.push([lay[k][0],lay[k][1]]);for(const o of M2.ops)tk.push([o[0],o[1]]);tk.push(M2.sp);if(M2.st)for(const s2 of M2.st)tk.push(s2.a);
const far=(px,py,d)=>tk.every(([a,b])=>Math.hypot(a-px,b-py)>=d),spotAt=(ri,sd,t)=>{const[x,y,w,h]=R[ri];return sd=='N'?[x+60+t*(w-120),y+44]:sd=='S'?[x+60+t*(w-120),y+h-44]:sd=='W'?[x+44,y+60+t*(h-120)]:[x+w-44,y+60+t*(h-120)]};
['st','ds','sr'].forEach((k,ki)=>{if(lay[k])return;for(let pass=0;pass<2&&!lay[k];pass++)for(let j=0;j<R.length&&!lay[k];j++){const ri=(1+ki*2+j)%R.length;for(const sd of['N','S','E','W']){if(lay[k])break;for(const t of[.5,.25,.75]){const[px,py]=spotAt(ri,sd,t);if(inRm(px,py,30)&&far(px,py,pass?120:170)&&!(M2.st&&M2.st.some(s2=>Math.hypot(s2.a[0]-px,s2.a[1]-py)<170))){lay[k]=[Math.round(px),Math.round(py)];tk.push([px,py]);break}}}}});
var WIN=[];{const mx=Math.min(8,Math.ceil(R.length*.75));for(let ri=0;ri<R.length&&WIN.length<mx;ri++){const[x,y,w,h]=R[ri];let ok=0;for(const sd of['N','S','W','E']){if(ok)break;for(const t of[.5,.3,.7]){let wx,wy,ox,oy,ix,iy;if(sd=='N'||sd=='S'){wx=x+t*w;wy=sd=='N'?y:y+h;ox=wx;oy=sd=='N'?wy-40:wy+40;ix=wx;iy=sd=='N'?wy+34:wy-34}else{wy=y+t*h;wx=sd=='W'?x:x+w;oy=wy;ox=sd=='W'?wx-40:wx+40;iy=wy;ix=sd=='W'?wx+34:wx-34}
 if(inR(ox,oy)>=0)continue;if(!far(ix,iy,110))continue;if(M2.st&&M2.st.some(s2=>Math.hypot(s2.a[0]-ix,s2.a[1]-iy)<150))continue;if(Math.hypot(ix-M2.sp[0],iy-M2.sp[1])<110)continue;
 WIN.push({x:Math.round(wx),y:Math.round(wy),ix:Math.round(ix),iy:Math.round(iy),px:Math.round((wx+ix)/2+(ix-wx)*.05),py:Math.round((wy+iy)/2+(iy-wy)*.05),sd,ri,b:6});tk.push([ix,iy]);ok=1;break}}}}
var TRP=[];{const bd=dr.map((d,i)=>[d,i]).sort((a,b)=>a[0].c-b[0].c),pick=bd.length>=3?[bd[Math.floor(bd.length*.35)],bd[Math.floor(bd.length*.7)]]:bd.slice(0,1);pick.forEach(([d,di],n)=>{const o=d.o,v=o.w==20,cx=d.x,cy=d.y,len=v?o.h:o.w,cand=v?[[cx-38,cy-len/2-34],[cx+38,cy-len/2-34],[cx-38,cy+len/2+34],[cx+38,cy+len/2+34]]:[[cx-len/2-34,cy-38],[cx+len/2+34,cy-38],[cx-len/2-34,cy+38],[cx+len/2+34,cy+38]];
 for(const[px,py]of cand){if(!inRm(px,py,22)||!far(px,py,70))continue;TRP.push({x:Math.round(px),y:Math.round(py),z:v?[cx-70,cy-len/2,140,len]:[cx-len/2,cy-70,len,140],v,d:di,k:n%2?'fire':'elec',on:0,cd:0});tk.push([px,py]);break}})}
{const si=inR(M2.sp[0],M2.sp[1]);if(si>=0&&!WIN.some(w=>w.ri==si)){const[x,y,w,h]=R[si];let ok=0;for(const sd of['N','S','W','E']){if(ok)break;for(const t of[.5,.3,.7]){let wx,wy,ix,iy;if(sd=='N'||sd=='S'){wx=x+t*w;wy=sd=='N'?y:y+h;ix=wx;iy=sd=='N'?wy+34:wy-34}else{wy=y+t*h;wx=sd=='W'?x:x+w;iy=wy;ix=sd=='W'?wx+34:wx-34}if(!far(ix,iy,110))continue;if(Math.hypot(ix-M2.sp[0],iy-M2.sp[1])<110)continue;WIN.push({x:Math.round(wx),y:Math.round(wy),ix:Math.round(ix),iy:Math.round(iy),px:Math.round((wx+ix)/2+(ix-wx)*.05),py:Math.round((wy+iy)/2+(iy-wy)*.05),sd,ri:si,b:6});tk.push([ix,iy]);ok=1;break}}}}
for(const q of WIN)lay['_w'+WIN.indexOf(q)]=[q.ix,q.iy];for(const q of TRP)lay['_t'+TRP.indexOf(q)]=[q.x,q.y]}
const ex=[];for(const[x,y]of M2.ops)ex.push([x-80,y-80,160,160]);for(const k in lay)if(!lay[k][2])ex.push([lay[k][0]-62,lay[k][1]-62,124,124]);ex.push([M2.sp[0]-70,M2.sp[1]-70,140,140]);if(M2.st)for(const s of M2.st)ex.push([s.a[0]-110,s.a[1]-110,220,220]);
const crt=[],pil=[],bl=[],ov=(a,b)=>a[0]<b[0]+b[2]&&a[0]+a[2]>b[0]&&a[1]<b[1]+b[3]&&a[1]+a[3]>b[1];
R.forEach(([x,y,w,h])=>{const n=Math.round(w*h/(M2.cd||110000));for(let k=0,t=0;k<n&&t<50;t++){const z=M2.cs[r0()*M2.cs.length|0],zw=z[0],zh=z[1],mg=h<400?70:100,fx=w-2*mg-zw,fy=h-2*mg-zh;if(fx<0||fy<0)continue;const px=Math.round(x+mg+r0()*fx),py=Math.round(y+mg+r0()*fy),rc=[px-38,py-38,zw+76,zh+76];if(ex.some(e=>ov(rc,e))||bl.some(e=>ov(rc,e)))continue;bl.push(rc);if(z[2]===0)pil.push([px,py,zw,zh]);else crt.push([px,py,zw,zh,z[2]]);k++}});
for(const k in lay)if(k[0]=='_')delete lay[k];return{walls:W,doors:dr,adj,lay,crt,pil,wins:WIN,traps:TRP}}
function openRects(){const M2=MAPS[S.mp],n=M2.rooms.length,seen=new Array(n).fill(0),st=M2.rooms.findIndex(([x,y,w,h])=>M2.sp[0]>=x&&M2.sp[0]<=x+w&&M2.sp[1]>=y&&M2.sp[1]<=y+h),q=[st];seen[st]=1;while(q.length){const c=q.pop();for(const[a,b,d]of M2.adj){if(d>=0&&!doors[d].open)continue;const o=a==c?b:b==c?a:-1;if(o>=0&&!seen[o]){seen[o]=1;q.push(o)}}}return M2.rooms.filter((r,i)=>seen[i])}
function lamps(mp){const a=[];for(const[x,y,w,h]of MAPS[mp].rooms){a.push([x+w/2,y+h/2]);if(w*h>250000)a.push([x+w*.22,y+h*.25],[x+w*.78,y+h*.75])}return a}

