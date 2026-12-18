import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

function loadSW({ cached = {}, net = () => new Response("new") } = {}) {
  const store = new Map(Object.entries(cached));
  const fetched = [], handlers = {};
  const cache = {
    addAll: async reqs => { for (const r of reqs) fetched.push(r); },
    add: async r => { fetched.push(r); },
    match: async r => { const u = typeof r === "string" ? r : r.url; return store.get(u)?.clone(); },
    put: async (r, res) => { store.set(r.url, res); },
  };
  const self = { addEventListener: (t, f) => (handlers[t] = f), skipWaiting: async () => {}, clients: { claim: async () => {} } };
  const ctx = { self, caches: { open: async () => cache, keys: async () => [], delete: async () => {} },
    fetch: async r => { fetched.push(r); return net(r); }, location: new URL("https://x.test/app/"), URL,
    Request: class extends Request { constructor(u, o) { super(typeof u === "string" ? new URL(u, "https://x.test/app/") : u, o); } }, Response, Promise, console };
  vm.runInNewContext(readFileSync("sw.js", "utf8"), ctx);
  return { handlers, fetched, store };
}

test("install precachea saltándose la caché HTTP", async () => {
  const { handlers, fetched } = loadSW();
  let job; handlers.install({ waitUntil: p => (job = p) }); await job;
  assert.ok(fetched.length > 0);
  for (const r of fetched) assert.equal(r.cache, "reload", `${r.url ?? r} no usa cache:reload`);
});

test("fetch sirve la caché y la actualiza desde la red", async () => {
  const url = "https://x.test/app/js/app.js";
  const { handlers, store } = loadSW({ cached: { [url]: new Response("old") } });
  let answer, bg = [];
  handlers.fetch({ request: new Request(url), respondWith: p => (answer = p), waitUntil: p => bg.push(p) });
  assert.equal(await (await answer).text(), "old");
  await Promise.all(bg);
  assert.equal(await store.get(url).text(), "new");
});
