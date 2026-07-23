import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

const [page, readme] = await Promise.all([
  readFile(new URL("app/page.tsx", root), "utf8"),
  readFile(new URL("README.md", root), "utf8"),
]);

test("labels the dashboard as a dated research snapshot", () => {
  assert.match(page, /Research snapshot/);
  assert.match(page, /Historical values while the verified indexer is connected/);
  assert.match(page, /Classified research events/);
  assert.match(readme, /static research snapshot/i);
  assert.match(readme, /not live readings/i);
});

test("keeps the central metric caveats visible", () => {
  assert.match(page, /Capacity ≠ usage/);
  assert.match(page, /purchases and DIEM capacity do not reveal consumption/i);
  assert.match(page, /Not a financial yield/);
  assert.match(page, /Excludes the 32\.5M airdrop burn/);
  assert.match(readme, /organic burns ÷ gross emissions/);
  assert.match(readme, /not annual recurring revenue/i);
});

test("displays the material assumptions behind investor estimates", () => {
  assert.match(page, /Methodology & assumption register/);
  assert.match(page, /verified credit-burn USD × 20|verified burn USD × 20/);
  assert.match(page, /VVV issued − VVV burned/);
  assert.match(page, /fixed USD deflation threshold/i);
  assert.match(page, /Actual API consumption/);
  assert.match(readme, /short-window pace multiplied by 365 is an annualized pace, not ARR/i);
});

test("renders a dense investor dashboard with contextual descriptions", () => {
  assert.match(page, />8 metrics</);
  assert.match(page, /Investor readout/);
  assert.match(page, /Supply & monetary policy/);
  assert.match(page, /VVV supply composition/);
  assert.match(page, /Business & revenue signals/);
  assert.match(page, /Company run rate/);
  assert.match(page, /Every number includes its interpretation and evidence class/);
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
  assert.match(page, /View inputs ↗/);
  assert.match(page, /Glossary ↗/);
  assert.match(page, /Source ↗/);
  assert.match(page, /Audit on GitHub ↗/);
});
