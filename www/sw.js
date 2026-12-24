// Service worker (utile seulement si l'application est hébergée en ligne) : fonctionne hors-ligne
const C = "prisme-v8";
const FILES = ["./", "./index.html", "./config.js", "./catalogue.js", "./travail.js", "./admin-embed.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./qr-wave.jpg", "./qr-om.jpg", "./logo-prisme.jpg", "./logo-prisme-complet.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(C).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("./index.html"))));
});
