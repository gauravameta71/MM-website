import test from "node:test";
import assert from "node:assert/strict";
import { reportSummary, validateBatch } from "./demo.ts";
test("portfolio totals aggregate one value per sample project", () => {
  const s = reportSummary("All projects", "This month");
  assert.equal(s.value, 99000);
  assert.equal(s.count, 3);
  assert.equal(s.progress, 77);
});
test("project and period filters isolate the selected source values", () => {
  const s = reportSummary("Northline", "Last month");
  assert.equal(s.value, 36100);
  assert.equal(s.count, 1);
  assert.equal(s.rows[0].id, "PR-104");
});
test("unmatched filters do not silently revert to full totals", () => {
  const s = reportSummary("Unknown", "This month");
  assert.equal(s.value, 0);
  assert.equal(s.count, 0);
  assert.equal(s.progress, 0);
});
test("validation prevents invalid batches being accepted", () => {
  assert.equal(validateBatch(true).ok, false);
  assert.equal(validateBatch(true).accepted, 0);
  assert.equal(validateBatch(false).ok, true);
  assert.equal(validateBatch(false).accepted, 128);
});
