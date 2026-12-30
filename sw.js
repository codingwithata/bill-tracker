// Only application files are cached; saved budgets live in localStorage and IndexedDB.
const CACHE = 'bills-v8';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const root = new URL('./', self.location.href).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(FILES.map(path => new Request(new URL(path, root), {cache:'reload'})))
  ).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('bills-v') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(root)) return;
  const navigation = request.mode === 'navigate' || request.destination === 'document';
  const appPage = navigation && (url.pathname === new URL(root).pathname || url.pathname === new URL('index.html', root).pathname);
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = appPage ? new URL('index.html', root).href : request;
    try {
      // Bypass the HTTP cache on every app launch so Home Screen installations get the newest HTML.
      const response = await fetch(request, {cache: appPage ? 'no-store' : 'no-cache'});
      if (!response.ok && response.status >= 500) throw new Error('Server unavailable');
      if (response.ok) {
        try { await cache.put(key, response.clone()); } catch (e) {}
      }
      return response;
    } catch (e) {
      return await cache.match(key) || (appPage ? await cache.match(root) : undefined) || Response.error();
    }
  })());
});
