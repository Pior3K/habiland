// Składa stronę z części: src/strona.html + src/style.css + src/js/*.js (w kolejności nazw).
import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
// light-dark(a,b) działa dopiero od iOS 17.5 i Chrome 123. Zamieniamy je na zmienne z :root, wtedy kolory są też na starszych telefonach
const kolory = t => { const o = t.replace(/light-dark\(([^(),]+),([^(),]+)\)/g, 'var(--L,$1) var(--D,$2)'); if (o.includes('light-dark(')) throw new Error('Zbyt złożone light-dark()'); return o; };
export async function strona() {
  const read = f => readFile('src/' + f, 'utf8');
  const js = (await Promise.all((await readdir('src/js')).filter(f => f.endsWith('.js')).sort().map(f => read('js/' + f)))).join('');
  const css = await read('style.css'), h = await read('strona.html');
  for (const m of ['/*CSS*/', '/*JS*/']) if (h.split(m).length != 2) throw new Error('Brak miejsca: ' + m);
  return h.replace('/*CSS*/', () => kolory(css)).replace('/*JS*/', () => kolory(js));
}
// npm run page: jeden plik HTML do podglądu
if (import.meta.url == pathToFileURL(process.argv[1] ?? '').href) { await mkdir('build', { recursive: true }); await writeFile('build/habiland.html', await strona()); console.log('Gotowe: build/habiland.html'); }
