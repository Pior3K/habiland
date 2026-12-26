// Mostek do funkcji telefonu. Strona (src/index.html) działa też bez niego, w przeglądarce.
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Preferences } from '@capacitor/preferences';
import { Share } from '@capacitor/share';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { LocalNotifications } from '@capacitor/local-notifications';

const KEY = 'dane-v1', ID = 1;
let chain = Promise.resolve();

async function remind(r) {
  await LocalNotifications.cancel({ notifications: [{ id: ID }] });
  if (!r?.on) return;
  const [hour, minute] = r.t.split(':').map(Number);
  await LocalNotifications.schedule({ notifications: [{ id: ID, title: 'Jak minął dzień?', body: 'Odhacz nawyki i zgarnij monety.', isExactNotification: false, schedule: { on: { hour, minute }, allowWhileIdle: true } }] });
}

window.NATIVE = {
  async load() { const { value } = await Preferences.get({ key: KEY }); return value ? JSON.parse(value) : []; },
  // zapisy idą po kolei, żeby starszy nie nadpisał nowszego
  save(rows) { const value = JSON.stringify(rows); const p = chain.then(() => Preferences.set({ key: KEY, value })); chain = p.catch(() => {}); return p; },
  async allow() { try { return (await LocalNotifications.requestPermissions()).display === 'granted'; } catch { return false; } },
  remind: r => remind(r).catch(e => console.warn('przypomnienie', e)),
  share: text => Share.share({ text }),
  async shareFile(path, data) {
    const { uri } = await Filesystem.writeFile({ path, data, directory: Directory.Cache, encoding: Encoding.UTF8 });
    await Share.share({ files: [uri] });
  },
  // po starcie ustaw ponownie, na wypadek aktualizacji aplikacji
  refresh(r) { if (r?.on && Capacitor.isNativePlatform()) this.remind(r); },
};
App.addListener('backButton', () => { if (!window.APPBACK?.()) App.minimizeApp(); });
