import { handleApiError } from "@/lib/api";
import { createShareLink } from "@/lib/shared-live";
export async function POST(request: Request, { params }: { params: Promise<{ matchId: string }> }) {
  try { const token = await createShareLink((await params).matchId); return Response.json({ url: new URL(`/share/${token}`, request.url).toString() }); }
  catch (error) { return handleApiError(error); }
}
