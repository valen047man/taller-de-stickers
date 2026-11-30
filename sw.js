/* Taller de stickers — service worker (licencia MIT).
   Guarda la app para que abra sin internet. Las librerías y fuentes externas se guardan la primera vez que se usan. */
const VERSION = 'tds-v6';
const SHELL = ['./', './index.html', './css/estilos.css', './js/app.js', './manifest.webmanifest',
  './icons/icono-192.png', './icons/icono-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.includes('opencv') || url.pathname.includes('opencv')) return; // muy pesado: no se guarda
  const own = url.origin === self.location.origin;
  if (own) {
    // la app: primero red (para recibir cambios), si no hay internet, lo guardado
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => { const c = r.clone(); caches.open(VERSION).then(k => k.put(req, c)); return r; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
  } else {
    // librerías y fuentes: primero lo guardado
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { const c = r.clone(); caches.open(VERSION).then(k => k.put(req, c)); return r; })));
  }
});
