"use client";
import { useEffect, useState } from "react";
import { useDub } from "@/lib/dub";

const TOPICS = ["Kể về một ngày bình thường của bạn", "Kể lại một chuyến đi đáng nhớ", "Nếu có một tháng nghỉ, bạn sẽ làm gì?"];
const LIMIT = 120;

// Ngày 30: nói liền 2 phút, thu âm rồi tự nghe lại.
export default function FreeTalk({ onDone }: { onDone: () => void }) {
  const dub = useDub();
  const [topic, setTopic] = useState(0);
  const [sec, setSec] = useState<number | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const on = sec !== null;
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => setSec((s) => (s === null ? s : s + 1)), 1000);
    return () => clearInterval(t);
  }, [on]);
  async function start() {
    if (!(await dub.open())) return;
    setUrl(null); setSec(0);
    const u = await dub.clip(LIMIT * 1000);
    dub.close();
    setSec(null); setUrl(u);
  }
  return (
    <div className="card p-6">
      <h2 className="font-bold text-lg">Nói liền 2 phút</h2>
      <p className="text-slate-600 mb-4">Chọn một chủ đề và nói tiếng Anh, không dừng lại để sửa lỗi. Xong nghe lại và tìm 3 chỗ muốn nói tốt hơn. Bản thu chỉ nằm trên máy bạn.</p>
      <div className="grid gap-2 mb-5">{TOPICS.map((t, i) => <button key={t} disabled={on} onClick={() => setTopic(i)} aria-pressed={topic === i} className={`justify-start text-left ${topic === i ? "btn bg-indigo-100 text-indigo-800 border border-indigo-300" : "btn-ghost"}`}>{t}</button>)}</div>
      {on ? <div className="text-center"><p className="text-4xl font-bold tabular-nums">{Math.floor(sec / 60)}:{String(sec % 60).padStart(2, "0")}</p><button className="btn-ghost mt-3" onClick={dub.stopClip}>■ Dừng</button></div>
        : <button className="btn-ghost w-full" onClick={start}>🎙️ {url ? "Thu lại" : "Bắt đầu nói"}</button>}
      {dub.error && <p className="text-sm text-rose-600 mt-3">{dub.error}</p>}
      {url && <audio controls src={url} className="w-full mt-4" />}
      <button className="btn-primary w-full mt-4" disabled={on} onClick={onDone}>{url ? "Hoàn thành" : "Bỏ qua phần này"}</button>
    </div>
  );
}
