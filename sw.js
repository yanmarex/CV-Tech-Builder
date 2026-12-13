// Primero la red, para recibir las actualizaciones; sin conexión, la copia guardada
const PREFIX = "cvtech-";
const CACHE = PREFIX + "v1";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache:"reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  // En usuario.github.io varias apps comparten origen: borrar solo las cachés propias
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if(req.method !== "GET" || !req.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req.url, {cache:"no-cache"});
      if(res.ok) e.waitUntil(cache.put(req, res.clone()));
      return res;
    } catch(err) {
      const saved = await cache.match(req, {ignoreSearch:true}) || (req.mode === "navigate" && await cache.match("index.html"));
      if(saved) return saved;
      throw err;
    }
  })());
});
