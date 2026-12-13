const $=id=>document.getElementById(id),cv=$('c'),g=cv.getContext('2d');
const W=960,H=540,GY=470,rnd=(a,b)=>a+Math.random()*(b-a);
const K={},M={x:W/2,y:200,d:false};
addEventListener('keydown',e=>{K[e.code]=1;if(e.code=='Space'||e.code.startsWith('Arrow'))e.preventDefault();if(e.code=='KeyM'&&!e.repeat)toggleMusic()});
addEventListener('keyup',e=>K[e.code]=0);
function mm(e){const r=cv.getBoundingClientRect();M.x=(e.clientX-r.left)*W/r.width;M.y=(e.clientY-r.top)*H/r.height}
cv.addEventListener('mousemove',mm);cv.addEventListener('mousedown',e=>{M.d=true;mm(e)});
addEventListener('mouseup',()=>M.d=false);cv.oncontextmenu=e=>e.preventDefault();

/* ÂM THANH (WebAudio) */
let ac,bus,mus,sfx,nb,musicOn=true,stp=0,nt=0;
function initAudio(){
 if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();
  bus=ac.createGain();bus.gain.value=.6;bus.connect(ac.destination);
  mus=ac.createGain();mus.gain.value=musicOn?.5:0;mus.connect(bus);
  sfx=ac.createGain();sfx.gain.value=.7;sfx.connect(bus);
  nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  nt=ac.currentTime+.1;setInterval(sched,30)}
 if(ac.state=='suspended')ac.resume()}
function toggleMusic(){musicOn=!musicOn;if(mus)mus.gain.value=musicOn?.5:0}
function tone(f,t,d,ty,v,to,o){const os=ac.createOscillator(),gn=ac.createGain();os.type=ty;os.frequency.setValueAtTime(f,t);
 if(to)os.frequency.exponentialRampToValueAtTime(to,t+d);
 gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.001,t+d);os.connect(gn);gn.connect(o||sfx);os.start(t);os.stop(t+d+.05)}
function nz(t,d,v,hp,o){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),gn=ac.createGain();s.buffer=nb;f.type='highpass';f.frequency.value=hp;
 gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(gn);gn.connect(o||sfx);s.start(t);s.stop(t+d+.05)}
const mf=n=>440*2**((n-69)/12),BS=[45,41,48,43],CH=[[69,72,76],[65,69,72],[72,76,79],[67,71,74]];
function sched(){if(!ac)return;
 while(nt<ac.currentTime+.2){const s=stp%64,b=s>>4,i=s&15,t=nt;
  if(i%4==0)tone(130,t,.18,'sine',.9,40,mus);
  if(i==4||i==12)nz(t,.14,.35,1500,mus);
  if(i%2==1)nz(t,.04,.12,7000,mus);
  if(i%2==0||i==15)tone(mf(BS[b]+(i==6||i==14?12:0)),t,.2,'sawtooth',.16,0,mus);
  tone(mf(CH[b][i%3]+(i&4?12:0)),t,.13,'square',.05,0,mus);
  if(s>=32&&i%4==2)tone(mf(CH[b][(i>>2)%3]+24),t,.25,'triangle',.12,0,mus);
  stp++;nt+=60/126/4}}
function snd(n){if(!ac)return;const t=ac.currentTime;
 if(n=='shot'){tone(900,t,.09,'square',.12,150);nz(t,.06,.15,2000)}
 else if(n=='hit')tone(220,t,.06,'square',.1,100);
 else if(n=='boom'){nz(t,.35,.4,200);tone(150,t,.3,'sawtooth',.25,30)}
 else if(n=='hurt')tone(300,t,.3,'sawtooth',.25,70);
 else if(n=='jump')tone(300,t,.15,'square',.1,700);
 else if(n=='heal'){tone(600,t,.1,'triangle',.2);tone(900,t+.08,.15,'triangle',.2)}
 else if(n=='wave'){tone(440,t,.12,'square',.12);tone(660,t+.12,.12,'square',.12);tone(880,t+.24,.2,'square',.12)}
 else if(n=='over')tone(400,t,.9,'sawtooth',.25,60)}

/* HÌNH NỀN */
const bg=document.createElement('canvas');bg.width=W;bg.height=H;
(function(){const c=bg.getContext('2d');
 const gr=c.createLinearGradient(0,0,0,GY);gr.addColorStop(0,'#0b1030');gr.addColorStop(1,'#43297a');c.fillStyle=gr;c.fillRect(0,0,W,H);
 let s=7;const R=()=>(s=s*16807%2147483647)/2147483647;
 c.fillStyle='#fff';for(let i=0;i<90;i++)c.fillRect(R()*W|0,R()*300|0,2,2);
 c.fillStyle='#f3efd2';c.beginPath();c.arc(820,90,36,0,7);c.fill();
 c.fillStyle='#d9d3b0';c.fillRect(806,80,8,8);c.fillRect(828,98,10,10);c.fillRect(818,66,5,5);
 [['#1c2150',110,230],['#10142e',70,170]].forEach(L=>{let x=-10;
  while(x<W){const w=50+R()*50|0,h=L[1]+R()*(L[2]-L[1])|0;c.fillStyle=L[0];c.fillRect(x,GY-h,w,h);
   for(let yy=GY-h+10;yy<GY-14;yy+=18)for(let xx=x+8;xx<x+w-10;xx+=14)if(R()<.28){c.fillStyle='#f5d76e';c.fillRect(xx,yy,6,8)}
   x+=w+(R()*6|0)}});
 c.fillStyle='#1c1a2e';c.fillRect(0,GY,W,H-GY);c.fillStyle='#4a4580';c.fillRect(0,GY,W,6);
 c.fillStyle='#2a2745';for(let x=0;x<W;x+=40)c.fillRect(x,GY+6,2,H);c.fillRect(0,GY+34,W,2)})();

/* TRẠNG THÁI */
let state='menu',P,B,EB,E,PT,PK,score,kills,shake,T=0,tmr=0,wv=1,wb=0,best=0;
try{best=+localStorage.getItem('lv_best')||0}catch(e){}
const SH=68,TY=[{w:28,h:78,hp:3,sp:75,pts:10,s:2.4,c1:'#7fa86a'},{w:40,h:106,hp:12,sp:50,pts:50,s:3.3,c1:'#b0628a'}];
function reset(){P={x:W/2,y:GY,vx:0,vy:0,hp:100,f:1,a:0,cd:0,inv:0,fl:0,ang:0};B=[];EB=[];E=[];PT=[];PK=[];score=0;kills=0;shake=0;tmr=1;wv=1;wb=0}
reset();
const box=e=>e.k==2?[e.x-18,e.y-10,e.x+18,e.y+10]:[e.x-e.w/2,e.y-e.h,e.x+e.w/2,e.y];
const pbox=()=>[P.x-16,P.y-102,P.x+16,P.y];
const ov=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
const inb=(x,y,b)=>x>b[0]&&x<b[2]&&y>b[1]&&y<b[3];
function burst(x,y,n,c){for(let i=0;i<n;i++)PT.push({x,y,vx:rnd(-250,250),vy:rnd(-320,40),l:rnd(.3,.7),c,s:rnd(2,5)})}
function spawn(){if(E.length>14)return;const r=Math.random(),left=Math.random()<.5;
 if(r<.25+Math.min(wv*.03,.2)){const by=rnd(90,230);
  E.push({k:2,x:left?30:W-30,y:by,by,w:36,h:22,hp:1,sp:rnd(60,110)*(left?1:-1),pts:20,fl:0,sh:rnd(1,2.5),ph:rnd(0,6)})}
 else{const k=(wv>=3&&r>.9)?1:0,t=TY[k];E.push({k,x:left?-30:W+30,y:GY,hp:t.hp,fl:0,a:0,f:1,w:t.w,h:t.h,sp:t.sp+wv*5,pts:t.pts})}}
function hurt(d){if(P.inv>0)return;P.hp-=d;P.inv=.9;shake=9;snd('hurt');burst(P.x,P.y-50,12,'#d33');
 if(P.hp<=0){P.hp=0;state='over';snd('over');
  if(score>best){best=score;try{localStorage.setItem('lv_best',best)}catch(e){}}
  $('t1').innerHTML='THUA RỒI<small>ĐIỂM '+score+' · KỶ LỤC '+best+'</small>';
  $('t2').textContent='Lâm Vũ đã ngã xuống sau '+kills+' lần hạ gục.';
  $('hp').style.display='none';$('bt').textContent='Chơi lại';$('ov').style.display='flex'}}
function kill(e){score+=e.pts;kills++;snd('boom');shake=Math.max(shake,4);
 burst(e.x,e.k==2?e.y:e.y-e.h/2,18,e.k==2?'#9ab':'#8c4');
 if(Math.random()<.16)PK.push({x:e.x,y:e.k==2?e.y:e.y-30,vy:-150});
 E.splice(E.indexOf(e),1);const nw=1+(kills/10|0);if(nw>wv){wv=nw;wb=2;snd('wave')}}

/* CẬP NHẬT */
function upd(dt){T+=dt;
 const l=K.KeyA||K.ArrowLeft,r=K.KeyD||K.ArrowRight;
 P.vx=((r?1:0)-(l?1:0))*230;P.x=Math.max(22,Math.min(W-22,P.x+P.vx*dt));
 if((K.KeyW||K.ArrowUp||K.Space)&&P.y>=GY){P.vy=-640;snd('jump')}
 P.vy+=1900*dt;P.y+=P.vy*dt;if(P.y>=GY){P.y=GY;P.vy=0}
 P.a+=dt*Math.abs(P.vx)/230;
 const ax=P.x,ay=P.y-SH;P.ang=Math.atan2(M.y-ay,M.x-ax);P.f=M.x<P.x?-1:1;
 P.cd-=dt;P.fl-=dt;P.inv-=dt;
 if((M.d||K.KeyJ)&&P.cd<=0){P.cd=.13;P.fl=.05;const a=P.ang+rnd(-.03,.03);
  B.push({x:ax+Math.cos(P.ang)*58,y:ay+Math.sin(P.ang)*58,vx:Math.cos(a)*1000,vy:Math.sin(a)*1000});snd('shot');shake=Math.max(shake,1.5)}
 tmr-=dt;if(tmr<=0){spawn();tmr=Math.max(.4,1.5-wv*.1)}
 wb-=dt;
 for(let i=B.length-1;i>=0;i--){const b=B[i];b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(b.x<-20||b.x>W+20||b.y<-20||b.y>GY){B.splice(i,1);continue}
  for(const e of E){if(inb(b.x,b.y,box(e))){e.hp--;e.fl=.07;snd('hit');burst(b.x,b.y,3,'#ffe066');B.splice(i,1);if(e.hp<=0)kill(e);break}}}
 for(const e of E.slice()){e.fl-=dt;
  if(e.k==2){e.x+=e.sp*dt;if(e.x<30||e.x>W-30)e.sp*=-1;e.y=e.by+Math.sin(T*2+e.ph)*20;e.sh-=dt;
   if(e.sh<=0){e.sh=rnd(1.5,3);const a=Math.atan2(P.y-50-e.y,P.x-e.x);EB.push({x:e.x,y:e.y,vx:Math.cos(a)*260,vy:Math.sin(a)*260})}}
  else{const d=Math.sign(P.x-e.x)||1;e.f=d;e.x+=d*e.sp*dt;e.a+=dt*e.sp/70;
   if(P.inv<=0&&ov(box(e),pbox())){hurt(e.k?25:12);P.x=Math.max(22,Math.min(W-22,P.x+d*45));P.vy=-300;e.x-=d*30}}}
 for(let i=EB.length-1;i>=0;i--){const b=EB[i];b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(b.x<-20||b.x>W+20||b.y<-20||b.y>GY){EB.splice(i,1);continue}
  if(inb(b.x,b.y,pbox())){EB.splice(i,1);hurt(8)}}
 for(let i=PK.length-1;i>=0;i--){const k=PK[i];k.vy+=900*dt;k.y=Math.min(k.y+k.vy*dt,GY-12);
  if(Math.abs(k.x-P.x)<30&&Math.abs(k.y-(P.y-40))<60){PK.splice(i,1);P.hp=Math.min(100,P.hp+20);snd('heal')}}
 for(let i=PT.length-1;i>=0;i--){const q=PT[i];q.vy+=800*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.l-=dt;if(q.l<=0)PT.splice(i,1)}
 shake*=.88}

/* VẼ */
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))};
const U=(x,y,w,h,c,s)=>{g.fillStyle=c;g.fillRect(Math.round(x*s),Math.round(y*s),Math.ceil(w*s),Math.ceil(h*s))};
function drawPlayer(){
 const air=P.y<GY-1,mv=Math.abs(P.vx)>1,lg=air?7:(mv?Math.sin(P.a*12.7)*9:0);
 g.save();g.translate(P.x|0,P.y|0);g.scale(P.f,1);
 if(P.inv>0&&((P.inv*20)|0)%2)g.globalAlpha=.4;
 R(-12+lg,-32,12,26,'#2f3a6b');R(2-lg,-32,12,26,'#2a3260');R(-14+lg,-8,15,8,'#1b1b22');R(-lg,-8,15,8,'#1b1b22');
 R(-16,-70,32,40,'#3a7bd5');R(-16,-34,32,5,'#22305a');
 R(-12,-100,24,28,'#e4b090');R(-14,-104,28,12,'#1e1a22');R(-14,-96,6,16,'#1e1a22');R(3,-90,5,5,'#111');R(8,-80,6,2,'#a05a40');
 g.save();g.translate(2,-SH);g.rotate(Math.atan2(M.y-(P.y-SH),Math.abs(M.x-P.x)));
 R(0,-5,17,10,'#a9a9ad');R(0,2,17,3,'#8e8e93');R(17,-4,6,8,'#e4b090');
 R(20,-6,26,9,'#23232b');R(42,-5,8,6,'#555566');R(24,2,8,9,'#23232b');
 if(P.fl>0){R(50,-6,9,10,'#ffd24a');R(57,-3,6,4,'#fff')}
 g.restore();g.restore()}
function drawZ(e){const t=TY[e.k],s=t.s,fl=e.fl>0,sw=Math.sin(e.a*10);
 const c1=fl?'#fff':t.c1,c2=fl?'#fff':(e.k?'#3b2a55':'#2f3a55'),bd=fl?'#fff':(e.k?'#7a3a5a':'#4f6a40');
 g.save();g.translate(e.x|0,e.y|0);g.scale(e.f,1);
 U(-2+sw*3,-12,4,12,c2,s);U(-2-sw*3,-12,4,12,c2,s);U(-5,-24,10,12,bd,s);U(-5,-17,10,2,c2,s);
 U(-4,-32,8,8,c1,s);U(-4,-33,5,2,'#2a2a2a',s);U(1,-29,2,2,'#ff3030',s);U(0,-26,4,1,'#300',s);U(3,-23,9,3,c1,s);g.restore()}
function drawDrone(e){const fl=e.fl>0,x=e.x,y=e.y;
 R(x-18,y-6,36,12,fl?'#fff':'#6d7a8a');R(x-14,y+6,28,3,'#3a4250');R(x-4,y-3,8,6,'#ff3030');
 const w=(T*30|0)%2?44:30;R(x-w/2,y-12,w,3,'#bcc7d4');R(x-2,y-9,4,3,'#3a4250');R(x-14,y+9,4,4,'#3a4250');R(x+10,y+9,4,4,'#3a4250')}
function drawHeart(x,y){const h=[[0,1,1,0,1,1,0],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[0,1,1,1,1,1,0],[0,0,1,1,1,0,0],[0,0,0,1,0,0,0]],by=Math.sin(T*5)*3;
 h.forEach((row,j)=>row.forEach((v,i)=>{if(v)R(x-14+i*4,y-12+j*4+by,4,4,j==0&&i==1?'#ff9aa8':'#ee3355')}))}
function drawFace(fx){R(14,14,60,85,'#f0b54a');R(19,19,50,75,'#2a2f6b');R(24,72,40,22,'#3a7bd5');
 R(29,32,30,38,'#e4b090');R(27,26,34,12,'#1e1a22');R(27,30,6,22,'#1e1a22');
 if(fx==4){R(35,47,3,3,'#111');R(38,50,3,3,'#111');R(47,47,3,3,'#111');R(50,50,3,3,'#111')}else{R(36,47,4,5,'#111');R(48,47,4,5,'#111')}
 if(fx==3)R(38,59,12,6,'#7a2a2a');else if(fx==2)R(38,60,12,3,'#a05a40');else if(fx==5||fx==7)R(40,62,8,2,'#a05a40');else R(40,60,8,2,'#a05a40')}
function draw(){
 g.save();if(shake>.3)g.translate(rnd(-shake,shake),rnd(-shake,shake));
 g.drawImage(bg,0,0);PK.forEach(k=>drawHeart(k.x,k.y));E.forEach(e=>e.k==2?drawDrone(e):drawZ(e));drawPlayer();
 g.strokeStyle='#ffe066';g.lineWidth=4;B.forEach(b=>{g.beginPath();g.moveTo(b.x-b.vx*.02,b.y-b.vy*.02);g.lineTo(b.x,b.y);g.stroke()});
 EB.forEach(b=>{R(b.x-5,b.y-5,10,10,'#ff3a3a');R(b.x-2,b.y-2,4,4,'#fff')});PT.forEach(q=>R(q.x,q.y,q.s,q.s,q.c));g.restore();
 if(state=='play'){g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(M.x,M.y,11,0,7);
  g.moveTo(M.x-17,M.y);g.lineTo(M.x-6,M.y);g.moveTo(M.x+6,M.y);g.lineTo(M.x+17,M.y);g.moveTo(M.x,M.y-17);g.lineTo(M.x,M.y-6);g.moveTo(M.x,M.y+6);g.lineTo(M.x,M.y+17);g.stroke()}
 const fx=state=='over'?4:P.inv>.5?5:P.fl>0||M.d&&state=='play'?3:wb>0&&state=='play'?2:P.hp<30?7:0;
 drawFace(fx);
 R(82,18,212,30,'#000a');R(86,22,204,22,'#400');R(86,22,204*P.hp/100,22,P.hp>50?'#3c6':P.hp>25?'#eb3':'#e33');
 g.font='bold 15px monospace';g.fillStyle='#fff';g.textBaseline='middle';g.textAlign='left';g.fillText('LÂM VŨ  '+Math.ceil(P.hp),94,34);
 g.textAlign='right';g.font='bold 20px monospace';g.fillText('ĐIỂM '+score,W-20,30);
 g.font='14px monospace';g.fillStyle='#b9c3ee';g.fillText('ĐỢT '+wv+'  ·  KỶ LỤC '+Math.max(best,score),W-20,54);g.fillText('♪ M: '+(musicOn?'BẬT':'TẮT'),W-20,76);
 if(wb>0&&state=='play'){g.textAlign='center';g.font='bold 44px monospace';g.fillStyle='#000';g.fillText('ĐỢT '+wv,W/2+3,153);g.fillStyle='#f0b54a';g.fillText('ĐỢT '+wv,W/2,150)}}
let last=0;
function loop(ts){const dt=Math.min(.05,(ts-last)/1000||0);last=ts;if(state=='play')upd(dt);else T+=dt;draw();requestAnimationFrame(loop)}
$('bt').onclick=()=>{initAudio();reset();state='play';$('ov').style.display='none'};
requestAnimationFrame(loop);
