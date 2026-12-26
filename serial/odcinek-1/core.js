const W=1080,H=1920,INK='#24152b';let c;
const TAU=Math.PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k;
const ez=(t,a,b)=>{const k=cl((t-a)/(b-a));return k*k*(3-2*k)};
const back=(t,a,b)=>{const k=cl((t-a)/(b-a))-1;return 1+2.4*k*k*k+1.4*k*k};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const P=d=>new Path2D(d);
const at=(x,y,f,s=1,r=0,sy)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s,sy??s);f();c.restore()};
const mk=(w,h,f)=>{const v=document.createElement('canvas');v.width=w;v.height=h;const o=c;c=v.getContext('2d');c.lineCap=c.lineJoin='round';f();c=o;return v};
const lg=(x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));return g};
const rg=(x,y,r,...s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));return g};
const L={sh:'rgba(48,16,70,.34)',dx:-16,dy:-12,rim:'rgba(255,214,140,.75)',rx:-7,ry:6};
// kształt: wypełnienie + cień + światło krawędziowe + kontur
function S(p,fill,o={}){if(typeof p=='string')p=P(p);c.fillStyle=fill;c.fill(p);
 c.save();c.clip(p);if(o.in)o.in();
 const inv=(dx,dy,col)=>{const q=new Path2D();q.rect(-4000,-4000,8000,8000);q.addPath(p);c.save();c.translate(dx,dy);c.fillStyle=col;c.fill(q,'evenodd');c.restore()};
 if(o.sh!==0)inv((o.dx??L.dx)*(o.k??1),(o.dy??L.dy)*(o.k??1),o.sh??L.sh);
 if(o.rim!==0&&L.rim)inv(L.rx*(o.k??1),L.ry*(o.k??1),L.rim);
 c.restore();if(o.lw!==0){c.strokeStyle=o.ink??INK;c.lineWidth=o.lw??7;c.stroke(p)}}
const ln=(d,w=5,col=INK)=>{c.strokeStyle=col;c.lineWidth=w;c.stroke(typeof d=='string'?P(d):d)};
const pl=a=>{const p=new Path2D();p.moveTo(...a[0]);if(a.length==2)p.lineTo(...a[1]);else{for(let i=1;i<a.length-1;i++){const e=i==a.length-2?a[i+1]:[(a[i][0]+a[i+1][0])/2,(a[i][1]+a[i+1][1])/2];p.quadraticCurveTo(...a[i],...e)}}return p};
const el=(x,y,a,b=a,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,TAU);return p};
const rr=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p};
// kończyny: wspólny kontur, cień i światło
function limbs(segs,col,o={}){const lw=o.lw??7,q=segs.map(([a,w])=>[pl(a),w]);
 q.forEach(([p,w])=>ln(p,w+lw*2,INK));q.forEach(([p,w])=>ln(p,w,col));
 q.forEach(([p,w])=>{c.save();c.translate(-w*.13,w*.1);ln(p,w*.62,o.dark??'rgba(48,16,70,.17)');c.restore();
  if(L.rim){c.save();c.translate(w*.36,-w*.12);c.globalAlpha=.55;ln(p,Math.max(3,w*.09),L.rim);c.restore()}})}
const HANDS={open:[[[-24,-20],[-36,-78]],[[-8,-25],[-11,-94]],[[9,-25],[13,-90]],[[25,-18],[36,-70]],[[-24,12],[-50,0],[-66,-32]]],
 fist:[[[-26,-22],[-26,-36]],[[-9,-26],[-9,-42]],[[9,-26],[9,-41]],[[25,-20],[25,-33]],[[-30,14],[-34,-8],[2,-10]]],
 pinch:[[[-20,-20],[-30,-70],[-10,-104]],[[-26,12],[-58,-34],[-16,-98]],[[2,-25],[4,-64],[-4,-78]],[[14,-22],[20,-52],[10,-64]],[[26,-14],[33,-38],[24,-48]]],
 point:[[[-14,-20],[-18,-112]],[[4,-24],[4,-40]],[[18,-22],[18,-38]],[[28,-14],[29,-26]],[[-26,14],[-36,-10],[-4,-18]]]};
function hand(x,y,r,s,skin,type,sleeve){at(x,y,()=>{if(sleeve)limbs([[[[0,70],[0,900]],104]],sleeve);
 limbs([[[[0,14],[0,90]],50],[[[0,12],[0,-8]],66],...HANDS[type].map((a,i)=>[a,i==4?23:21])],skin,{lw:6});
 if(sleeve)S(rr(-60,62,120,38,14),sleeve,{k:.5});if(type=='fist')ln('M-17,-34V-14M0,-38V-16M17,-36V-14',4)},s,r)}
const WHO={
 bolo:{skin:'#e9b591',hair:'#4a2f2a',cloth:'#7d8757',cloth2:'#697248',iris:'#5f7a4a',lid:.42,bag:1,stub:1},
 maja:{skin:'#e8a878',hair:'#a8452c',cloth:'#1fa79a',cloth2:'#157f7c',iris:'#3f7fa8',lid:.12},
 zyga:{skin:'#d9a07c',hair:'#2f2a33',cloth:'#b5493f',cloth2:'#8f342f',iris:'#5b4030',lid:.3,stub:.6}};
function face(w,e,t){const k=WHO[w],T=e.turn||0,f=T*34,girl=w=='maja';
 const fp=girl?P(`M-108,-70C-116,20 -98,84 ${-46+f*.5},132Q${f*.6},160 ${46+f*.5},132C98,84 116,20 108,-70C96,-170 -96,-170 -108,-70Z`)
  :P(`M-110,-70C-118,30 -108,96 ${-58+f*.4},142Q${f*.6},172 ${58+f*.4},142C108,96 118,30 110,-70C98,-172 -98,-172 -110,-70Z`);
 S(fp,k.skin,{in(){
  c.fillStyle=rg(-58+f,52,48,'rgba(226,92,72,.38)','rgba(226,92,72,0)');c.fillRect(-140,-20,150,140);
  c.fillStyle=rg(62+f,52,48,'rgba(226,92,72,.38)','rgba(226,92,72,0)');c.fillRect(0,-20,160,140);
  if(k.stub){c.globalAlpha=k.stub;c.fillStyle=lg(0,34,0,120,'rgba(60,40,52,0)','rgba(60,40,52,.4)');c.fillRect(-140,30,280,160);
   const r=rng(5);c.fillStyle='rgba(50,28,36,.5)';for(let i=0;i<150;i++){const x=(r()-.5)*220,y=62+r()*96;if(Math.abs(x-f)<36&&y>74&&y<112)continue;c.fillRect(x,y,3,6)}c.globalAlpha=1}
  if(girl){const r=rng(9);c.fillStyle='rgba(158,72,42,.55)';for(let i=0;i<22;i++){const a=(r()-.5)*150;c.beginPath();c.arc(a+f,32+r()*26,2.2+r()*1.8,0,TAU);c.fill()}}
  c.fillStyle='rgba(48,16,70,.26)';c.fillRect(-140,-190,280,girl?68:92)}});
 const bl=((t*1+(girl?1.3:0))%(girl?2.9:3.7));let blink=bl<.16?1-Math.abs(bl-.08)/.08:0;if(e.noblink)blink=0;
 const lid=cl((e.lid??k.lid)+blink);
 for(const s of[-1,1]){const x=s*50+f,y=-2,rx=(girl?33:31)*(1-s*T*.18),ry=girl?33:27;
  const eye=el(x,y,rx,ry);c.fillStyle=k.bag?'#f7ebe2':'#fffaf2';c.fill(eye);c.save();c.clip(eye);
  if(k.bag){ln(`M${x-s*-30},${y+4}l${-s*13},3M${x+s*30},${y-7}l${-s*10},5`,2,'rgba(205,60,60,.6)')}
  const ix=x+(e.lx??T*.6)*13,iy=y+(e.ly||0)*11;c.fillStyle=INK;c.fill(el(ix,iy,18.5));c.fillStyle=k.iris;c.fill(el(ix,iy,15.5));c.fillStyle='rgba(255,255,255,.28)';c.fill(el(ix,iy+7,10,6));c.fillStyle='#150b1a';c.fill(el(ix,iy,8.5));
  c.fillStyle='rgba(40,16,60,.25)';c.fillRect(x-50,y-ry,100,16+lid*2*ry);
  c.fillStyle='#fff';c.fill(el(ix+6,iy-7,5.5));c.fill(el(ix-6,iy+6,2.6));
  const ly=y-ry-3+lid*(ry*2+4);c.fillStyle=k.skin;c.fillRect(x-50,y-ry-10,100,ly-y+ry+10);c.fillStyle='rgba(90,30,50,.22)';c.fillRect(x-50,y-ry-10,100,ly-y+ry+10);
  c.restore();ln(eye,3,'rgba(36,21,43,.55)');
  const lyc=ly,hw=rx*Math.sqrt(Math.max(.04,1-((lyc-y)/ry)**2))+3;ln(`M${x-hw},${lyc+4}Q${x},${lyc-(1-lid)*9} ${x+hw},${lyc+4}`,girl?9:7);
  if(girl)ln(`M${x+s*hw},${lyc+3}l${s*13},-10M${x+s*(hw-8)},${lyc-3}l${s*9},-13`,5);
  if(k.bag)ln(`M${x-22},${y+ry+9}Q${x},${y+ry+20} ${x+22},${y+ry+8}`,4,'rgba(110,45,80,.5)');
  const by=y-ry-20-(e.brow||0)*17-((s>0?e.browR:e.browL)||0)*17,a=(e.ang||0)*13;
  ln(`M${x-s*30},${by+a}Q${x},${by-12} ${x+s*32},${by+8-a*.4}`,girl?9:15,k.hair)}
 const nx=f*1.55;ln(girl?`M${nx+4},24Q${nx+20},44 ${nx+2},50Q${nx-8},51 ${nx-13},46`:`M${nx+3},8Q${nx+29},46 ${nx+4},56Q${nx-12},58 ${nx-20},48`,6);
 c.fillStyle='rgba(255,240,210,.5)';c.fill(el(nx+5,40,5,7));
 const mx=f*1.15,my=girl?94:98,m=e.m||0,sm=e.smile||0,mw=(girl?31:34)+sm*13-m*7*(1+Math.sin(t*19));
 if(m>.12){const h=10+m*34,mp=P(`M${mx-mw},${my-sm*8}Q${mx},${my-9+sm*7} ${mx+mw},${my-sm*8}C${mx+mw},${my+h} ${mx-mw},${my+h} ${mx-mw},${my-sm*8}Z`);
  S(mp,'#5b1730',{sh:0,rim:0,lw:6,in(){c.fillStyle='#fff6ea';c.fillRect(mx-60,my-14,120,17+m*3);c.fillStyle='#e2616a';c.fill(el(mx,my+h*.95,mw*.7,h*.42))}})}
 else{ln(`M${mx-mw},${my-sm*13}Q${mx},${my+sm*17+(e.sad||0)*-13} ${mx+mw},${my-sm*(e.smirk?26:13)}`,7);ln(`M${mx-13},${my+20}Q${mx},${my+25} ${mx+13},${my+20}`,4,'rgba(110,45,60,.45)')}
 if(sm>.5)ln(`M${mx-mw-9},${my-28}q-9,12 -1,25M${mx+mw+9},${my-28}q9,12 1,25`,4,'rgba(110,45,60,.5)')}
function bust(w,e,t,o={}){const k=WHO[w],br=Math.sin(t*1.9)*4;
 const head=()=>{if(w=='bolo'){
   S(`M-150,150C-212,20 -172,-216 4,-226C176,-216 212,20 150,150Q0,238 -150,150Z`,k.cloth2);
   face(w,e,t);const f=(e.turn||0)*16;
   S(`M${-104+f},-62C-122,-150 -40,-190 8,-182C80,-186 124,-140 ${104+f},-56Q${92+f},-92 ${74+f},-104Q${76+f},-72 ${52+f},-60Q${46+f},-98 ${26+f},-108Q${14+f},-62 ${-20+f},-50Q${-14+f},-92 ${-30+f},-106Q${-50+f},-62 ${-74+f},-58Q${-70+f},-90 ${-76+f},-100Q${-98+f},-86 ${-104+f},-62Z`,k.hair,{k:.6});
   ln(`M${-52+f},-128Q-44,-104 ${-58+f},-80M${4+f},-140Q10,-104 ${-4+f},-76M${60+f},-134Q70,-110 ${62+f},-82`,4,'rgba(190,120,86,.5)');
   const h=new Path2D(`M-160,176C-228,20 -182,-234 4,-240C188,-234 228,20 160,176Q132,206 96,186C150,96 146,-20 ${116+f},-88C84,-190 -84,-190 ${-116+f},-88C-146,-20 -150,96 -96,186Q-132,206 -160,176Z`);S(h,k.cloth,{dx:-22});
   ln('M-138,152C-190,20 -152,-204 4,-212C160,-204 190,20 138,152',3.5,'rgba(36,21,43,.4)');
   ln('M-176,40q14,-8 26,-2M-170,-60q16,0 26,8M150,30q14,-6 26,2',4,'rgba(36,21,43,.4)');
  }else if(w=='maja'){const f=(e.turn||0)*10,sw=Math.sin(t*(o.run?15:2.2))*(o.run?34:9);
   S(`M-30,-150C-150,-196 -236,-110 ${-216+sw},20Q${-214+sw},92 ${-250+sw*1.5},140C${-176+sw},128 -152,56 -150,-16Q-146,-80 -60,-110Z`,k.hair,{dx:-20});
   ln(`M-96,-142C-190,-120 -204,-40 ${-188+sw},60M-80,-124C-160,-90 -176,-20 ${-172+sw},40`,4,'rgba(255,170,100,.45)');
   S(el(-112+f*2,14,20,32),k.skin,{k:.4});S(el(112+f*2,14,20,32),k.skin,{k:.4});face(w,e,t);
   c.fillStyle='#fff';c.fill(el(-113+f*2,26,9));c.fill(el(113+f*2,26,9));ln(el(113+f*2,26,9),3);ln(el(-113+f*2,26,9),3);
   S(`M-118,-40C-150,-190 -60,-226 10,-218C110,-222 146,-140 118,-38Q112,-84 ${84+f},-112Q${20+f},-96 ${-24+f},-136Q-58,-96 -98,-88Q-112,-70 -118,-40Z`,k.hair,{dx:-18});
   ln(`M-20,-200Q-70,-170 -92,-108M20,-202Q-6,-172 -14,-146M44,-198Q86,-160 100,-112M10,-202Q50,-160 66,-118`,4,'rgba(255,170,100,.5)');
   S(`M-124,-92Q0,-214 126,-88L118,-118Q0,-246 -118,-122Z`,'#ff6b57',{k:.4,lw:6});
   ln(`M112,-60q22,30 8,64M-114,-52q-16,24 -8,50`,5,k.hair);
  }else{S(el(-112,14,22,34),k.skin,{k:.4});S(el(112,14,22,34),k.skin,{k:.4});face(w,e,t);const f=(e.turn||0)*14;
   S(`M${-62+f},86Q${-30+f},58 ${f+4},76Q${38+f},58 ${68+f},86Q${36+f},92 ${f+4},86Q${-30+f},92 ${-62+f},86Z`,k.hair,{k:.3,lw:5});
   S(`M-124,-62C-138,-220 138,-220 124,-62Q0,-108 -124,-62Z`,'#f0b43c',{dx:-20});S(`M-128,-50Q0,-112 128,-50L122,-90Q0,-144 -122,-90Z`,'#d6922a',{k:.5});S(el(0,-196,26,20),'#f0b43c',{k:.4});
   ln('M-60,-84V-116M-30,-92V-124M0,-94V-128M30,-92V-124M60,-84V-116',4,'rgba(36,21,43,.35)')}};
 // tułów
 if(!o.headOnly){const girl=w=='maja',sw=girl?196:262;limbs([[[[0,90],[0,240]],girl?74:96]],k.skin);
  c.fillStyle='rgba(60,18,60,.35)';c.fill(el(0,168,girl?37:48,34));
  S(`M${-sw},${360+br}C${-sw+8},${236+br} -104,${222+br} -66,${190+br}Q0,${246+br} 66,${190+br}C104,${222+br} ${sw-8},${236+br} ${sw},${360+br}${o.len?`Q${sw+10},${o.len-60} ${sw-34},${o.len}Q0,${o.len+46} ${-sw+34},${o.len}Q${-sw-10},${o.len-60} ${-sw},${360+br}Z`:`L${sw+14},900H${-sw-14}Z`}`,k.cloth,{dx:-30,in(){
   if(girl){c.fillStyle='#ff6b57';c.fillRect(-400,372+br,800,22);c.fillStyle='rgba(255,255,255,.85)';c.fillRect(-400,398+br,800,7)}
   if(w=='bolo'){c.fillStyle='rgba(90,40,30,.28)';c.fill(el(92,452,34,22,.4));c.fill(el(66,478,12,9))}
   if(o.len){c.fillStyle='rgba(40,14,60,.28)';c.fill(P(`M-300,${o.len-34}Q0,${o.len+12} 300,${o.len-34}V${o.len+80}H-300Z`));for(let x=-260;x<270;x+=22)ln(`M${x},${o.len-24}v70`,3,'rgba(36,21,43,.35)')}if(w=='zyga'){c.fillStyle='#f3e4cf';for(let y=330;y<900;y+=92)c.fillRect(-400,y+br,800,26)}}});
  ln(`M${-sw+64},${420+br}Q${-sw+80},560 ${-sw+58},700M${sw-64},${420+br}Q${sw-80},560 ${sw-58},700M-140,300q40,34 74,36M150,310q-30,28 -66,30`,5,'rgba(36,21,43,.45)');
  if(girl){S(`M-74,${196+br}Q0,${262+br} 74,${196+br}L60,${150+br}Q0,${206+br} -60,${150+br}Z`,k.cloth2,{k:.4});ln(`M0,${240+br}V${o.len?o.len+20:900}`,5);S(rr(-7,286+br,14,34,5),'#ffd9a0',{k:.2,lw:4})}
  if(w=='bolo'){S(`M-128,${204+br}Q0,${312+br} 128,${204+br}L104,${168+br}Q0,${244+br} -104,${168+br}Z`,k.cloth2,{k:.6});ln(`M-44,${252+br}Q-52,320 ${-46+br},386M46,${252+br}Q56,316 ${50+br},352`,8,INK);ln(`M-44,${252+br}Q-52,320 ${-46+br},384M46,${252+br}Q56,316 ${50+br},350`,4,'#efe3cf')
   ;if(o.pocket!==0){ln('M-150,640L-110,540H110L150,640',5,'rgba(36,21,43,.5)')}}}
 at(0,(o.bob||0)+br*.5,head,1,(e.tilt||0)*.1)}
// osoba w planie pełnym
function bolofull(e,t,o={}){const k=WHO.bolo;const sh=(x,s)=>S(`M${x-46},706Q${x-50},640 ${x+4},640Q${x+46},640 ${x+52},700Q${x+72},752 ${x+34},758H${x-48}Q${x-66},740 ${x-46},706Z`,'#d9d2c5',{k:.5,in(){c.fillStyle='#8b3b3b';c.fillRect(x-80,742,170,30);c.fillStyle='rgba(80,50,30,.35)';c.fill(el(x-20,720,26,12))}});
 limbs([[[[-70,540],[-168,470],[-176,690]],88],[[[70,540],[168,470],[176,690]],88]],'#4b5877');
 ln('M-206,520q30,16 60,2M146,528q30,12 60,-4',5,'rgba(36,21,43,.5)');S(P('M-206,548l44,-8l8,40l-46,10Z'),WHO.bolo.skin,{k:.2,lw:4});sh(-178);sh(178);
 bust('bolo',e,t,{len:560,pocket:0,bob:o.bob});
 const g=o.grip||0;limbs([[[[-220,310],[-300,470],[-160,500]],80],[[[220,310],[300,lerp(470,440,g)],[lerp(160,96,g),lerp(500,372,g)]],80]],k.cloth);
 hand(-130,506,1.9,.86,k.skin,'fist');hand(lerp(130,70,g),lerp(506,362,g),lerp(-1.9,-1,g),.86,k.skin,'fist')}
function majafull(e,t,sit=0,run=0){const k=WHO.maja,b=run?Math.abs(Math.sin(t*9))*-34:0,ph=t*9;
 const hip=lerp(560,880,sit)+b,up=lerp(0,335,sit)+b;const foot=(x,y,r=0)=>at(x,y,()=>S('M-34,-26Q-30,-52 8,-46Q30,-20 74,-10Q86,18 66,24H-36Q-46,0 -34,-26Z','#ff6b57',{k:.4,in(){c.fillStyle='#fff';c.fillRect(-60,10,180,20);ln('M4,-34l16,12M-8,-28l16,12',5,'#fff')}}),1,r);
 if(run){for(const s of[0,Math.PI]){const a=Math.sin(ph+s),q=Math.cos(ph+s);const kn=[a*120+40,hip+200-Math.max(0,q)*40],ft=[a*170-(q>0?60:0),hip+430-Math.max(0,q)*150];limbs([[[[0,hip],kn,kn,ft],70]],'#3a2b52');foot(ft[0],ft[1]+18,q>0?.6:a*-.3)}}
 else{limbs([[[[-44,hip],[lerp(-52,-165,sit),lerp(780,800,sit)],[lerp(-58,-150,sit),lerp(1010,1070,sit)]],72],[[[44,hip],[lerp(52,160,sit),lerp(780,800,sit)],[lerp(58,140,sit),lerp(1010,1070,sit)]],72]],'#3a2b52');
  ln(`M${lerp(-66,-165,sit)},${lerp(840,960,sit)}l2,80M${lerp(80,165,sit)},${lerp(840,960,sit)}l-2,80`,6,'#ff6b57');foot(lerp(-70,-160,sit),lerp(1030,1092,sit),0);foot(lerp(70,132,sit),lerp(1030,1092,sit),0)}
 const arm=(s,A)=>limbs([[A,60]],k.cloth);c.save();c.translate(0,up);
 if(run){const a=Math.sin(ph);const A=[[-110,290],[-150-a*50,400],[-40-a*130,440+a*20]];arm(-1,A);hand(A[2][0],A[2][1],1.4,.66,k.skin,'fist')}
 bust('maja',e,t,{len:590,run});
 if(run){const a=-Math.sin(ph);const A=[[90,300],[60-a*60,430],[150-a*130,420+a*20]];arm(1,A);hand(A[2][0]+12,A[2][1]-4,1.3,.66,k.skin,'fist')}
 else{const w=e.wave||0;arm(-1,[[-158,300],[-206,430],[-168,lerp(560,470,sit)]]);hand(-162,lerp(590,490,sit),2.9,.7,k.skin,'fist');
  const hx=lerp(178,250,w),hy=lerp(lerp(560,480,sit),250,w);arm(1,[[158,300],[lerp(212,250,w),430],[hx,hy]]);hand(hx,hy+(w>.5?-24:24),lerp(3.3,.25+Math.sin(t*9)*.15*w,w),.7,k.skin,w>.4?'open':'fist')}
 c.restore()}
