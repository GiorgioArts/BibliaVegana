// ===== SERVICE WORKER — La Biblia de la Cocina Vegana =====
const CACHE_NAME = 'biblia-vegana-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

// ===== INSTALL: pre-cache critical assets =====
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      // Cache what we can — index.html is large but it's all inline (no external deps)
      return cache.addAll(ASSETS).catch(err => {
        console.warn('[SW] Pre-cache parcial:', err);
      });
    })
  );
});

// ===== ACTIVATE: clean old caches =====
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => {
            console.log('[SW] Eliminando caché antiguo:', key);
            return caches.delete(key);
          })
      )
    ).then(() => self.clients.claim())
  );
});

// ===== FETCH: Cache-first strategy (offline-first) =====
self.addEventListener('fetch', event => {
  // Only handle GET requests for same-origin or local assets
  if (event.request.method !== 'GET') return;
  
  const url = new URL(event.request.url);
  
  // Skip non-http requests (chrome-extension, etc.)
  if (!url.protocol.startsWith('http')) return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) {
        // Return from cache immediately (offline-first)
        // Also fetch in background to update cache
        const fetchPromise = fetch(event.request)
          .then(response => {
            if (response && response.status === 200) {
              const clone = response.clone();
              caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
            }
            return response;
          })
          .catch(() => null);

        return cached;
      }

      // Not in cache — try network
      return fetch(event.request)
        .then(response => {
          if (!response || response.status !== 200) return response;
          
          // Cache the new response
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          return response;
        })
        .catch(() => {
          // Offline and not in cache
          // For navigation requests, return the main app
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('Offline', { status: 503 });
        });
    })
  );
});

// ===== MESSAGE: force update =====
self.addEventListener('message', event => {
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
  }
});
