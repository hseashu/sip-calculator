const CACHE = 'sip-calc-v1';
const ASSETS = [
  './',
  './index.html',
  './css/base.css',
  './css/layout.css',
  './css/components.css',
  './js/utils.js',
  './js/theme.js',
  './js/charts.js',
  './js/calc.js',
  './js/share.js',
  './js/tabs.js',
  './js/app.js',
  './manifest.webmanifest'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(res =>
      res || fetch(e.request).then(fetchRes => {
        // cache same-origin assets
        if (e.request.url.startsWith(self.location.origin)) {
          const clone = fetchRes.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return fetchRes;
      }).catch(() => caches.match('./index.html'))
    )
  );
});