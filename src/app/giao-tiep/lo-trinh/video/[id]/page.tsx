import { notFound } from "next/navigation";
import { VIDEOS, getVideo } from "@/data/roadmap/videos";
import VideoLesson from "@/components/roadmap/VideoLesson";

export function generateStaticParams() {
  return VIDEOS.map((v) => ({ id: v.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const v = getVideo((await params).id);
  if (!v) notFound();
  return <VideoLesson key={v.id} lesson={{ youtube: v.youtube, title: v.vi, subtitle: v.title, lines: v.lines, saveAs: v.id, credit: v.page ? { href: v.page, text: "VOA Learning English, learningenglish.voanews.com" } : undefined }} />;
}
