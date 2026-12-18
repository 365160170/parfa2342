import test from "node:test";
import assert from "node:assert/strict";
import { rank, dose, weatherBucket, monthWeather, defaultMoment } from "../js/score.js";
import { byId } from "../js/data.js";

const ctx = o => ({ occasion: "daily", weather: "mild", moment: "day", impact: "any", space: "any", scent: "any", ...o });

test("cena fría de noche: Layton al 100%", () => {
  const top = rank(ctx({ occasion: "dinner", weather: "cold", moment: "night" }))[0];
  assert.equal(top.p.id, "layton");
  assert.equal(top.pct, 100);
});
test("gimnasio solo admite nautica, verano y sueno", () => {
  const r = rank(ctx({ occasion: "gym", weather: "hot" }));
  assert.deepEqual(r.map(x => x.p.id).sort(), ["nautica", "sueno", "verano"]);
  assert.equal(r[0].p.id, "nautica");
});
test("ordenado de mayor a menor y pct entre 0 y 100", () => {
  const r = rank(ctx({ weather: "hot", impact: "bold", space: "close", scent: "sweet" }));
  for (let i = 1; i < r.length; i++) assert.ok(r[i - 1].score >= r[i].score);
  for (const x of r) assert.ok(x.pct >= 0 && x.pct <= 100 && Array.isArray(x.why));
});
test("atomizaciones", () => {
  assert.equal(dose(byId("nautica"), ctx({ occasion: "gym" })), "0–1");
  assert.equal(dose(byId("porte"), ctx({ occasion: "date", weather: "hot" })), "1–2");
  assert.equal(dose(byId("porte"), ctx({ occasion: "date", weather: "cold" })), "2–3");
  assert.equal(dose(byId("porte"), ctx({ occasion: "date", weather: "cold", space: "close" })), "1–2");
});
test("cortes de temperatura", () => {
  assert.equal(weatherBucket(16.9), "cold");
  assert.equal(weatherBucket(17), "mild");
  assert.equal(weatherBucket(25), "mild");
  assert.equal(weatherBucket(25.1), "hot");
});
test("clima por mes y momento por hora", () => {
  assert.equal(monthWeather(new Date(2026, 0, 5)), "cold");
  assert.equal(monthWeather(new Date(2026, 5, 5)), "hot");
  assert.equal(monthWeather(new Date(2026, 9, 5)), "mild");
  assert.equal(defaultMoment(new Date(2026, 0, 5, 6)), "day");
  assert.equal(defaultMoment(new Date(2026, 0, 5, 18)), "night");
});
