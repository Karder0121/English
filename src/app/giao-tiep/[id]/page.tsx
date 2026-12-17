import { notFound } from "next/navigation";
import { TOPICS, getTopic } from "@/data/conversation";
import TopicView from "@/components/convo/TopicView";

export function generateStaticParams() {
  return TOPICS.map((t) => ({ id: t.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const topic = getTopic(id);
  if (!topic) notFound();
  return <TopicView topic={topic} />;
}
