import test from "node:test";
import assert from "node:assert/strict";
import { lintMetadata } from "../lib/lint.mjs";

const VALID_DESC = `IPO ka 3-point checklist samjho.

Source: RHP / NSE, Dec 2026

Hum SEBI-registered adviser nahi hain. Ye content sirf educational hai, investment advice nahi. Market risk ke adheen.

#IPO #ShareMarket #StockMarketIndia #Hinglish`;

test("1. clean educational metadata passes", () => {
  const res = lintMetadata({ title: "TMC Transformers IPO: ₹550 Cr Fresh Issue", description: VALID_DESC, tags: ["IPO", "Hinglish"] });
  assert.equal(res.ok, true);
  assert.equal(res.errors.length, 0);
});

test("2. blocks 'apply karo'", () => {
  const res = lintMetadata({ title: "Is IPO ko apply karo", description: VALID_DESC });
  assert.equal(res.ok, false);
});

test("3. blocks 'avoid'", () => {
  const res = lintMetadata({ title: "Is IPO ko avoid karein", description: VALID_DESC });
  assert.equal(res.ok, false);
});

test("4. blocks 'buy / sell / hold'", () => {
  assert.equal(lintMetadata({ title: "Buy this IPO now", description: VALID_DESC }).ok, false);
  assert.equal(lintMetadata({ title: "Sell on listing", description: VALID_DESC }).ok, false);
  assert.equal(lintMetadata({ title: "Hold for long term", description: VALID_DESC }).ok, false);
});

test("5. blocks 'guaranteed / sure shot / multibagger / jackpot'", () => {
  assert.equal(lintMetadata({ title: "Guaranteed listing gain", description: VALID_DESC }).ok, false);
  assert.equal(lintMetadata({ title: "Sure shot IPO", description: VALID_DESC }).ok, false);
  assert.equal(lintMetadata({ title: "Next multibagger", description: VALID_DESC }).ok, false);
  assert.equal(lintMetadata({ title: "Jackpot IPO", description: VALID_DESC }).ok, false);
});

test("6. blocks 'listing gain pakka' and 'safe IPO / best IPO'", () => {
  assert.equal(lintMetadata({ title: "Listing gain pakka hai", description: VALID_DESC }).ok, false);
  assert.equal(lintMetadata({ title: "Safe IPO for retail", description: VALID_DESC }).ok, false);
  assert.equal(lintMetadata({ title: "Best IPO of 2026", description: VALID_DESC }).ok, false);
});

test("7. blocks 'double paisa / pakka profit / risk free / loss nahi'", () => {
  assert.equal(lintMetadata({ title: "Double paisa IPO", description: VALID_DESC }).ok, false);
  assert.equal(lintMetadata({ title: "Pakka profit milega", description: VALID_DESC }).ok, false);
  assert.equal(lintMetadata({ title: "Risk free investment", description: VALID_DESC }).ok, false);
  assert.equal(lintMetadata({ title: "Loss nahi hoga", description: VALID_DESC }).ok, false);
});

test("8. blocks @handle anywhere", () => {
  const res = lintMetadata({ title: "IPO Review", description: VALID_DESC + " @techwith.genz" });
  assert.equal(res.ok, false);
});

test("9. blocks empty or >100 char title", () => {
  assert.equal(lintMetadata({ title: "", description: VALID_DESC }).ok, false);
  assert.equal(lintMetadata({ title: "A".repeat(101), description: VALID_DESC }).ok, false);
});

test("10. blocks more than 5 hashtags", () => {
  const res = lintMetadata({ title: "IPO Check", description: VALID_DESC + " #One #Two" });
  assert.equal(res.ok, false);
});

test("11. blocks missing SEBI disclaimer", () => {
  const res = lintMetadata({ title: "IPO Check", description: "Source: NSE. Just facts." });
  assert.equal(res.ok, false);
});

test("12. warns on missing Source: line without blocking", () => {
  const desc = "IPO facts.\nHum SEBI-registered adviser nahi hain. Ye content sirf educational hai, investment advice nahi.";
  const res = lintMetadata({ title: "IPO Check", description: desc });
  assert.equal(res.ok, true);
  assert.equal(res.warnings.length, 1);
});
