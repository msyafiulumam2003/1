/* Selalu ambil versi terbaru dari server; cache hanya dipakai saat offline */
const CACHE = "altair-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin || req.headers.has("range")) return;
  e.respondWith(
    fetch(req, { cache: "no-cache" }).then(res => {
      if (res.status === 200) { const salin = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(req, salin))); }
      return res;
    }).catch(async () => (await caches.match(req)) || Response.error())
  );
});
