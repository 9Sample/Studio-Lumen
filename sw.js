/* Service worker · Projet 01
   - Coquille de l'application : cache d'abord (fonctionne hors ligne)
   - Polices Google : servies depuis le cache, rafraîchies en arrière-plan
   - Tout le reste (futures requêtes API Supabase) : jamais mis en cache
   Changer VERSION à chaque mise en ligne pour forcer la mise à jour. */
const VERSION = 'p01-v0.2.0';
const SHELL = [
  './', './index.html', './manifest.webmanifest',
  './css/app.css', './js/config.js', './js/backend.js', './js/app.js',
  './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png', './icons/favicon-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Polices : stale-while-revalidate
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(VERSION + '-fonts').then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }

  // Fichiers de l'application (même origine) : cache d'abord, réseau sinon
  if (url.origin === self.location.origin) {
    e.respondWith(
      caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => {
        if (r.ok) caches.open(VERSION).then(c => c.put(req, r.clone()));
        return r;
      }).catch(() => caches.match('./index.html')))
    );
  }
  // Autres origines (API) : pas d'interception, pas de cache.
});
