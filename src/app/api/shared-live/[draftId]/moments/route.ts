import { handleApiError, readJson } from "@/lib/api";
import { markSharedMoment } from "@/lib/shared-live";
export async function POST(request: Request, { params }: { params: Promise<{ draftId: string }> }) { try { const body = await readJson<{ typeId: string; markedAt: number }>(request); return Response.json(await markSharedMoment((await params).draftId, body.typeId, Number(body.markedAt))); } catch (error) { return handleApiError(error); } }
