import { notFound } from "next/navigation";
import { LESSONS, getLesson } from "@/data/listening";
import Player from "@/components/listening/Player";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ id: l.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = getLesson(id);
  if (!lesson) notFound();
  return <Player lesson={lesson} />;
}
