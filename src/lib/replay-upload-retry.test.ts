import { strict as assert } from "node:assert";
import { test } from "node:test";
import { retryReplayUpload } from "./replay-upload-retry";

test("retries interrupted uploads and returns the successful result", async () => {
  let calls = 0;
  const waits: number[] = [];
  const result = await retryReplayUpload(async () => { calls += 1; if (calls < 3) throw new Error("offline"); return "ready"; }, { wait: async (delay) => { waits.push(delay); } });
  assert.equal(result, "ready");
  assert.equal(calls, 3);
  assert.deepEqual(waits, [1000, 3000]);
});
test("reports a persistent upload failure after bounded retries", async () => {
  let calls = 0;
  await assert.rejects(retryReplayUpload(async () => { calls += 1; throw new Error("failed"); }, { wait: async () => undefined }), /failed/);
  assert.equal(calls, 3);
});
