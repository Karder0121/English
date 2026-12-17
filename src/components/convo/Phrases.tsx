"use client";
import { useEffect, useState } from "react";
import type { Topic } from "@/data/conversation";
import { speakTTS } from "@/lib/speech";

export default function Phrases({ topic, onRead }: { topic: Topic; onRead: () => void }) {
  const [hideVi, setHideVi] = useState(false);
  const [shown, setShown] = useState<Set<number>>(new Set());
  useEffect(() => {
    const t = setTimeout(onRead, 20000); // counts as studied after 20 s on the page
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div>
      <label className="flex items-center gap-2 text-sm text-slate-600 mb-3">
        <input type="checkbox" checked={hideVi} onChange={(e) => { setHideVi(e.target.checked); setShown(new Set()); }} />
        Che nghĩa tiếng Việt để tự kiểm tra (nhấn vào câu để hiện)
      </label>
      <div className="space-y-2">
        {topic.phrases.map((p, i) => (
          <div key={i} className="card p-4 flex gap-3 items-start" onClick={() => setShown(new Set(shown).add(i))}>
            <button
              aria-label="Nghe"
              onClick={(e) => { e.stopPropagation(); speakTTS(p.en); }}
              className="shrink-0 rounded-full w-9 h-9 bg-indigo-50 text-indigo-600 hover:bg-indigo-100"
            >🔊</button>
            <div className="flex-1">
              <p className="font-semibold">{p.en}</p>
              <p className={`text-slate-600 ${hideVi && !shown.has(i) ? "blur-sm select-none" : ""}`}>{p.vi}</p>
              {p.note && <p className="text-xs text-amber-700 mt-1">💡 {p.note}</p>}
            </div>
            <button
              aria-label="Nghe chậm"
              title="Nghe chậm"
              onClick={(e) => { e.stopPropagation(); speakTTS(p.en, { rate: 0.6 }); }}
              className="shrink-0 text-lg"
            >🐢</button>
          </div>
        ))}
      </div>
    </div>
  );
}
