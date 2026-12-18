import { notFound } from "next/navigation";
import { EXAMS, getExam } from "@/data/exams";
import ExamPlayer from "@/components/exam/ExamPlayer";

export function generateStaticParams() {
  return EXAMS.filter((e) => e.skill === "reading").map((e) => ({ id: e.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const exam = getExam(id);
  if (exam?.skill !== "reading") notFound();
  return <ExamPlayer set={exam} back={{ href: "/luyen-tap/doc", label: "Luyện đọc" }} />;
}
