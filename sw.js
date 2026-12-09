const CACHE_NAME = 'kanto-trip-2027-v74';
const MAP_CACHE = 'kanto-trip-maps-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './data/trip-data.js',
  './data/places.js',
  './data/maps-data.js',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.all(
        CORE_ASSETS.map(url =>
          fetch(new Request(url, { cache: 'reload' })).then(res => {
            if (!res || !res.ok) throw new Error('precache failed: ' + url);
            return cache.put(url, res);
          })
        )
      ))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME && key !== MAP_CACHE).map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Map WebP assets: Cache-first in dedicated MAP_CACHE (auto-caches on view, persists across app updates)
  if (/\/assets\/maps\/.+\.(webp|png|jpg|jpeg)$/i.test(url.pathname)) {
    let cacheWrite = Promise.resolve();
    const mapResponse = caches.open(MAP_CACHE).then(cache =>
      cache.match(req).then(cached => {
        // 'no-cache' / 'reload' requests (offline-pack refresh) bypass the cached copy to pick up regenerated maps
        if (cached && req.cache !== 'no-cache' && req.cache !== 'reload') return cached;
        return fetch(req).then(res => {
          if (res && res.status === 200) {
            cacheWrite = cache.put(req, res.clone()).catch(() => {});
          }
          return res;
        }).catch(err => cached || Promise.reject(err));
      })
    );
    event.respondWith(mapResponse);
    event.waitUntil(mapResponse.then(() => cacheWrite, () => {}));
    return;
  }

  // Never intercept service worker script itself so reachability probes bypass HTTP/SW caches
  if (url.pathname.endsWith('/sw.js')) return;

  // HTML / CSS / JS / Manifest: Network-first bypassing stale HTTP cache, with offline cache fallback
  const isCode = req.mode === 'navigate' || /\.(html|css|js|json)$/i.test(url.pathname) || url.pathname.endsWith('/');
  if (isCode) {
    // Only the app shell itself is stored as ./index.html; other pages (e.g. demo/) keep their own key
    const scopePath = new URL('./', self.location).pathname;
    const isShell = req.mode === 'navigate' && (url.pathname === scopePath || url.pathname === scopePath + 'index.html');
    const cacheKey = isShell ? './index.html' : url.pathname;
    const fromCache = () => caches.match(cacheKey)
      .then(r => r || caches.match(req))
      .then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined));

    const network = fetch(req, { cache: 'no-cache' });
    event.waitUntil(network.then(res => {
      if (res && res.status === 200) {
        const copy = res.clone();
        return caches.open(CACHE_NAME).then(cache => cache.put(cacheKey, copy));
      }
    }).catch(() => {}));

    // Network-first, but fall back to cache after 3 s on a stalled connection
    event.respondWith(new Promise(resolve => {
      let done = false;
      const finish = r => { if (!done && r) { done = true; resolve(r); } };
      const timer = setTimeout(() => fromCache().then(finish), 3000);
      network.then(res => { clearTimeout(timer); finish(res); })
        .catch(() => {
          clearTimeout(timer);
          fromCache().then(r => { if (!done) { done = true; resolve(r || Response.error()); } });
        });
    }));
    return;
  }

  // Icons & manifest: Cache-first with network fallback
  let fallbackCacheWrite = Promise.resolve();
  const fallbackResponse = caches.match(req).then(cached => {
    if (cached) return cached;
    return fetch(req).then(res => {
      if (res && res.status === 200) {
        const copy = res.clone();
        fallbackCacheWrite = caches.open(CACHE_NAME).then(cache => cache.put(req, copy)).catch(() => {});
      }
      return res;
    });
  });
  event.respondWith(fallbackResponse);
  event.waitUntil(fallbackResponse.then(() => fallbackCacheWrite, () => {}));
});
