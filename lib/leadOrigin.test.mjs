import "../testing/hooks.mjs";
import assert from "node:assert/strict";
import { test } from "node:test";

const { keptLanding, readLanding, rememberLanding, visitValues } = await import("./leadOrigin.ts");

const at = (query, path = "/") => `https://bath.example.com${path}${query}`;
const ad = at("?gclid=G1&utm_source=google&other=1", "/financing");
const saved = { landingUrl: ad, values: { gclid: "G1", utm_source: "google" } };
const memory = (items = {}) => ({
  items,
  getItem: (key) => items[key] ?? null,
  setItem: (key, value) => void (items[key] = value),
});
const blocked = {
  getItem() {
    throw new DOMException("blocked", "SecurityError");
  },
  setItem() {
    throw new DOMException("full", "QuotaExceededError");
  },
};

test("the first address with ad values is kept, with only the listed values", () => {
  assert.deepEqual(keptLanding(null, ad), saved);
  for (const later of [at(""), at("?utm_source=newsletter"), at("?gclid=G1&utm_source=other"), at("?gclid=")]) {
    assert.equal(keptLanding(saved, later), saved);
  }
});

test("a new click id replaces everything that was kept", () => {
  for (const [query, values] of [
    ["?gclid=G2", { gclid: "G2" }],
    ["?fbclid=F1&utm_source=facebook", { fbclid: "F1", utm_source: "facebook" }],
  ]) {
    assert.deepEqual(keptLanding(saved, at(query)), { landingUrl: at(query), values });
  }
});

test("nothing is stored when the address has none of the values", () => {
  const storage = memory();
  rememberLanding(() => storage, at("?other=1&gclid="));
  assert.deepEqual(storage.items, {});
});

test("the landing is stored under one key and survives a page change", () => {
  const storage = memory();
  rememberLanding(() => storage, ad);
  rememberLanding(() => storage, at("", "/request-a-consultation"));
  assert.equal(Object.keys(storage.items).length, 1);
  assert.deepEqual(readLanding(() => storage), saved);
  assert.deepEqual(visitValues(() => storage, at("", "/request-a-consultation")), saved.values);
});

test("storage that throws or is missing is tolerated, and the page address is used", () => {
  const unavailable = () => {
    throw new DOMException("denied", "SecurityError");
  };
  for (const storage of [unavailable, () => blocked, () => null, () => undefined]) {
    rememberLanding(storage, ad);
    assert.equal(readLanding(storage), null);
    assert.deepEqual(visitValues(storage, ad), saved.values);
  }
});

test("a stored value that is not ours is ignored", () => {
  for (const text of ["", "{", "null", "5", "[]", '{"values":{}}', '{"landingUrl":"x","values":{"gclid":5,"name":"x"}}']) {
    const storage = { getItem: () => text, setItem() {} };
    assert.equal(readLanding(() => storage), null, text);
  }
});
