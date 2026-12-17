"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button, Panel } from "@/components/ui";
import { YouTubePlayer } from "@/components/youtube-player";
import { apiFetch } from "@/lib/http";
import { closeWebRtcSession, receiveCameraStream, type BrowserWebRtcSession } from "@/lib/cloudflare-webrtc";
import { getExternalVideoKind } from "@/lib/external-video";
import { formatTime } from "@/lib/time";
import { nextReplaySegment, sharedLiveTime } from "@/lib/shared-live-playback";

type Segment = { id: string; startedAtSeconds: number; durationSeconds: number | null; readyAt: string | null; playbackUrl: string };
type Draft = { id: string; title: string; savedAt: string | null; moments: { id: string; name: string; color: string; startTime: number; endTime: number }[]; types: { id: string; name: string; color: string }[]; session: { id: string; status: string; provider: string; playbackUrl: string | null; startedAt: string | null; recordingStartedAt: string | null; failedSegments: number; segments: Segment[] } | null };

export function SharedLiveWorkspace({ draftId }: { draftId: string }) {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [error, setError] = useState("");
  const [replay, setReplay] = useState<{ id: string; offset: number; playbackUrl: string; fallback?: boolean } | null>(null);
  const [fallbackDue, setFallbackDue] = useState(false);
  const [replayWaiting, setReplayWaiting] = useState(false);
  const [replayTime, setReplayTime] = useState(0);
  const [externalTime, setExternalTime] = useState(0);
  const [clock, setClock] = useState(Date.now());
  const [busy, setBusy] = useState(false);
  const [streamReady, setStreamReady] = useState(false);
  const [reconnect, setReconnect] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<BrowserWebRtcSession | null>(null);
  const lastLiveTimeRef = useRef(0);
  const refresh = useCallback(async () => { try { setDraft(await apiFetch<Draft>(`/api/shared-live/${draftId}`)); } catch (reason) { setError(reason instanceof Error ? reason.message : "Unable to open the analysis."); } }, [draftId]);
  useEffect(() => { void refresh(); const timer = window.setInterval(() => void refresh(), 2500); return () => window.clearInterval(timer); }, [refresh]);
  useEffect(() => { const timer = window.setInterval(() => setClock(Date.now()), 500); return () => window.clearInterval(timer); }, []);
  const session = draft?.session;
  useEffect(() => {
    if (!session?.playbackUrl || session.provider !== "cloudflare-stream" || session.status !== "LIVE" || replay) return;
    let cancelled = false;
    let retryTimer: number | undefined;
    setStreamReady(false);
    const retry = () => { if (!cancelled) { setStreamReady(false); retryTimer = window.setTimeout(() => setReconnect((value) => value + 1), 3000); } };
    receiveCameraStream(session.playbackUrl).then((received) => {
      if (cancelled) return closeWebRtcSession(received);
      streamRef.current = received;
      received.peer.onconnectionstatechange = () => { if (received.peer.connectionState === "connected") setError(""); else if (["failed", "disconnected", "closed"].includes(received.peer.connectionState)) retry(); };
      for (const track of received.stream.getVideoTracks()) {
        track.addEventListener("mute", () => { if (!cancelled) setStreamReady(false); });
        track.addEventListener("ended", () => { if (!cancelled) setStreamReady(false); });
        track.addEventListener("unmute", () => { if (!cancelled && videoRef.current && !videoRef.current.paused && videoRef.current.readyState >= 2) setStreamReady(true); });
      }
      if (videoRef.current) { videoRef.current.srcObject = received.stream; void videoRef.current.play().catch(() => undefined); }
    }).catch((reason) => { if (!cancelled) { setError(reason instanceof Error ? reason.message : "Live stream unavailable."); retry(); } });
    return () => { cancelled = true; if (retryTimer) window.clearTimeout(retryTimer); if (streamRef.current) streamRef.current.peer.onconnectionstatechange = null; closeWebRtcSession(streamRef.current); streamRef.current = null; };
  }, [session?.id, session?.playbackUrl, session?.provider, session?.status, replay, reconnect]);
  const segments = useMemo(() => session?.segments || [], [session?.segments]);
  useEffect(() => {
    setFallbackDue(false);
    if (session?.status !== "LIVE" || session?.provider !== "cloudflare-stream" || streamReady || replay) return;
    const timer = window.setTimeout(() => setFallbackDue(true), 12_000);
    return () => window.clearTimeout(timer);
  }, [session?.id, session?.status, session?.provider, streamReady, replay]);
  useEffect(() => {
    if (!fallbackDue || replay || !segments.length || session?.status !== "LIVE") return;
    const latest = segments[segments.length - 1];
    setReplay({ id: latest.id, offset: 0, playbackUrl: latest.playbackUrl, fallback: true });
    setReplayTime(latest.startedAtSeconds);
    setReplayWaiting(false);
  }, [fallbackDue, replay, segments, session?.status]);
  useEffect(() => {
    if (!replayWaiting || !replay?.fallback) return;
    const next = nextReplaySegment(segments, replay.id);
    if (next) {
      setReplay({ id: next.id, offset: 0, playbackUrl: next.playbackUrl, fallback: true });
      setReplayTime(next.startedAtSeconds);
      setReplayWaiting(false);
    }
  }, [replayWaiting, replay, segments]);
  const last = segments.at(-1);
  const edge = last ? last.startedAtSeconds + (last.durationSeconds || 0) : 0;
  const clockAnchor = last?.readyAt || session?.recordingStartedAt || session?.startedAt;
  const parsedAnchor = clockAnchor ? Date.parse(clockAnchor) : NaN;
  const remoteTime = sharedLiveTime({ edge, readyAtMs: Number.isFinite(parsedAnchor) ? parsedAnchor : null, nowMs: clock, isLive: session?.status === "LIVE", imageConnected: streamReady, previousTime: lastLiveTimeRef.current });
  useEffect(() => { lastLiveTimeRef.current = remoteTime; }, [remoteTime]);
  useEffect(() => {
    if (session?.status !== "LIVE" && session?.provider === "cloudflare-stream" && !replay && segments.length) {
      const first = segments[0];
      setReplay({ id: first.id, offset: 0, playbackUrl: first.playbackUrl });
    }
  }, [session?.status, session?.provider, replay, segments]);
  const external = session?.provider === "external-link" ? getExternalVideoKind(session.playbackUrl || "") : null;
  async function mark(typeId: string) { setBusy(true); try { await apiFetch(`/api/shared-live/${draftId}/moments`, { method: "POST", body: JSON.stringify({ typeId, markedAt: replay?.fallback ? replayTime : external ? externalTime : remoteTime }) }); await refresh(); } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not save the moment."); } finally { setBusy(false); } }
  async function save() { setBusy(true); try { await apiFetch(`/api/shared-live/${draftId}`, { method: "PATCH" }); await refresh(); } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not save the analysis."); } finally { setBusy(false); } }
  async function deleteAnalysis() { if (!window.confirm("Delete your private analysis and all of its moments? The original match will not be deleted.")) return; setBusy(true); try { await apiFetch(`/api/shared-live/${draftId}`, { method: "DELETE" }); router.replace("/"); } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not delete the analysis."); setBusy(false); } }
  function playMoment(moment: Draft["moments"][number]) { const segment = segments.find((item) => moment.startTime >= item.startedAtSeconds && moment.startTime < item.startedAtSeconds + (item.durationSeconds || 0)); if (!segment) return setError("This moment is not yet available in cloud replay. Ask the broadcaster to check replay uploads."); setReplay({ id: segment.id, offset: Math.max(0, moment.startTime - segment.startedAtSeconds), playbackUrl: segment.playbackUrl }); setError(""); }
  async function remove(id: string) { try { await apiFetch(`/api/shared-live/${draftId}/moments/${id}`, { method: "DELETE" }); await refresh(); } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not delete the moment."); } }
  if (!draft) return <Panel className="p-6">{error || "Opening shared analysis…"}</Panel>;
  const replaySegment = replay ? segments.find((segment) => segment.id === replay.id) : null;
  return <div className="space-y-4">
    <div className="flex flex-wrap items-center gap-3"><Link href="/" className="text-sm text-cyan-200">← Matches</Link><h1 className="flex-1 text-xl font-semibold text-white">{draft.title}</h1>{draft.savedAt ? <span className="text-sm text-emerald-300">Saved to your account</span> : <Button variant="primary" disabled={busy} onClick={() => void save()}>Save match to my account</Button>}<Button variant="danger" disabled={busy} onClick={() => void deleteAnalysis()}>Delete my analysis</Button></div>
    {!draft.savedAt && <p className="text-sm text-slate-400">Private draft: your moments are saved automatically and only visible to your account.</p>}
    {session && session.failedSegments > 0 && <div role="status" className="rounded border border-amber-400/30 bg-amber-400/10 p-3 text-sm text-amber-100">{session.failedSegments} recording segment(s) could not be uploaded. Some parts of the replay may be unavailable; ask the broadcaster to check their recording.</div>}
    {fallbackDue && !segments.length && session?.status === "LIVE" && <div role="status" className="rounded border border-amber-400/30 bg-amber-400/10 p-3 text-sm text-amber-100">The live image has not connected and no cloud replay segment is available yet. Check the broadcaster’s connection and any upload warnings; this page will keep trying.</div>}
    {session?.status !== "LIVE" && session?.provider === "cloudflare-stream" && segments.length === 0 && <div role="status" className="rounded border border-amber-400/30 bg-amber-400/10 p-3 text-sm text-amber-100">No cloud recording is available for this broadcast. Check the original device for upload errors and the local recording.</div>}
    {replay?.fallback && <div role="status" className="rounded border border-amber-400/30 bg-amber-400/10 p-3 text-sm text-amber-100">The live connection did not start. Showing uploaded replay with a delay; use Return to live to try the direct stream again.{replayWaiting ? " Waiting for the next uploaded segment." : ""}</div>}
    {error && <div role="alert" className="rounded border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-100">{error}</div>}
    <div className="grid gap-3 lg:grid-cols-[1fr_18rem]"><div className="space-y-3"><div className="aspect-video overflow-hidden bg-black">
      {replaySegment ? <video key={`${replaySegment.id}:${replay?.offset}`} controls autoPlay muted playsInline src={replay!.playbackUrl} onLoadedMetadata={(event) => { event.currentTarget.currentTime = replay?.offset || 0; }} onTimeUpdate={(event) => setReplayTime(replaySegment.startedAtSeconds + event.currentTarget.currentTime)} onError={() => setError("Cloud replay could not be played. Check the recording upload and R2 CORS settings.")} onEnded={() => { const next = nextReplaySegment(segments, replaySegment.id); if (next) { setReplay({ id: next.id, offset: 0, playbackUrl: next.playbackUrl, fallback: replay?.fallback }); setReplayTime(next.startedAtSeconds); } else if (replay?.fallback && session?.status === "LIVE") setReplayWaiting(true); }} className="h-full w-full" /> : external === "youtube" && session?.playbackUrl ? <YouTubePlayer url={session.playbackUrl} soundEnabled onTimeUpdate={setExternalTime} /> : external === "direct" && session?.playbackUrl ? <video controls autoPlay playsInline src={session.playbackUrl} onTimeUpdate={(event) => setExternalTime(event.currentTarget.currentTime)} className="h-full w-full" /> : external === "embed" && session?.playbackUrl ? <iframe title="Shared live video" src={session.playbackUrl} className="h-full w-full" allowFullScreen /> : <video ref={videoRef} autoPlay muted controls playsInline onPlaying={() => setStreamReady(true)} onWaiting={() => setStreamReady(false)} className="h-full w-full" />}
    </div><div className="flex items-center gap-3"><span className="text-sm text-slate-400">{session?.status === "LIVE" ? replay?.fallback ? `Delayed replay - ${formatTime(replayTime)}` : streamReady || external ? `Live - ${formatTime(external ? externalTime : remoteTime)}` : "Connecting to live video?" : "Broadcast ended"}</span>{replay && session?.status === "LIVE" && <Button size="sm" onClick={() => { setReplayWaiting(false); setReplay(null); }}>Return to live</Button>}{!replay && segments.length > 0 && <Button size="sm" onClick={() => setReplay({ id: segments[0].id, offset: 0, playbackUrl: segments[0].playbackUrl })}>Watch recording</Button>}</div>
    <div className="flex flex-wrap gap-2">{draft.types.map((type) => <button key={type.id} type="button" disabled={busy || session?.status !== "LIVE" || Boolean(replay && !replay.fallback) || replayWaiting || external === "embed" || (!external && !streamReady && !replay?.fallback)} onClick={() => void mark(type.id)} className="rounded border border-white/15 bg-white/5 px-3 py-2 text-sm disabled:opacity-40" style={{ color: type.color }}>{type.name}</button>)}</div></div>
    <Panel className="p-3"><h2 className="text-sm font-semibold text-white">Your moments · {draft.moments.length}</h2><p className="mt-1 text-xs text-slate-400">Each button marks the previous 20 seconds.</p><div className="mt-3 space-y-2">{draft.moments.map((moment) => <div key={moment.id} className="flex gap-2 rounded border border-white/10 p-2 text-xs"><button className="min-w-0 flex-1 text-left" onClick={() => playMoment(moment)}><span style={{ color: moment.color }}>{moment.name}</span><span className="ml-2 text-slate-400">{formatTime(moment.startTime)} – {formatTime(moment.endTime)}</span></button><button className="text-red-300" onClick={() => void remove(moment.id)}>Delete</button></div>)}</div></Panel></div>
  </div>;
}
