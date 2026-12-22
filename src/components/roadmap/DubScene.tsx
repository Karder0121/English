"use client";
import { useEffect, useRef, useState } from "react";
import type { DayDialogue } from "@/data/roadmap/dialogues";
import { speakTTS, stopSpeaking } from "@/lib/speech";
import { bestMatch } from "@/lib/textmatch";
import { useRecognition } from "@/lib/recognition";
import { useDub } from "@/lib/dub";

const GOOD = 0.7;

// Lồng tiếng: máy nói vai kia, người học nhìn nghĩa tiếng Việt và nói tiếng Anh cho vai của mình.
export default function DubScene({ scene, onDone }: { scene: DayDialogue; onDone: (score: number) => void }) {
  const mine = scene.lines.filter((l) => l.s === scene.me).length;
  const [i, setI] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const finished = i >= scene.lines.length;
  if (finished) {
    const score = Math.round((scores.reduce((a, b) => a + b, 0) / mine) * 100);
    return <Take scene={scene} score={score} onDone={() => onDone(score)} />;
  }
  return <Turn key={i} scene={scene} i={i} onNext={(s) => { if (s !== null) setScores([...scores, s]); setI(i + 1); }} />;
}

function Turn({ scene, i, onNext }: { scene: DayDialogue; i: number; onNext: (score: number | null) => void }) {
  const line = scene.lines[i];
  const isMe = line.s === scene.me;
  const rec = useRecognition();
  const [typed, setTyped] = useState("");
  const [said, setSaid] = useState("");
  const [hint, setHint] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const name = line.s === "A" ? scene.a : scene.b;
  const other = line.s === "A" ? 0 : 1;

  useEffect(() => { if (!isMe) speakTTS(line.en, { voice: other }); }, [isMe, line, other]);

  const grade = (alts: string[]) => {
    if (!alts.length) return;
    const best = alts.map((a) => ({ a, s: bestMatch(a, [line.en]) })).sort((x, y) => y.s - x.s)[0];
    setSaid(best.a);
    setScore(best.s >= GOOD ? (hint ? 0.5 : 1) : 0);
    speakTTS(line.en, { voice: other });
  };
  const canSpeak = rec.supported && !rec.serviceDown;
  const words = line.en.split(" ");

  return (
    <div className="card p-5 sm:p-6">
      <p className="text-sm text-slate-500 mb-4">{scene.scene}. Câu {i + 1}/{scene.lines.length}</p>
      <p className="text-sm font-semibold text-slate-500">{isMe ? "Đến lượt bạn lồng tiếng" : name}</p>
      {!isMe ? (
        <>
          <p className="text-xl font-semibold mt-1">{line.en} <button aria-label="Nghe lại" onClick={() => speakTTS(line.en, { voice: other })}>🔊</button></p>
          <button className="btn-primary w-full mt-6" onClick={() => onNext(null)}>Tiếp tục →</button>
        </>
      ) : (
        <>
          <p className="text-xl font-semibold mt-1">{line.vi}</p>
          {score === null ? (
            <>
              {hint ? <p className="text-slate-600 mt-2">Gợi ý: {words.slice(0, Math.max(2, Math.ceil(words.length / 2))).join(" ")} ...</p>
                : <button className="text-sm text-indigo-700 underline mt-2" onClick={() => setHint(true)}>Mở gợi ý</button>}
              {canSpeak && (
                <div className="text-center mt-5">
                  <button onClick={async () => { if (rec.listening) rec.stop(); else grade(await rec.listen()); }} aria-label={rec.listening ? "Dừng" : "Bấm để nói"}
                    className={`w-20 h-20 rounded-full text-3xl text-white ${rec.listening ? "bg-rose-500 animate-pulse" : "bg-indigo-600 hover:bg-indigo-700"}`}>🎤</button>
                  <p className="text-sm text-slate-500 mt-2">{rec.listening ? "Đang nghe, nói xong bấm để dừng" : "Bấm rồi nói tiếng Anh"}</p>
                </div>
              )}
              {!canSpeak && <p className="text-sm text-amber-700 bg-amber-50 rounded-lg p-2 mt-4">{rec.error || "Trình duyệt này không tự chấm giọng nói. Bạn nói to câu đó rồi gõ lại để kiểm tra."}</p>}
              {canSpeak && rec.error && <p className="text-sm text-rose-600 mt-2">{rec.error}</p>}
              <form className="flex gap-2 mt-4" onSubmit={(e) => { e.preventDefault(); if (typed.trim()) grade([typed]); }}>
                <input className="input" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Hoặc gõ câu của bạn" aria-label="Câu tiếng Anh của bạn" autoCapitalize="off" autoComplete="off" />
                <button className="btn-ghost" disabled={!typed.trim()}>Gửi</button>
              </form>
              <button className="text-sm text-slate-500 underline mt-3" onClick={() => { setSaid(""); setScore(0); speakTTS(line.en, { voice: other }); }}>Bí quá, cho xem đáp án</button>
            </>
          ) : (
            <>
              <div className={`rounded-xl p-3 mt-4 ${score > 0 ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
                {said && <p className="text-sm">Bạn nói: {said}</p>}
                <p><b>{line.en}</b> <button aria-label="Nghe câu mẫu" onClick={() => speakTTS(line.en, { voice: other })}>🔊</button></p>
              </div>
              <div className="flex gap-2 mt-4">
                {score === 0 && <button className="btn-ghost flex-1" onClick={() => { setScore(null); setSaid(""); setTyped(""); setHint(true); }}>Nói lại</button>}
                <button className="btn-primary flex-1" onClick={() => onNext(score)}>Tiếp tục →</button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

// Sau khi tập từng câu: thu cả đoạn rồi nghe lại, giọng máy và giọng mình xen kẽ.
function Take({ scene, score, onDone }: { scene: DayDialogue; score: number; onDone: () => void }) {
  const dub = useDub();
  const [at, setAt] = useState<number | null>(null);
  const [clips, setClips] = useState<Record<number, string>>({});
  const [mode, setMode] = useState<"idle" | "rec" | "play">("idle");
  const run = useRef(0);
  useEffect(() => () => { run.current++; stopSpeaking(); }, []);
  const voiceOf = (s: "A" | "B") => (s === "A" ? 0 : 1);

  async function record() {
    const id = ++run.current;
    if (!(await dub.open())) return;
    setMode("rec");
    const got: Record<number, string> = {};
    for (let i = 0; i < scene.lines.length && run.current === id; i++) {
      const l = scene.lines[i];
      setAt(i);
      if (l.s === scene.me) {
        const url = await dub.clip(1500 + l.en.split(" ").length * 550);
        if (url) got[i] = url;
      } else await speakTTS(l.en, { voice: voiceOf(l.s) });
    }
    dub.close();
    if (run.current !== id) return;
    setClips(got); setAt(null); setMode("idle");
  }
  async function play() {
    const id = ++run.current;
    setMode("play");
    for (let i = 0; i < scene.lines.length && run.current === id; i++) {
      const l = scene.lines[i];
      setAt(i);
      if (clips[i]) await dub.play(clips[i]); else await speakTTS(l.en, { voice: voiceOf(l.s) });
    }
    if (run.current === id) { setAt(null); setMode("idle"); }
  }
  const stop = () => { run.current++; stopSpeaking(); dub.close(); setAt(null); setMode("idle"); };

  return (
    <div className="card p-5 sm:p-6">
      <h3 className="font-bold text-lg">Thu lồng tiếng cả đoạn</h3>
      <p className="text-sm text-slate-600 mb-4">Máy nói vai kia, tới dòng tô sáng thì bạn nói. Thu xong bấm nghe lại để tự so. Bản thu chỉ nằm trên máy bạn, không gửi đi đâu.</p>
      <ul className="space-y-1.5 mb-4">
        {scene.lines.map((l, i) => (
          <li key={i} className={`rounded-xl px-3 py-2 ${at === i ? (l.s === scene.me ? "bg-rose-100" : "bg-indigo-100") : "bg-slate-50"}`}>
            <span className="text-sm text-slate-500">{l.s === "A" ? scene.a : scene.b}: </span>{l.en}{l.s === scene.me && clips[i] ? " 🎙️" : ""}
          </li>
        ))}
      </ul>
      {dub.error && <p className="text-sm text-rose-600 mb-3">{dub.error}</p>}
      <div className="flex flex-wrap gap-2">
        {mode === "idle" ? (
          <>
            <button className="btn-ghost" onClick={record}>🎙️ {Object.keys(clips).length ? "Thu lại" : "Bắt đầu thu"}</button>
            {!!Object.keys(clips).length && <button className="btn-ghost" onClick={play}>▶ Nghe bản của mình</button>}
          </>
        ) : <button className="btn-ghost" onClick={stop}>■ Dừng</button>}
        <button className="btn-primary flex-1 whitespace-nowrap" disabled={mode !== "idle"} onClick={onDone}>Hoàn thành ({score}%)</button>
      </div>
    </div>
  );
}
