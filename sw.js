const C = 'ukladarka-p2-v142';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('ukladarka-p2') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// Najpierw internet (zawsze najnowsza wersja), bez internetu kopia z pamięci.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // no-cache: zawsze pyta GitHub o nowszą wersję (bez 10-minutowej pamięci przeglądarki)
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
