const CACHE_NAME = 'equipment-v1';
const URLS = ['/', '/manifest.json'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(URLS)));
});
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request).then((r) => {
      const copy = r.clone();
      caches.open(CACHE_NAME).then((c) => c.put(e.request, copy)).catch(()=>{});
      return r;
    }).catch(() => res))
  );
});
