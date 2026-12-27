/* ---- dane ---- */
let docs=new Map(),live=false,mode='load',col=null,demo=null,ver=0,memo={};
const S={tab:'dzis',date:now(),month:now().slice(0,7),a:add(now(),-1),b:now(),slot:'b',cq:1,seg:'n',hist:[],edit:null,ob:null};
let today0=now();
const src=()=>demo||docs,all=p=>[...src()].filter(([k])=>k.startsWith(p+'-')).map(([id,d])=>({id,...d}));
const habits=()=>all('h').sort((a,b)=>(a.at||0)-(b.at||0)),day=d=>src().get('d-'+d);
const queue=new Map();let pumping=false;
async function pump(){if(pumping||!col)return;pumping=true;while(queue.size){const[id,v]=queue.entries().next().value;try{await(v?col.doc(id).set(v):col.doc(id).delete());if(queue.get(id)===v)queue.delete(id)}catch(e){pumping=false;
 if(e?.code=='quota_exceeded'||e?.code=='invalid_argument')toast('Nie udało się zapisać. To konto może nie mieć prawa zapisu.');else{toast('Zmiana jeszcze nie zapisana, próbuję ponownie.');setTimeout(pump,6000)}return}}pumping=false}
function put(id,v){if(!demo&&!live){toast('Jeszcze łączę się z Twoimi danymi, spróbuj za chwilę.');return false}
 const m=src();v?m.set(id,v):m.delete(id);ver++;if(!demo){if(mode=='db'){queue.set(id,v);pump()}else persist()}return true}
function persist(){if(mode=='native')window.NATIVE.save([...docs]).catch(()=>toast('Nie udało się zapisać na telefonie.'));else try{localStorage.setItem('wyspa',JSON.stringify([...docs]))}catch{toast('Ta przeglądarka nie pozwala zapisać danych.')}}
const prof=()=>src().get('p-main')||{},world=()=>WORLD[prof().world]?prof().world:'wyspa',look=k=>prof().look?.[k]||0,setP=f=>{const o=clone(prof());f(o);return put('p-main',o)},goals=()=>all('g').sort((a,b)=>a.at-b.at);
function gval(g,d){const h=g.link&&src().get(g.link);if(g.link){let n=0;if(h)for(const[k,v]of src())if(k.startsWith('d-')&&k.slice(2)>=g.from&&k.slice(2)<=d)n+=v.e?.[g.link]?.v||0;return n}let b='',v=g.start;for(const k in g.v||{})if(k<=d&&k>b){b=k;v=g.v[k]}return v}
const gpct=(g,d)=>Math.max(0,Math.min(1,(gval(g,d)-g.start)/(g.target-g.start)))||0;
function form(){let f=50;const T=now();for(let i=20;i>=0;i--){const x=stat(add(T,-i));if(x.any)f=Math.max(0,Math.min(100,f+(x.mx?Math.max(-15,Math.min(15,x.s/x.mx*20-(i?4:0))):0)))}return Math.round(f)}
const mood3=()=>{const f=form();return f>=65?'hap':f<35?'sad':'ok'};
const sched=(h,d)=>h.from<=d&&(!h.end||d<h.end)&&h.days.includes(dow(d));
function ev(h,d){const e=day(d)?.e?.[h.id],t=e?.t??h.target,p=e?.p??h.pts,v=e?.v||0,bad=h.kind=='bad';
 return{e,t,p,v,bad,over:bad&&v>t,ok:bad?!!e?.ok&&v<=t:v>=t&&!!e,s:!e?0:bad?(v>t?-Math.min(3,Math.ceil(v-t))*p:e.ok?p:0):Math.round(p*Math.min(1,v/t))}}
function stat(d){const k='s'+d;if(memo.ver!==ver)memo={ver};if(memo[k])return memo[k];
 let s=0,mx=0,done=0,n=0,any=false,over=0;const list=[];for(const h of habits()){const x=ev(h,d);if(!sched(h,d)&&!x.e)continue;list.push([h,x]);n++;mx+=x.p;s+=x.s;if(x.ok)done++;if(x.e)any=true;if(x.over)over++}
 const r=mx?s/mx:0;return memo[k]={s,mx,done,n,any,over,list,w:!any?'mist':r<0||(over&&r<.15)?'storm':r>=.7?'sun':r>=.35?'partly':'cloud'}}
function ledger(){if(memo.ver!==ver)memo={ver};if(memo.l)return memo.l;const T=now(),hs=habits(),gs=goals(),gq={},buys=all('b'),dates=[...src().keys()].filter(k=>k[1]=='-'&&k[0]=='d').map(k=>k.slice(2)).concat(buys.map(b=>b.date),hs.map(h=>h.from),gs.map(g=>g.from)).filter(x=>x<=T).sort();
 const run={},best={},bonus={};let bal=0,d=dates[0]||T;for(;d<=T;d=add(d,1)){let b=0;for(const h of hs){const x=ev(h,d);if(!sched(h,d)&&!x.e)continue;if(x.ok){run[h.id]=(run[h.id]||0)+1;best[h.id]=Math.max(best[h.id]||0,run[h.id]);if(run[h.id]%7==0)b+=STREAK}else if(d!=T||x.over)run[h.id]=0}
  for(const g of gs){if(d<g.from)continue;const q=Math.floor(gpct(g,d)*4+1e-9)*25;b+=q-(gq[g.id]||0);gq[g.id]=q}
  bonus[d]=b;bal=Math.max(0,bal+stat(d).s+b);for(const y of buys)if(y.date==d)bal=Math.max(0,bal-y.cost)}return memo.l={bal,run,best,bonus}}
const tot=d=>stat(d).s+(ledger().bonus[d]||0),owned=()=>all('b').filter(b=>b.item).map(b=>b.item),bought=()=>WORLD[world()].items.filter(i=>owned().includes(i.id)).length;
function setE(h,d,f){const D=clone(day(d)||{e:{}});D.e??={};const e=D.e[h.id]||{v:0,ok:false,t:h.target,p:h.pts};f(e);e.v=Math.max(0,Math.round(e.v*100)/100);if(h.kind=='bad'&&e.v>e.t)e.ok=false;if(!e.v&&!e.ok)delete D.e[h.id];else D.e[h.id]=e;put('d-'+d,D)}

function mkDemo(){const m=new Map(),T=now(),st=add(T,-41);let x=7;const R=()=>(x=(x*16807)%2147483647)/2147483647;
 const H=[['good','Szklanki wody',8,'szkl.',5,[0,1,2,3,4,5,6]],['good','Trening',30,'min',15,[0,2,4]],['good','Czytanie książki',20,'str.',10,[0,1,2,3,4,5,6]],['good','Sen przed 23:00',1,'',10,[0,1,2,3,4,5,6]],['bad','Papierosy',3,'szt.',15,[0,1,2,3,4,5,6]],['bad','Słodycze',0,'razy',10,[0,1,2,3,4,5,6]]].map((a,i)=>{const h={kind:a[0],name:a[1],target:a[2],unit:a[3],pts:a[4],days:a[5],from:st,at:i};if(i<4)h.area=['zdrowie','sylwetka','rozwoj','zdrowie'][i];m.set('h-'+i,h);return['h-'+i,h]});
 for(let i=0,d=st;d<=T;d=add(d,1),i++){if(R()<.05&&d<T)continue;const q=R()*.75+.15+i*.006,e={},td=d==T;H.forEach(([id,h],j)=>{if(!h.days.includes(dow(d))||(td&&(j==1||j==3||j==5)))return;const g=R()<q+.12;if(h.kind=='good'){const v=td&&j==0?5:g?h.target:Math.floor(h.target*R()*.9);if(v)e[id]={v,ok:false,t:h.target,p:h.pts}}else{const v=td?1:g?Math.floor(R()*(h.target+1)):h.target+1+Math.floor(R()*2);e[id]={v,ok:v<=h.target&&!td,t:h.target,p:h.pts}}});
  m.set('d-'+d,{e,mood:Math.max(1,Math.min(5,Math.round(q*4.6))),note:d==add(T,-1)?'Dobry dzień, po treningu od razu lepszy humor.':''})}
 ['palma','ognisko','lodka','chatka'].forEach((i,k)=>{const t=ITEMS.find(z=>z.id==i);m.set('b-'+k,{item:i,name:t.n,cost:t.c,date:add(st,[4,9,17,30][k]),at:k})});[PET,CAR,HERO].forEach((L,w)=>L.slice(0,4+w%2).forEach((t,k)=>m.set('b-w'+w+k,{item:t.id,name:t.n,cost:0,date:st,at:k})));
 m.set('g-1',{name:'Odłożyć na wakacje',start:0,target:3000,unit:'zł',due:add(T,120),from:st,at:1,v:{[add(st,8)]:600,[add(st,25)]:1300,[add(T,-2)]:1750}});m.set('g-2',{name:'Przeczytać 1000 stron',start:0,target:1000,unit:'str.',link:'h-2',due:add(T,30),from:st,at:2,v:{}});m.set('p-main',{world:'wyspa',nick:'Kapitan',fid:'demo00'});m.set('p-gym',{plan:'fbw3',hid:'h-1',swap:{}});let gn=0;for(let d=add(T,-26);d<T;d=add(d,1)){if(![0,2,4].includes(dow(d)))continue;const dy=gn%3,c=Math.floor(gn/3);m.set('t-'+d,{plan:'fbw3',day:dy,start:1,end:2,done:true,ex:PLANS.fbw3.w[dy][1].map(([id,n,lo,hi])=>{const E=EX[id],wt=wag(id),b={goblet:14,hantlel:12,wyciag:35,uginanie:25,bok:5,rdl:40,nadglowe:8,sciaganie:35,wykroki:6,biceps:7,prasa:80,wioslo:14,hip:40,triceps:15,lydki:40}[id]||0,k=c%2;return{id,from:id,sets:Array.from({length:n},(_,j)=>({w:wt?b+Math.floor(c/2)*E.s:0,r:k?hi:Math.max(lo,hi-2-j),ok:true}))}})});gn++}
 const wk=monday(T);[['Ola',81,74,'pupil',['obroza','miska','kapelusz','pelerynka'],12,5],['Kuba',58,88,'auto',['lakier','felgi','turbo'],4,3],['Maja',null,41,'postac',['buty','tarcza'],2,7]].forEach(([nick,a,b,world,own,run,n],i)=>m.set('f-demo'+i,{nick,w:{...(a==null?{}:{[wk]:a}),[add(wk,-7)]:b},world,own,look:i,car:{own:[['felgi','lakier','pasy'],['lakier','felgi','turbo'],['lakier','spojler','halogeny','neon']][i],look:[2,1,3][i]},f:[84,60,28][i],run,n,ts:Date.now()-864e5*(a==null?6:1),at:i}));m.set('r-1',{name:'Wyjście do kina',cost:250,at:1});
 const B=l=>mask(HALL.map(x=>l.includes(x.id.slice(4))));HALL.filter(x=>['r-kuchnia','r-sypialnia','kanapa','obraz','dywan','kuchenka','lozko','drzewo'].includes(x.id.slice(4))).forEach((x,k)=>m.set('b-d'+k,{item:x.id,name:x.n,cost:0,date:st,at:k}));
 [[2**HALL.length-1,[3,2,0,1,4],4,31,[0,0],[23,1]],[B(['r-kuchnia','r-pasje','kanapa','kominek','lodowka','stol','hantle','biurko','plakat','lawka']),[1,0,2,4,3],1,9,[3,1],[-1,0]],[B(['kanapa','grzadka']),[2,0,0,0,0],0,1,[3,3],[-1,0]]].forEach(([i,w,r,t,p,z],n)=>m.get('f-demo'+n).h={i,w,r,t,p,z});
 [['Ola','demoola',0,2],['Kuba','demokuba',2,5]].forEach(([nick,from,k,d])=>m.set('q-'+add(T,-d)+'-'+from,{nick,from,m:k,day:add(T,-d),at:k}));m.set('u-'+T+'-demo0',{day:T,opp:'demo0',nick:'Ola',me:null,th:{f:84,is:175,s:botShots(dseed(T,'demo00','demo0'),5,14),done:true},at:1});return m}

