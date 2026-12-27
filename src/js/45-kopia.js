/* ---- kopia zapasowa ---- */
let restore=null;
function parseB(t){const o=JSON.parse(t);if(o?.app!='habiland'||!Array.isArray(o.docs)||o.docs.length>20000)throw 0;const m=new Map(),nm=x=>T_(x,80),day0=now();
 for(const[id,d]of o.docs){if(typeof id!='string'||!/^[a-z]-[\w-]{1,60}$/.test(id)||!d||typeof d!='object')continue;const at=N(d.at);let v=null;
  if(id[0]=='h')v={kind:d.kind=='bad'?'bad':'good',name:nm(d.name),target:N(d.target),unit:T_(d.unit,14),pts:N(d.pts,1,100),...(d.area===''||Object.hasOwn(AREAS,d.area)?{area:d.area}:{}),days:[0,1,2,3,4,5,6].filter(i=>d.days?.includes?.(i)),from:isD(d.from)?d.from:day0,at,...(isD(d.end)?{end:d.end}:{})};
  else if(id[0]=='d'&&isD(id.slice(2))){v={e:{}};for(const[k,e]of Object.entries(d.e||{}))if(/^h-[\w-]+$/.test(k)&&e)v.e[k]={v:N(e.v),ok:!!e.ok,t:N(e.t),p:N(e.p,0,100)};if(d.mood)v.mood=Math.round(N(d.mood,0,5));if(d.note)v.note=T_(d.note,2000)}
  else if(id[0]=='g'){v={name:nm(d.name),start:N(d.start,-1e12),target:N(d.target,-1e12),unit:T_(d.unit,14),due:isD(d.due)?d.due:'',from:isD(d.from)?d.from:day0,at,v:{}};if(/^h-[\w-]+$/.test(d.link))v.link=d.link;for(const k in d.v||{})if(isD(k))v.v[k]=N(d.v[k],-1e12)}
  else if(id[0]=='b')v={name:nm(d.name),cost:N(d.cost),date:isD(d.date)?d.date:day0,at,...(d.item?{item:T_(d.item,20)}:{})};
  else if(id[0]=='r')v={name:nm(d.name),cost:N(d.cost,1),at};
  else if(id[0]=='f')v=cleanF(d);
  else if(id=='p-main'){v={world:T_(d.world,10),names:{},look:{}};for(const k in WORLD){if(d.names?.[k])v.names[k]=T_(d.names[k],20);if(d.look?.[k])v.look[k]=Math.round(N(d.look[k],0,9))}if(/^[a-z0-9]{6,24}$/.test(d.fid))v.fid=d.fid;if(d.nick)v.nick=T_(d.nick,20);v.ob=1;if(d.names?.dom)v.names.dom=T_(d.names.dom,20);if(d.gd)v.gd=1;if(isD(d.chk))v.chk=d.chk;if(d.house)v.house={w:[0,1,2,3,4].map(i=>int(d.house.w?.[i]??i,0,4)),r:int(d.house.r,0,4)};if(Array.isArray(d.time))v.time=[Math.round(N(d.time[0],0,3)),Math.round(N(d.time[1],0,2))];if(d.rem&&/^\d\d:\d\d$/.test(d.rem.t))v.rem={on:!!d.rem.on,t:d.rem.t}}
  else if(id[0]=='w')v=cleanW(d);
  else if(id[0]=='q')v=cleanQ(d);
  else if(id[0]=='u')v=cleanD(d);
  else if(id=='p-gym')v=cleanG(d);
  else if(id=='p-run')v=cleanR(d);
  else if(id[0]=='i'&&isD(id.slice(2)))v=cleanI(d);
  else if(id[0]=='t'&&isD(id.slice(2)))v=cleanT(d);
  if(v)m.set(id,v)}
 if(!m.size)throw 0;return{m,date:isD(o.date)?o.date:null}}
function replaceAll(m){if(mode=='db'){for(const k of docs.keys())if(!m.has(k))queue.set(k,null);for(const[k,v]of m)queue.set(k,v)}docs=m;ver++;mode=='db'?pump():persist()}
async function saveB(){const f='habiland-kopia-'+now()+'.json',t=JSON.stringify({app:'habiland',v:1,date:now(),docs:[...docs]});
 try{if(window.NATIVE)return await window.NATIVE.shareFile(f,t);if(window.PWA){const x=new File([t],f,{type:'application/json'});if(navigator.canShare?.({files:[x]})&&/iPhone|iPad|Android/.test(navigator.userAgent))return await navigator.share({files:[x]})}const d=await window.claude?.use('downloads');if(d){await d.save({filename:f,data:new Blob([t],{type:'application/json'})});toast('Kopia gotowa.')}
  else if(window.claude)toast('Tutaj nie da się zapisać pliku.');else{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.download=f;a.click();toast('Kopia zapisana.')}}catch{toast('Kopia nie została zapisana.')}}

