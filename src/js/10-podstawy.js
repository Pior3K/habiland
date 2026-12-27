const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// krótkie słowa („i”, „w”, „z”) i liczby nie zostają same na końcu wiersza, a zakres typu 3–5 się nie łamie
const nb=s=>s.replace(/<textarea[^>]*>[^<]*|>[^<]+/g,t=>t[0]=='<'?t:t.replace(/([\s>(„])((?:[aiouwz] )+)/gi,(_,a,b)=>a+b.replace(/ /g,'\u00a0')).replace(/(\d) (?=(?:min|godz|kg|g|cm|m|km|zł|str|szkl|szt|serii|monety?|dni|dnia|razy)(?![a-ząćęłńóśźż]))/g,'$1\u00a0').replace(/(\d–)(?=\d)/g,'$1\ufeff'));
const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),
  dt=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)},add=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return iso(d)},
  now=()=>iso(new Date()),dow=s=>(dt(s).getDay()+6)%7,fmt=(s,o)=>dt(s).toLocaleDateString('pl-PL',o),num=n=>Number(n).toLocaleString('pl-PL',{maximumFractionDigits:2}),sg=n=>(n>0?'+':n<0?'−':'')+Math.abs(n),
  pl=(n,a,b,c)=>n==1?a:n%10>1&&n%10<5&&!(n%100>11&&n%100<15)?b:c,clone=o=>JSON.parse(JSON.stringify(o)),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const DN=['pn','wt','śr','cz','pt','so','nd'],STREAK=20;
const SHELL='<svg class="sh" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#c9780a"/><circle cx="12" cy="11" r="10" fill="#ffc13b"/><path d="m12 5 1.900 4 4.300.5-3.200 3 .9 4.300L12 14.700l-3.900 2.100.9-4.300-3.200-3 4.300-.5z" fill="#c9780a"/></svg>',
  CHECK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 5 5L19 7"/></svg>',
  CROSS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
const W={sun:['Słonecznie','Świetny dzień.'],partly:['Przejaśnia się','Dobra robota, jeszcze trochę do słońca.'],cloud:['Pochmurno','Odhacz coś, a chmury się rozejdą.'],storm:['Burza','Wpadki zabrały monety. Dobre nawyki rozgonią burzę.'],mist:['Czysta karta','Pierwszy wpis zmieni pogodę.']};
const cloudP='M5 18a4 4 0 0 1 0-8 6 6 0 0 1 11-2 5 5 0 0 1 3 10z';
const ICON={sun:'<circle cx="12" cy="12" r="5.5" fill="#e8640c"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" stroke="#e8640c" stroke-width="2.4" stroke-linecap="round"/>',partly:'<circle cx="16" cy="8" r="5" fill="#f08a1c"/><path d="'+cloudP+'" fill="#fff" stroke="#6d8a92" stroke-width="1.2"/>',cloud:'<path d="'+cloudP+'" fill="#8aa2ab"/>',storm:'<path d="M5 14a4 4 0 0 1 0-8 6 6 0 0 1 11-2 5 5 0 0 1 3 10z" fill="#c3cddb"/><path d="m13 11-4 7h3l-1 5 5-8h-3l2-4z" fill="#ffc94a"/>',mist:''};
const ico=w=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[w]}</svg>`;

