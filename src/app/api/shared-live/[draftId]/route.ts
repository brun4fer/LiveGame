import { handleApiError } from "@/lib/api";
import { deleteSharedDraft, getSharedDraft, saveSharedDraft } from "@/lib/shared-live";
type Context = { params: Promise<{ draftId: string }> };
export async function GET(_request: Request, { params }: Context) { try { return Response.json(await getSharedDraft((await params).draftId)); } catch (error) { return handleApiError(error); } }
export async function PATCH(_request: Request, { params }: Context) { try { await saveSharedDraft((await params).draftId); return new Response(null, { status: 204 }); } catch (error) { return handleApiError(error); } }
export async function DELETE(_request: Request, { params }: Context) { try { await deleteSharedDraft((await params).draftId); return new Response(null, { status: 204 }); } catch (error) { return handleApiError(error); } }
