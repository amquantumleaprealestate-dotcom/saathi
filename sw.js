const version = 'saathi-shell-v3';
const files = ['/leaflet.js', '/leaflet.css', '/customer/', '/admin/', '/admin.webmanifest', '/icon-admin-180.png', '/icon-admin-192.png', '/icon-admin-512.png', '/', '/install.js', '/manifest.webmanifest', '/icon-180.png', '/icon-192.png', '/icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(files)));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('saathi-shell-') && key !== version) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  const file = url.pathname === '/index.html' ? '/' : url.pathname;
  if (request.method !== 'GET' || url.origin !== self.location.origin || !files.includes(file)) return;
  event.respondWith((async () => {
    const cache = await caches.open(version);
    try {
      const response = await fetch(request);
      if (response.ok && !response.redirected) await cache.put(file, response.clone());
      return response;
    } catch (error) {
      return await cache.match(file) || Response.error();
    }
  })());
});