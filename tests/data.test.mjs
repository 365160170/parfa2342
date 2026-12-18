import test from "node:test";
import assert from "node:assert/strict";
import { PERFUMES, DETAILS, OCCASIONS, MONTHS, byId } from "../js/data.js";

test("13 perfumes con ids únicos", () => {
  assert.equal(PERFUMES.length, 13);
  assert.equal(new Set(PERFUMES.map(p => p.id)).size, 13);
});
test("cada perfume tiene detalle y arte", () => {
  for (const p of PERFUMES) {
    assert.ok(DETAILS[p.id], p.id);
    assert.equal(p.art, `./art/${p.id}.webp`);
  }
});
test("todas las ocasiones apuntan a perfumes existentes", () => {
  assert.equal(OCCASIONS.length, 14);
  for (const o of OCCASIONS) for (const id of o.ids) assert.ok(byId(id), `${o.id}:${id}`);
});
test("12 meses", () => assert.equal(MONTHS.length, 12));
