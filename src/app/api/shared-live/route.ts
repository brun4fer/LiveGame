import { handleApiError } from "@/lib/api";
import { listSharedDrafts } from "@/lib/shared-live";
export async function GET() { try { return Response.json(await listSharedDrafts()); } catch (error) { return handleApiError(error); } }
