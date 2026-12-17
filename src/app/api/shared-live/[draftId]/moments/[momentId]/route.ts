import { handleApiError } from "@/lib/api";
import { deleteSharedMoment } from "@/lib/shared-live";
export async function DELETE(_request: Request, { params }: { params: Promise<{ draftId: string; momentId: string }> }) { try { const { draftId, momentId } = await params; await deleteSharedMoment(draftId, momentId); return new Response(null, { status: 204 }); } catch (error) { return handleApiError(error); } }
