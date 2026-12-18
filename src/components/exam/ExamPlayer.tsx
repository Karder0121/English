"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { ExamSet, Item, Line } from "@/data/exams";
import { api } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { speakTTS, stopSpeaking } from "@/lib/speech";

const VOICE: Record<Line["s"], number> = { A: 0, B: 1, N: 0 };
const norm = (s: string) => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/[£$,.!?]/g, "").replace(/\s+/g, " ").trim();

function isRight(item: Item, a: number | string | undefined) {
  if (a === undefined || a === "") return false;
  return item.kind === "choice" ? a === item.answer : item.answer.includes(norm(String(a)));
}

// Plays lines one after another with two voices; returns a stop function.
function usePlayer() {
  const [playing, setPlaying] = useState<string | null>(null);
  const token = useRef(0);
  useEffect(() => () => stopSpeaking(), []);
  async function play(key: string, lines: Line[], rate = 0.95) {
    stopSpeaking();
    const t = ++token.current;
    setPlaying(key);
    for (const l of lines) {
      if (token.current !== t) return;
      await speakTTS(l.en, { voice: VOICE[l.s], rate, queue: true });
      await new Promise((r) => setTimeout(r, 350));
    }
    if (token.current === t) setPlaying(null);
  }
  function stop() { token.current++; stopSpeaking(); setPlaying(null); }
  return { playing, play, stop };
}

export default function ExamPlayer({ set, back }: { set: ExamSet; back?: { href: string; label: string } }) {
  const { data: session } = useSession();
  const [ans, setAns] = useState<Record<number, number | string>>({});
  const [done, setDone] = useState(false);
  const [rate, setRate] = useState(0.95);
  const [xp, setXp] = useState<number | null>(null);
  const p = usePlayer();
  const top = useRef<HTMLDivElement>(null);
  const correct = set.items.filter((it, i) => isRight(it, ans[i])).length;
  const score = Math.round((correct / set.items.length) * 100);
  const answered = Object.values(ans).filter((v) => v !== "").length;

  async function submit() {
    p.stop();
    setDone(true);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (session) {
      const r = await api<{ xp: number }>("/api/skill", { kind: "exam", taskId: set.id, score }).catch(() => null);
      if (r) setXp(r.xp);
    }
  }
  function reset() { setAns({}); setDone(false); setXp(null); }

  const playBtn = (key: string, lines: Line[], label: string) => (
    <button className={p.playing === key ? "btn-primary" : "btn-ghost"} onClick={() => (p.playing === key ? p.stop() : p.play(key, lines, rate))}>
      {p.playing === key ? "⏹ Dừng" : label}
    </button>
  );

  return (
    <div ref={top} className="max-w-3xl mx-auto scroll-mt-20">
      {back && <Link href={back.href} className="text-sm text-slate-500">← {back.label}</Link>}
      <div className="mt-3 mb-4">
        <div className="flex gap-2 items-center flex-wrap mb-1">
          <span className={`chip ${set.exam === "toeic" ? "bg-sky-100 text-sky-700" : set.exam === "ielts" ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}>
            {set.exam === "general" ? `Trình độ ${set.part}` : `${set.exam.toUpperCase()} · ${set.part}`}
          </span>
          <span className="text-xs text-slate-500">⏱ khoảng {set.minutes} phút · {set.items.length} câu</span>
        </div>
        <h1 className="text-2xl font-bold">{set.title}</h1>
        <p className="text-sm text-slate-600 mt-1">{set.vi}</p>
      </div>

      {done && (
        <div className="card p-5 mb-4 flex items-center gap-5">
          <div className="text-center shrink-0">
            <div className={`text-4xl font-bold ${score >= 80 ? "text-emerald-600" : score >= 50 ? "text-amber-600" : "text-rose-600"}`}>{correct}/{set.items.length}</div>
            <div className="text-xs text-slate-500">{score}%</div>
          </div>
          <div className="flex-1">
            <p className="font-semibold">{score >= 80 ? "Rất tốt!" : score >= 50 ? "Khá ổn, xem lại các câu sai nhé." : "Đọc kỹ giải thích bên dưới rồi làm lại nhé."}</p>
            {xp !== null && <p className="text-sm text-amber-700">+{xp} XP</p>}
            {!session && <p className="text-sm text-slate-500"><Link href="/login" className="text-indigo-600">Đăng nhập</Link> để lưu điểm.</p>}
          </div>
          <button className="btn-ghost" onClick={reset}>Làm lại</button>
        </div>
      )}

      {set.audio && (
        <div className="card p-4 mb-4">
          <div className="flex flex-wrap gap-2 items-center">
            {playBtn("all", set.audio, "🔊 Nghe bài")}
            <select className="input !w-auto !py-1.5" value={rate} onChange={(e) => setRate(Number(e.target.value))} aria-label="Tốc độ">
              {[0.7, 0.85, 0.95, 1.1].map((r) => <option key={r} value={r}>Tốc độ {r}x</option>)}
            </select>
          </div>
          {done && (
            <div className="mt-4 space-y-1 text-sm">
              <p className="font-semibold text-slate-700">Lời thoại</p>
              {set.audio.map((l, i) => (
                <p key={i}><button className="mr-1" onClick={() => p.play(`l${i}`, [l], rate)}>🔊</button>{l.s !== "N" && <b className="text-slate-500 mr-1">{l.s}:</b>}{l.en}</p>
              ))}
            </div>
          )}
        </div>
      )}

      {set.passage && (
        <div className="card p-5 mb-4 whitespace-pre-line leading-relaxed text-slate-800 md:max-h-[60vh] md:overflow-y-auto">{set.passage}</div>
      )}

      <div className="space-y-3">
        {set.items.map((it, i) => {
          const a = ans[i];
          const ok = isRight(it, a);
          return (
            <div key={i} className={`card p-4 ${done ? (ok ? "border-emerald-300" : "border-rose-300") : ""}`}>
              <div className="flex gap-2 items-start mb-2">
                <span className="text-sm font-mono text-slate-400 mt-0.5">{i + 1}.</span>
                <p className="font-medium flex-1">{it.q}</p>
                {it.kind === "choice" && it.audio && playBtn(`q${i}`, it.audio, "🔊")}
              </div>
              {it.kind === "choice" ? (
                <div className={`grid gap-2 ${it.hideOptions ? "grid-cols-3" : "sm:grid-cols-2"}`}>
                  {it.options.map((o, k) => {
                    const sel = a === k;
                    const cls = done
                      ? k === it.answer ? "bg-emerald-50 border-emerald-400 text-emerald-800" : sel ? "bg-rose-50 border-rose-400 text-rose-700" : "border-slate-200 text-slate-500"
                      : sel ? "bg-indigo-50 border-indigo-500 text-indigo-800" : "border-slate-300 hover:bg-slate-50";
                    return (
                      <button key={k} disabled={done} onClick={() => setAns((x) => ({ ...x, [i]: k }))}
                        className={`text-left rounded-xl border px-3 py-2 text-sm ${cls}`}>
                        {!it.hideOptions && <b className="mr-1">{"ABCD"[k]}.</b>}{o}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <input className={`input ${done ? (ok ? "!border-emerald-400" : "!border-rose-400") : ""}`} disabled={done}
                  value={(a as string) ?? ""} onChange={(e) => setAns((x) => ({ ...x, [i]: e.target.value }))} placeholder="Gõ đáp án..." autoCapitalize="off" spellCheck={false} />
              )}
              {done && (
                <div className="mt-2 text-sm">
                  {it.kind === "gap" && <p>Đáp án: <b className="text-emerald-700">{it.answer[0]}</b></p>}
                  {it.kind === "choice" && it.hideOptions && it.audio && (
                    <p className="text-slate-600 italic">{it.audio.map((l) => l.en).join(" · ")}</p>
                  )}
                  <p className="text-slate-600">💡 {it.explain}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!done && (
        <div className="sticky bottom-20 md:bottom-4 mt-5">
          <button className="btn-primary w-full shadow-lg" disabled={answered === 0} onClick={submit}>
            Nộp bài ({answered}/{set.items.length} câu đã làm)
          </button>
        </div>
      )}
      <p className="text-xs text-slate-400 mt-6">{set.exam === "general" ? "Bài do Lexi tự soạn." : `Đề do Lexi tự soạn theo đúng dạng đề ${set.exam.toUpperCase()}, không lấy từ đề thi thật.`}</p>
    </div>
  );
}
