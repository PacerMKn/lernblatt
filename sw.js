// Service Worker: lädt immer zuerst die neueste Version aus dem Netz,
// ohne Netz kommt die zuletzt gespeicherte Version. So läuft die App auch offline.
const CACHE = 'lernblatt-v15';
const FIREBASE_CDN = 'https://www.gstatic.com/firebasejs/';
const FILES = [
  './', './index.html', './manifest.webmanifest', './css/app.css',
  './js/app.js', './js/curriculum.js', './js/generators.js', './js/store.js', './js/sync.js', './js/firebase-config.js', './js/gen9.js', './js/gen7.js', './js/verbs-fr.js', './js/franz9.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // Firebase-Bibliothek: feste Versionsnummer, daher einmal laden und dann aus dem Speicher.
  if (req.url.startsWith(FIREBASE_CDN)) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  if (new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match('./index.html'))),
  );
});
