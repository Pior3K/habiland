// tła: malowane raz, potem składane z paralaksą
const speck=(w,h,n,seed,cols,sz=3,a=.12)=>{const r=rng(seed);c.save();c.globalAlpha=a;for(let i=0;i<n;i++){c.fillStyle=cols[r()*cols.length|0];const x=r()*w,y=r()*h;c.save();c.translate(x,y);c.rotate(r()*3);c.fillRect(0,0,sz*(1+r()*9),sz*r()+1);c.restore()}c.restore()};
const leaves=(x,y,R,seed,cols,n=130,sz=26)=>{const r=rng(seed);for(let i=0;i<n;i++){const a=r()*TAU,d=Math.sqrt(r())*R,px=x+Math.cos(a)*d,py=y+Math.sin(a)*d*.82;const k=cl((px-x)/R*.5+.5-(py-y)/R*.45+(r()-.5)*.35,0,.99);c.fillStyle=cols[k*cols.length|0];c.save();c.translate(px,py);c.rotate(r()*6);c.beginPath();c.ellipse(0,0,sz*(.6+r()*.7),sz*(.3+r()*.4),0,0,TAU);c.fill();c.restore()}};
const BW=1500;let B={};
function buildBG(){
 B.sky=mk(BW,1500,()=>{c.fillStyle=lg(0,0,0,1300,'#5a4a9c','#b0609c','#f58a6b','#ffc070','#ffe5a6');c.fillRect(0,0,BW,1500);const r=rng(3);
  for(let i=0;i<46;i++){const x=r()*BW,y=120+r()*720,w=130+r()*330;c.save();c.translate(x,y);c.scale(1,.13);c.fillStyle=rg(0,0,w,`rgba(255,${190+r()*50|0},${150+r()*50|0},.5)`,'rgba(255,160,130,0)');c.fillRect(-w,-w,2*w,2*w);c.restore()}
  c.fillStyle=rg(1010,900,520,'rgba(255,246,200,1)','rgba(255,214,130,.65)','rgba(255,190,110,0)');c.fillRect(400,300,1100,1200);c.fillStyle='#fffbe2';c.fill(el(1010,900,86));
  c.strokeStyle='rgba(60,30,80,.7)';c.lineWidth=5;[[300,420],[360,380],[430,440],[250,470]].forEach(([x,y])=>c.stroke(P(`M${x},${y}q14,-14 24,0q12,-14 26,-2`)))});
 B.blok=mk(BW,1500,()=>{const r=rng(12);const b=(x,y,w,h,col,ac)=>{c.fillStyle=lg(x,0,x+w,0,col,ac);c.fillRect(x,y,w,h);c.fillStyle='rgba(50,20,70,.3)';c.fillRect(x,y,w*.13,h);c.fillStyle='rgba(50,25,70,.75)';c.fillRect(x-6,y-14,w+12,16);
   for(let yy=y+36;yy<y+h-40;yy+=74)for(let xx=x+w*.13+18;xx<x+w-54;xx+=68){const l=r();c.fillStyle=l>.72?'#ffe9a0':l>.4?'#6b4a7c':'#8a5a86';c.fillRect(xx,yy,44,40);c.fillStyle='rgba(255,240,210,.5)';c.fillRect(xx,yy,44,4);c.fillRect(xx+20,yy,4,40);if(l>.9){c.fillStyle='rgba(60,25,70,.8)';c.fillRect(xx+8,yy+14,12,26)}
     if(l<.3){c.fillStyle='#c97b62';c.fillRect(xx-8,yy+40,60,18);if(l<.12)[0,1,2].forEach(i=>{c.fillStyle=['#fff0d8','#5e8fb0','#d95a50'][i];c.fillRect(xx-4+i*18,yy+44,13,22)})}}
   ln(`M${x+w*.6},${y-14}v-70m-22,18h44m-34,18h24`,5,'rgba(50,25,70,.8)')};
  b(-20,480,420,1000,'#a86a8c','#e39a7e');b(420,640,300,900,'#9a6290','#d98d80');b(1120,540,420,1000,'#b8748c','#f2ac82');
  speck(BW,1500,2600,5,['#fff','#40204a'],3,.05)});
 B.street=mk(BW,2100,()=>{leaves(120,960,210,21,['#4b3a63','#6b5470','#8f7a5c','#d1a350','#ffd873'],420);leaves(1320,1000,230,22,['#4b3a63','#6b5470','#8f7a5c','#d1a350','#ffd873'],420);c.fillStyle='#4a2e48';c.fillRect(110,1080,24,240);c.fillRect(1312,1120,26,220);
  // sklepik
  S(rr(560,960,430,330,10),'#e7c9a0',{k:.8});S('M540,960H1010L980,1040H570Z','#d9503f',{k:.6,in(){for(let i=0;i<12;i+=2){c.fillStyle='#fff1d8';c.fillRect(540+i*40,950,40,100)}}});
  S(rr(640,880,270,74,10),'#24305e',{k:.4});c.fillStyle='#ffe07a';c.font='800 50px Baloo';c.textAlign='center';c.fillText('SKLEP 24H',775,936);
  S(rr(600,1070,200,140,6),'#ffe9a8',{k:.4,in(){const r=rng(4);for(let i=0;i<22;i++){c.fillStyle=['#c9503f','#4d8a72','#e5a13a','#5a6fa8'][i%4];c.fillRect(608+(i%11)*17.5,1100+(i/11|0)*58,13,34+r()*8)}}});S(rr(840,1060,110,230,6),'#7a4a50',{k:.4,in(){c.fillStyle='#ffdf98';c.fillRect(856,1078,78,110)}});
  // latarnia, płot
  ln('M1100,1300V560Q1100,500 1030,500',26);ln('M1100,1300V560Q1100,500 1030,500',14,'#6b5a7c');S('M980,494h76l-14,34h-50Z','#8b7a98',{k:.3});
  for(let x=0;x<BW;x+=46)if(x<520||x>1140){S(rr(x,1160,32,150,[14,14,0,0]),'#8d6a6c',{k:.4,lw:5})}
  // chodnik
  c.fillStyle=lg(0,1290,0,1480,'#d59a86','#b67f86');c.fillRect(0,1290,BW,190);c.strokeStyle='rgba(60,25,70,.35)';c.lineWidth=4;for(let i=-6;i<24;i++){c.beginPath();c.moveTo(750+(i*90-750)*.86,1290);c.lineTo(750+(i*100-800)*1.15,1480);c.stroke()}[1340,1404].forEach(y=>{c.beginPath();c.moveTo(0,y);c.lineTo(BW,y);c.stroke()});
  // krawężnik i asfalt
  S(rr(-20,1470,BW+40,96,12),'#e6c3b0',{k:.8});for(let x=80;x<BW;x+=260)ln(`M${x},1474V1562`,5,'rgba(36,21,43,.6)');
  c.fillStyle=lg(0,1562,0,2100,'#5d4468','#3a2850');c.fillRect(0,1562,BW,540);c.save();c.beginPath();c.rect(0,1566,BW,600);c.clip();speck(BW,2100,5200,8,['#ffd9a0','#221030','#a884a0'],3,.2);c.restore();
  c.fillStyle='rgba(255,190,120,.2)';c.fill(el(1000,1700,430,60));S(el(1130,1750,190,36),'#e08f7c',{k:.3,sh:0,rim:0,lw:4,in(){c.fillStyle=lg(0,1714,0,1790,'#ffcf90','#a8609a');c.fillRect(900,1700,500,100)}});
  ln('M420,1600l40,60l-20,40l60,70',4,'rgba(20,8,30,.5)');
  // detale: mlecze, puszka, kosz
  const r=rng(31);for(let i=0;i<26;i++){const x=r()*BW;ln(`M${x},1476q${r()*20-10},-20 ${r()*36-18},-${26+r()*30}`,5,['#5f7a48','#7d9450'][i&1]);if(i%5==0){c.fillStyle='#ffd13c';c.fill(el(x,1440,11))}}
  S(rr(1200,1290,110,190,12),'#4d7a68',{k:.6,in(){c.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<5;i++)c.fillRect(1214+i*20,1330,8,130)}});S(rr(1190,1274,130,30,12),'#3b6055',{k:.3});
  at(330,1590,()=>{S(rr(-34,-20,68,40,8),'#c9d3d8',{k:.4,in(){c.fillStyle='#d9503f';c.fillRect(-16,-30,34,60)}})},1,.3)});
 const planks=(x,y,w,h,col,seed)=>{const r=rng(seed);for(let i=0;i*92<w;i++){const v=r()*18-9;c.fillStyle=col;c.fillRect(x+i*92,y,92,h);c.fillStyle=v>0?`rgba(255,210,150,${v/70})`:`rgba(40,10,40,${-v/50})`;c.fillRect(x+i*92,y,92,h);
   for(let j=0;j<9;j++){const px=x+i*92+8+r()*76;ln(`M${px},${y+r()*h*.5}q${r()*10-5},${h*.2} 0,${h*.42}`,1.5+r()*2,'rgba(60,20,30,.2)')}if(r()>.4){const kx=x+i*92+46,ky=y+r()*h;ln(el(kx,ky,9,15),3,'rgba(60,20,30,.4)');ln(el(kx,ky,4,7),3,'rgba(60,20,30,.4)')}ln(`M${x+i*92},${y}v${h}`,5,'rgba(36,14,34,.65)')}};
 B.room=mk(BW,2100,()=>{planks(0,0,BW,1420,'#a86f4c',7);c.fillStyle=lg(0,0,0,1420,'rgba(40,12,50,.55)','rgba(40,12,50,.0)');c.fillRect(0,0,BW,1420);
  S(rr(-20,170,BW+40,52,4),'#7a4a38',{k:.6});
  // okno
  S(rr(150,420,420,470,8),'#8a5a3e',{k:.8});S(rr(182,452,356,406,4),'#ffe9a8',{sh:0,rim:0,in(){c.fillStyle=lg(0,452,0,858,'#bfe3e0','#fff2b8');c.fillRect(182,452,356,406);leaves(260,820,130,3,['#5f8a50','#8bb060','#d3df80'],120);leaves(480,780,110,6,['#5f8a50','#8bb060','#d3df80'],100)}});ln('M360,452V858M182,640H538',16);ln('M360,452V858M182,640H538',8,'#a06a48');
  S('M140,400Q210,560 160,900H100V400Z','#c9574c',{k:.7});S('M580,400Q510,560 566,900H626V400Z','#c9574c',{k:.7});ln('M90,404H640',12);
  S(rr(170,880,390,26,4),'#8a5a3e',{k:.4});S('M210,880l-10,-70h64l-10,70Z','#c9764c',{k:.4});ln('M230,810q-40,-60 -56,-40M232,810q0,-90 14,-94M236,810q40,-54 58,-36',9,'#6f9450');
  // półka z słoikami
  S(rr(790,560,520,30,4),'#6e4334',{k:.4});[[820,'#8fa04a'],[912,'#c9503f'],[1004,'#8fa04a'],[1096,'#e0a040']].forEach(([x,k])=>{S(rr(x,470,74,90,14),'#d5e5d0',{k:.4,in(){c.fillStyle=k;c.fillRect(x,492,80,80);const r=rng(x);c.fillStyle='rgba(255,255,255,.25)';for(let i=0;i<6;i++)c.fill(el(x+r()*70,500+r()*56,10,16,r()*3))}});S(rr(x+4,454,66,20,5),'#d9b04a',{k:.2,lw:5});c.fillStyle='rgba(255,255,255,.6)';c.fillRect(x+12,488,7,54)});
  S(rr(1194,480,100,80,10),'#3f5f73',{k:.4});ln(el(1226,520,22),5);c.fillStyle='#ffcf6a';c.fillRect(1256,496,26,12);ln('M1280,480l30,-90',5);
  // narzędzia dziadka
  ln('M840,700v190M840,890m-34,0h68m-68,0v56m34,-56v60m34,-60v56',14);ln('M840,700v180',7,'#c98d56');ln('M806,892h68',7,'#9aa3b0');S('M930,730h20v110h34v70q-44,40 -88,0v-70h34Z','#9aa3b0',{k:.4});
  // portret dziadka
  S(rr(1060,680,210,260,6),'#d9b04a',{k:.5});S(rr(1082,702,166,216,2),'#c9b79a',{sh:0,rim:0,lw:5,in(){at(1165,830,()=>{c.fillStyle='#6b5a50';c.fill(el(0,150,120,80));c.fillStyle='#e0c0a0';c.fill(el(0,0,58,70));c.fillStyle='#5a4a44';c.fill(P('M-70,-34Q0,-120 70,-34Z'));c.fillRect(-84,-40,168,12);c.fillStyle='#f0e8dc';c.fill(el(-16,30,24,10,-.2));c.fill(el(16,30,24,10,.2));ln('M-26,-4h12M14,-4h12',6)})}});
  // lampki
  ln('M0,250Q380,370 750,262T1500,270',5);for(let i=0;i<16;i++){const x=40+i*95,y=258+Math.sin(x/750*Math.PI)*52*(x<750?1:-.35);c.fillStyle='rgba(255,214,120,.25)';c.fill(el(x,y+16,30));S(el(x,y+16,10,14),'#ffe08a',{sh:0,rim:0,lw:4})}
  // podłoga
  c.fillStyle='#6d4338';c.fillRect(0,1420,BW,700);for(let i=0;i<9;i++){const y=1420+i*i*7+i*24;ln(`M0,${y}H${BW}`,5,'rgba(36,14,34,.6)')}speck(BW,2100,1800,14,['#ffcf90','#2a0f28'],3,.1);
  // rupiecie
  S(rr(1180,1230,250,200,6),'#c98d56',{k:.6});for(let i=0;i<3;i++)S(rr(1196,1250+i*60,218,34,6),'#5a3530',{k:.2,lw:5});[[1220,'#6b8a4a'],[1284,'#6b8a4a'],[1350,'#7a5030']].forEach(([x,k])=>S(`M${x},1232v-60q0,-14 12,-24v-36h20v36q12,10 12,24v60Z`,k,{k:.4,lw:6}))});
 B.bed=mk(BW,900,()=>{for(let i=0;i<2;i++){S(rr(70,470+i*92,1180,40,4),'#b98458',{k:.5});for(let x=100;x<1240;x+=270)S(rr(x,510+i*92,90,52,2),'#8d5f42',{k:.4})}
  S('M60,360Q60,320 110,322H1210Q1264,320 1262,370V440Q1262,474 1220,474H100Q58,474 60,430Z','#d8cfc0',{k:.8,in(){for(let x=0;x<1300;x+=54){c.fillStyle='rgba(90,120,160,.28)';c.fillRect(x,300,16,200)}c.fillStyle='rgba(120,70,30,.2)';c.fill(el(900,420,90,34))}})});
 B.dzialka=mk(BW,2100,()=>{c.fillStyle=lg(0,0,0,1100,'#7fc4d4','#c8e6cf','#fff0b8');c.fillRect(0,0,BW,1300);const r=rng(8);for(let i=0;i<22;i++){const x=r()*BW,y=150+r()*420,w=90+r()*170;c.save();c.translate(x,y);c.scale(1,.32);c.fillStyle=rg(0,0,w,'rgba(255,255,255,.75)','rgba(255,255,255,0)');c.fillRect(-w,-w,2*w,2*w);c.restore()}
  const G=['#2f5a56','#457a55','#6fa056','#a9c763','#e6e588'];leaves(120,860,340,41,G,900,28);leaves(1380,820,360,42,G,900,28);leaves(760,960,420,43,G,700,26);c.fillStyle='#5a3c40';c.fillRect(90,1000,44,400);c.fillRect(1370,1000,48,400);
  {const q=rng(77);for(let i=0;i<14;i++){const x=1180+q()*300,y=640+q()*360;S(el(x,y,19),'#d9453f',{k:.4,lw:5})}}
  c.fillStyle=lg(0,1240,0,2100,'#94b558','#4f7a48');c.fillRect(0,1240,BW,900);
  // altanka
  S(rr(420,860,660,520,4),'#c98d56',{dx:-60,in(){const q=rng(2);for(let y=880;y<1380;y+=44){ln(`M400,${y}H1100`,4,'rgba(60,20,40,.5)');for(let i=0;i<5;i++){const x=420+q()*600;ln(`M${x},${y+12+q()*18}h${40+q()*70}`,2,'rgba(60,20,40,.25)')}}}});
  S('M360,880L560,640H980L1150,880Z','#8f4a4c',{dx:-40,in(){for(let y=680;y<880;y+=42)for(let x=340+(y%84?0:24);x<1160;x+=48)ln(`M${x},${y}q24,26 48,0`,4,'rgba(40,10,40,.5)');c.fillStyle='#6f8f58';c.fill(el(470,860,80,24));c.fill(el(880,700,60,16))}});
  S(rr(880,560,56,130,4),'#a8604f',{k:.4});S(rr(872,546,72,22,4),'#7c4640',{k:.3});
  S(rr(500,970,210,190,4),'#ffe2a0',{k:.4,in(){c.fillStyle='rgba(200,215,190,.7)';c.fillRect(500,970,210,190)}});ln('M605,970V1160M500,1064H710',12);ln('M605,970V1160M500,1064H710',6,'#f3e2c8');S('M500,970q30,90 0,190h40q26,-100 10,-190Z','#c9574c',{k:.3,lw:5});
  S(rr(810,960,180,420,4),'#4f7f86',{k:.6});c.fillStyle='#e8c25a';c.fill(el(964,1180,9));ln('M838,990h124v150h-124Z M838,1170h124v180h-124Z',5,'rgba(20,20,40,.5)');at(900,1064,()=>{ln(el(0,0,22),9,'#c9d3d8');c.fillStyle='#3a2b52';c.font='800 30px Baloo';c.textAlign='center';c.fillText('13',0,10)});
  S(rr(790,1380,220,34,4),'#a89a94',{k:.4});
  // detale podwórka
  S(rr(330,1210,96,190,16),'#4b77a0',{k:.6});ln(el(378,1212,48,14),6);S(rr(1080,1270,120,120,10),'#c9574c',{k:.4});ln('M1090,1272q50,-90 100,0',9);
  // krasnal
  at(720,1400,()=>{S('M-34,40Q-40,-20 0,-24Q40,-20 34,40Z','#4b77a0',{k:.4});S(el(0,-36,24,22),'#e9b591',{k:.3});S('M-26,-30Q0,34 26,-30Q0,-12 -26,-30Z','#f6f0e4',{k:.3});S('M-30,-44Q-6,-66 6,-118Q26,-70 30,-44Z','#d9453f',{k:.3})});
  // ścieżka i warzywa
  c.fillStyle='#d8bf98';c.fill(P('M830,1410H970L1190,2100H560Z'));for(let i=0;i<16;i++){const y=1430+i*44;S(el(880+Math.sin(i*2.4)*(24+i*9),y,34+i*4,12+i*2),'#b9a89a',{k:.3,lw:5})}
  {const q=rng(66);for(let row=0;row<3;row++)for(let i=0;i<5;i++){const x=60+i*108-row*20,y=1530+row*130;c.fillStyle='rgba(70,40,40,.5)';c.fill(el(x,y+22,58,18));S(`M${x},${y+16}Q${x-70},${y-10} ${x-46},${y-50}Q${x-10},${y-40} ${x},${y-12}Q${x+10},${y-60} ${x+48},${y-46}Q${x+66},${y-6} ${x},${y+16}Z`,q()>.5?'#7fb05a':'#a0c866',{k:.4,lw:5})}}
  // płot + tabliczka
  for(let x=-10;x<BW;x+=74)if(x<560||x>1160)S(`M${x},1960V1690l28,-34l28,34V1960Z`,'#e8d2b0',{k:.5});[0,1160].forEach(x=>{S(rr(x-20,1740,x?400:600,30,4),'#cdb08a',{k:.3});S(rr(x-20,1870,x?400:600,30,4),'#cdb08a',{k:.3})});
  c.save();c.translate(850,260);c.scale(.74,.74);ln('M170,1640v170M450,1640v170',22);ln('M170,1640v170M450,1640v170',12,'#8a5a3e');S(rr(110,1560,400,150,12),'#2f6b52',{k:.6});c.fillStyle='#fff3d0';c.textAlign='center';c.font='800 58px Baloo';c.fillText('ROD „Zacisze"',310,1628);c.font='800 34px Baloo';c.fillText('zakaz grillowania',310,1680);c.restore();
  const q=rng(91);for(let i=0;i<150;i++){const x=q()*BW,y=1960+q()*160;ln(`M${x},${y}q${q()*24-12},-40 ${q()*50-25},-${50+q()*50}`,7,['#3f6a48','#6f9a4c','#a9c763'][i%3])}});
 B.gardenS=mk(BW,2100,()=>{c.fillStyle=lg(0,0,0,1100,'#7fc4d4','#c8e6cf','#fff0b8');c.fillRect(0,0,BW,1300);const G=['#2f5a56','#457a55','#6fa056','#a9c763','#e6e588'];leaves(260,820,330,51,G,900,28);leaves(1180,900,300,52,G,800,28);
  c.fillStyle='#d9e0c0';c.fillRect(820,930,250,260);c.fillStyle='#4b77a0';c.fill(P('M790,940L945,800L1100,940Z'));c.fillStyle='#5a3c40';c.fillRect(880,1010,70,180);
  c.fillStyle=lg(0,1180,0,2100,'#a4c462','#4f7a48');c.fillRect(0,1180,BW,920);for(let x=0;x<BW;x+=74)S(`M${x},1240V1100l26,-30l26,30V1240Z`,'#f0e2c4',{k:.4});c.fillStyle='#d8bf98';c.fill(P('M700,1250H820L1080,2100H480Z'));const q=rng(8);for(let i=0;i<60;i++){const x=q()*BW,y=1290+q()*700;if(Math.abs(x-770)<240)continue;c.fillStyle=['#ff7a6b','#ffd23f','#fff','#c78be0'][i%4];c.fill(el(x,y,16+q()*12))}});
 const blur=(s,n,w=s.width,h=s.height)=>mk(w,h,()=>{c.filter=`blur(${n}px)`;c.drawImage(s,0,0);c.filter='none'});
 B.streetB=blur(B.street,9);B.blokB=blur(B.blok,9);B.roomB=blur(B.room,8);B.skyB=blur(B.sky,5);B.garden=blur(B.gardenS,7);
 B.puff=mk(256,256,()=>{c.fillStyle=rg(128,128,128,'rgba(238,232,255,.34)','rgba(230,222,245,.15)','rgba(230,222,245,0)');c.fillRect(0,0,256,256)});
 B.grain=mk(512,512,()=>{const d=c.createImageData(512,512),r=rng(1);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=r()*255;d.data[i+3]=255}c.putImageData(d,0,0)})}
function smoke(x,y,t,n,rise,spread,a=1,size=1,col){c.save();c.globalCompositeOperation='screen';for(let i=0;i<n;i++){const k=((t*.13+i*.618)%1),s=(60+k*280)*size,px=x+Math.sin(i*4.1+k*4+t*.35)*spread*(.25+k),py=y-k*rise;c.globalAlpha=a*Math.sin(k*Math.PI);c.save();c.translate(px,py);c.rotate(i+t*.2);c.drawImage(B.puff,-s,-s*.8,2*s,1.6*s);c.restore()}
 c.globalAlpha=.13*a;c.filter='blur(4px)';for(let j=0;j<3;j++){c.beginPath();for(let k=0;k<=1;k+=.03){const px=x+Math.sin(k*9+t*1.3+j*1.4)*(8+k*Math.min(70,spread*.4))+j*13-20,py=y-k*rise*.8;k?c.lineTo(px,py):c.moveTo(px,py)}c.strokeStyle='#e6dcff';c.lineWidth=5;c.stroke()}c.restore()}
function shaft(x,y,w,x2,y2,w2,a,t){c.save();c.globalCompositeOperation='screen';c.filter='blur(14px)';c.fillStyle=lg(x,y,x2,y2,`rgba(255,226,150,${a})`,'rgba(255,200,120,0)');c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.lineTo(x2+w2,y2);c.lineTo(x2,y2);c.fill();c.filter='none';const r=rng(77);
 for(let i=0;i<60;i++){const k=(r()+t*.02*(r()+.4))%1,u=r();const px=lerp(lerp(x,x2,k),lerp(x+w,x2+w2,k),u)+Math.sin(t+i)*12,py=lerp(y,y2,k);c.globalAlpha=.65*Math.sin(k*3.14);c.fillStyle='#fff0c0';c.fill(el(px,py,1.5+r()*3.5))}c.restore()}
