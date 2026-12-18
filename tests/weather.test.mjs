import test from "node:test";
import assert from "node:assert/strict";
import { getWeather } from "../js/weather.js";

const now = new Date(2026, 5, 10); // junio → estimación "hot"
const ok = body => async () => ({ ok: true, json: async () => body });

test("usa la temperatura de la API", async () => {
  assert.deepEqual(await getWeather({ fetchImpl: ok({ current: { temperature_2m: 14.2 } }), now }), { bucket: "cold", tempC: 14.2, source: "api" });
});
const estimate = { bucket: "hot", tempC: null, source: "estimate" };
test("error de red → estimación", async () => {
  assert.deepEqual(await getWeather({ fetchImpl: async () => { throw new Error("offline"); }, now }), estimate);
});
test("HTTP no ok → estimación", async () => {
  assert.deepEqual(await getWeather({ fetchImpl: async () => ({ ok: false }), now }), estimate);
});
test("JSON sin temperatura → estimación", async () => {
  assert.deepEqual(await getWeather({ fetchImpl: ok({ current: {} }), now }), estimate);
});
test("tiempo agotado → estimación", async () => {
  const never = (url, { signal }) => new Promise((_, rej) => signal.addEventListener("abort", () => rej(new Error("abort"))));
  assert.deepEqual(await getWeather({ fetchImpl: never, now, timeoutMs: 10 }), estimate);
});
