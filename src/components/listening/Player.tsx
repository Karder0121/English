"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { generate, type Lesson, type Line } from "@/data/listening";
import { speakTTS, stopSpeaking } from "@/lib/speech";
import { useTranslations } from "@/lib/translate";
import { api } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { LEVEL_COLOR } from "@/lib/labels";

const NUM: Record<string, string> = {
  zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9", ten: "10",
  eleven: "11", twelve: "12", thirteen: "13", fourteen: "14", fifteen: "15", sixteen: "16", seventeen: "17", eighteen: "18",
  nineteen: "19", twenty: "20", thirty: "30", forty: "40", fifty: "50", hundred: "100",
};
const norm = (w: string) => {
  const t = w.toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9']/g, "").replace(/'/g, "");
  return NUM[t] ?? t;
};
const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

type Check = { ok: boolean; matched: number };
// Compares word by word from the start, like a teacher checking a dictation.
function check(input: string, expected: string): Check {
  const exp = expected.split(/\s+/).filter(Boolean);
  if (squash(input) === squash(expected)) return { ok: true, matched: exp.length };
  const got = input.split(/\s+/).filter(Boolean);
  let i = 0;
  while (i < exp.length && i < got.length && norm(got[i]) === norm(exp[i])) i++;
  return { ok: i === exp.length && got.length === exp.length, matched: i };
}
const mask = (w: string) => w.replace(/[A-Za-z0-9]/g, "*");
const SPEEDS = [0.6, 0.8, 1, 1.2];

type LineState = { status: "todo" | "done" | "skipped"; clean: boolean };

export default function Player({ lesson }: { lesson: Lesson }) {
  const { data: session } = useSession();
  // generated lessons (numbers, spelling) are created in the browser when the learner starts
  const [genLines, setGenLines] = useState<Line[] | null>(null);
  const lines: Line[] = useMemo(() => (lesson.gen ? genLines ?? [] : lesson.lines ?? []), [lesson, genLines]);
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [res, setRes] = useState<Check | null>(null);
  const [stateMap, setStates] = useState<Record<number, LineState>>({});
  const states: LineState[] = lines.map((_, i) => stateMap[i] ?? { status: "todo", clean: true });
  const [speed, setSpeed] = useState(1);
  const [finished, setFinished] = useState<{ score: number; xp?: number } | null>(null);
  const box = useRef<HTMLTextAreaElement>(null);

  const line = lines[idx];
  const st = states[idx];
  const done = st && st.status !== "todo";
  const voice = line?.s === "B" ? 1 : 0;
  const play = (rate = speed) => line && speakTTS(line.say ?? line.en, { rate, voice });

  useEffect(() => {
    if (!line || finished) return;
    const t = setTimeout(() => speakTTS(line.say ?? line.en, { rate: speed, voice: line.s === "B" ? 1 : 0 }), 300);
    box.current?.focus();
    return () => clearTimeout(t);
    // replay only when the sentence changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, lines, finished]);
  useEffect(() => () => stopSpeaking(), []);

  const tr = useTranslations(done && line ? [line.en] : []).map;

  const setLine = (patch: Partial<LineState>) => setStates((s) => ({ ...s, [idx]: { ...(s[idx] ?? { status: "todo", clean: true }), ...patch } }));
  const doCheck = () => {
    if (!input.trim() || done) return;
    const r = check(input, line.en);
    setRes(r);
    if (r.ok) setLine({ status: "done" });
    else setLine({ clean: false });
  };
  const hint = () => {
    const exp = line.en.split(/\s+/);
    const r = check(input, line.en);
    setInput(exp.slice(0, Math.min(exp.length, r.matched + 1)).join(" ") + (r.matched + 1 < exp.length ? " " : ""));
    setLine({ clean: false });
    setRes(null);
    box.current?.focus();
  };
  const skip = () => { setLine({ status: "skipped", clean: false }); setRes(null); };
  const next = async () => {
    if (idx + 1 < lines.length) {
      setIdx(idx + 1); setInput(""); setRes(null);
      return;
    }
    const score = Math.round((states.filter((s) => s.clean && s.status === "done").length / lines.length) * 100);
    setFinished({ score });
    if (session) {
      try {
        const r = await api<{ xp: number }>("/api/listening", { lessonId: lesson.id, score });
        setFinished({ score, xp: r.xp });
      } catch { /* keep the result on screen even if saving fails */ }
    }
  };
  const restart = () => {
    if (lesson.gen) setGenLines(generate(lesson.gen));
    setIdx(0); setInput(""); setRes(null); setFinished(null); setStates({});
  };
  const playAll = async () => {
    stopSpeaking();
    for (const l of lines) await speakTTS(l.say ?? l.en, { rate: speed, voice: l.s === "B" ? 1 : 0, queue: true });
  };

  const header = (
    <div className="mb-4">
      <Link href={`/luyen-tap/nghe?cat=${lesson.cat}`} className="text-sm text-slate-500">← Danh sách bài</Link>
      <div className="flex items-center gap-2 mt-1">
        <h1 className="text-xl font-bold">{lesson.title}</h1>
        <span className={`chip ${LEVEL_COLOR[lesson.level]}`}>{lesson.level}</span>
      </div>
      <p className="text-sm text-slate-500">{lesson.vi}</p>
    </div>
  );

  if (finished) {
    const good = states.filter((s) => s.clean && s.status === "done").length;
    return (
      <div className="max-w-2xl mx-auto">
        {header}
        <div className="card p-6 text-center mb-4">
          <div className="text-5xl mb-2">{finished.score >= 80 ? "🏆" : finished.score >= 50 ? "🎉" : "💪"}</div>
          <h2 className="text-2xl font-bold">{good}/{lines.length} câu đúng ngay, không cần gợi ý</h2>
          <p className="text-slate-600 mt-1">
            Điểm {finished.score}/100{finished.xp !== undefined && <> · <b>+{finished.xp} XP</b></>}
            {!session && <> · <Link href="/login" className="text-indigo-700 underline">Đăng nhập</Link> để lưu tiến độ</>}
          </p>
          <div className="flex flex-wrap gap-2 justify-center mt-5">
            <button className="btn-primary" onClick={restart}>{lesson.gen ? "Làm đề mới" : "Làm lại bài này"}</button>
            <Link className="btn-ghost" href={`/luyen-tap/nghe?cat=${lesson.cat}`}>Chọn bài khác</Link>
          </div>
        </div>
        <Transcript lines={lines} lesson={lesson} states={states} onPlayAll={playAll} />
      </div>
    );
  }

  if (!line) {
    return (
      <div className="max-w-2xl mx-auto">
        {header}
        <div className="card p-8 text-center">
          <p className="text-slate-600 mb-5">Mỗi lần bấm bắt đầu, Lexi tạo một đề mới gồm 8 câu. Viết số bằng chữ số, ví dụ 45, 7:30, $12.50.</p>
          <button className="btn-primary px-8" onClick={restart}>Tạo đề và bắt đầu</button>
        </div>
      </div>
    );
  }

  const exp = line.en.split(/\s+/);
  return (
    <div className="max-w-2xl mx-auto">
      {header}
      <div className="flex items-center gap-3 mb-3">
        <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-500 transition-all" style={{ width: `${(idx / lines.length) * 100}%` }} />
        </div>
        <span className="text-sm text-slate-500">{idx + 1}/{lines.length}</span>
      </div>
      <div className="card p-5">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <button className="btn-primary px-5" onClick={() => play()}>🔊 Nghe lại</button>
          <button className="btn-ghost" onClick={() => play(0.6)}>🐢 Chậm</button>
          {line.s && lesson.speakers && <span className="chip bg-slate-100 text-slate-600">{lesson.speakers[line.s === "A" ? 0 : 1]}</span>}
          <label className="ml-auto text-sm text-slate-500 flex items-center gap-1">
            Tốc độ
            <select className="border border-slate-300 rounded-lg px-1.5 py-1 text-slate-700" value={speed} onChange={(e) => setSpeed(+e.target.value)}>
              {SPEEDS.map((s) => <option key={s} value={s}>{s}x</option>)}
            </select>
          </label>
        </div>
        <textarea
          ref={box}
          className="input min-h-24 text-lg"
          value={done ? line.en : input}
          disabled={done}
          onChange={(e) => { setInput(e.target.value); setRes(null); }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); if (done) next(); else doCheck(); }
            if (e.key === "Control" || (e.key === " " && e.ctrlKey)) { e.preventDefault(); play(); }
          }}
          placeholder="Gõ những gì bạn nghe được..."
          autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false}
        />
        {res && !res.ok && (
          <div className="mt-3 rounded-xl bg-rose-50 p-3 text-lg leading-relaxed">
            {exp.map((w, k) => (
              <span key={k} className={k < res.matched ? "text-emerald-700" : k === res.matched ? "text-rose-600 font-bold" : "text-slate-400"}>
                {k < res.matched ? w : mask(w)}{" "}
              </span>
            ))}
            <p className="text-sm text-rose-700 mt-1">
              {res.matched === 0 ? "Từ đầu tiên chưa đúng." : `Đúng ${res.matched} từ đầu, từ thứ ${res.matched + 1} chưa đúng.`} Nghe lại rồi sửa nhé.
            </p>
          </div>
        )}
        {done && (
          <div className={`mt-3 rounded-xl p-3 ${st.status === "done" ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"}`}>
            <b>{st.status === "done" ? (st.clean ? "Chính xác! " : "Đúng rồi. ") : "Đáp án: "}</b>{line.en}
            <p className="text-sm text-slate-600 mt-1">{tr[line.en] ? `→ ${tr[line.en]}` : "đang dịch..."}</p>
          </div>
        )}
        {!done ? (
          <div className="flex gap-2 mt-4">
            <button className="btn-ghost" onClick={skip}>Bỏ qua</button>
            <button className="btn-ghost" onClick={hint}>Gợi ý 1 từ</button>
            <button className="btn-primary flex-1" disabled={!input.trim()} onClick={doCheck}>Kiểm tra</button>
          </div>
        ) : (
          <button className="btn-primary w-full mt-4" onClick={next}>{idx + 1 < lines.length ? "Câu tiếp theo →" : "Xem kết quả"}</button>
        )}
        <p className="hidden md:block text-xs text-slate-400 mt-3">Phím tắt: Enter để kiểm tra / sang câu tiếp, Ctrl để nghe lại.</p>
      </div>
      {lesson.gen && <p className="text-xs text-slate-500 mt-3">Mẹo: viết số bằng chữ số (ví dụ 45, 7:30, $12.50). Bài đánh vần chỉ cần gõ cái tên.</p>}
    </div>
  );
}

function Transcript({ lines, lesson, states, onPlayAll }: { lines: Line[]; lesson: Lesson; states: LineState[]; onPlayAll: () => void }) {
  const tr = useTranslations(lines.map((l) => l.en)).map;
  return (
    <div className="card p-5">
      <div className="flex items-center mb-3">
        <h3 className="font-semibold">Toàn bộ lời</h3>
        <button className="btn-ghost ml-auto !py-1.5 text-sm" onClick={onPlayAll}>▶ Nghe cả bài</button>
      </div>
      <ol className="space-y-2">
        {lines.map((l, i) => (
          <li key={i} className="text-sm">
            <button className="mr-1" onClick={() => speakTTS(l.say ?? l.en, { voice: l.s === "B" ? 1 : 0 })} aria-label="Nghe">🔊</button>
            {l.s && lesson.speakers && <b>{lesson.speakers[l.s === "A" ? 0 : 1]}: </b>}
            <span className={states[i]?.clean && states[i]?.status === "done" ? "" : "bg-amber-100"}>{l.en}</span>
            {tr[l.en] && <span className="block text-slate-500 ml-6">{tr[l.en]}</span>}
          </li>
        ))}
      </ol>
      <p className="text-xs text-slate-400 mt-3">Câu tô vàng là câu bạn cần gợi ý hoặc bỏ qua. Bản dịch là dịch máy, chỉ để tham khảo.</p>
    </div>
  );
}
