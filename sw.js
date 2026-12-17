// Offline support: keeps the app's own files on the phone after the first visit.
const CACHE = 'ib-v13';
const CORE = ['./', 'index.html', 'data.js', 'config.js', 'fb.js', 'header.jpg', 'landing.jpg', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const page = e.request.mode === 'navigate' || /\/(index\.html|config\.js|fb\.js|data\.js)?$/.test(u.pathname) || /\.(js|html)$/.test(u.pathname);
  if (page) {
    // network first, so updates show straight away; fall back to the saved copy offline
    e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
  } else {
    // images and audio: saved copy first
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { if (res.ok && !e.request.headers.has('range')) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } return res; })));
  }
});
