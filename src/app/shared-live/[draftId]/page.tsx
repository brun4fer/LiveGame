import { SharedLiveWorkspace } from "@/components/shared-live-workspace";
export default async function Page({ params }: { params: Promise<{ draftId: string }> }) { return <SharedLiveWorkspace draftId={(await params).draftId} />; }
