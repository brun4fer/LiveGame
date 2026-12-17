import { strict as assert } from "node:assert";
import { test } from "node:test";
import { waitForIceGathering } from "./cloudflare-webrtc";

class FakePeer extends EventTarget {
  iceGatheringState = "gathering";
  signalingState = "have-local-offer";
  complete() { this.iceGatheringState = "complete"; this.dispatchEvent(new Event("icegatheringstatechange")); }
}

test("waits for network candidates before continuing the WebRTC offer", async () => {
  const peer = new FakePeer();
  let finished = false;
  const wait = waitForIceGathering(peer as unknown as RTCPeerConnection, 1000).then(() => { finished = true; });
  await Promise.resolve();
  assert.equal(finished, false);
  peer.complete();
  await wait;
  assert.equal(finished, true);
});
test("does not wait forever if gathering does not complete", async () => {
  const peer = new FakePeer();
  await waitForIceGathering(peer as unknown as RTCPeerConnection, 1);
  assert.equal(peer.iceGatheringState, "gathering");
});
