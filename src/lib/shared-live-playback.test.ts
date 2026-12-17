import { strict as assert } from "node:assert";
import { test } from "node:test";
import { sharedLiveTime, nextReplaySegment } from "./shared-live-playback";

test("freezes the displayed live time when the camera disconnects", () => {
  assert.equal(sharedLiveTime({ edge: 30, readyAtMs: 1000, nowMs: 20000, isLive: true, imageConnected: false, previousTime: 34 }), 34);
});
test("advances after a new recorded segment arrives while paused", () => {
  assert.equal(sharedLiveTime({ edge: 38, readyAtMs: 1000, nowMs: 20000, isLive: true, imageConnected: false, previousTime: 34 }), 38);
});
test("uses the latest recorded edge and caps its live estimate", () => {
  assert.equal(sharedLiveTime({ edge: 30, readyAtMs: 1000, nowMs: 30000, isLive: true, imageConnected: true, previousTime: 0 }), 42);
});
test("plays consecutive replay segments without jumping gaps", () => {
  const parts = [{ id: "a", startedAtSeconds: 0, durationSeconds: 10 }, { id: "b", startedAtSeconds: 10, durationSeconds: 9 }, { id: "c", startedAtSeconds: 24, durationSeconds: 5 }];
  assert.equal(nextReplaySegment(parts, "a")?.id, "b");
  assert.equal(nextReplaySegment(parts, "b"), null);
  assert.equal(nextReplaySegment(parts, "missing"), null);
});
