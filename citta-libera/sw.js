/* Citta Libera 3D - funziona anche senza rete */
const CACHE = 'citta-libera-v29';
const FILES = [
  './', './index.html', './manifest.webmanifest', './icona-180.png', './icona-512.png',
  './tex/asfalto.jpg',
  './tex/avvio.jpg',
  './tex/chioma.png',
  './tex/corteccia.jpg',
  './tex/cromo.jpg',
  './tex/erba.jpg',
  './tex/facciata.jpg',
  './tex/facciatanotte.png',
  './tex/ghiaia.jpg',
  './tex/griglia.jpg',
  './tex/ins-alim.jpg',
  './tex/ins-armi.jpg',
  './tex/ins-bar.jpg',
  './tex/ins-benz.jpg',
  './tex/ins-conc.jpg',
  './tex/ins-farm.jpg',
  './tex/ins-ferr.jpg',
  './tex/ins-imm.jpg',
  './tex/ins-mini.jpg',
  './tex/ins-off.jpg',
  './tex/ins-party.jpg',
  './tex/ins-past.jpg',
  './tex/ins-pizz.jpg',
  './tex/ins-sport.jpg',
  './tex/ins-tech.jpg',
  './tex/intonaco.jpg',
  './tex/legno.jpg',
  './tex/linea.jpg',
  './tex/marciapiede.jpg',
  './tex/piano.jpg',
  './tex/ruota.jpg',
  './tex/tegole.jpg',
  './tex/telone.jpg',
  './tex/vernice.jpg',
  './tex/vernice2.jpg',
  './tex/vernice3.jpg',
  './tex/vetrina.jpg',
  './tex/vetroauto.jpg',
  './tex/vetrorotto.jpg'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).catch(() => {}));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k =>
    Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copia = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copia)).catch(() => {});
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
