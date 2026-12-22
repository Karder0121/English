import { notFound } from "next/navigation";
import { DAYS, getDay } from "@/data/roadmap";
import LessonView from "@/components/roadmap/LessonView";

export function generateStaticParams() {
  return DAYS.map((d) => ({ day: String(d.n) }));
}

export default async function Page({ params }: { params: Promise<{ day: string }> }) {
  const n = Number((await params).day);
  if (!getDay(n)) notFound();
  return <LessonView key={n} n={n} />;
}
