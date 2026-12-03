import test from "node:test";
import assert from "node:assert/strict";
import { controlRows, daysBetween } from "./project-controls.ts";

test("baseline variance and movement between issues remain distinct", () => {
  const site = controlRows().find(m => m.id === "site")!;
  assert.equal(site.variance, 5);
  assert.equal(site.movement, 2);
  const handover = controlRows().find(m => m.id === "handover")!;
  assert.equal(handover.variance, 5);
  assert.equal(handover.movement, -2);
});
test("previous issue does not invent a prior comparison and project filters retain dates", () => {
  const rows = controlRows("Northline", "previous");
  assert.equal(rows.length, 2);
  assert.equal(rows[1].forecast, "2027-06-27");
  assert.equal(rows[1].variance, 3);
  assert.ok(rows.every(m => m.movement === null));
  assert.deepEqual(controlRows("Unknown"), []);
});
test("calendar date differences handle month boundaries", () => {
  assert.equal(daysBetween("2027-06-30", "2027-07-02"), 2);
  assert.equal(daysBetween("2027-07-02", "2027-06-30"), -2);
});
