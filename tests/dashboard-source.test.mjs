import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

const [page, readme] = await Promise.all([
  readFile(new URL("app/page.tsx", root), "utf8"),
  readFile(new URL("README.md", root), "utf8"),
]);

test("labels the dashboard as a dated research snapshot", () => {
  assert.match(page, /Snapshot date/);
  assert.match(page, /Historical research values/);
  assert.match(page, /Research sample/);
  assert.match(readme, /static research snapshot/i);
  assert.match(readme, /not live readings/i);
});

test("keeps the central metric caveats visible", () => {
  assert.match(page, /Capacity ≠ usage/);
  assert.match(page, /Purchases, not revenue/);
  assert.match(page, /Not a financial yield/);
  assert.match(page, /exceptional 32\.5M unclaimed-airdrop burn/);
  assert.match(readme, /organic burns ÷ gross emissions/);
  assert.match(readme, /not annual recurring revenue/i);
});

test("displays the material assumptions behind investor estimates", () => {
  assert.match(page, /Assumption register/);
  assert.match(page, /verified credit-burn USD × 20/);
  assert.match(page, /VVV issued − VVV burned/);
  assert.match(page, /not a fixed protocol threshold/i);
  assert.match(page, /Actual API consumption/);
  assert.match(readme, /short-window pace multiplied by 365 is an annualized pace, not ARR/i);
});

test("documents all dashboard metric groups for auditors", () => {
  for (const heading of [
    "Headline metrics",
    "Monetary policy",
    "VVV capital map",
    "DIEM metrics",
    "Business signals",
    "What an independent audit should verify",
  ]) {
    assert.match(readme, new RegExp(heading, "i"));
  }
});

test("links visitors to the public audit trail", () => {
  assert.match(page, /https:\/\/github\.com\/tmattimore\/Venice-Dashboard/);
  assert.match(page, /Audit monetary-policy values on GitHub/);
  assert.match(page, /Audit DIEM values on GitHub/);
  assert.match(page, /Audit business-signal examples on GitHub/);
  assert.match(page, /Metric glossary on GitHub/);
});
