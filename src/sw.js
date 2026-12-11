const CACHE_NAME = 'hey-laundry-v2';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  'assets/images/loogoo.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

self.addEventListener('fetch', (event) => {
  // Let the browser stream and seek using partial responses without Cache Storage.
  if (event.request.headers.has('range') || /^\/assets\/newStuff\/[^/]+\.mp4$/i.test(new URL(event.request.url).pathname)) {
    return;
  }

  // Only cache images and videos for "instant" loading
  if (event.request.url.match(/\.(png|jpg|jpeg|gif|webp|svg|mp4|webm|ogg)$/i)) {
    event.respondWith(
      caches.match(event.request).then((response) => {
        if (response) {
          return response; // Return from cache
        }
        return fetch(event.request).then((networkResponse) => {
          return caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, networkResponse.clone());
            return networkResponse;
          });
        });
      })
    );
  } else {
    event.respondWith(
      caches.match(event.request).then((response) => {
        return response || fetch(event.request);
      })
    );
  }
});
