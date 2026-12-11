/* Self-Discipline in 10 Days — service worker (v2.0.0)
   - Pages: network first, so a new deploy shows up on the next open (falls back to cache offline).
   - App files (versioned with ?v=): cache first.
   - Anything on another site (Google Apps Script sync, etc.) is never cached. */
const VERSION = '2.0.0';
const CACHE = 'sd10-v' + VERSION;
const CORE = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './assets/css/app.css?v=' + VERSION,
  './assets/js/boot.js?v=' + VERSION,
  './assets/js/i18n/en.js?v=' + VERSION,
  './assets/js/i18n/fil.js?v=' + VERSION,
  './assets/js/app.js?v=' + VERSION,
  './assets/js/sync.js?v=' + VERSION,
  './assets/fonts/inter-latin-var.woff2',
  './assets/fonts/playfair-latin-var.woff2',
  './assets/fonts/playfair-latin-var-italic.woff2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // sync requests and other sites go straight to the network

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put('./index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => cached || fetch(req).then((res) => {
      if (res && res.ok && res.type === 'basic') {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    }))
  );
});
