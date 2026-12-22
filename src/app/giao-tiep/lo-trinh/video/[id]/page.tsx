import { notFound } from "next/navigation";
import { VIDEOS, getVideo } from "@/data/roadmap/videos";
import VideoLesson from "@/components/roadmap/VideoLesson";

export function generateStaticParams() {
  return VIDEOS.map((v) => ({ id: v.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const video = getVideo((await params).id);
  if (!video) notFound();
  return <VideoLesson key={video.id} video={video} />;
}
