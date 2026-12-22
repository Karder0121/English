import { Suspense } from "react";
import MyVideo from "@/components/roadmap/MyVideo";

export default function Page() {
  return <Suspense fallback={<p className="text-center text-slate-500 py-20">Đang tải video...</p>}><MyVideo /></Suspense>;
}
