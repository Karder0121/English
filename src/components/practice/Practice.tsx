"use client";
import { useEffect, useMemo, useState } from "react";
import { Bar, Feedback, NextBtn, useResetOn } from "@/components/convo/Exercises";
import { speak, speakTTS } from "@/lib/speech";
import { normalize } from "@/lib/textmatch";
import { useRecognition, useRecorder } from "@/lib/recognition";
import { randomSample } from "@/lib/shuffle";
import { lookup } from "@/lib/dictionary";

export type PWord = { id: number; w: string; vi: string; level: string; pos: string[]; alt: string[] };
export type Item = PWord & { others: PWord[] };
export type QType = "mean" | "word" | "listen" | "dictation" | "write" | "cloze" | "speak" | "match";
export type Results = Record<number, boolean>;

export const TYPES: { id: QType; icon: string; label: string; skill: string }[] = [
  { id: "mean", icon: "🔤", label: "Chọn nghĩa", skill: "Đọc" },
  { id: "word", icon: "🇬🇧", label: "Chọn từ tiếng Anh", skill: "Đọc" },
  { id: "listen", icon: "🎧", label: "Nghe chọn từ", skill: "Nghe" },
  { id: "dictation", icon: "✍️", label: "Nghe chép", skill: "Nghe · Viết" },
  { id: "write", icon: "⌨️", label: "Viết từ", skill: "Viết" },
  { id: "cloze", icon: "🧩", label: "Điền vào câu", skill: "Đọc" },
  { id: "speak", icon: "🎤", label: "Nói từ", skill: "Nói" },
  { id: "match", icon: "🔗", label: "Ghép cặp", skill: "Trò chơi" },
];

type Q =
  | { type: "mean" | "word" | "listen"; item: Item; options: string[] }
  | { type: "cloze"; item: Item; options: string[]; before: string; blank: string; after: string }
  | { type: "dictation" | "write"; item: Item }
  | { type: "speak"; item: Item }
  | { type: "match"; items: Item[] };

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const forms = (it: PWord) => [it.w, ...it.alt].filter(Boolean);
const isRight = (answer: string, it: PWord) => forms(it).some((f) => normalize(f) === normalize(answer));

// Finds an example sentence from the dictionary that uses the word (any ending: -s, -ed, -ing...).
async function findExample(it: Item) {
  // short words, contractions and abbreviations ('m, a, a.m.) make confusing gap-fills
  if (it.w.length < 3 || !/^[a-z][a-z -]*$/i.test(it.w)) return null;
  const entry = await Promise.race([lookup(it.w), new Promise<null>((r) => setTimeout(() => r(null), 5000))]);
  for (const s of entry?.senses ?? []) {
    if (!s.example) continue;
    const m = s.example.match(new RegExp(`\\b${esc(it.w)}${it.w.length >= 4 ? "[a-z]{0,3}" : ""}\\b`, "i"));
    if (m && m.index !== undefined) {
      return { before: s.example.slice(0, m.index), blank: m[0], after: s.example.slice(m.index + m[0].length) };
    }
  }
  return null;
}

async function buildQuestions(items: Item[], type: QType | "mix", canSpeak: boolean): Promise<Q[]> {
  const choice = (t: "mean" | "word" | "listen", it: Item): Q => ({
    type: t,
    item: it,
    options: randomSample(t === "mean" ? [it.vi, ...it.others.map((o) => o.vi)] : [it.w, ...it.others.map((o) => o.w)], 4),
  });
  const make = async (t: QType, it: Item): Promise<Q> => {
    if (t === "mean" || t === "word" || t === "listen") return choice(t, it);
    if (t === "cloze") {
      const ex = await findExample(it);
      return ex ? { type: "cloze", item: it, options: randomSample([it.w, ...it.others.map((o) => o.w)], 4), ...ex } : choice("word", it);
    }
    if (t === "speak" && !canSpeak) return { type: "write", item: it };
    if (t === "speak") return { type: "speak", item: it };
    return { type: t as "dictation" | "write", item: it };
  };
  const chunks = (arr: Item[], n: number) => Array.from({ length: Math.ceil(arr.length / n) }, (_, k) => arr.slice(k * n, k * n + n));

  if (type === "match") return chunks(items, 5).filter((c) => c.length >= 2).map((c) => ({ type: "match", items: c }));
  if (type !== "mix") return Promise.all(items.map((it) => make(type, it)));

  const base: QType[] = ["mean", "word", "listen", "dictation", "write", "cloze", ...(canSpeak ? (["speak"] as QType[]) : [])];
  const order = randomSample(base, base.length);
  const qs = await Promise.all(items.map((it, k) => make(order[k % order.length], it)));
  if (items.length >= 3) qs.push({ type: "match", items: randomSample(items, Math.min(5, items.length)) });
  return qs;
}

/* ---------- one practice round ---------- */
export default function Practice({ items, type, onFinish }: { items: Item[]; type: QType | "mix"; onFinish: (r: Results) => void }) {
  const canSpeak = typeof navigator !== "undefined" && !!navigator.mediaDevices;
  const [qs, setQs] = useState<Q[] | null>(null);
  const [i, setI] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [results, setResults] = useState<Results>({});

  useEffect(() => {
    let off = false;
    buildQuestions(items, type, canSpeak).then((q) => !off && setQs(q));
    return () => { off = true; };
  }, [items, type, canSpeak]);

  if (!qs) return <div className="card p-8 text-center text-slate-500">Đang chuẩn bị bài tập...</div>;
  if (!qs.length) return <div className="card p-8 text-center text-slate-500">Chưa đủ từ cho dạng bài này.</div>;

  const q = qs[i];
  // A word counts as correct only if every question about it was answered correctly.
  const record = (r: Results) => {
    setAnswered(true);
    setResults((prev) => {
      const nextR = { ...prev };
      for (const [id, ok] of Object.entries(r)) nextR[+id] = (prev[+id] ?? true) && ok;
      return nextR;
    });
  };
  const next = () => {
    if (i + 1 < qs.length) { setI(i + 1); setAnswered(false); }
    else onFinish(results);
  };

  return (
    <div className="max-w-xl mx-auto">
      <Bar i={i} n={qs.length} />
      {q.type === "match" ? (
        <MatchQ key={i} q={q} onAnswer={record} />
      ) : q.type === "speak" ? (
        <SpeakQ key={i} item={q.item} onAnswer={(ok) => record({ [q.item.id]: ok })} />
      ) : "options" in q ? (
        <ChoiceQ key={i} q={q} onAnswer={(ok) => record({ [q.item.id]: ok })} />
      ) : (
        <TypeQ key={i} q={q} onAnswer={(ok) => record({ [q.item.id]: ok })} />
      )}
      {answered && <NextBtn onClick={next} last={i + 1 === qs.length} />}
    </div>
  );
}

function WordReveal({ it }: { it: PWord }) {
  return (
    <span>
      <b>{it.w}</b> = {it.vi}
      <button className="ml-2" onClick={() => speak(it.w)} aria-label="Nghe">🔊</button>
    </span>
  );
}

/* ---------- multiple choice: meaning, word, listening, fill in the sentence ---------- */
type ChoiceQuestion = Extract<Q, { type: "mean" | "word" | "listen" }> | Extract<Q, { type: "cloze" }>;
function ChoiceQ({ q, onAnswer }: { q: ChoiceQuestion; onAnswer: (ok: boolean) => void }) {
  const [pick, setPick] = useState<string | null>(null);
  const answer = q.type === "mean" ? q.item.vi : q.item.w;
  useEffect(() => { if (q.type === "listen") speak(q.item.w); }, [q]);
  const title = { mean: "Chọn nghĩa đúng của từ", word: "Chọn từ tiếng Anh đúng", listen: "Nghe và chọn từ bạn nghe được", cloze: "Chọn từ thích hợp điền vào chỗ trống" }[q.type];
  return (
    <div className="card p-6">
      <p className="text-sm text-slate-500 mb-3 text-center">{title}</p>
      {q.type === "mean" && (
        <div className="text-center mb-5">
          <span className="text-3xl font-bold">{q.item.w}</span>
          <button className="ml-2 text-xl" onClick={() => speak(q.item.w)} aria-label="Nghe">🔊</button>
        </div>
      )}
      {q.type === "word" && <p className="text-2xl font-bold text-center mb-5">{q.item.vi}</p>}
      {q.type === "listen" && (
        <div className="flex justify-center gap-3 mb-5">
          <button className="btn-primary text-lg px-6" onClick={() => speak(q.item.w)}>🔊 Nghe</button>
          <button className="btn-ghost" onClick={() => speakTTS(q.item.w, { rate: 0.6 })}>🐢 Chậm</button>
        </div>
      )}
      {q.type === "cloze" && (
        <p className="text-lg mb-5 leading-relaxed">
          {q.before}
          <span className={`inline-block min-w-20 border-b-2 text-center font-semibold ${pick === null ? "border-slate-400" : "border-emerald-500 text-emerald-700"}`}>
            {pick === null ? "\u00a0" : q.blank}
          </span>
          {q.after}
        </p>
      )}
      <div className="grid gap-2">
        {q.options.map((o) => {
          const correct = o === answer;
          const cls = pick === null ? "btn-ghost" : correct ? "btn bg-emerald-100 text-emerald-800 border border-emerald-300" : pick === o ? "btn bg-rose-100 text-rose-800 border border-rose-300" : "btn-ghost opacity-60";
          return (
            <button key={o} className={`${cls} justify-start text-left`} onClick={() => {
              if (pick !== null) return;
              setPick(o);
              onAnswer(correct);
              if (q.type !== "listen") speak(q.item.w);
            }}>{o}</button>
          );
        })}
      </div>
      {pick !== null && <Feedback ok={pick === answer}><WordReveal it={q.item} /></Feedback>}
    </div>
  );
}

/* ---------- typing: dictation and writing from the Vietnamese meaning ---------- */
function TypeQ({ q, onAnswer }: { q: Extract<Q, { type: "dictation" | "write" }>; onAnswer: (ok: boolean) => void }) {
  const it = q.item;
  const [text, setText] = useState("");
  const [result, setResult] = useState<boolean | null>(null);
  const [hint, setHint] = useState(1);
  useEffect(() => { if (q.type === "dictation") speak(it.w); }, [q, it.w]);
  const mask = useMemo(() => it.w.split("").map((c, k) => (k < hint || c === " " || c === "-" ? c : "_")).join(" "), [it.w, hint]);
  const check = () => {
    const ok = isRight(text, it);
    setResult(ok);
    onAnswer(ok);
    speak(it.w);
  };
  return (
    <div className="card p-6">
      {q.type === "dictation" ? (
        <>
          <p className="text-sm text-slate-500 mb-3 text-center">Nghe và gõ lại từ tiếng Anh</p>
          <div className="flex justify-center gap-3 mb-5">
            <button className="btn-primary text-lg px-6" onClick={() => speak(it.w)}>🔊 Nghe</button>
            <button className="btn-ghost" onClick={() => speakTTS(it.w, { rate: 0.6 })}>🐢 Chậm</button>
          </div>
        </>
      ) : (
        <>
          <p className="text-sm text-slate-500 mb-1 text-center">Viết từ tiếng Anh có nghĩa là</p>
          <p className="text-2xl font-bold text-center mb-2">{it.vi}</p>
          <p className="font-mono text-lg tracking-widest text-center text-slate-500 mb-4">{mask}</p>
        </>
      )}
      <form onSubmit={(e) => { e.preventDefault(); if (result === null && text.trim()) check(); }}>
        <input className="input text-center text-lg" value={text} disabled={result !== null} onChange={(e) => setText(e.target.value)}
          placeholder="Gõ từ tiếng Anh..." autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} autoFocus />
        {result === null && (
          <div className="flex gap-2 mt-3">
            {q.type === "write" && hint < it.w.length - 1 && <button type="button" className="btn-ghost" onClick={() => setHint(hint + 1)}>Gợi ý thêm chữ</button>}
            <button className="btn-primary flex-1" disabled={!text.trim()}>Kiểm tra</button>
          </div>
        )}
      </form>
      {result !== null && <Feedback ok={result}>{!result && <>Bạn gõ: <s>{text}</s>. </>}Đáp án: <WordReveal it={it} /></Feedback>}
    </div>
  );
}

/* ---------- speaking: say the word ---------- */
function SpeakQ({ item, onAnswer }: { item: Item; onAnswer: (ok: boolean) => void }) {
  const rec = useRecognition();
  const [heard, setHeard] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const [skipped, setSkipped] = useState(false);
  async function record() {
    const alts = await rec.listen();
    if (!alts.length) return;
    const target = forms(item).map(normalize);
    const hit = alts.find((a) => target.some((t) => ` ${normalize(a)} `.includes(` ${t} `)));
    setHeard(hit ?? alts[0]);
    setOk(!!hit);
    onAnswer(!!hit);
  }
  const selfCheck = !rec.supported || rec.serviceDown;
  return (
    <div className="card p-6 text-center">
      <p className="text-sm text-slate-500 mb-3">Đọc to từ này bằng tiếng Anh</p>
      <p className="text-3xl font-bold">{item.w}</p>
      <p className="text-slate-500 mb-3">{item.vi}</p>
      <button className="btn-ghost mb-5" onClick={() => speak(item.w)}>🔊 Nghe mẫu</button>
      {selfCheck ? (
        <SelfCheck text={item.w} note={rec.error || (rec.unsupportedBrowser
          ? `Trình duyệt ${rec.unsupportedBrowser} không có dịch vụ nhận giọng nói, nên máy chưa tự chấm được. Hãy dùng Google Chrome hoặc Microsoft Edge để được chấm tự động.`
          : "Trình duyệt này chưa hỗ trợ nhận giọng nói. Hãy dùng Google Chrome hoặc Microsoft Edge để được chấm tự động.")}
          onAnswer={onAnswer} />
      ) : (
        <>
          {!ok && (
            <div>
              <button onClick={rec.listening ? rec.stop : record}
                className={`w-20 h-20 rounded-full text-3xl text-white shadow-lg transition ${rec.listening ? "bg-rose-500 animate-pulse" : "bg-indigo-600 hover:bg-indigo-700"}`}
                aria-label={rec.listening ? "Dừng ghi âm" : "Bấm để nói"}>🎤</button>
              <p className="text-sm text-slate-500 mt-2">{rec.listening ? "Đang nghe... nói xong bấm lại để dừng" : heard === null ? "Bấm micro rồi đọc từ" : "Bấm micro để thử lại"}</p>
              {rec.error && <p className="text-sm text-rose-600 mt-2 text-left">{rec.error}</p>}
              {heard === null && !skipped && (
                <button className="text-sm text-slate-500 underline mt-4" onClick={() => { setSkipped(true); onAnswer(false); }}>Không dùng được micro? Bỏ qua câu này</button>
              )}
            </div>
          )}
          {heard !== null && (
            <div className="text-left">
              <Feedback ok={ok}>Máy nghe được: <b>&quot;{heard}&quot;</b>{!ok && <span className="block">Nghe mẫu rồi thử lại, hoặc bấm Tiếp tục.</span>}</Feedback>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// When the browser cannot recognise speech: record yourself, listen back, compare with the model and grade yourself.
export function SelfCheck({ text, note, onAnswer }: { text: string; note: string; onAnswer: (ok: boolean) => void }) {
  const r = useRecorder();
  const [graded, setGraded] = useState<boolean | null>(null);
  return (
    <div>
      <p className="text-xs text-amber-800 bg-amber-50 rounded-lg p-2 mb-4 text-left">{note} Tạm thời bạn có thể ghi âm giọng mình, nghe lại và tự so với giọng mẫu.</p>
      <button onClick={r.recording ? r.stop : r.start}
        className={`w-20 h-20 rounded-full text-3xl text-white shadow-lg transition ${r.recording ? "bg-rose-500 animate-pulse" : "bg-indigo-600 hover:bg-indigo-700"}`}
        aria-label={r.recording ? "Dừng ghi âm" : "Ghi âm"}>{r.recording ? "⏹" : "🎙"}</button>
      <p className="text-sm text-slate-500 mt-2">{r.recording ? "Đang ghi âm... bấm để dừng" : r.url ? "Bấm để ghi âm lại" : "Bấm để ghi âm giọng bạn"}</p>
      {r.error && <p className="text-sm text-rose-600 mt-2 text-left">{r.error}</p>}
      {r.url && !r.recording && (
        <div className="mt-4 space-y-3">
          <div className="flex justify-center gap-2">
            <button className="btn-ghost" onClick={() => new Audio(r.url!).play()}>▶ Nghe giọng bạn</button>
            <button className="btn-ghost" onClick={() => speak(text)}>🔊 Nghe mẫu</button>
          </div>
          {graded === null ? (
            <div className="flex gap-2">
              <button className="btn-ghost flex-1" onClick={() => { setGraded(false); onAnswer(false); }}>Chưa giống</button>
              <button className="btn-primary flex-1" onClick={() => { setGraded(true); onAnswer(true); }}>Mình đọc giống rồi</button>
            </div>
          ) : (
            <p className="text-sm text-slate-500">Đã ghi nhận. Bạn có thể ghi âm lại để luyện thêm.</p>
          )}
        </div>
      )}
      {!r.url && graded === null && (
        <button className="text-sm text-slate-500 underline mt-4 block mx-auto" onClick={() => { setGraded(false); onAnswer(false); }}>Bỏ qua câu này</button>
      )}
    </div>
  );
}

/* ---------- matching game ---------- */
function MatchQ({ q, onAnswer }: { q: Extract<Q, { type: "match" }>; onAnswer: (r: Results) => void }) {
  const right = useMemo(() => randomSample(q.items, q.items.length), [q]);
  const [sel, setSel] = useState<number | null>(null);
  const [done, setDone] = useState<number[]>([]);
  const [miss, setMiss] = useState<number[]>([]);
  const [flash, setFlash] = useState<number | null>(null);
  useResetOn(q, () => { setSel(null); setDone([]); setMiss([]); });
  const tapRight = (id: number) => {
    if (sel === null || done.includes(id)) return;
    if (id === sel) {
      const d = [...done, id];
      setDone(d);
      setSel(null);
      speak(q.items.find((x) => x.id === id)!.w);
      if (d.length === q.items.length) onAnswer(Object.fromEntries(q.items.map((x) => [x.id, !miss.includes(x.id)])));
    } else {
      setMiss(miss.includes(sel) ? miss : [...miss, sel]);
      setFlash(id);
      setTimeout(() => setFlash(null), 400);
    }
  };
  const base = "btn w-full justify-center !py-3 text-sm border transition";
  return (
    <div className="card p-6">
      <p className="text-sm text-slate-500 mb-4 text-center">Bấm một từ tiếng Anh, rồi bấm nghĩa tiếng Việt tương ứng</p>
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-2">
          {q.items.map((x) => (
            <button key={x.id} disabled={done.includes(x.id)} onClick={() => setSel(x.id)}
              className={`${base} ${done.includes(x.id) ? "bg-emerald-50 border-emerald-200 text-emerald-700 opacity-60" : sel === x.id ? "bg-indigo-600 border-indigo-600 text-white" : "bg-white border-slate-300"}`}>
              {x.w}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {right.map((x) => (
            <button key={x.id} disabled={done.includes(x.id)} onClick={() => tapRight(x.id)}
              className={`${base} ${done.includes(x.id) ? "bg-emerald-50 border-emerald-200 text-emerald-700 opacity-60" : flash === x.id ? "bg-rose-100 border-rose-300" : "bg-white border-slate-300"}`}>
              {x.vi}
            </button>
          ))}
        </div>
      </div>
      {done.length === q.items.length && (
        <Feedback ok={miss.length === 0}>{miss.length ? `Ghép xong, nhầm ${miss.length} từ.` : "Ghép đúng tất cả!"}</Feedback>
      )}
    </div>
  );
}
