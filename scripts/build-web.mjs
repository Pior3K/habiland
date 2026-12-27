// Wersja instalowana z przeglądarki (PWA). Wynik: docs/, gotowe dla GitHub Pages.
import { build } from 'esbuild';
import { readFile, writeFile, rm, mkdir, copyFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { strona } from './zloz.mjs';
await rm('docs', { recursive: true, force: true }); await mkdir('docs');
await build({ entryPoints: ['src/native.css'], bundle: true, minify: true, outdir: 'docs', loader: { '.woff2': 'file', '.woff': 'file' } });
let h = await strona();
const swap = (a, b) => { if (!a.test(h)) throw new Error('Brak w stronie: ' + a); h = h.replace(a, () => b); };
swap(/<link rel="stylesheet" href="https:\/\/fonts[^>]*>\n/, '');
swap(/<meta name="claude:search"[^>]*>\n/, '<meta name="description" content="Dobre nawyki dają ulepszenia, złe zabierają monety. Dane zostają na Twoim telefonie.">\n');
swap(/initial-scale=1"/, 'initial-scale=1,viewport-fit=cover"');
swap(/<\/head>/, `<link rel="stylesheet" href="native.css"><link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" href="icon-192.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Habiland"><meta name="theme-color" content="#08757f">
<script>window.PWA=true;navigator.serviceWorker?.register('sw.js');navigator.storage?.persist?.()</script></head>`);
await writeFile('docs/index.html', h);
await copyFile('src/prywatnosc.html', 'docs/prywatnosc.html');
for (const n of [180, 192, 512]) await copyFile(`assets/icon-${n}.png`, `docs/icon-${n}.png`);
await writeFile('docs/manifest.webmanifest', JSON.stringify({ name: 'Habiland', short_name: 'Habiland', lang: 'pl', start_url: './', scope: './', display: 'standalone', background_color: '#0b8f98', theme_color: '#08757f', icons: [192, 512].map(n => ({ src: `icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })) }));
await writeFile('docs/.nojekyll', '');
const files = (await readdir('docs')).filter(f => !f.startsWith('.')).sort(), hash = createHash('sha1');
for (const f of files) hash.update(await readFile('docs/' + f));
// najpierw sieć (świeża wersja), bez internetu kopia z telefonu
await writeFile('docs/sw.js', `const C='habiland-${hash.digest('hex').slice(0, 10)}',F=${JSON.stringify(['./', ...files])};
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('habiland-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
`);
console.log('Gotowe: docs/');
