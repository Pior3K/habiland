const LN={};LINES.forEach(l=>LN[l.id]=l);
const talk=(id,t)=>{const l=LN[id],k=(t-l.t)*24;if(k<0||k>=l.env.length)return 0;const i=k|0;return cl(lerp(l.env[i],l.env[Math.min(i+1,l.env.length-1)],k-i)*1.15)};
const im=(b,x,y)=>c.drawImage(b,x,y);
const cam=(z,px,py,f,r=0)=>{c.save();c.translate(540,960);c.rotate(r);c.scale(z,z);c.translate(-px,-py);f();c.restore()};
const LS={gold:{sh:'rgba(74,20,90,.36)',dx:-18,dy:-10,rim:'rgba(255,214,130,.85)',rx:-8,ry:5},room:{sh:'rgba(44,14,50,.4)',dx:18,dy:-10,rim:'rgba(255,232,170,.7)',rx:7,ry:6},night:{sh:'rgba(14,8,50,.55)',dx:-20,dy:-10,rim:'rgba(255,180,90,.8)',rx:-7,ry:5},day:{sh:'rgba(36,20,70,.3)',dx:-18,dy:-12,rim:'rgba(255,250,200,.6)',rx:-6,ry:6}};
const light=n=>Object.assign(L,LS[n]);
const grade=(op,fill)=>{c.save();c.globalCompositeOperation=op;c.fillStyle=fill;c.fillRect(0,0,W,H);c.restore()};
function street(t,px,z,dof,f){im(dof?B.skyB:B.sky,-210+px*.1,-120);im(dof?B.blokB:B.blok,-210+px*.3,-60);im(dof?B.streetB:B.street,-210+px*.6,0);f()}
const goldG=()=>{grade('soft-light',lg(1080,300,0,1700,'rgba(255,200,90,.5)','rgba(255,120,90,.12)','rgba(80,40,150,.4)'));grade('screen',rg(980,560,900,'rgba(255,190,100,.28)','rgba(255,150,90,0)'))};
const curbCU=(w,e,t,u,o={})=>{light('gold');const px=w=='bolo'?40:-150;cam(1.06+u*.035,540,960,()=>{im(B.skyB,-210+px*.2,-330);im(B.blokB,-210+px*.6,-330);im(B.streetB,-210+px,-400);c.fillStyle=lg(0,1500,0,1700,'rgba(66,44,86,0)','rgba(66,44,86,1)');c.fillRect(-100,1500,1300,600);
  // bokeh
  c.save();c.globalCompositeOperation='screen';const r=rng(w=='bolo'?3:8);for(let i=0;i<14;i++){const R=20+r()*50;c.fillStyle=`rgba(255,${170+r()*70|0},120,.2)`;c.fill(el(r()*1080,300+r()*800+Math.sin(t*.6+i)*12,R))}c.restore();
  at(540+(o.x||0),940+(o.y||0),()=>bust(w,e,t,o),1.52,(e.tilt||0)*.03);if(o.fg)o.fg()});goldG()};
function coin(x,y,s,r=0,sx=1){at(x,y,()=>{S(el(0,0,60),'#cdd3da',{k:.5,lw:6});S(el(0,0,42),'#f0b93f',{k:.4,lw:4});c.fillStyle='#8a5a1a';c.textAlign='center';c.font='800 52px Baloo';c.fillText('5',0,14);c.font='800 17px Baloo';c.fillText('ZŁ',0,31);ln(P('M-50,-10A51,51 0 0 1 -14,-49'),5,'rgba(255,255,255,.9)');const q=rng(2);for(let i=0;i<24;i++){const a=i/24*TAU;ln(`M${Math.cos(a)*53},${Math.sin(a)*53}L${Math.cos(a)*58},${Math.sin(a)*58}`,2,'rgba(60,60,90,.5)')}},s*sx,r,s)}
function cup(t,k,inner){ // k: czas od plusku
 S('M330,980H750L700,1530Q540,1566 380,1530Z','#f4e9da',{dx:-44,in(){c.fillStyle='#b97a4e';c.fill(P('M330,1110H750L722,1400H358Z'));for(let x=340;x<760;x+=20)ln(`M${x},1110L${lerp(540,x,.9)},1400`,3,'rgba(80,36,30,.28)');c.fillStyle='rgba(110,60,30,.5)';c.fill(P('M400,970q10,120 18,130q12,-6 14,-130Z'))}});
 at(540,1290,()=>{c.fillStyle='#3a1f2a';c.textAlign='center';c.font='400 112px Caveat';c.fillText('Bolo',0,20);ln('M-86,46q90,-18 176,-4',7,'#3a1f2a')},1,-.05);
 S(el(540,980,212,66),'#fff6e8',{k:.3});c.save();c.clip(el(540,986,190,54));c.fillStyle=lg(350,0,730,0,'#3a1c18','#7a4526','#c98a4e');c.fillRect(300,900,480,160);
 for(let i=0;i<3;i++){const q=k-i*.16;if(q>0&&q<1.5){c.globalAlpha=1-q/1.5;ln(el(540,990,20+q*190,6+q*54),6,'#ffd9a0')}}c.globalAlpha=1;ln('M380,1000q50,30 120,30',5,'rgba(255,230,190,.5)');c.restore();if(inner)inner()}
function groundCU(px){cam(1.55,540+px,1300,()=>{im(B.skyB,-210,-120);im(B.blokB,-210,-60);im(B.streetB,-210,0)});S('M-20,1440H1100V1640H-20Z','#e6c3b0',{k:1});S('M-20,1640H1100V1960H-20Z','#7a5474',{sh:0,rim:0});speck(1080,1960,0,1,[],3);const r=rng(6);for(let i=0;i<260;i++){c.fillStyle=['rgba(90,40,80,.3)','rgba(255,230,190,.35)'][i&1];c.fillRect(r()*1080,1450+r()*460,3+r()*8,3+r()*4)}ln('M140,1450l30,60l-26,50l20,70',5,'rgba(60,25,60,.5)');
 c.fillStyle='rgba(50,16,70,.38)';c.fill(P('M390,1520Q200,1560 -60,1620V1690Q400,1640 660,1540Z'))}
const SH=[
[0,(t,u)=>{light('gold');cam(1.12+u*.1,540,1040,()=>{groundCU(0);const h=.9;const y=t<.45?660:lerp(660,1000,((t-.45)/.45)**2);const f=()=>{};
  if(t<h){}cup(t,t-h);if(t>.45&&t<h){c.save();const q=new Path2D();q.rect(0,0,1080,1000);c.clip(q);coin(540,y,1.05,t*9,Math.cos(t*22));c.restore()}
  if(t>h){const r=rng(4),q=t-h;for(let i=0;i<22;i++){const vx=(r()-.5)*620,vy=-500-r()*820,x=540+vx*q,yy=980+vy*q+1900*q*q;if(yy<1700)S(el(x,yy,5+r()*13,8+r()*15),'#8a4e2c',{k:.25,lw:4})}
   if(q<.34){const h=Math.sin(cl(q/.34)*Math.PI);S(`M430,990C456,${985-h*60} 432,${975-h*150} 418,${968-h*190}C462,${975-h*170} 476,${985-h*60} 500,${985-h*50}C520,${985-h*90} 520,${975-h*230} 536,${965-h*290}C556,${975-h*220} 556,${985-h*90} 580,${985-h*50}C604,${985-h*60} 622,${975-h*160} 664,${968-h*200}C644,${975-h*130} 628,${985-h*50} 650,990Q540,1030 430,990Z`,'#8a4e2c',{k:.4,lw:5})}}
  if(t<1.5){const o=ez(t,.75,1.4);if(t<=.45)coin(540,660,1.05,0);hand(610+o*500,440-o*260,3.45,2,WHO.maja.skin,t<.42?'pinch':'open',WHO.maja.cloth)}});goldG()}],
[1.9,(t,u)=>{const q=t-1.9,fr=t>4.25,T=fr?4.25:t;curbCU('bolo',{turn:-.12,lx:q<.7?-.5:.1,ly:q<.7?.9:-.5,lid:q<.7?.5:.36,brow:q<.8?0:.5,browR:.6,m:talk('b1',T),tilt:-.4},T,Math.min(u,.6),{fg(){at(285,1290,()=>{c.translate(-540,-1250);cup(0,-1)},.5,-.06);hand(320,1370,.5,1.45,WHO.bolo.skin,'fist',WHO.bolo.cloth)}});
  if(fr){const f=t-4.25;grade('saturation','rgba(120,120,120,.85)');grade('multiply','rgba(216,170,120,.55)');if(f<.12)grade('source-over',`rgba(255,255,255,${1-f/.12})`);const s=back(f,.12,.4);if(s>.02)at(540,640,()=>{c.fillStyle='#ffd23f';c.beginPath();c.moveTo(-440,-110);c.lineTo(456,-134);c.lineTo(436,120);c.lineTo(-452,134);c.fill();ln('M-440,-110L456,-134L436,120L-452,134Z',9);c.fillStyle=INK;c.textAlign='center';c.font='400 136px Caveat';c.fillText('8 godzin',0,-8);c.fillText('wcześniej',0,104)},s,-.05)}}],
[5.7,(t,u)=>{light('day');cam(1.02+u*.13,560,1080,()=>{im(B.dzialka,-210,-60);smoke(690,470,t+20,12,480,130,.8,.6);smoke(395,1060,t+9,12,560,120,1,.7);
  const b=t*2.2;at(300+t*46,1330+Math.sin(b*2)*40,()=>{const f=Math.abs(Math.sin(t*16));for(const s of[-1,1])S(el(s*22*f,0,22*f+2,28),'#fff0a8',{k:.2,lw:4});ln('M0,-22V24',6)},1,.3);
  shaft(900,0,260,100,1900,500,.35,t)});grade('soft-light',lg(1080,0,0,1920,'rgba(255,226,130,.5)','rgba(40,80,130,.35)'))}],
[8.9,(t,u)=>{light('room');cam(1.12+u*.06,560-u*30,1180,()=>{im(B.room,-210+u*14,-60);im(B.bed,-90,870);
  // Bolo leży
  S('M60,1190Q40,1110 130,1096H330Q400,1110 390,1200Z','#e9dfd0',{k:.7});
  limbs([[[[250,1120],[90,1050],[170,1000]],74]],WHO.bolo.cloth);
  at(300,1080,()=>bust('bolo',{turn:.3,lid:.62,lx:.4,ly:-.5,smile:t>11?.35:.1,smirk:1,noblink:t<9.6},t,{headOnly:1}),.92,-1.08);
  S(`M430,1190C420,1040 520,${1020+Math.sin(t*1.9)*7} 640,${1026+Math.sin(t*1.9)*7}C760,1040 800,960 890,960C960,960 990,1070 1080,1090L1130,1196Z`,'#5a6fa8',{dx:14,in(){for(let i=0;i<14;i++)ln(`M${430+i*62},900l-60,340`,14,i&1?'rgba(255,214,130,.35)':'rgba(30,30,90,.25)');ln('M400,1110q360,-60 740,40',14,'rgba(255,214,130,.3)')}});
  S('M1080,1110q80,-34 96,20q10,60 -80,64Z',WHO.bolo.skin,{k:.4});[0,1,2].forEach(i=>ln(`M${1164+i*3},${1122+i*18}l-16,2`,4));
  smoke(360,960,t+30,16,800,240,1.1,1);shaft(180,440,360,560,1500,620,.6,t)});grade('soft-light',lg(0,0,1080,1920,'rgba(255,210,120,.4)','rgba(50,20,90,.5)'))}],
[12.3,(t,u)=>{light('room');const q=t-12.3,a=q<1.25,sn=a?ez(q,.35,.6)-ez(q,.8,1):ez(q,1.55,1.75)-ez(q,2,2.2);const jj=sn>.8?Math.sin(t*70)*4:0;const bad=a?q>.85:q>2.05;
  cam(1.05+u*.04,540,960,()=>{im(B.roomB,-210,-60);at(540,900+jj,()=>bust('bolo',{turn:a?-.45:.45,lx:a?-.7:.7,ly:.4,lid:bad?.75:.35,ang:bad?.9:0,brow:bad?-.3:.4,sad:bad?1.1:.3,tilt:a?-1*sn:sn},t),1.4);
  const sx=a?lerp(230,330,sn):lerp(860,760,sn),sy=lerp(1400,1180,sn);const col=a?'#d8d0c0':'#7a4f7d';
  at(sx,sy+jj,()=>{const w=Math.sin(t*5)*10;S(`M-150,-60Q-90,-130 0,-90Q90,-130 150,-60L${210+w},40L${140+w},90L120,40L${130+w},460Q0,${490+w} ${-130+w},460L-120,40L${-140+w},90L${-210+w},40Z`,col,{k:1.2,in(){c.fillStyle='rgba(110,90,20,.38)';c.fill(el(-30,130,60,40,.4));c.fill(el(60,300,44,30));c.fillStyle=a?'#d9503f':'#ffd23f';c.textAlign='center';c.font='400 66px Caveat';c.fillText(a?'LATO 09':'RYBY!',0,230)}});ln(`M-70,60q-16,120 10,210M80,20q20,120 0,180`,5,'rgba(36,21,43,.4)')},1.15,a?.12:-.12);
  hand(sx-10,sy-60,a?.35:-.35,1.5,WHO.bolo.skin,'fist');
  // opary
  c.save();c.globalAlpha=.8;for(let i=0;i<4;i++){const h=((t*.8+i*.25)%1);c.globalAlpha=Math.sin(h*3.14)*.8;ln(`M${sx-120+i*80},${sy-h*260-90}q26,-26 0,-54q-26,-26 0,-54`,10,'#b7cf5a')}c.restore();shaft(100,0,300,500,1900,600,.35,t)});
  if(q>2.45)at(540,520,()=>{c.fillStyle='#fff';c.textAlign='center';c.font='400 120px Caveat';c.lineWidth=22;c.strokeStyle=INK;c.strokeText('może być.',0,0);c.fillText('może być.',0,0)},back(q,2.45,2.65),-.06);grade('soft-light','rgba(255,190,100,.22)')}],
[15.3,(t,u)=>{light('room');const q=t-15.3,ph=(q%1.25)/1.25,up=ez(ph,.1,.4)-ez(ph,.75,1),ch=ph>.5||q>1.25&&ph<.3;cam(1.05+u*.05,540,960,()=>{im(B.roomB,-300,-60);at(540,860,()=>bust('bolo',{turn:.08,ly:up>.5?.3:.6,lx:-.2,lid:.5,m:up>.6&&ph<.52?.9:ch?Math.abs(Math.sin(t*13))*.2:0,brow:.1},t),1.4);
  const fx=lerp(640,570,up),fy=lerp(1330,1062,up);
  at(540,1500,()=>{S('M-330,-120H330L300,190Q0,250 -300,190Z','#b9493f',{dx:40,in(){c.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<7;i++){c.fill(el(-270+i*90,60,16));c.fill(el(-225+i*90,110,8))}c.fillStyle='rgba(30,10,30,.6)';c.fill(el(-200,176,40,20));c.fill(el(230,-70,26,14))}});S(el(0,-120,332,74),'#8f342f',{k:.4});c.save();c.clip(el(0,-114,304,58));c.fillStyle='#f0c070';c.fillRect(-340,-220,700,200);const r=rng(6);for(let i=0;i<110;i++){const a=r()*TAU,d=Math.sqrt(r())*300;S(P(`M0,-14Q24,-12 18,10Q-6,22 -20,4Q-22,-10 0,-14Z`),'#f0b050',{lw:0,sh:0,rim:0});at(Math.cos(a)*d,-114+Math.sin(a)*d*.2,()=>S('M0,-16Q28,-14 20,12Q-6,24 -24,4Q-24,-12 0,-16Z',['#e9a13f','#f5c469','#d98a34'][i%3],{k:.2,lw:3}),1,r()*6)}c.restore();limbs([[[[-330,-60],[-420,-40],[-410,50],[-310,60]],30]],'#3a2b40')});
  at(fx,fy,()=>{limbs([[[[0,30],[0,300]],16],[[[-24,-40],[-22,10],[0,34],[22,10],[24,-40]],9],[[[-8,-44],[-8,20]],8],[[[8,-44],[8,20]],8]],'#c9d1da',{lw:5});if(up>.05&&ph<.52)S('M0,-60Q30,-58 22,-32Q-6,-20 -26,-40Q-26,-56 0,-60Z','#e9a13f',{k:.2,lw:4})},1.1,-.5);
  hand(fx+140,fy+255,-.75,1.5,WHO.bolo.skin,'fist',WHO.bolo.cloth);
  if(ph>.3){const r=rng(q*.8|0);for(let i=0;i<4;i++){const y=1080+(ph-.3)*(900+r()*700);if(y<1420)at(520+r()*120,y,()=>S('M0,-14Q24,-12 18,10Q-6,22 -20,4Q-22,-10 0,-14Z','#e9a13f',{k:.2,lw:3}),1,ph*9+i)}}
  shaft(100,0,300,500,1900,600,.4,t)});grade('soft-light','rgba(255,190,100,.22)')}],
[17.8,(t,u)=>{light('room');const q=t-17.8;cam(1.05+u*.06,540,960,()=>{c.fillStyle='#5a6fa8';c.fillRect(-100,-100,1300,2200);for(let i=-20;i<30;i++){ln(`M${i*110},-100l-300,2200`,40,i&1?'rgba(255,214,130,.25)':'rgba(30,30,90,.22)')}for(let i=0;i<14;i++)ln(`M-100,${i*170}q600,90 1300,-30`,36,i&1?'rgba(255,214,130,.2)':'rgba(30,30,90,.2)');
  ln('M80,300Q500,420 1000,240M60,1600Q400,1480 620,1700',12,'rgba(20,20,70,.3)');const r=rng(4);for(let i=0;i<30;i++)at(r()*1080,r()*1920,()=>S('M0,-14Q24,-12 18,10Q-6,22 -20,4Q-22,-10 0,-14Z','#e9a13f',{k:.2,lw:3}),.8,r()*6);
  // zapalniczka, bilet
  at(200,1480,()=>{S(rr(-38,-90,76,190,16),'#d9503f',{k:.6});S(rr(-36,-136,72,50,8),'#c9d1da',{k:.3})},1.1,.5);at(890,420,()=>{S(rr(-90,-140,180,280,6),'#f3e4cf',{k:.5});c.fillStyle=INK;c.font='800 34px Baloo';c.textAlign='center';c.fillText('WEZWANIE',0,-80);for(let i=0;i<6;i++)c.fillRect(-66,-50+i*26,110+(i*37%30),6)},1,.25);
  const f=ez(q,1.7,2.05),vib=q<1.7&&(q%.9)<.55?Math.sin(t*90)*7:0,sx=Math.cos(f*Math.PI);
  at(540+vib,960-Math.sin(f*Math.PI)*90,()=>{c.fillStyle='rgba(20,10,60,.4)';c.fill(rr(-250,-440,540,960,70));S(rr(-250,-480,500,960,64),'#2a2233',{k:.6,lw:9});
   if(sx>0){c.save();c.clip(rr(-226,-456,452,912,46));c.fillStyle=lg(0,-460,0,460,'#5b3f8f','#c0567c','#f0a070');c.fillRect(-240,-460,480,920);c.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<3;i++)c.fill(el(0,-130,130+((q*1.1+i/3)%1)*150));S(el(0,-130,112),'#ffd9a0',{k:.6});c.font='100px Baloo';ln('M0,-90C-70,-140 -46,-196 0,-164C46,-196 70,-140 0,-90Z',8,'#d9503f');c.fillStyle='#d9503f';c.fill(P('M0,-90C-70,-140 -46,-196 0,-164C46,-196 70,-140 0,-90Z'));
     c.fillStyle='#fff';c.textAlign='center';c.font='800 104px Baloo';c.fillText('MAMA',0,90);c.font='800 38px Baloo';c.fillStyle='rgba(255,255,255,.85)';c.fillText('14 nieodebranych',0,146);S(el(-112,310,62),'#e5483f',{k:.3});S(el(112,310,62),'#3fb86b',{k:.3});for(const s of[-1,1])at(s*112,310,()=>ln('M-26,14Q0,-22 26,14',15,'#fff'),1,s<0?0:-2.2);
     ln('M226,-300L90,-190L130,-100L20,-20M90,-190L-30,-250',3,'rgba(255,255,255,.6)');c.restore()}
   else{c.scale(-1,1);S(rr(-250,-480,500,960,64),'#3f5f73',{k:.8,lw:9});S(rr(-210,-440,150,190,34),'#2a2233',{k:.3});[[-160,-392],[-108,-330]].forEach(([x,y])=>S(el(x,y,30),'#12101c',{k:.2}));at(30,120,()=>{S(el(0,0,120),'#ffd23f',{k:.5});ln('M-44,-20v14M44,-20v14M-50,44Q0,20 50,44',12)},1,.15);at(110,-260,()=>{S(rr(-90,-36,180,72,10),'#fff',{k:.3});c.fillStyle='#d9503f';c.font='400 58px Caveat';c.textAlign='center';c.fillText('NIE MA',0,20)},1,-.12)}},Math.abs(sx)<.02?.02:sx,-.08,1);
  // spłaszczenie robi dłoń
  const hx=lerp(1350,780,ez(q,1.05,1.65)-ez(q,2.15,2.7));hand(hx,1150,-1.15,2,WHO.bolo.skin,'open',WHO.bolo.cloth)});grade('soft-light',lg(0,0,1080,1920,'rgba(255,220,150,.45)','rgba(40,20,90,.45)'))}],
[20.8,(t,u)=>{light('day');const m=talk('k1',t),inn=back(t,20.8,21.15);cam(1.04+u*.05,540,960,()=>{im(B.garden,-210,-60);at(lerp(1100,585,inn),900,()=>bust('zyga',{turn:-.25,m,smile:.7,brow:.5+m*.4,lx:-.4,tilt:Math.sin(t*3)*.5},t),1.32);
  hand(300,1130+Math.sin(t*8)*14,-.2+Math.sin(t*8)*.2,1.4,WHO.zyga.skin,'open',WHO.zyga.cloth);
  // framuga
  L.rim=0;S('M-60,-60H150V2000H-60Z','#8a5a3e',{dx:-40});S('M930,-60H1160V2000H930Z','#6e4334',{dx:-40});S('M-60,-60H1160V190H-60Z','#7a4a38',{k:1});for(let i=0;i<5;i++){ln(`M${10+i*28},190q8,700 -6,1800`,3,'rgba(40,12,30,.4)');ln(`M${960+i*34},190q8,700 -6,1800`,3,'rgba(40,12,30,.4)')}S(rr(970,1000,70,130,10),'#d9b04a',{k:.3});S(el(1005,1040,20),'#f0cf70',{k:.2});
  smoke(200,1900,t+5,12,1300,420,.8,1.4)});grade('soft-light',lg(0,0,0,1920,'rgba(255,236,170,.4)','rgba(50,20,90,.4)'))}],
[23.9,(t,u)=>{light('room');const m=talk('b2',t);cam(1.1+u*.05,540,960,()=>{im(B.roomB,-140,-60);at(540,960,()=>bust('bolo',{turn:.3,m,lid:t<24.5?.95:.56,smile:t>25.4?.6:.2,smirk:1,lx:.6,brow:.2,noblink:1},t),1.55,.02);smoke(330,1500,t+30,16,1400,420,1.3,1.5);smoke(760,1700,t+50,14,1500,420,1.2,1.6);shaft(100,0,300,500,1900,600,.4,t)});grade('soft-light',lg(0,0,1080,1920,'rgba(255,210,120,.4)','rgba(50,20,90,.4)'))}],
[26.2,(t,u)=>{light('room');const d=ez(t,30.2,33.4),z=lerp(1.0,1.34,ez(t,26.2,34));const ck=[30.9,31.7,32.5];let sp=0;ck.forEach(k=>{if(t>=k&&t<k+.16)sp=1-(t-k)/.16});
  cam(z,560,lerp(1080,1010,ez(t,29,34)),()=>{im(B.room,-210,-60);im(B.bed,-90,1010);const vo=t<30.3;
  at(560,810,()=>bolofull({turn:0,lid:lerp(.5,.42,d),ly:t>30.4?.85:.1,lx:vo?Math.sin(t*.9)*.5:0,smile:vo?.35:0,sad:d*.9,brow:-d*.2,ang:-d*.7,tilt:.3},t,{grip:ez(t,30.3,30.8)}),.95);
  if(t>30.5)at(650,1135,()=>{S(rr(-15,-52,30,66,6),'#d9503f',{k:.2,lw:5});S(rr(-14,-68,28,18,3),'#c9d1da',{k:.1,lw:4});if(sp){c.save();c.globalCompositeOperation='screen';c.fillStyle=rg(0,-80,170,'rgba(255,220,130,.9)','rgba(255,150,60,0)');c.globalAlpha=sp;c.fillRect(-200,-280,400,400);c.restore();const r=rng(t*24|0);for(let i=0;i<9;i++){const a=-1.57+(r()-.5)*2.4,l=30+r()*50;ln(`M${Math.cos(a)*16},${-72+Math.sin(a)*16}L${Math.cos(a)*l},${-72+Math.sin(a)*l}`,4,'#ffe9a0')}}},1,.12);
  smoke(900,1200,t+30,10,900,200,.8*(1-d),1);shaft(180,440,360,560,1500,620,.55*(1-d*.8),t)});
  grade('soft-light',lg(0,0,1080,1920,'rgba(255,210,120,.4)','rgba(50,20,90,.5)'));if(d>0){grade('saturation',`rgba(128,128,128,${d*.6})`);grade('multiply',`rgba(110,110,170,${d*.6})`)}}],
[34.6,(t,u)=>two(t,1.0+u*.05,{turn:.45,lx:.8,ly:-.7,brow:.4,lid:.38},{turn:-.4,lx:-.7,ly:.8,m:talk('m1',t),brow:t<36.8?.9:.3,ang:-.6,sad:t>38?.7:0,browR:t>37?.4:0},0)],
[38.3,(t,u)=>curbCU('bolo',{turn:.35,lx:.7,ly:-.6,m:talk('b3',t),browR:.9,lid:.32},t,u)],
[39.4,(t,u)=>curbCU('maja',{turn:-.3,lx:t<39.75?.8:-.4,ly:t<39.75?-.4:.3,m:talk('m2',t),brow:.7,ang:-.8,smile:t>40.1?.5:0,smirk:1},t,u,{y:-20})],
[40.6,(t,u)=>curbCU('bolo',{turn:.3,lx:.6,ly:-.5,m:talk('b4',t),ang:.9,brow:-.25,lid:.3,sad:.6},t,u)],
[42.5,(t,u)=>curbCU('maja',{turn:-.25,lx:-.4,ly:.3,m:talk('m3',t),browR:.9,smile:.4,smirk:1,tilt:.8},t,u,{y:-20})],
[44.7,(t,u)=>{const q=t-44.7;curbCU('bolo',{turn:lerp(.3,-.25,ez(q,.5,.8)),lx:q<.55?.6:q<1.2?-.9:q<1.7?.9:.0,ly:q<.55?-.4:q<1.2?-.4:q<1.7?-.6:.5,m:talk('b5',t),brow:q>1.2&&q<1.9?.5:0,ang:-.5,sad:.6,lid:.36,noblink:q<1.6},t,u*2.4,{fg(){if(q>.7&&q<2.2){at(800,1370,()=>{const w=Math.sin(t*4)*4;c.save();c.restore()});}}})}],
[48.6,(t,u)=>{const s=ez(t,49.3,50.2),la=t<50.3;two(t,1.05+u*.12,{turn:.4,lx:.8,ly:lerp(-.6,.0,s),lid:.36,brow:t>50?.5:0,smile:t>51.5?.25:0},{turn:-.45,lx:-.6,ly:.2*(1-s),smile:la?1:.6,m:la&&t<49.5?.5+Math.sin(t*24)*.35:talk('m4',t),tilt:la?-.6+Math.sin(t*12)*.3:.2,brow:.3},s)}],
[54.2,(t,u)=>curbCU('bolo',{turn:.35,lx:.7,ly:-.05,m:talk('b6',t),brow:.9,lid:.18,ang:-.5},t,u)],
[55.7,(t,u)=>curbCU('maja',{turn:-.35,lx:-.6,ly:0,m:talk('m5',t),brow:.5,browL:.5,smile:.6,smirk:1,tilt:-.5},t,u,{y:-10})],
[57.1,(t,u)=>curbCU('bolo',{turn:.2,lx:t<58.2?.6:-.3,ly:t<58.2?-.1:.5,m:talk('b7',t),lid:.5,sad:.4,tilt:.4},t,u)],
[59.3,(t,u)=>{const s=1-ez(t,59.35,59.9),run=t>61.35,x=run?(t-61.35)*(260+(t-61.35)*330):0;two(t,1.12-u*.07,{turn:.5+Math.min(.4,x/900),lx:1,ly:-.2,brow:.6,lid:.25,smile:t>62?.5:0},{turn:run?.9:-.35,lx:run?.8:-.5,ly:run?0:.5,smile:.8,m:talk('m6',t),wave:run?0:0,tilt:.2},s,run,x)}],
[63.3,(t,u)=>{light('gold');const q=t-63.3,k=ez(q,.45,1.25);cam(1.12+u*.06,540,1000-k*60,()=>{groundCU(0);const y=lerp(1060,620,k);cup(t,q-.45,()=>{});c.save();const p=new Path2D();p.rect(-100,-200,1300,1190);p.ellipse(540,988,190,52,0,0,Math.PI);c.clip(p);coin(540,y,1.15,.1);hand(566,y-160,3.2,1.9,WHO.bolo.skin,'pinch',WHO.bolo.cloth);c.restore();ln('M352,1002Q540,1080 728,1002',22,'#fff6e8');ln('M335,1000Q540,1092 745,1000',6);
   if(q>.6){for(let i=0;i<5;i++){const h=((q*1.6+i*.23)%1);if(q<1.9&&y+70+h*300<990)S(el(530+i*7,y+72+h*(920-y),6,11),'#8a4e2c',{k:.2,lw:3})}}
   if(k>.9){const g=Math.sin(cl((q-1.2)/.6)*Math.PI);c.save();c.globalCompositeOperation='screen';at(500,y-30,()=>{c.fillStyle=rg(0,0,150,'rgba(255,250,210,1)','rgba(255,220,130,0)');c.fill(P('M0,-190Q8,-8 190,0Q8,8 0,190Q-8,8 -190,0Q-8,-8 0,-190Z'))},g,q);c.restore()}});goldG()}],
[65.3,(t,u)=>{light('night');const q=t-65.3;cam(1.06+u*.06,540,960,()=>{im(B.roomB,-210,-60);grade('multiply','rgba(38,36,92,.86)');c.save();c.globalCompositeOperation='screen';c.fillStyle=rg(880,860,760,'rgba(255,170,80,.75)','rgba(255,130,60,.2)','rgba(255,120,60,0)');c.fillRect(-100,-100,1300,2200);c.restore();
  at(500,800,()=>bust('bolo',{turn:q<1.3?-.35:q<2.4?.35:0,lx:q<1.3?-.7:q<2.4?.7:.3,ly:.95,lid:.42,brow:.1,ang:-.5},t),1.2);
  S('M-60,1330H1140V2000H-60Z','#8a5a3e',{k:1});for(let i=0;i<6;i++)ln(`M-60,${1380+i*i*16+i*30}H1140`,4,'rgba(40,12,30,.5)');
  // lampa
  S('M930,1360H1010V1200H930Z','#4b77a0',{k:.4});S(rr(890,1340,160,40,12),'#4b77a0',{k:.4});S('M880,1210L920,1010H1020L1060,1210Z','#ffd68a',{sh:0});ln(el(970,1330,10),4);
  // ręce
  limbs([[[[270,1240],[150,1370],[400,1420]],100]],WHO.bolo.cloth);hand(436,1424,1.75,1,WHO.bolo.skin,'fist');limbs([[[[730,1240],[860,1370],[640,1400]],100]],WHO.bolo.cloth);hand(600,1404,-1.75,1,WHO.bolo.skin,'fist');
  // skręt nieostry
  c.save();c.filter='blur(5px)';at(250,1600,()=>{S(el(0,0,120,44),'#6b7f8f',{k:.3});limbs([[[[-70,-14],[60,-26]],16]],'#f4ead8',{lw:4})});c.restore();
  c.fillStyle='rgba(20,8,40,.5)';c.fill(el(690,1560,120,30));coin(700,1505,1.25,-.1);
  const g=(Math.sin(t*2)+1)/2;c.save();c.globalCompositeOperation='screen';at(735,1455,()=>{c.fillStyle='rgba(255,245,200,.9)';c.fill(P('M0,-70Q4,-4 70,0Q4,4 0,70Q-4,4 -70,0Q-4,-4 0,-70Z'))},g*.8,t*.4);c.restore();
  // telefon na blacie
  at(480,1700,()=>{S(P('M-210,40L-150,-60H190L250,40Z'),'#2a2233',{k:.3})})});grade('soft-light',rg(860,900,1300,'rgba(255,190,90,.55)','rgba(20,20,90,.6)'))}],
[69.3,(t,u)=>phone(t,u)],
[73.6,(t)=>{c.fillStyle='#07050c';c.fillRect(0,0,W,H)}],
[74.8,(t,u)=>alarm(t,u)],
[77.4,(t,u)=>{c.fillStyle='#07050c';c.fillRect(0,0,W,H);const q=t-77.4;at(540,900,()=>{c.textAlign='center';c.fillStyle='#ffd23f';c.font='400 236px Caveat';c.fillText('Wstanie?',0,30)},back(q,.15,.45)*(1+q*.012),-.05);if(q>.9){c.globalAlpha=ez(q,.9,1.3);coin(540,1160,.95,0,Math.cos((q-.9)*4));c.fillStyle='#fff';c.textAlign='center';c.font='800 56px Baloo';c.fillText('odcinek 2 wkrótce',540,1320);c.globalAlpha=1}}]];
function two(t,z,eb,em,sit,run,x=0){light('gold');cam(z,540,1010,()=>street(t,0,z,0,()=>{
  c.fillStyle='rgba(50,16,80,.4)';c.fill(P('M170,1570Q340,1530 470,1560L330,1640H-60Z'));if(!run)c.fill(P(`M690,1575Q800,1545 900,1580L640,1680H300Z`));
  // gołąb
  const gx=930+Math.sin(t*.5)*50,hb=Math.max(0,Math.sin(t*7))*8;at(gx,1650,()=>{S('M-50,0Q-40,-44 10,-40Q30,-44 34,-70Q56,-84 62,-58Q58,-10 20,14Q-20,24 -50,0Z','#8b8fb0',{k:.3,lw:5});ln('M0,16v22M16,14v22',5,'#e0705a');c.fillStyle='#ffb040';c.fill(el(50+hb*.3,-62,5));ln('M62,-58l16,5',6,'#6b5a50')},.8);
  at(330,1020,()=>bolofull(eb,t,{}),.76);at(150,1518,()=>{c.translate(-540,-1530);cup(0,-1)},.2,0);
  at(765+x,lerp(700,745,0),()=>majafull(em,t,sit,run),.8)}));goldG()}
const DG='#ffd23f';
function phoneFrame(f){S(rr(110,170,860,1560,110),'#1a1626',{k:1,lw:10});c.save();c.clip(rr(142,202,796,1496,84));f();c.restore();S(rr(440,226,200,48,24),'#07050c',{sh:0,rim:0,lw:2})}
function nightBack(t){light('night');c.fillStyle=rg(820,300,1500,'#8a4a3a','#3a2450','#120c28');c.fillRect(-100,-100,1300,2200);const r=rng(5);c.save();c.globalCompositeOperation='screen';for(let i=0;i<10;i++){c.fillStyle='rgba(255,180,90,.16)';c.fill(el(r()*1080,r()*1920,40+r()*70))}c.restore()}
function phone(t,u){const q=t-69.3,pk=q>1.35;cam(1+u*.05,540,960,()=>{nightBack(t);phoneFrame(()=>{c.fillStyle='#120f1f';c.fillRect(100,180,900,1600);c.fillStyle='#fff';c.textAlign='left';c.font='800 40px Baloo';c.fillText('02:14',200,266);c.textAlign='right';c.fillText('9%',876,266);c.textAlign='left';c.font='800 92px Baloo';c.fillText('Budziki',200,420);
   S(el(850,390,48),DG,{k:.2,sh:0,rim:0,lw:0});ln('M850,366v48M826,390h48',10,'#120f1f');
   if(!pk){c.textAlign='center';ln(el(540,860,96),12,'#4a4562');ln('M540,800v62l40,26',12,'#4a4562');ln('M478,770l-34,30M602,770l34,30',12,'#4a4562');c.fillStyle='#8c86a8';c.font='800 56px Baloo';c.fillText('Brak budzików',540,1050)}
   else{const k=ez(q,1.35,1.6);c.save();c.translate(0,(1-k)*500);S(rr(190,560,700,470,56),'#241f38',{sh:0,rim:0,lw:0});c.save();c.clip(rr(210,600,660,250,10));const wh=(x,val,from,dl)=>{const p=lerp(from,val,1-(1-cl((q-1.5-dl)/.9))**3);for(let i=-2;i<3;i++){const n=Math.round(p)+i,y=770+(n-p)*170;c.globalAlpha=1-Math.min(.85,Math.abs(y-770)/190);c.fillStyle='#fff';c.textAlign='center';c.font='800 190px Baloo';c.fillText(String((n+600)%60).padStart(2,'0'),x,y+20)}c.globalAlpha=1};wh(390,6,14,0);wh(690,30,2,.15);c.fillStyle='#fff';c.font='800 150px Baloo';c.fillText(':',540,778);c.restore();
    const on=ez(q,2.75,2.95);c.fillStyle='#8c86a8';c.textAlign='left';c.font='800 50px Baloo';c.fillText('jutro',240,962);c.fillStyle=on>.5?DG:'#4a4562';c.fill(rr(690,900,150,82,41));c.fillStyle='#fff';c.fill(el(lerp(732,798,on),941,33));c.restore()}});
  const a=ez(q,.6,1.1)-ez(q,1.4,1.8),b=ez(q,2.2,2.65)-ez(q,3.1,3.7);const hx=lerp(1150,880,a)+(b>0?lerp(0,-355,b):0),hy=lerp(2150,640,a)+(b>0?lerp(0,-920,b):0);const tap=Math.sin(cl((q-1.15)/.2)*3.14)+Math.sin(cl((q-2.7)/.2)*3.14);
  hand(hx+20,hy+tap*-22,-.12,1.9,WHO.bolo.skin,'point',WHO.bolo.cloth)});grade('soft-light',rg(700,600,1400,'rgba(255,190,110,.3)','rgba(20,20,90,.45)'))}
function alarm(t,u){const q=t-74.8,sh=Math.sin(t*80)*5*((t%.5)<.34?1:0);cam(1.02+u*.16,540,1060,()=>{nightBack(t);c.save();c.translate(sh,0);phoneFrame(()=>{c.fillStyle=lg(0,200,0,1700,'#2b2a5e','#a0527c','#f39a62');c.fillRect(100,180,900,1600);c.save();c.globalCompositeOperation='screen';for(let i=0;i<3;i++){const k=(q*1.1+i/3)%1;c.globalAlpha=(1-k)*.35;ln(el(540,640,160+k*330),16,'#ffe0a0')}c.restore();c.fillStyle='#fff';c.textAlign='center';c.font='800 250px Baloo';c.fillText('06:30',540,720);c.font='800 54px Baloo';c.fillText('wstawaj, chłopie',540,820);
   S(rr(220,1040,640,230,115),DG,{k:.6});c.fillStyle=INK;c.font='800 104px Baloo';c.fillText('DRZEMKA',540,1190);c.fillStyle='rgba(255,255,255,.18)';c.fill(rr(330,1390,420,130,65));c.fillStyle='#fff';c.font='800 52px Baloo';c.fillText('wyłącz',540,1472)});c.restore();
  const d=ez(q,.35,1),y=lerp(2200,1430,d)-ez(q,1.7,2.5)*62;c.fillStyle='rgba(30,8,50,.35)';c.fill(el(570,y-160,74,40));hand(600+Math.sin(t*31)*7,y+Math.sin(t*23)*7,-.12,2.15,WHO.bolo.skin,'point',WHO.bolo.cloth)})}
function caps(t){const l=LINES.find(l=>t>=l.t-.04&&t<l.t+l.d+.22);if(!l||(l.id=='b1'&&t>4.25))return;const words=l.text.split(' '),n=l.text.length;const maj=l.id[0]=='m',hi=maj?'#5ff0dc':l.id[0]=='k'?'#ff9d7a':'#ffd23f';
 // porcje do 3 słów
 const ch=[];let cur=[],p=0;words.forEach((w,i)=>{cur.push({w,a:p/n,b:(p+w.length+1)/n});p+=w.length+1;if(cur.length==4||/[.!?,]$/.test(w)&&(cur.length>1||/[.!?]$/.test(w))||cur.map(x=>x.w).join(' ').length>20||i==words.length-1){ch.push(cur);cur=[]}});
 const k=(t-l.t)/l.d;const g=ch.find(g=>k<g[g.length-1].b)||ch[ch.length-1];const t0=l.t+g[0].a*l.d,s=.86+.14*back(t,t0-.04,t0+.14);
 at(520,1545,()=>{c.font='800 92px Baloo';c.textAlign='left';const sp=22,ws=g.map(x=>c.measureText(x.w).width);let x=-(ws.reduce((a,b)=>a+b)+sp*(g.length-1))/2;g.forEach((w,i)=>{c.lineWidth=24;c.strokeStyle='#180c20';c.strokeText(w.w,x,8);c.strokeText(w.w,x,0);x+=ws[i]+sp});x=-(ws.reduce((a,b)=>a+b)+sp*(g.length-1))/2;g.forEach((w,i)=>{c.fillStyle=k>=w.a&&k<w.b+.02?hi:'#fff';c.fillText(w.w,x,0);x+=ws[i]+sp})},s)}
const END=79.8;let cv,sm;
function draw(t){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.filter='none';c.lineCap=c.lineJoin='round';let i=SH.length-1;while(SH[i][0]>t+1e-6)i--;const a=SH[i][0],b=(SH[i+1]||[END])[0];
 c.save();SH[i][1](t,(t-a)/(b-a));c.restore();
 if(i!=22&&i!=24){const s=sm.getContext('2d');s.imageSmoothingQuality='high';s.filter='blur(9px) brightness(.9) contrast(1.35)';s.drawImage(cv,0,0,270,480);c.save();c.globalCompositeOperation='screen';c.imageSmoothingQuality='high';c.globalAlpha=.2;c.drawImage(sm,0,0,W,H);c.restore();
  grade('multiply',rg(540,900,1250,'rgba(255,255,255,1)','rgba(250,244,250,1)','rgba(120,84,140,1)'))}
 c.save();c.globalCompositeOperation='soft-light';c.globalAlpha=.16;const f=Math.round(t*12);for(let x=-(f*197%512);x<W;x+=512)for(let y=-(f*311%512);y<H;y+=512)c.drawImage(B.grain,x,y);c.restore();
 caps(t)}
async function init(){await Promise.all([document.fonts.load('800 40px Baloo','aż'),document.fonts.load('400 40px Caveat','aż')]);cv=document.getElementById('c');c=cv.getContext('2d');c.lineCap=c.lineJoin='round';sm=document.createElement('canvas');sm.width=270;sm.height=480;buildBG();return SH.map(s=>s[0])}
