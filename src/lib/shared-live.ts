import { createHash, randomBytes } from "node:crypto";
import { RecordingSegmentStatus } from "@prisma/client";
import { requireWorkspace } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createPlaybackUrl } from "@/lib/r2";

function tokenHash(token: string) { return createHash("sha256").update(token).digest("hex"); }

export async function createShareLink(matchId: string) {
  const { user, workspace } = await requireWorkspace();
  const match = await prisma.match.findFirstOrThrow({ where: { id: matchId, workspaceId: workspace.id }, include: { liveSessions: { where: { status: "LIVE" }, orderBy: { createdAt: "desc" }, take: 1 } } });
  if (!match.liveSessions[0]?.playbackUrl) throw new Error("Start a shareable live stream before creating a link.");
  const token = randomBytes(32).toString("base64url");
  await prisma.sharedLiveLink.create({ data: { matchId, sessionId: match.liveSessions[0].id, createdById: user.id, tokenHash: tokenHash(token) } });
  return token;
}

export async function openSharedLink(token: string) {
  const { user } = await requireWorkspace();
  if (!/^[A-Za-z0-9_-]{43}$/.test(token)) throw new Error("Invalid share link.");
  const link = await prisma.sharedLiveLink.findUnique({ where: { tokenHash: tokenHash(token) } });
  if (!link || link.revokedAt) throw new Error("This share link is invalid or has been revoked.");
  const draft = await prisma.sharedLiveDraft.upsert({ where: { sessionId_userId: { sessionId: link.sessionId, userId: user.id } }, create: { linkId: link.id, sessionId: link.sessionId, userId: user.id }, update: {} });
  return draft.id;
}

export async function listSharedDrafts() {
  const { user } = await requireWorkspace();
  const drafts = await prisma.sharedLiveDraft.findMany({ where: { userId: user.id }, include: { link: { include: { match: { select: { title: true } } } }, _count: { select: { moments: true } } }, orderBy: { updatedAt: "desc" } });
  return drafts.map((draft) => ({ id: draft.id, title: draft.link.match.title, savedAt: draft.savedAt, momentCount: draft._count.moments }));
}

export async function getSharedDraft(id: string) {
  const { user, workspace } = await requireWorkspace();
  const draft = await prisma.sharedLiveDraft.findFirstOrThrow({ where: { id, userId: user.id }, include: { moments: { orderBy: { startTime: "asc" } }, link: { include: { match: { select: { title: true } }, session: { include: { segments: { where: { status: { in: [RecordingSegmentStatus.READY, RecordingSegmentStatus.FAILED] } }, orderBy: { sequence: "asc" } } } } } } } });
  const session = draft.link.session;
  const types = await prisma.momentType.findMany({ where: { workspaceId: workspace.id, active: true }, orderBy: { sortOrder: "asc" }, select: { id: true, name: true, color: true } });
  return { id: draft.id, title: draft.link.match.title, savedAt: draft.savedAt, moments: draft.moments, types,
    session: session ? { id: session.id, status: session.status, provider: session.provider, playbackUrl: session.playbackUrl, startedAt: session.startedAt, recordingStartedAt: session.recordingStartedAt, failedSegments: session.segments.filter((segment) => segment.status === RecordingSegmentStatus.FAILED).length, segments: session.segments.filter((segment) => segment.status === RecordingSegmentStatus.READY).map((segment) => ({ id: segment.id, sequence: segment.sequence, startedAtSeconds: segment.startedAtSeconds, durationSeconds: segment.durationSeconds, readyAt: segment.readyAt, playbackUrl: createPlaybackUrl(segment.storageKey).url })) } : null };
}

export async function saveSharedDraft(id: string) {
  const { user } = await requireWorkspace();
  const result = await prisma.sharedLiveDraft.updateMany({ where: { id, userId: user.id }, data: { savedAt: new Date() } });
  if (!result.count) throw new Error("Shared draft not found.");
}

export async function deleteSharedDraft(id: string) {
  const { user } = await requireWorkspace();
  const result = await prisma.sharedLiveDraft.deleteMany({ where: { id, userId: user.id } });
  if (!result.count) throw new Error("Shared draft not found.");
}

export async function markSharedMoment(id: string, typeId: string, markedAt: number) {
  const { user, workspace } = await requireWorkspace();
  if (!Number.isFinite(markedAt) || markedAt <= 0) throw new Error("The live playback time is not ready.");
  const [draft, type] = await Promise.all([
    prisma.sharedLiveDraft.findFirstOrThrow({ where: { id, userId: user.id }, include: { link: { include: { session: true } } } }),
    prisma.momentType.findFirstOrThrow({ where: { id: typeId, workspaceId: workspace.id, active: true } }),
  ]);
  if (draft.link.session.status !== "LIVE") throw new Error("The stream is no longer live.");
  const result = await prisma.sharedLiveMoment.create({ data: { draftId: id, name: type.name, color: type.color, startTime: Math.max(0, markedAt - 20), endTime: markedAt } });
  await prisma.sharedLiveDraft.update({ where: { id }, data: { updatedAt: new Date() } });
  return result;
}

export async function deleteSharedMoment(id: string, momentId: string) {
  const { user } = await requireWorkspace();
  const result = await prisma.sharedLiveMoment.deleteMany({ where: { id: momentId, draftId: id, draft: { userId: user.id } } });
  if (!result.count) throw new Error("Moment not found.");
}
