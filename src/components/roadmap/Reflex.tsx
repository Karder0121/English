"use client";
import { useEffect, useState } from "react";
import type { Item } from "@/data/roadmap";
import { speakTTS } from "@/lib/speech";

const SECONDS = 3;

// Nhìn tiếng Việt, nói tiếng Anh trong 3 giây. Câu chưa bật ra được hỏi lại cho tới khi nói được;
// kết quả báo về là của lần đầu tiên.
export default function Reflex({ items, onDone }: { items: Item[]; onDone: (first: Record<string, boolean>) => void }) {
  const [queue, setQueue] = useState(items);
  const [first, setFirst] = useState<Record<string, boolean>>({});
  const [phase, setPhase] = useState<"ready" | "run" | "show">("ready");
  const item = queue[0];

  useEffect(() => {
    if (phase !== "run") return;
    const t = setTimeout(() => setPhase("show"), SECONDS * 1000);
    return () => clearTimeout(t);
  }, [phase, item]);
  useEffect(() => { if (phase === "show" && item) speakTTS(item.en); }, [phase, item]);

  if (!item) return null;
  const rate = (ok: boolean) => {
    const f = item.id in first ? first : { ...first, [item.id]: ok };
    const rest = ok ? queue.slice(1) : [...queue.slice(1), item];
    setFirst(f);
    setQueue(rest);
    setPhase("run");
    if (!rest.length) onDone(f);
  };
  return (
    <div className="card p-6 text-center">
      <p className="text-sm text-slate-500">Còn {queue.length} câu{item.id in first ? ". Câu này đang được hỏi lại" : ""}</p>
      <p className="text-2xl font-bold my-6">{item.vi}</p>
      {phase === "ready" && <button className="btn-primary px-8" onClick={() => setPhase("run")}>Bắt đầu</button>}
      {phase === "run" && (
        <>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden max-w-xs mx-auto"><div key={item.id + queue.length} className="h-full bg-indigo-600 origin-left countdown" /></div>
          <p className="text-slate-500 text-sm mt-3 mb-4">Nói to câu tiếng Anh</p>
          <button className="btn-ghost" onClick={() => setPhase("show")}>Hiện đáp án</button>
        </>
      )}
      {phase === "show" && (
        <>
          <p className="text-2xl font-bold text-indigo-700">{item.en} <button aria-label="Nghe lại" onClick={() => speakTTS(item.en)}>🔊</button></p>
          {item.note && <p className="text-sm text-slate-500 mt-1">{item.note}</p>}
          <div className="flex gap-2 mt-6">
            <button className="btn-ghost flex-1" onClick={() => rate(false)}>Chưa bật ra</button>
            <button className="btn-primary flex-1" onClick={() => rate(true)}>Nói được rồi</button>
          </div>
        </>
      )}
    </div>
  );
}
