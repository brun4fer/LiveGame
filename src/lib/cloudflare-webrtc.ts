export type BrowserWebRtcSession = {
  peer: RTCPeerConnection;
  sessionUrl: string | null;
};

const WEBRTC_CONFIGURATION: RTCConfiguration = {
  iceServers: [{ urls: "stun:stun.cloudflare.com:3478" }],
};

export async function waitForIceGathering(peer: RTCPeerConnection, timeoutMs = 3000): Promise<void> {
  if (peer.iceGatheringState === "complete" || peer.signalingState === "closed") return;
  await new Promise<void>((resolve) => {
    const finish = () => {
      clearTimeout(timer);
      peer.removeEventListener("icegatheringstatechange", onChange);
      peer.removeEventListener("signalingstatechange", onChange);
      resolve();
    };
    const onChange = () => { if (peer.iceGatheringState === "complete" || peer.signalingState === "closed") finish(); };
    const timer = setTimeout(finish, timeoutMs);
    peer.addEventListener("icegatheringstatechange", onChange);
    peer.addEventListener("signalingstatechange", onChange);
    onChange();
  });
}

async function negotiate(peer: RTCPeerConnection, endpoint: string) {
  const offer = await peer.createOffer();
  await peer.setLocalDescription(offer);
  // Include gathered candidates in the single WHIP/WHEP request. The client
  // does not send subsequent trickle-ICE PATCH requests.
  await waitForIceGathering(peer);
  if (peer.signalingState === "closed") throw new Error("WebRTC connection closed before negotiation.");
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/sdp" },
    body: peer.localDescription?.sdp || offer.sdp,
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`WebRTC negotiation failed (${response.status}).`);
  const answer = await response.text();
  await peer.setRemoteDescription({ type: "answer", sdp: answer });
  const location = response.headers.get("Location");
  return location ? new URL(location, endpoint).toString() : null;
}

export async function publishCameraStream(stream: MediaStream, endpoint: string, options?: { maxVideoBitrate?: number; maxVideoFramerate?: number }): Promise<BrowserWebRtcSession> {
  const peer = new RTCPeerConnection(WEBRTC_CONFIGURATION);
  try {
    for (const track of stream.getTracks()) peer.addTransceiver(track, { direction: "sendonly" });
    const sessionUrl = await negotiate(peer, endpoint);
    if (options?.maxVideoBitrate || options?.maxVideoFramerate) {
      const sender = peer.getSenders().find((item) => item.track?.kind === "video");
      if (sender) {
        const parameters = sender.getParameters();
        if (parameters.encodings?.length) {
          for (const encoding of parameters.encodings) {
            if (options.maxVideoBitrate) encoding.maxBitrate = options.maxVideoBitrate;
            if (options.maxVideoFramerate) encoding.maxFramerate = options.maxVideoFramerate;
          }
          // Some browsers do not support changing encoding parameters; streaming must still start.
          await sender.setParameters(parameters).catch(() => undefined);
        }
      }
    }
    return { peer, sessionUrl };
  } catch (error) {
    peer.close();
    throw error;
  }
}

export async function receiveCameraStream(endpoint: string): Promise<BrowserWebRtcSession & { stream: MediaStream }> {
  const peer = new RTCPeerConnection(WEBRTC_CONFIGURATION);
  const stream = new MediaStream();
  try {
    peer.addTransceiver("video", { direction: "recvonly" });
    peer.addTransceiver("audio", { direction: "recvonly" });
    peer.ontrack = (event) => stream.addTrack(event.track);
    return { peer, stream, sessionUrl: await negotiate(peer, endpoint) };
  } catch (error) {
    peer.close();
    throw error;
  }
}

export function closeWebRtcSession(session: BrowserWebRtcSession | null) {
  if (!session) return;
  session.peer.ontrack = null;
  session.peer.close();
  if (session.sessionUrl) void fetch(session.sessionUrl, { method: "DELETE" }).catch(() => undefined);
}
