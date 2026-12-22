"use client";
import { useEffect, useRef, useState } from "react";
import type { Line } from "@/data/roadmap/videos";
import { check, mask, type Check } from "@/lib/dictation";
import { useDub } from "@/lib/dub";
import { useRecognition } from "@/lib/recognition";
import { diffWords, similarity } from "@/lib/textmatch";

const GOOD = 0.7;
// Điện thoại không cho vừa nhận giọng nói vừa thu âm, nên ở đó ưu tiên chấm điểm.
const onPhone = () => /Android|iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

// Nói theo một câu: thu giọng để nghe lại, và chấm từng từ khi trình duyệt nhận được giọng nói.
export function SpeakLine({ line, onStart, onReplay, onOk }: { line: Line; onStart: () => void; onReplay: () => void; onOk: () => void }) {
  const dub = useDub();
  const rec = useRecognition();
  const [busy, setBusy] = useState(false);
  const [clip, setClip] = useState<string | null>(null);
  const [heard, setHeard] = useState("");
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);

  async function speak() {
    if (busy) { rec.stop(); dub.stopClip(); return; }
    onStart();
    setHeard("");
    setClip(null);
    setBusy(true);
    const grade = rec.supported && !rec.serviceDown;
    const record = !grade || !onPhone();
    const ms = (line.to - line.from) * 1600 + 2500;
    if (record && !(await dub.open())) { if (alive.current) setBusy(false); return; }
    const listening = grade ? rec.listen().then((alts) => { dub.stopClip(); return alts; }) : Promise.resolve([]);
    const [url, alts] = await Promise.all([record ? dub.clip(grade ? 12500 : ms) : null, listening]);
    dub.close();
    if (!alive.current) return;
    setClip(url);
    setBusy(false);
    const best = alts.map((a) => ({ a, s: similarity(a, line.en) })).sort((x, y) => y.s - x.s)[0];
    if (best) { setHeard(best.a); if (best.s >= GOOD) onOk(); }
  }
  const score = heard ? Math.round(similarity(heard, line.en) * 100) : null;
  const error = dub.error || rec.error;
  return (
    <div className="px-3 pb-3">
      <div className="flex flex-wrap gap-2">
        <button className={`btn text-white text-sm ${busy ? "bg-rose-500" : "bg-indigo-600 hover:bg-indigo-700"}`} onClick={speak}>{busy ? "■ Đang nghe, nói xong bấm dừng" : "🎤 Nói theo"}</button>
        {clip && !busy && <button className="btn-ghost text-sm" onClick={() => { onReplay(); void dub.play(clip); }}>▶ Nghe giọng mình trên video</button>}
      </div>
      {score !== null && (
        <p className="mt-2 text-sm">
          <b className={score >= GOOD * 100 ? "text-emerald-700" : "text-rose-700"}>{score}%</b>{" "}
          {diffWords(heard, line.en).map((d, i) => <span key={i} className={d.ok ? "text-emerald-700" : "text-rose-600 underline"}>{d.w} </span>)}
        </p>
      )}
      {error && !busy && <p className="mt-2 text-sm text-amber-800">{error}</p>}
      {clip && !heard && !error && !busy && <p className="mt-2 text-sm text-slate-600">Nghe lại giọng mình rồi so với bản gốc. <button className="text-indigo-700 underline" onClick={onOk}>Mình nói ổn rồi</button></p>}
    </div>
  );
}

// Chép một câu: gõ lại, sai ở đâu báo ở đó; gợi ý giấu cho tới khi người học bấm mở.
export function DictationLine({ line, ready, onPlay, onDone }: { line: Line; ready: boolean; onPlay: () => void; onDone: (ok: boolean) => void }) {
  const [text, setText] = useState("");
  const [res, setRes] = useState<Check | null>(null);
  const [hint, setHint] = useState(false);
  const words = line.en.split(" ");
  const submit = () => {
    if (!text.trim()) return;
    const r = check(text, line.en);
    setRes(r);
    if (r.ok) onDone(true);
  };
  return (
    <div className="p-3">
      <button className="btn-ghost text-sm mb-2" disabled={!ready} onClick={onPlay}>🔊 Nghe lại câu này</button>
      <textarea className="input min-h-20 text-lg" aria-label="Viết lại câu bạn nghe được" placeholder="Viết những gì bạn nghe được" value={text}
        onChange={(e) => { setText(e.target.value); setRes(null); }} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); } }}
        autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} />
      {res && !res.ok && (
        <div className="mt-2 rounded-xl bg-rose-50 p-3">
          <p>{words.map((w, k) => <span key={k} className={k < res.matched ? "text-emerald-700" : k === res.matched ? "text-rose-600 font-bold" : "text-slate-400"}>{k < res.matched ? w : mask(w)} </span>)}</p>
          <p className="text-sm text-rose-700 mt-1">{res.matched >= words.length ? "Câu của bạn thừa từ ở cuối." : `Từ thứ ${res.matched + 1} chưa đúng.`} Nghe lại rồi sửa nhé.</p>
        </div>
      )}
      {hint && <p className="mt-2 rounded-xl bg-amber-50 p-3">{words.map((w) => w.replace(/[A-Za-z0-9]/g, (c, k) => (k === w.search(/[A-Za-z0-9]/) ? c : "_"))).join("  ")}</p>}
      <div className="flex gap-2 mt-3">
        <button className="btn-ghost" onClick={() => (hint ? onDone(false) : setHint(true))}>{hint ? "Xem đáp án" : "Mở gợi ý"}</button>
        <button className="btn-primary flex-1" disabled={!text.trim()} onClick={submit}>Kiểm tra</button>
      </div>
    </div>
  );
}
