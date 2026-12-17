export function sharedLiveTime(input: { edge: number; readyAtMs: number | null; nowMs: number; isLive: boolean; imageConnected: boolean; previousTime: number }) {
  const edge = Math.max(0, input.edge);
  if (!input.isLive) return edge;
  if (!input.imageConnected) return Math.max(edge, input.previousTime);
  const elapsed = input.readyAtMs === null ? 0 : Math.min(12, Math.max(0, (input.nowMs - input.readyAtMs) / 1000));
  return Math.max(edge, edge + elapsed);
}

export function nextReplaySegment<T extends { id: string; startedAtSeconds: number; durationSeconds: number | null }>(segments: T[], id: string) {
  const index = segments.findIndex((segment) => segment.id === id);
  if (index < 0) return null;
  const current = segments[index];
  const next = segments[index + 1];
  return next && Math.abs(next.startedAtSeconds - (current.startedAtSeconds + (current.durationSeconds || 0))) < 0.5 ? next : null;
}
