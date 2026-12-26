// Written to dist/sw.js by the build. The version changes whenever any file changes.
const CACHE = 'wilddex-__VERSION__';
const FILES = __FILES__;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('wilddex-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== location.origin) return;
  if (event.request.mode === 'navigate') {
    // Pages: newest version when online, saved version when not.
    event.respondWith(fetch(event.request).catch(async () => (await caches.match('./')) ?? Response.error()));
  } else {
    // Other files have a unique name per version, so the saved copy is always right.
    event.respondWith(caches.match(event.request, { ignoreSearch: true }).then((saved) => saved ?? fetch(event.request)));
  }
});
