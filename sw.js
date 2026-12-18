// Sirve de la caché y la refresca en segundo plano: los cambios llegan en la siguiente apertura.
// Sube la versión solo para borrar archivos que ya no existen.
const CACHE = "perfumes-v3";
const fresh = u => new Request(u, { cache: "reload" }); // salta la caché HTTP de Pages (max-age=600)
const SHELL = ["./", "./index.html", "./css/app.css", "./js/app.js", "./js/data.js", "./js/score.js", "./js/weather.js",
  "./fonts/big-shoulders-latin.woff2", "./fonts/figtree-latin.woff2", "./manifest.webmanifest",
  "./icons/icon.svg", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png"];
const ART = ["verano", "abundancia", "porte", "layton", "noble", "sueno", "jardin", "eclipse", "destino", "eros", "mandarin", "nautica", "club"].map(id => `./art/${id}.webp`);

self.addEventListener("install", e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(SHELL.map(fresh));
  await Promise.all(ART.map(u => c.add(fresh(u)).catch(() => {}))); // el arte es opcional
  await self.skipWaiting();
})()));

self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // clima: siempre red
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === "navigate" && await c.match("./index.html"));
    const update = fetch(e.request, { cache: "no-cache" })
      .then(async res => { if (res.ok && res.status === 200) await c.put(e.request, res.clone()); return res; });
    if (hit) { e.waitUntil(update.catch(() => {})); return hit; }
    return update;
  })());
});
