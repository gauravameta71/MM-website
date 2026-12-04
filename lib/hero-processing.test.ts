import test from "node:test";
import assert from "node:assert/strict";
import { completedReport, processingFrame, PROCESSING_CYCLE, sampleRows, reconcileRows } from "./hero-processing.ts";

test("fictional processing reconciles 100 source rows into 96 unique records and four duplicates",() => {
  assert.equal(sampleRows.length,100);
  assert.equal(completedReport.accepted,96);
  assert.equal(completedReport.duplicates,4);
  assert.equal(completedReport.buckets.reduce((sum,value)=>sum+value,0),completedReport.hours);
  assert.deepEqual(reconcileRows(sampleRows.slice(0,19)),{ ...reconcileRows(sampleRows.slice(0,18)), duplicates: 1 });
});

test("every intermediate frame counts only processed rows and its own chart values",() => {
  for (let time = 0; time < 24000; time += 137) {
    const frame = processingFrame(time);
    assert.equal(frame.report.accepted + frame.report.duplicates,frame.processed);
    assert.equal(frame.report.buckets.reduce((sum,value)=>sum+value,0),frame.report.hours);
    assert.ok(frame.processed <= 100);
  }
});

test("publication waits for a completed model and explicit simulated approval",() => {
  assert.equal(processingFrame(12599).ready,false);
  assert.equal(processingFrame(13800).stage,"review");
  assert.equal(processingFrame(16199).approved,false);
  assert.equal(processingFrame(16199).reportWritten,false);
  assert.equal(processingFrame(16200).approved,true);
  assert.equal(processingFrame(17599).reportWritten,false);
  assert.equal(processingFrame(17600).reportWritten,true);
  assert.equal(processingFrame(18599).portalWritten,false);
  assert.equal(processingFrame(18600).portalWritten,true);
  assert.equal(processingFrame(19200).complete,true);
});

test("loop resets are deterministic and a reduced-motion completion frame is stable",() => {
  const initial = processingFrame(0);
  const next = processingFrame(PROCESSING_CYCLE);
  assert.equal(next.run,initial.run+1);
  assert.equal(next.stage,"request");
  assert.equal(next.processed,0);
  assert.deepEqual(processingFrame(22000).report,completedReport);
  assert.equal(processingFrame(22000).complete,true);
});
