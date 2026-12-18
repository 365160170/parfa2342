// Sube la versión al cambiar archivos para que el celular descargue lo nuevo.
const CACHE = "perfumes-v2";
const SHELL = ["./", "./index.html", "./css/app.css", "./js/app.js", "./js/data.js", "./js/score.js", "./js/weather.js",
  "./fonts/big-shoulders-latin.woff2", "./fonts/figtree-latin.woff2", "./manifest.webmanifest",
  "./icons/icon.svg", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png"];
const ART = ["verano", "abundancia", "porte", "layton", "noble", "sueno", "jardin", "eclipse", "destino", "eros", "mandarin", "nautica", "club"].map(id => `./art/${id}.webp`);

self.addEventListener("install", e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(SHELL);
  await Promise.all(ART.map(u => c.add(u).catch(() => {}))); // el arte es opcional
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
    if (hit) return hit;
    const res = await fetch(e.request);
    if (res.ok) c.put(e.request, res.clone());
    return res;
  })());
});
