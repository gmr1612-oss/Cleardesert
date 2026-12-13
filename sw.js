// Service worker: deixa o jogo funcionar offline depois da primeira visita.
// Ao mudar qualquer arquivo do jogo, aumente o número da versão abaixo.
const VERSION = "desert-cleaner-v1";
const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js";
const FILES = ["./", "./index.html", "./manifest.json",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(async c => {
    await c.addAll(FILES);
    try { await c.add(new Request(THREE_URL, { mode: "cors" })); } catch (_) {}
  }).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
    if (hit) return hit;
    return fetch(e.request).then(res => {
      if (res.ok && (res.type === "basic" || e.request.url === THREE_URL)) {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match("./index.html"));
  }));
});
