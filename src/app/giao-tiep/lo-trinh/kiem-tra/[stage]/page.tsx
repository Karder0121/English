import { notFound } from "next/navigation";
import { STAGES, getStage } from "@/data/roadmap";
import StageTest from "@/components/roadmap/StageTest";

export function generateStaticParams() {
  return STAGES.map((s) => ({ stage: String(s.n) }));
}

export default async function Page({ params }: { params: Promise<{ stage: string }> }) {
  const n = Number((await params).stage);
  if (!getStage(n)) notFound();
  return <StageTest key={n} stage={n} />;
}
