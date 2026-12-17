"use client";
import { useEffect, useRef, useState } from "react";
import type { Topic } from "@/data/conversation";
import { speakTTS, stopSpeaking } from "@/lib/speech";

export default function Dialogue({ topic, onRead }: { topic: Topic; onRead: () => void }) {
  const d = topic.dialogue;
  const [showVi, setShowVi] = useState(true);
  const [playing, setPlaying] = useState<number | null>(null);
  const [role, setRole] = useState<"" | "A" | "B">("");
  const stopRef = useRef(false);
  useEffect(() => () => stopSpeaking(), []);

  async function playAll() {
    stopRef.current = false;
    for (let i = 0; i < d.lines.length; i++) {
      if (stopRef.current) break;
      setPlaying(i);
      const l = d.lines[i];
      if (role && l.s === role) {
        // learner's turn: pause so they can say the line themselves
        await new Promise((r) => setTimeout(r, 1200 + l.en.split(" ").length * 450));
      } else {
        await speakTTS(l.en, { voice: l.s === "A" ? 0 : 1, queue: true });
      }
    }
    setPlaying(null);
    if (!stopRef.current) onRead();
  }

  return (
    <div>
      <div className="card p-4 mb-3 flex flex-wrap gap-2 items-center">
        <span className="font-semibold mr-auto">{d.title}</span>
        {playing === null ? (
          <button className="btn-primary !py-1.5 text-sm" onClick={playAll}>▶ Nghe cả đoạn</button>
        ) : (
          <button className="btn-ghost !py-1.5 text-sm" onClick={() => { stopRef.current = true; stopSpeaking(); setPlaying(null); }}>■ Dừng</button>
        )}
        <select className="input !w-auto !py-1.5 text-sm" value={role} onChange={(e) => setRole(e.target.value as "" | "A" | "B")}>
          <option value="">Chỉ nghe</option>
          <option value="A">Tôi đóng vai {d.a}</option>
          <option value="B">Tôi đóng vai {d.b}</option>
        </select>
        <label className="text-sm text-slate-600 flex items-center gap-1">
          <input type="checkbox" checked={showVi} onChange={(e) => setShowVi(e.target.checked)} /> Hiện tiếng Việt
        </label>
      </div>
      {role && <p className="text-sm text-indigo-700 mb-3">Khi đến lượt vai của bạn (dòng được tô sáng), web sẽ dừng lại để bạn tự nói câu đó.</p>}
      <div className="space-y-2">
        {d.lines.map((l, i) => (
          <div key={i} className={`flex ${l.s === "B" ? "justify-end" : ""}`}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 border transition ${playing === i ? "ring-2 ring-indigo-400" : ""} ${l.s === "A" ? "bg-white border-slate-200 rounded-tl-sm" : "bg-indigo-50 border-indigo-100 rounded-tr-sm"}`}>
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-0.5">
                <span className="font-semibold">{l.s === "A" ? d.a : d.b}</span>
                <button aria-label="Nghe câu này" onClick={() => speakTTS(l.en, { voice: l.s === "A" ? 0 : 1 })}>🔊</button>
              </div>
              <p className={role === l.s && playing === i ? "font-semibold text-indigo-700" : ""}>{l.en}</p>
              {showVi && <p className="text-sm text-slate-500">{l.vi}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
