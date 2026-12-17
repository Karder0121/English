"use client";
import { useEffect, useMemo, useState } from "react";
import type { Topic } from "@/data/conversation";
import { speakTTS } from "@/lib/speech";
import { bestMatch, diffWords, similarity } from "@/lib/textmatch";
import { useRecognition } from "@/lib/recognition";
import { randomSample } from "@/lib/shuffle";

type Props = { topic: Topic; onDone: (score: number) => void };

export function Bar({ i, n }: { i: number; n: number }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
        <div className="h-full bg-indigo-500 transition-all" style={{ width: `${(i / n) * 100}%` }} />
      </div>
      <span className="text-sm text-slate-500">{i + 1}/{n}</span>
    </div>
  );
}

export function Feedback({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <div className={`rounded-xl p-3 mt-4 text-sm ${ok ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
      <b>{ok ? "Chính xác! " : "Chưa đúng. "}</b>
      {children}
    </div>
  );
}

// Runs a list of questions and reports the average score at the end
export function useRun(n: number, onDone: (s: number) => void) {
  const [i, setI] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [answered, setAnswered] = useState<number | null>(null);
  const answer = (s: number) => { if (answered === null) { setAnswered(s); setScores((x) => [...x.slice(0, i), s]); } };
  const retry = () => setAnswered(null); // keep the score slot; a new answer replaces it
  const next = () => {
    if (i + 1 < n) { setI(i + 1); setAnswered(null); }
    else onDone(Math.round((scores.reduce((a, b) => a + b, 0) / n) * 100));
  };
  return { i, answered, answer, next, retry };
}

// Resets per-question state when the question changes (React's "adjust state during render" pattern)
export function useResetOn(dep: unknown, reset: () => void) {
  const [prev, setPrev] = useState(dep);
  if (prev !== dep) {
    setPrev(dep);
    reset();
  }
}

export function NextBtn({ onClick, last }: { onClick: () => void; last: boolean }) {
  return <button className="btn-primary w-full mt-4" onClick={onClick}>{last ? "Xem kết quả" : "Tiếp tục →"}</button>;
}

/* ---------- NGHE: nghe và chọn nghĩa ---------- */
export function ListenChoice({ topic, onDone }: Props) {
  const qs = useMemo(() => randomSample(topic.phrases, 8).map((p) => ({
    p,
    options: randomSample([p.vi, ...randomSample(topic.phrases.filter((x) => x !== p), 3).map((x) => x.vi)], 4),
  })), [topic]);
  const run = useRun(qs.length, onDone);
  const q = qs[run.i];
  const [pick, setPick] = useState<string | null>(null);
  useResetOn(q, () => setPick(null));
  useEffect(() => { speakTTS(q.p.en); }, [q]);
  return (
    <div>
      <Bar i={run.i} n={qs.length} />
      <div className="card p-6 text-center">
        <p className="text-sm text-slate-500 mb-4">Nghe và chọn nghĩa đúng</p>
        <div className="flex justify-center gap-3 mb-6">
          <button className="btn-primary text-lg px-6" onClick={() => speakTTS(q.p.en)}>🔊 Nghe</button>
          <button className="btn-ghost" onClick={() => speakTTS(q.p.en, { rate: 0.6 })}>🐢 Chậm</button>
        </div>
        <div className="grid gap-2 text-left">
          {q.options.map((o) => {
            const correct = o === q.p.vi;
            const cls = pick === null ? "btn-ghost" : correct ? "btn bg-emerald-100 text-emerald-800 border border-emerald-300" : pick === o ? "btn bg-rose-100 text-rose-800 border border-rose-300" : "btn-ghost opacity-60";
            return <button key={o} className={`${cls} justify-start`} onClick={() => { if (pick === null) { setPick(o); run.answer(correct ? 1 : 0); } }}>{o}</button>;
          })}
        </div>
        {pick !== null && <p className="mt-4 font-semibold">{q.p.en}</p>}
      </div>
      {pick !== null && <NextBtn onClick={run.next} last={run.i + 1 === qs.length} />}
    </div>
  );
}

/* ---------- NGHE: chép chính tả ---------- */
export function Dictation({ topic, onDone }: Props) {
  const qs = useMemo(() => randomSample(topic.phrases, 5), [topic]);
  const run = useRun(qs.length, onDone);
  const q = qs[run.i];
  const [text, setText] = useState("");
  useResetOn(q, () => setText(""));
  useEffect(() => { speakTTS(q.en); }, [q]);
  const score = run.answered;
  return (
    <div>
      <Bar i={run.i} n={qs.length} />
      <div className="card p-6">
        <p className="text-sm text-slate-500 mb-4 text-center">Nghe và gõ lại câu tiếng Anh</p>
        <div className="flex justify-center gap-3 mb-4">
          <button className="btn-primary px-6" onClick={() => speakTTS(q.en)}>🔊 Nghe</button>
          <button className="btn-ghost" onClick={() => speakTTS(q.en, { rate: 0.6 })}>🐢 Chậm</button>
        </div>
        <textarea className="input min-h-24" value={text} disabled={score !== null} onChange={(e) => setText(e.target.value)} placeholder="Gõ câu bạn nghe được..." autoCapitalize="off" />
        {score === null ? (
          <button className="btn-primary w-full mt-3" disabled={!text.trim()} onClick={() => run.answer(similarity(text, q.en))}>Kiểm tra</button>
        ) : (
          <Feedback ok={score >= 0.9}>
            Đúng {Math.round(score * 100)}%.{" "}
            {diffWords(text, q.en).map((d, k) => <span key={k} className={d.ok ? "" : "underline decoration-rose-500 decoration-2 font-semibold"}>{d.w} </span>)}
            <span className="block text-slate-600 mt-1">{q.vi}</span>
          </Feedback>
        )}
      </div>
      {score !== null && <NextBtn onClick={run.next} last={run.i + 1 === qs.length} />}
    </div>
  );
}

/* ---------- ĐỌC: đọc hiểu hội thoại ---------- */
export function Reading({ topic, onDone }: Props) {
  const d = topic.dialogue;
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const correct = topic.questions.filter((q, i) => answers[i] === q.answer).length;
  return (
    <div>
      <div className="card p-4 mb-4 space-y-1.5 text-sm">
        <p className="font-semibold mb-1">{d.title}</p>
        {d.lines.map((l, i) => <p key={i}><b>{l.s === "A" ? d.a : d.b}:</b> {l.en}</p>)}
      </div>
      {topic.questions.map((q, i) => (
        <div key={i} className="card p-4 mb-3">
          <p className="font-medium mb-2">{i + 1}. {q.q}</p>
          <div className="grid sm:grid-cols-2 gap-2">
            {q.options.map((o, k) => {
              const sel = answers[i] === k;
              const cls = !checked ? (sel ? "btn bg-indigo-100 text-indigo-800 border border-indigo-300" : "btn-ghost")
                : k === q.answer ? "btn bg-emerald-100 text-emerald-800 border border-emerald-300" : sel ? "btn bg-rose-100 text-rose-800 border border-rose-300" : "btn-ghost opacity-60";
              return <button key={k} className={`${cls} justify-start !py-2 text-sm`} onClick={() => !checked && setAnswers({ ...answers, [i]: k })}>{o}</button>;
            })}
          </div>
        </div>
      ))}
      {!checked ? (
        <button className="btn-primary w-full" disabled={Object.keys(answers).length < topic.questions.length} onClick={() => setChecked(true)}>Nộp bài</button>
      ) : (
        <>
          <p className="text-center font-semibold my-2">Đúng {correct}/{topic.questions.length} câu</p>
          <button className="btn-primary w-full" onClick={() => onDone(Math.round((correct / topic.questions.length) * 100))}>Xem kết quả</button>
        </>
      )}
    </div>
  );
}

/* ---------- VIẾT: xếp câu ---------- */
export function WordOrder({ topic, onDone }: Props) {
  const qs = useMemo(() => randomSample(topic.phrases.filter((p) => p.en.split(" ").length >= 4), 5).map((p) => {
    const tokens = p.en.split(" ");
    return { p, chips: randomSample(tokens.map((w, k) => ({ w, k })), tokens.length) };
  }), [topic]);
  const run = useRun(qs.length, onDone);
  const q = qs[run.i];
  const [built, setBuilt] = useState<number[]>([]);
  useResetOn(q, () => setBuilt([]));
  const sentence = built.map((k) => q.chips.find((c) => c.k === k)!.w).join(" ");
  const ok = run.answered === 1;
  return (
    <div>
      <Bar i={run.i} n={qs.length} />
      <div className="card p-6">
        <p className="text-sm text-slate-500 mb-1">Sắp xếp thành câu có nghĩa:</p>
        <p className="font-semibold mb-4">{q.p.vi}</p>
        <div className="min-h-14 border-b-2 border-dashed border-slate-300 flex flex-wrap gap-2 pb-2 mb-4">
          {built.map((k) => (
            <button key={k} className="chip !text-base !py-1.5 !px-3 bg-indigo-600 text-white" onClick={() => run.answered === null && setBuilt(built.filter((x) => x !== k))}>
              {q.chips.find((c) => c.k === k)!.w}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {q.chips.filter((c) => !built.includes(c.k)).map((c) => (
            <button key={c.k} className="chip !text-base !py-1.5 !px-3 bg-white border border-slate-300 text-slate-800" onClick={() => setBuilt([...built, c.k])}>{c.w}</button>
          ))}
        </div>
        {run.answered === null ? (
          <button className="btn-primary w-full mt-5" disabled={built.length < q.chips.length} onClick={() => { run.answer(similarity(sentence, q.p.en) === 1 ? 1 : 0); speakTTS(q.p.en); }}>Kiểm tra</button>
        ) : (
          <Feedback ok={ok}>{ok ? q.p.en : <>Câu đúng: <b>{q.p.en}</b></>}</Feedback>
        )}
      </div>
      {run.answered !== null && <NextBtn onClick={run.next} last={run.i + 1 === qs.length} />}
    </div>
  );
}

/* ---------- VIẾT: dịch Việt sang Anh ---------- */
export function Translate({ topic, onDone }: Props) {
  const qs = useMemo(() => randomSample(topic.phrases, 5), [topic]);
  const run = useRun(qs.length, onDone);
  const q = qs[run.i];
  const [text, setText] = useState("");
  const [hint, setHint] = useState(false);
  useResetOn(q, () => { setText(""); setHint(false); });
  const s = run.answered;
  return (
    <div>
      <Bar i={run.i} n={qs.length} />
      <div className="card p-6">
        <p className="text-sm text-slate-500 mb-1">Viết câu này bằng tiếng Anh:</p>
        <p className="text-lg font-semibold mb-4">{q.vi}</p>
        <textarea className="input min-h-24" value={text} disabled={s !== null} onChange={(e) => setText(e.target.value)} placeholder="Câu tiếng Anh của bạn..." autoCapitalize="off" />
        {hint && s === null && <p className="text-sm text-slate-500 mt-2">Gợi ý: {q.en.split(" ").slice(0, 2).join(" ")} ...</p>}
        {s === null ? (
          <div className="flex gap-2 mt-3">
            <button className="btn-ghost" onClick={() => setHint(true)}>Gợi ý</button>
            <button className="btn-primary flex-1" disabled={!text.trim()} onClick={() => { run.answer(similarity(text, q.en) >= 0.8 ? 1 : similarity(text, q.en)); speakTTS(q.en); }}>Kiểm tra</button>
          </div>
        ) : (
          <Feedback ok={s >= 0.8}>Câu mẫu: <b>{q.en}</b>{s < 1 && s >= 0.8 && <span className="block">Câu của bạn gần đúng, vẫn được tính điểm.</span>}</Feedback>
        )}
      </div>
      {s !== null && <NextBtn onClick={run.next} last={run.i + 1 === qs.length} />}
    </div>
  );
}

/* ---------- NÓI: luyện phản xạ ---------- */
export function Speak({ topic, onDone }: Props) {
  const qs = useMemo(() => randomSample(topic.reflex, topic.reflex.length), [topic]);
  const run = useRun(qs.length, onDone);
  const q = qs[run.i];
  const rec = useRecognition();
  const [heard, setHeard] = useState("");
  const [typed, setTyped] = useState("");
  const [timer, setTimer] = useState(0);
  useResetOn(q, () => { setHeard(""); setTyped(""); });
  useEffect(() => {
    if (q.ask) speakTTS(q.ask, { voice: 1 });
  }, [q]);
  useEffect(() => {
    if (!rec.listening) return;
    const t = setInterval(() => setTimer((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, [rec.listening]);

  async function record() {
    setTimer(0);
    const alts = await rec.listen();
    if (!alts.length) return;
    // pick the alternative that matches best
    const best = alts.map((a) => ({ a, s: bestMatch(a, q.answers) })).sort((x, y) => y.s - x.s)[0];
    setHeard(best.a);
    run.answer(best.s >= 0.75 ? 1 : best.s);
  }
  const s = run.answered;
  return (
    <div>
      <Bar i={run.i} n={qs.length} />
      <div className="card p-6 text-center">
        <p className="text-sm text-slate-500 mb-1">Tình huống</p>
        <p className="text-lg font-semibold mb-4">{q.situation}</p>
        {q.ask && (
          <button className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-2 mb-5" onClick={() => speakTTS(q.ask!, { voice: 1 })}>
            🔊 <i>&quot;{q.ask}&quot;</i>
          </button>
        )}
        {s === null && (
          rec.supported && !rec.serviceDown ? (
            <div>
              <button
                onClick={rec.listening ? rec.stop : record}
                className={`w-24 h-24 rounded-full text-4xl text-white shadow-lg transition ${rec.listening ? "bg-rose-500 animate-pulse" : "bg-indigo-600 hover:bg-indigo-700"}`}
                aria-label={rec.listening ? "Dừng ghi âm" : "Bấm để nói"}
              >🎤</button>
              <p className="text-sm text-slate-500 mt-2">{rec.listening ? `Đang nghe... ${timer}s (bấm để dừng)` : "Bấm micro rồi nói câu trả lời bằng tiếng Anh"}</p>
              {rec.error && <p className="text-sm text-rose-600 mt-2 text-left">{rec.error}</p>}
            </div>
          ) : (
            <p className="text-sm text-amber-700 bg-amber-50 rounded-lg p-2 mb-2 text-left">
              {rec.error || `${rec.unsupportedBrowser ? `Trình duyệt ${rec.unsupportedBrowser}` : "Trình duyệt này"} không có dịch vụ nhận giọng nói. Hãy mở web bằng Google Chrome hoặc Microsoft Edge.`} Tạm thời bạn có thể gõ câu trả lời bên dưới.
            </p>
          )
        )}
        {s === null && (
          <div className="flex gap-2 mt-5">
            <input className="input" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Hoặc gõ câu trả lời..." autoCapitalize="off" />
            <button className="btn-ghost" disabled={!typed.trim()} onClick={() => { setHeard(typed); const m = bestMatch(typed, q.answers); run.answer(m >= 0.75 ? 1 : m); }}>Gửi</button>
          </div>
        )}
        {s !== null && (
          <div className="text-left">
            <p className="text-sm text-slate-500 mt-2">Bạn đã nói: <b className="text-slate-800">&quot;{heard}&quot;</b></p>
            <Feedback ok={s >= 0.75}>
              Câu gợi ý: <b>{q.hint}</b>
              <button className="ml-2" onClick={() => speakTTS(q.hint)}>🔊</button>
            </Feedback>
            {s < 0.75 && <button className="btn-ghost w-full mt-2" onClick={() => { setHeard(""); run.retry(); }}>Thử nói lại</button>}
          </div>
        )}
      </div>
      {s !== null && <NextBtn onClick={run.next} last={run.i + 1 === qs.length} />}
    </div>
  );
}
