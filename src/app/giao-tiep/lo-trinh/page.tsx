import type { Metadata } from "next";
import RoadmapView from "@/components/roadmap/RoadmapView";

export const metadata: Metadata = { title: "Lộ trình giao tiếp 30 ngày | Lexi" };

export default function Page() {
  return <RoadmapView />;
}
