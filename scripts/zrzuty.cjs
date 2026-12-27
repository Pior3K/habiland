// Zrzuty ekranu i grafika do sklepów, z przykładowymi danymi. Uruchom po: npm run web
const { chromium } = require('playwright'), path = require('path'), R = path.join(__dirname, '..'), U = 'file://' + R + '/docs/index.html', TMP = require('os').tmpdir();
const SHOTS = [
  ['Budujesz nawyki, a one budują Twój świat', async p => { await p.click('#gdx'); for (let n; (n = await p.locator('.h:not(.on) .tick').count()) > 1;) await p.locator('.h:not(.on) .tick').first().click(); }],
  ['Ankieta układa plan pod Twój czas', async p => { await p.click('#ud'); for (const a of ['sylwetka', 'nauka', 'zdrowie']) await p.click('#ar-' + a); await p.click('#obn'); await p.click('#ba-social'); await p.click('#obn'); await p.click('#lv-sylwetka-1'); await p.click('#obn'); await p.click('#tm-3'); await p.click('#obn'); await p.click('#obn'); }],
  ['Trening krok po kroku, z zapisem ciężarów', async p => { await p.click('#tab-nawyki'); await p.click('#seg-t'); await p.click('#gygo'); await p.click('#gywu'); await p.click('#gk0-0'); }],
  ['Każde ćwiczenie z ruchomym rysunkiem i opisem', async p => { await p.click('#tab-nawyki'); await p.click('#seg-t'); await p.click('#atl'); await p.click('[data-i=goblet]'); }],
  ['Od marszu do 30 minut biegu w 10 tygodni', async p => { await p.click('#tab-nawyki'); await p.click('#seg-t'); await p.click('#rip'); await p.click('#riok'); await p.click('#rigo'); await p.click('#risk'); }],
  ['Urządź dom i zaproś znajomych', async p => { await p.click('#tab-znajomi'); await p.click('#vif-demo0'); }],
  ['Pojedynki na kokosy', async p => { await p.click('#tab-znajomi'); await p.click('#ft-duel'); await p.click('#dtr'); await p.evaluate(() => { dan.value = 52; dpo.value = 80; dan.dispatchEvent(new Event('input')); }); }],
  ['Rywalizacja bez zakładania konta', async p => { await p.click('#tab-znajomi'); }],
];
(async () => {
  const b = await chromium.launch();
  await Promise.all([['iphone', 440, 956, 3], ['iphone-6.3', 402, 874, 3], ['android', 360, 780, 3]].map(async ([dir, W, H, S]) => {
    const pw = Math.round(W * .84), ph = Math.round(H * .8);
    for (const [i, [t0, go]] of SHOTS.entries()) {
      const t = t0.replace(/ ([aiouwz]) /g, ' $1\u00a0');
      const c = await b.newContext({ viewport: { width: 390, height: Math.round(390 * ph / pw) }, deviceScaleFactor: 3, locale: 'pl-PL', timezoneId: 'Europe/Warsaw' }), p = await c.newPage(); p.setDefaultTimeout(5000);
      await p.goto(U); await p.waitForTimeout(300); await p.click('#sd'); await go(p); await p.addStyleTag({ content: '.demo,#toast{display:none!important}*{scrollbar-width:none}' });
      await p.evaluate(() => { document.activeElement?.blur(); view.scrollTop = 0; }); await p.waitForTimeout(250); const f = path.join(TMP, dir + i + '.png'); await p.screenshot({ path: f }); await c.close();
      const q = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: S }); await q.goto('file://' + R + '/docs/prywatnosc.html');
      const img = 'data:image/png;base64,' + require('fs').readFileSync(f).toString('base64');
      await q.evaluate(([t, img, W, H, pw, ph]) => { document.body.innerHTML = `<div style="position:fixed;inset:0;background:#0b8f98"><div style="height:${H * .16}px;display:grid;place-items:center;padding:8px 26px 0;text-align:center;color:#fff;font:700 ${W * .072}px/1.12 'Baloo 2'"><span style="text-wrap:balance">${t}</span></div><img src="${img}" style="display:block;margin:auto;width:${pw}px;height:${ph}px;border-radius:30px;border:6px solid #0c323b;box-sizing:border-box"></div>`; }, [t, img, W, H, pw, ph]);
      await q.waitForTimeout(250); await q.screenshot({ path: `${R}/sklep/zrzuty-${dir}/${i + 1}.png` }); await q.close();
    }
  }));
  const c = await b.newContext({ viewport: { width: 700, height: 700 } }), p = await c.newPage(); await p.goto(U); await p.waitForTimeout(300); const svg = await p.evaluate(() => document.querySelector('.scene svg').outerHTML);
  const st = await p.evaluate(() => [...document.querySelectorAll('style')].map(s => s.textContent).join('\n')); const q = await b.newPage({ viewport: { width: 1024, height: 500 } }); await q.goto('file://' + R + '/docs/prywatnosc.html');
  await q.evaluate(([svg, st]) => { document.head.insertAdjacentHTML('beforeend', '<style>' + st + '</style>'); document.body.innerHTML = `<div class="scene w-partly" style="position:fixed;inset:0;height:500px">${svg}<div style="position:absolute;left:56px;top:50px;color:#0c323b"><div style="font:700 88px/1 'Baloo 2'">Habiland</div><div style="font:700 27px/1.25 'Nunito Sans';margin-top:6px;max-width:330px">Budujesz nawyki, a one budują Twój świat</div></div></div>`; document.querySelector('.scene svg').style.transform = 'translateX(190px)'; }, [svg, st]);
  await q.waitForTimeout(250); await q.screenshot({ path: R + '/sklep/grafika-1024x500.png' }); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
