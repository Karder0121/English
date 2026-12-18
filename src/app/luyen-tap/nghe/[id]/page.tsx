import { notFound } from "next/navigation";
import { LESSONS, getLesson } from "@/data/listening";
import { EXAMS, getExam } from "@/data/exams";
import Player from "@/components/listening/Player";
import ExamPlayer from "@/components/exam/ExamPlayer";

export function generateStaticParams() {
  return [...LESSONS.map((l) => ({ id: l.id })), ...EXAMS.filter((e) => e.skill === "listening").map((e) => ({ id: e.id }))];
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const exam = getExam(id);
  if (exam?.skill === "listening") return <ExamPlayer set={exam} back={{ href: "/luyen-tap/nghe?cat=exam", label: "Luyện đề nghe" }} />;
  const lesson = getLesson(id);
  if (!lesson) notFound();
  return <Player lesson={lesson} />;
}
