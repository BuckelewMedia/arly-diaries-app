// Offline support: keeps the app's own files on the phone so it opens without signal.
// Live data (maps, nearby search, AI) still needs a connection.
const CACHE = 'arly-v45';
const FILES = ['./', 'index.html', 'config.js', 'pixel.js', 'beta.js', 'web-shim.js', 'i18n.js', 'i18n-more.js', 'helpers.js', 'near.js',
  'general.js', 'tips.js', 'yen.js', 'guides.js', 'conv.js', 'trip-tools.js', 'icons.js', 'bookings.js', 'ask-arly.js', 'reel.js', 'refresh.js', 'teaser.js', 'refresh.css', 'washi.css', 'washi.js', 'help.js', 'hero-kyoto.jpg', 'trip-skytree.jpg', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(new Request(f, {cache: 'reload'})).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const mine = url.origin === location.origin || url.hostname === 'cdnjs.cloudflare.com' || url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!mine) return; // maps, OpenStreetMap search and AI always go to the network
  // Network first for the app files (so updates show), falling back to the saved copy offline.
  e.respondWith(fetch(req, url.origin === location.origin ? {cache: 'no-cache'} : {}).then(r => { if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req.url.split('?')[0] === req.url ? req : new Request(req.url.split('?')[0]), copy)); } return r; })
    .catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || caches.match('index.html'))));
});
