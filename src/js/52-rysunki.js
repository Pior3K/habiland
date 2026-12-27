/* ---- rysunki ćwiczeń: figura z ruchomymi stawami ---- */
// Poza: h biodro, t tułów (0 pionowo, 90 w prawo), n głowa względem tułowia, a/A dłoń bliższa/dalsza, f/F stopa bliższa/dalsza (punkt),
// u górna połowa tułowia, gdy plecy się zaokrąglają (bez tego tułów jest prosty), r/R ręka i l/L noga jako [udo lub ramię, podudzie lub przedramię] w stopniach (0 w dół, 90 w prawo, 180 w górę), o/O kąt stopy (+ palce w górę, − w dół), e/k strona zgięcia (1/−1)
const SI=d=>Math.sin(d*Math.PI/180),CO=d=>Math.cos(d*Math.PI/180),J=(p,l,d)=>[p[0]+l*SI(d),p[1]+l*CO(d)];
const IK=(a,b,l,s)=>{const x=b[0]-a[0],y=b[1]-a[1],d=Math.hypot(x,y)||.01,m=Math.min(d,2*l-.05),h=Math.sqrt(l*l-m*m/4),u=x/d,v=y/d;return[[a[0]+u*m/2-v*h*s,a[1]+v*m/2+u*h*s],[a[0]+u*m,a[1]+v*m]]};
const FA=[3,-1],shift=(p,o)=>p&&[p[0]+o[0],p[1]+o[1]];
// ciało w jednej linii od kostki do barku: podpór, pompki
const line=(f,s)=>{const x=s[0]-f[0],y=s[1]-f[1],d=Math.hypot(x,y),u=x/d,v=y/d;return{f,h:[f[0]+u*59.9,f[1]+v*59.9],t:Math.atan2(u,-v)*180/Math.PI}};
function body(p){const h=p.h,U=p.u??p.t,w=[h[0]+17.5*SI(p.t),h[1]-17.5*CO(p.t)],s=[w[0]+17.5*SI(U),w[1]-17.5*CO(U)],g=U+(p.n||0),two=(R,q,pt,l,b)=>{if(q){const m=J(R,l,q[0]);return[m,J(m,q[2]||l,q[1])]}return IK(R,pt,l,b)};
 const S2=shift(s,FA),H2=shift(h,FA),ar=two(s,p.r,p.a,20,p.e??1),AR=two(S2,p.R||!p.A&&p.r,p.A||shift(p.a,FA),20,p.E??p.e??1),lg=two(h,p.l,p.f,30,p.k??-1),LG=two(H2,p.L||!p.F&&p.l,p.F||shift(p.f,FA),30,p.K??p.k??-1);
 const ft=(q,o)=>[J(q,3.5,o-90),J(q,10.5,o+90)].map((z,i)=>[z[0]+2.2*SI(o),z[1]+2.2*CO(o)]),fo=p.o||0,Fo=p.O??fo;
 return{h,w,s,g,hd:[s[0]+15*SI(g),s[1]-15*CO(g)],a:[s,...ar],A:[S2,...AR],l:[h,...lg],L:[H2,...LG],o:ft(lg[1],fo),O:ft(LG[1],Fo)}}
const f1=n=>+n.toFixed(1),dP=q=>'M'+q.map(z=>f1(z[0])+' '+f1(z[1])).join('L'),mid=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
const mixP=(a,b,k)=>{const o={};for(const q in{...a,...b}){const x=a[q],y=b[q];o[q]=Array.isArray(x)&&Array.isArray(y)?x.map((v,i)=>v+(y[i]-v)*k):typeof x=='number'&&typeof y=='number'?x+(y-x)*k:x??y}return o};
// sprzęt trzymany w ręce, na plecach lub na biodrach (punkt 0,0 = miejsce chwytu)
const GEAR={db:'<circle r="7.500" class="gm"/><circle r="3" class="gl"/>',DB:'<circle r="7.500" class="gdk"/><circle r="3" class="gm"/>',
 dbs:'<path d="M-9 0H9" class="gha"/><rect x="-14" y="-6.500" width="7" height="13" rx="2.500" class="gm"/><rect x="7" y="-6.500" width="7" height="13" rx="2.500" class="gm"/>',
 dbv:'<path d="M0-8V8" class="gha"/><rect x="-7" y="-14" width="14" height="7.500" rx="2.500" class="gm"/><rect x="-7" y="6.500" width="14" height="7.500" rx="2.500" class="gm"/>',
 bb:'<circle r="14" class="gp"/><circle r="3.200" class="gm"/>',bar:'<circle r="3.500" class="gm"/>',
 bag:'<path d="M-7 3Q0-6 7 3" class="gb0"/><rect x="-12" y="2" width="24" height="25" rx="7" class="gb1"/><rect x="-8" y="14" width="16" height="9" rx="3" class="gb2"/>',
 rol:'<circle r="5.500" class="gm"/>',plt:'<path d="M-13 -13L13 13" class="gw" transform="translate(6 -6)"/>',rope:'<path d="M0-6V6" class="gha"/>'};
const box=(x,y,w,h,c='gb',r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"/>`,leg=(...x)=>x.map(v=>`<path d="M${v} 112V137" class="gs"/>`).join('');
const BENCH=leg(46,132)+box(34,109,112,8);
// oś czasu: chwila na starcie, ruch, zatrzymanie, powrót; c = najpierw wysiłek, więc szybciej w tę stronę i wolniej z powrotem
function frames(P,N=6){const n=P.length-1,o=[];for(let i=0;i<=N*n;i++){const x=i/N,j=Math.min(n-1,Math.floor(x)),u=x-j,k=n>1?u:(1-Math.cos(Math.PI*u))/2;o.push(mixP(P[j],P[j+1],k))}return o}
let figN=0;
function figSVG(F,mode){const P=(F.p||[]).map((x,i)=>i?{...F.p[0],...x}:x),cyc=F.cyc,still=mode!='ruch'||P.length<2&&!cyc;
 let fr,ks=[];if(cyc){const n=16;fr=still?[cyc(F.at??.12)]:Array.from({length:n+1},(_,i)=>cyc(i/n));ks=fr.map((_,i)=>i/n)}
 else if(still)fr=[mode=='start'?P[0]:P[F.th??P.length-1]];
 else{const f=frames(P),m=f.length-1,[a,b,c]=F.c?[.1,.36,.5]:[.08,.48,.58],up=f.map((_,i)=>a+(b-a)*i/m),dn=f.map((_,i)=>c+(1-c)*i/m);fr=[f[0],...f,...[...f].reverse()];ks=[0,...up,...dn]}
 const B=fr.map(body),dur=F.d||(cyc?1:3.8),kt=ks.map(x=>+x.toFixed(3)).join(';'),A_=(n,v)=>still?'':`<animate attributeName="${n}" values="${v.join(';')}" keyTimes="${kt}" dur="${dur}s" repeatCount="indefinite"/>`,
  ln=(c,g)=>{const v=B.map(g);return`<path class="${c}" d="${v[0]}">${A_('d',v)}</path>`},
  gr=(g,s,ro)=>{const v=B.map(g).map(z=>f1(z[0])+' '+f1(z[1]));return`<g transform="translate(${v[0]})">${still?'':`<animateTransform attributeName="transform" type="translate" values="${v.join(';')}" keyTimes="${kt}" dur="${dur}s" repeatCount="indefinite"/>`}${s}</g>`},
  pt={a:b=>b.a[2],A:b=>b.A[2],s:b=>b.s,h:b=>b.h,f:b=>b.l[2],F:b=>b.L[2],m:b=>mid(b.a[2],b.A[2],.5)},
  gear=z=>(F.g||[]).filter(g=>(g[4]||'')==z).map(([k,p,x=0,y=0])=>gr(b=>shift(pt[p](b),[x,y]),GEAR[k])).join(''),cable=z=>F.w&&(F.wz||'')==z?ln('gc',b=>dP([F.w,shift(pt[F.wp||'a'](b),F.wo||[0,0])])):'';
 const limb=(q,k,far)=>k=='l'?ln('fs'+far,b=>dP([mid(b[q][0],b[q][1],.5),b[q][1],b[q][2]]))+ln('fo'+far,b=>dP(b[q=='l'?'o':'O']))+ln('fp'+far,b=>dP([b[q][0],mid(b[q][0],b[q][1],.62)])):ln('fa'+far,b=>dP(b[q]))+ln('ft2'+far,b=>dP([b[q][0],mid(b[q][0],b[q][1],.5)]));
 const rot=B.map(b=>f1(b.g)),head=gr(b=>b.hd,`<g transform="rotate(${rot[0]})">${still||rot.every(x=>x==rot[0])?'':`<animateTransform attributeName="transform" type="rotate" values="${rot.join(';')}" keyTimes="${kt}" dur="${dur}s" repeatCount="indefinite"/>`}${F.hf?'<path class="fn" d="M0 7V14"/><circle r="9.500" class="fh"/><path class="fx" d="M-9.700 0A9.700 9.700 0 0 1 9.700 0Q8-4 3-4.500-5-4-9.700 0z"/><path class="fe2" d="M-3.500 1.500v1M3.500 1.500v1"/>':'<path class="fn" d="M-1 7V14"/><circle r="9.500" class="fh"/><path class="fx" d="M8-5.500A9.700 9.700 0 1 0-5.500 8Q-6.500 3-3.500 0-1.500-3 1-2.500 6-2 8-5.500z"/><circle cx="5.200" cy="1" r="1.200" class="fe"/>'}</g>`);
 const T=ln('ft',b=>dP([b.h,b.w,b.s]))+ln('fq',b=>dP([b.h,mid(b.h,b.w,.4)]));
 return`<path d="M-20 139.500H220" class="gf"/>${still?(F.b||'').replace(/<animate[^>]*>/g,''):F.b||''}${cable('b')}${gear('b')}${limb('A','a','2')}${limb('L','l','2')}${gear('m')}${T}${head}${limb('l','l','')}${F.i||''}${cable('')}${limb('a','a','')}${gear('')}`}
// figura z przodu: ręce lustrzanie, r = [ramię, przedramię]
function frontSVG(F,mode){const P=F.q.map((x,i)=>i?{...F.q[0],...x}:x),still=mode!='ruch'||P.length<2;let fr,ks=[];if(still)fr=[mode=='start'?P[0]:P[F.th??P.length-1]];else{const f=frames(P),m=f.length-1,[a,b,c]=F.c?[.1,.36,.5]:[.08,.48,.58];fr=[f[0],...f,...[...f].reverse()];ks=[0,...f.map((_,i)=>a+(b-a)*i/m),...f.map((_,i)=>c+(1-c)*i/m)]}
 const y0=F.y||0,dur=F.d||3.8,kt=still?'':ks.map(x=>+x.toFixed(3)).join(';'),A_=(n,v)=>still?'':`<animate attributeName="${n}" values="${v.join(';')}" keyTimes="${kt}" dur="${dur}s" repeatCount="indefinite"/>`,arm=(p,s)=>{const S=[100+14*s,43+y0],E=[S[0]+20*SI(p.r[0])*s,S[1]+20*CO(p.r[0])],H=[E[0]+20*SI(p.r[1])*s,E[1]+20*CO(p.r[1])];return[S,E,H]};
 const ln=(c,g)=>{const v=fr.map(g);return`<path class="${c}" d="${v[0]}">${A_('d',v)}</path>`},gr=(g,s)=>{const v=fr.map(g).map(z=>f1(z[0])+' '+f1(z[1]));return`<g transform="translate(${v[0]})">${still?'':`<animateTransform attributeName="transform" type="translate" values="${v.join(';')}" keyTimes="${kt}" dur="${dur}s" repeatCount="indefinite"/>`}${s}</g>`};
 const legs=F.sit?`<path class="fs" d="M91 104V133M109 104V133"/><path class="fp" d="M92 101V108M108 101V108"/><path class="fo" d="M91 135H88M109 135H112"/>`:`<path class="fs" d="M93 90L90 133M107 90L110 133"/><path class="fp" d="M94 78L92 96M106 78L108 96"/><path class="fo" d="M90 135H86M110 135H114"/>`;
 return`<path d="M-20 139.500H220" class="gf"/>${F.b||''}${legs}<path class="ftz" d="M${88} ${43+y0}H112L108 ${79+y0}H92Z"/><path class="fqz" d="M92 ${77+y0}H108"/><path class="fn" d="M100 ${30+y0}V${40+y0}"/><circle cx="100" cy="${23+y0}" r="9.500" class="fh"/><path class="fx" transform="translate(100 ${23+y0})" d="M-9.700 0A9.700 9.700 0 0 1 9.700 0Q8-4 3-4.500-5-4-9.700 0z"/><path class="fe2" d="M96.500 ${24.5+y0}v1M103.500 ${24.5+y0}v1"/>${[-1,1].map(s=>ln('fa',p=>dP(arm(p,s)))+ln('ft2',p=>{const q=arm(p,s);return dP([q[0],mid(q[0],q[1],.5)])})+gr(p=>arm(p,s)[2],GEAR[F.gq||'dbs'])).join('')}`}
const quiet=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// mode: 'ruch' = animacja, 'start' i 'koniec' = pojedyncza poza
// v = [środek, szerokość kadru]; proporcje zawsze te same, podłoga na dole
const fig=(id,mode='ruch',lab)=>{const F=FIG[id];if(!F)return'';if(mode=='ruch'&&quiet())mode='koniec';const[c,w]=F.v||[100,200];return`<svg class="fig" viewBox="${c-w/2} ${f1(144-w*.76)} ${w} ${f1(w*.76)}" ${lab?`role="img" aria-label="${lab}"`:'aria-hidden="true"'}>${F.q?frontSVG(F,mode):figSVG(F,mode)}</svg>`};
