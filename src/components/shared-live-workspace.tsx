"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button, Panel } from "@/components/ui";
import { YouTubePlayer } from "@/components/youtube-player";
import { apiFetch } from "@/lib/http";
import { closeWebRtcSession, receiveCameraStream, type BrowserWebRtcSession } from "@/lib/cloudflare-webrtc";
import { getExternalVideoKind } from "@/lib/external-video";
import { formatTime } from "@/lib/time";

type Segment = { id: string; startedAtSeconds: number; durationSeconds: number | null; readyAt: string | null; playbackUrl: string };
type Draft = { id: string; title: string; savedAt: string | null; moments: { id: string; name: string; color: string; startTime: number; endTime: number }[]; types: { id: string; name: string; color: string }[]; session: { id: string; status: string; provider: string; playbackUrl: string | null; startedAt: string | null; recordingStartedAt: string | null; segments: Segment[] } | null };

export function SharedLiveWorkspace({ draftId }: { draftId: string }) {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [error, setError] = useState("");
  const [replay, setReplay] = useState<{ id: string; offset: number } | null>(null);
  const [externalTime, setExternalTime] = useState(0);
  const [clock, setClock] = useState(Date.now());
  const [busy, setBusy] = useState(false);
  const [streamReady, setStreamReady] = useState(false);
  const [reconnect, setReconnect] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<BrowserWebRtcSession | null>(null);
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
      received.peer.onconnectionstatechange = () => { if (received.peer.connectionState === "connected") { setStreamReady(true); setError(""); } else if (["failed", "disconnected", "closed"].includes(received.peer.connectionState)) retry(); };
      if (received.peer.connectionState === "connected") setStreamReady(true);
      if (videoRef.current) { videoRef.current.srcObject = received.stream; void videoRef.current.play().catch(() => undefined); }
    }).catch((reason) => { if (!cancelled) { setError(reason instanceof Error ? reason.message : "Live stream unavailable."); retry(); } });
    return () => { cancelled = true; if (retryTimer) window.clearTimeout(retryTimer); if (streamRef.current) streamRef.current.peer.onconnectionstatechange = null; closeWebRtcSession(streamRef.current); streamRef.current = null; };
  }, [session?.id, session?.playbackUrl, session?.provider, session?.status, replay, reconnect]);
  const segments = session?.segments || [];
  const last = segments.at(-1);
  const edge = last ? last.startedAtSeconds + (last.durationSeconds || 0) : 0;
  const remoteTime = Math.max(0, edge + (session?.status === "LIVE" ? Math.min(12, Math.max(0, (clock - Date.parse(last?.readyAt || session.recordingStartedAt || session.startedAt || new Date(clock).toISOString())) / 1000)) : 0));
  const external = session?.provider === "external-link" ? getExternalVideoKind(session.playbackUrl || "") : null;
  async function mark(typeId: string) { setBusy(true); try { await apiFetch(`/api/shared-live/${draftId}/moments`, { method: "POST", body: JSON.stringify({ typeId, markedAt: external ? externalTime : remoteTime }) }); await refresh(); } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not save the moment."); } finally { setBusy(false); } }
  async function save() { setBusy(true); try { await apiFetch(`/api/shared-live/${draftId}`, { method: "PATCH" }); await refresh(); } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not save the analysis."); } finally { setBusy(false); } }
  async function deleteAnalysis() { if (!window.confirm("Delete your private analysis and all of its moments? The original match will not be deleted.")) return; setBusy(true); try { await apiFetch(`/api/shared-live/${draftId}`, { method: "DELETE" }); router.replace("/"); } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not delete the analysis."); setBusy(false); } }
  function playMoment(moment: Draft["moments"][number]) { const segment = segments.find((item) => moment.startTime >= item.startedAtSeconds && moment.startTime < item.startedAtSeconds + (item.durationSeconds || 0)); if (!segment) return setError("This moment is not yet available in cloud replay. Ask the broadcaster to check replay uploads."); setReplay({ id: segment.id, offset: Math.max(0, moment.startTime - segment.startedAtSeconds) }); setError(""); }
  async function remove(id: string) { try { await apiFetch(`/api/shared-live/${draftId}/moments/${id}`, { method: "DELETE" }); await refresh(); } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not delete the moment."); } }
  if (!draft) return <Panel className="p-6">{error || "Opening shared analysis…"}</Panel>;
  const replaySegment = replay ? segments.find((segment) => segment.id === replay.id) : null;
  return <div className="space-y-4">
    <div className="flex flex-wrap items-center gap-3"><Link href="/" className="text-sm text-cyan-200">← Matches</Link><h1 className="flex-1 text-xl font-semibold text-white">{draft.title}</h1>{draft.savedAt ? <span className="text-sm text-emerald-300">Saved to your account</span> : <Button variant="primary" disabled={busy} onClick={() => void save()}>Save match to my account</Button>}<Button variant="danger" disabled={busy} onClick={() => void deleteAnalysis()}>Delete my analysis</Button></div>
    {!draft.savedAt && <p className="text-sm text-slate-400">Private draft: your moments are saved automatically and only visible to your account.</p>}
    {error && <div role="alert" className="rounded border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-100">{error}</div>}
    <div className="grid gap-3 lg:grid-cols-[1fr_18rem]"><div className="space-y-3"><div className="aspect-video overflow-hidden bg-black">
      {replaySegment ? <video key={replaySegment.id} controls autoPlay playsInline src={replaySegment.playbackUrl} onLoadedMetadata={(event) => { event.currentTarget.currentTime = replay?.offset || 0; }} onEnded={() => { const index = segments.findIndex((item) => item.id === replaySegment.id); const next = segments[index + 1]; if (next && Math.abs(next.startedAtSeconds - (replaySegment.startedAtSeconds + (replaySegment.durationSeconds || 0))) < 0.5) setReplay({ id: next.id, offset: 0 }); }} className="h-full w-full" /> : external === "youtube" && session?.playbackUrl ? <YouTubePlayer url={session.playbackUrl} soundEnabled onTimeUpdate={setExternalTime} /> : external === "direct" && session?.playbackUrl ? <video controls autoPlay playsInline src={session.playbackUrl} onTimeUpdate={(event) => setExternalTime(event.currentTarget.currentTime)} className="h-full w-full" /> : external === "embed" && session?.playbackUrl ? <iframe title="Shared live video" src={session.playbackUrl} className="h-full w-full" allowFullScreen /> : <video ref={videoRef} autoPlay muted controls playsInline className="h-full w-full" />}
    </div><div className="flex items-center gap-3"><span className="text-sm text-slate-400">{session?.status === "LIVE" ? `Live · ${formatTime(external ? externalTime : remoteTime)}` : "Broadcast ended"}</span>{replay && <Button size="sm" onClick={() => setReplay(null)}>Return to live</Button>}</div>
    <div className="flex flex-wrap gap-2">{draft.types.map((type) => <button key={type.id} type="button" disabled={busy || session?.status !== "LIVE" || Boolean(replay) || external === "embed" || (!external && !streamReady)} onClick={() => void mark(type.id)} className="rounded border border-white/15 bg-white/5 px-3 py-2 text-sm disabled:opacity-40" style={{ color: type.color }}>{type.name}</button>)}</div></div>
    <Panel className="p-3"><h2 className="text-sm font-semibold text-white">Your moments · {draft.moments.length}</h2><p className="mt-1 text-xs text-slate-400">Each button marks the previous 20 seconds.</p><div className="mt-3 space-y-2">{draft.moments.map((moment) => <div key={moment.id} className="flex gap-2 rounded border border-white/10 p-2 text-xs"><button className="min-w-0 flex-1 text-left" onClick={() => playMoment(moment)}><span style={{ color: moment.color }}>{moment.name}</span><span className="ml-2 text-slate-400">{formatTime(moment.startTime)} – {formatTime(moment.endTime)}</span></button><button className="text-red-300" onClick={() => void remove(moment.id)}>Delete</button></div>)}</div></Panel></div>
  </div>;
}
