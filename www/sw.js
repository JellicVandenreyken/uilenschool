// Service worker: bewaart het spel op het toestel zodat het offline werkt.
// Verhoog VERSION bij elke wijziging zodat toestellen de nieuwe versie ophalen.
const VERSION = 'uilenschool-v6';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  // stijl en code (zelfde volgorde als in index.html)
  './css/basis.css',
  './css/uiltjes.css',
  './js/kern.js',
  './js/inhoud.js',
  './js/spellen-rekenen.js',
  './js/spellen-ruimte.js',
  './js/spellen-taal.js',
  './js/spellen-vreemde-talen.js',
  './js/spellen-oefenmodules.js',
  './js/niveau3.js',
  './js/motor.js',
  './js/uiltjes.js',
  './js/tocht.js',
  './js/bos.js',
  './js/schermen.js',
  './js/spel.js',
  './js/volwassenen.js',
  './js/start.js',
  './js/offline.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Netwerk eerst (zo krijg je updates), cache als er geen verbinding is.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone();
    caches.open(VERSION).then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request).then(m => m || caches.match('./index.html'))));
});
