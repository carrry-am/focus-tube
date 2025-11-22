import { getVideoDetails } from "@/features/search/api/youtube";
import { VideoPlayer } from "@/features/player/components/VideoPlayer";
import { VideoDetails } from "@/features/player/components/VideoDetails";
import { SearchInput } from "@/features/search/components/SearchInput";
import Link from "next/link";
import { Metadata } from "next";
import { Suspense } from "react";

interface WatchPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: WatchPageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const videoData = await getVideoDetails(id);
    const video = videoData.items[0];
    return {
      title: video ? `${video.snippet.title} - FocusTube` : "FocusTube",
      description: video
        ? video.snippet.description.slice(0, 100)
        : "Watch video on FocusTube",
    };
  } catch (e) {
    return {
      title: "FocusTube",
    };
  }
}

export default async function WatchPage({ params }: WatchPageProps) {
  const { id } = await params;
  let video;

  try {
    const videoData = await getVideoDetails(id);
    video = videoData.items[0];
  } catch (error) {
    console.error(error);
  }

  if (!video) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Video not found</h1>
          <Link href="/" className="text-primary hover:underline">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link href="/" className="font-bold text-xl shrink-0">
            FocusTube
          </Link>
          <div className="w-full max-w-md">
            <Suspense
              fallback={
                <div className="h-10 w-full bg-muted rounded-md animate-pulse" />
              }
            >
              <SearchInput />
            </Suspense>
          </div>
        </div>
      </header>
      <main className="flex-1 container py-6 max-w-6xl mx-auto w-full">
        <VideoPlayer videoId={id} />
        <VideoDetails video={video} />
      </main>
    </div>
  );
}
