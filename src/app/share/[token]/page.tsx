import { redirect } from "next/navigation";
import { openSharedLink } from "@/lib/shared-live";
export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  let id: string;
  try { id = await openSharedLink(token); }
  catch (error) {
    if (!(error instanceof Error) || !error.message.includes("share link")) throw error;
    return <div className="mx-auto max-w-xl rounded border border-red-400/30 bg-red-500/10 p-6 text-red-100">This share link is invalid or no longer available. Ask the broadcaster for a new link.</div>;
  }
  redirect(`/shared-live/${id}`);
}
