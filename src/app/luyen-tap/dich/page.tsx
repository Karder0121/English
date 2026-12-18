"use client";
import { useState } from "react";
import { api, useApi } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { LEVEL_DESC } from "@/lib/labels";
import { speakTTS } from "@/lib/speech";
import { diffWords, normalize, similarity } from "@/lib/textmatch";
import LoginPrompt from "@/components/LoginPrompt";
import { Bar } from "@/components/convo/Exercises";
import sentences from "@/data/sentences.json";

type Item = { key: string; en: string; vi: string; alt?: string[]; options?: string[]; isNew: boolean };
type Kind = "sentence" | "word";
type Dir = "ev" | "ve";
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const CATS = sentences.cats as { id: string; title: string }[];

export default function Page() {
  const { data: session, isPending } = useSession();
  const [kind, setKind] = useState<Kind>("sentence");
  const [dir, setDir] = useState<Dir>("ve");
  const [cat, setCat] = useState("");
  const [level, setLevel] = useState("A1");
  const [round, setRound] = useState<Item[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const counts = useApi<{ learned: number; due: number }>(session ? `/api/dich?count=1&kind=${kind}&dir=${dir}` : null);

  if (isPending) return null;
  if (!session) return <LoginPrompt what="luyện dịch và ôn lại câu đã học" />;

  async function start() {
    setLoading(true);
    setError("");
    try {
      const p = new URLSearchParams({ kind, dir });
      if (kind === "sentence" && cat) p.set("c", cat);
      if (kind === "word") p.set("level", level);
      const r = await api<{ items: Item[] }>(`/api/dich?${p}`);
      if (!r.items.length) setError("Không còn mục mới trong lựa chọn này. Bạn chọn chủ đề hoặc trình độ khác nhé.");
      else setRound(r.items);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  if (round) return <Run items={round} kind={kind} dir={dir} onDone={() => { setRound(null); counts.reload(); }} />;

  const chip = (on: boolean) => `rounded-xl px-3 py-2 text-sm font-semibold border ${on ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-300 text-slate-700"}`;
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-1">Luyện dịch</h1>
      <p className="text-slate-500 text-sm mb-5">
        Dịch từ hoặc câu giữa tiếng Anh và tiếng Việt. Mỗi lượt 10 mục, mục nào đến hạn ôn sẽ được đưa ra trước,
        mục làm sai sẽ quay lại sớm, mục làm đúng sẽ giãn dần như khi ôn từ vựng.
      </p>
      <div className="card p-5 space-y-4">
        <div>
          <p className="text-sm font-semibold mb-2">Luyện gì</p>
          <div className="flex gap-2">
            <button className={chip(kind === "sentence")} onClick={() => setKind("sentence")}>💬 Câu</button>
            <button className={chip(kind === "word")} onClick={() => setKind("word")}>🔤 Từ</button>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold mb-2">Chiều dịch</p>
          <div className="flex gap-2 flex-wrap">
            <button className={chip(dir === "ve")} onClick={() => setDir("ve")}>🇻🇳 Việt → Anh (gõ câu tiếng Anh)</button>
            <button className={chip(dir === "ev")} onClick={() => setDir("ev")}>🇬🇧 Anh → Việt (chọn nghĩa đúng)</button>
          </div>
        </div>
        {kind === "sentence" ? (
          <div>
            <p className="text-sm font-semibold mb-2">Chủ đề câu mới</p>
            <select className="input" value={cat} onChange={(e) => setCat(e.target.value)}>
              <option value="">Tất cả chủ đề</option>
              {CATS.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </div>
        ) : (
          <div>
            <p className="text-sm font-semibold mb-2">Trình độ từ mới</p>
            <div className="flex gap-2 flex-wrap">
              {LEVELS.map((l) => <button key={l} className={chip(level === l)} onClick={() => setLevel(l)}>{l} <span className="font-normal opacity-75 hidden sm:inline">{LEVEL_DESC[l]}</span></button>)}
            </div>
          </div>
        )}
        {counts.data && (
          <p className="text-sm text-slate-600">
            Đã luyện <b>{counts.data.learned}</b> {kind === "sentence" ? "câu" : "từ"} theo chiều này
            {counts.data.due > 0 && <>, <b className="text-amber-700">{counts.data.due}</b> mục đến hạn ôn</>}.
          </p>
        )}
        {error && <p className="text-sm text-rose-600">{error}</p>}
        <button className="btn-primary w-full" disabled={loading} onClick={start}>{loading ? "Đang chuẩn bị..." : "Bắt đầu"}</button>
      </div>
      <p className="text-xs text-slate-400 mt-6">Câu song ngữ lấy từ Tatoeba (CC BY 2.0 FR), bản dịch do cộng đồng thực hiện.</p>
    </div>
  );
}

function grade(input: string, it: Item, kind: Kind): number {
  if (kind === "word") {
    const a = normalize(input);
    return [it.en, ...(it.alt ?? [])].some((x) => normalize(x) === a) ? 2 : 0;
  }
  const s = similarity(input, it.en);
  return s >= 0.85 ? 2 : s >= 0.6 ? 1 : 0;
}

function Run({ items, kind, dir, onDone }: { items: Item[]; kind: Kind; dir: Dir; onDone: () => void }) {
  const [i, setI] = useState(0);
  const [input, setInput] = useState("");
  const [picked, setPicked] = useState<number | null>(null);
  const [g, setG] = useState<number | null>(null);
  const [results, setResults] = useState<{ key: string; grade: number }[]>([]);
  const [xp, setXp] = useState<number | null>(null);
  const it = items[i];

  function answer(grade: number) {
    setG(grade);
    if (dir === "ve" || grade >= 2) speakTTS(it.en);
  }
  function next(finalGrade = g ?? 0) {
    const all = [...results, { key: it.key, grade: finalGrade }];
    setResults(all);
    setInput(""); setPicked(null); setG(null);
    if (i + 1 < items.length) setI(i + 1);
    else api<{ xp: number }>("/api/dich", { results: all }).then((r) => setXp(r.xp)).catch(() => setXp(0)).finally(() => setI(items.length));
  }

  if (i >= items.length) {
    const ok = results.filter((r) => r.grade >= 2).length;
    return (
      <div className="card p-8 text-center max-w-lg mx-auto">
        <div className="text-5xl mb-2">{ok >= 8 ? "🎉" : ok >= 5 ? "👍" : "💪"}</div>
        <p className="text-3xl font-bold text-indigo-600">{ok}/{items.length} đúng</p>
        {xp !== null && xp > 0 && <p className="text-amber-700 mt-1">+{xp} XP</p>}
        <p className="text-slate-600 mt-2 text-sm">Những mục sai sẽ xuất hiện lại ở lượt sau để bạn ôn.</p>
        <button className="btn-primary mt-5" onClick={onDone}>Xong</button>
      </div>
    );
  }

  const prompt = dir === "ev" ? it.en : it.vi;
  return (
    <div className="max-w-2xl mx-auto">
      <Bar i={i} n={items.length} />
      <div className="card p-6">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs text-slate-500">{dir === "ev" ? "Chọn nghĩa tiếng Việt đúng" : `Dịch sang tiếng Anh`}</span>
          {!it.isNew && <span className="chip bg-amber-100 text-amber-700">Ôn tập</span>}
        </div>
        <div className="flex items-start gap-2 mb-5">
          {dir === "ev" && <button className="text-xl" onClick={() => speakTTS(it.en)} aria-label="Nghe">🔊</button>}
          <p className={`${kind === "word" ? "text-3xl" : "text-xl"} font-semibold`}>{prompt}</p>
        </div>

        {dir === "ev" ? (
          <div className="grid gap-2">
            {it.options!.map((o, k) => {
              const right = o === it.vi;
              const cls = g === null ? "border-slate-300 hover:bg-slate-50" : right ? "bg-emerald-50 border-emerald-400" : picked === k ? "bg-rose-50 border-rose-400" : "border-slate-200 text-slate-400";
              return (
                <button key={k} disabled={g !== null} onClick={() => { setPicked(k); answer(right ? 2 : 0); }}
                  className={`text-left rounded-xl border px-3 py-2.5 ${cls}`}>{o}</button>
              );
            })}
          </div>
        ) : (
          <>
            {kind === "sentence" ? (
              <textarea className="input min-h-24" value={input} disabled={g !== null} onChange={(e) => setInput(e.target.value)}
                placeholder="Gõ câu tiếng Anh..." autoCapitalize="off" spellCheck={false}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && input.trim() && g === null) { e.preventDefault(); answer(grade(input, it, kind)); } }} />
            ) : (
              <input className="input text-lg" value={input} disabled={g !== null} onChange={(e) => setInput(e.target.value)}
                placeholder="Gõ từ tiếng Anh..." autoCapitalize="off" spellCheck={false}
                onKeyDown={(e) => { if (e.key === "Enter" && input.trim() && g === null) answer(grade(input, it, kind)); }} />
            )}
            {g === null && (
              <div className="flex gap-2 mt-3">
                <button className="btn-ghost" onClick={() => answer(0)}>Không biết</button>
                <button className="btn-primary flex-1" disabled={!input.trim()} onClick={() => answer(grade(input, it, kind))}>Kiểm tra</button>
              </div>
            )}
          </>
        )}

        {g !== null && (
          <div className={`mt-4 rounded-xl p-3 ${g >= 2 ? "bg-emerald-50" : g === 1 ? "bg-amber-50" : "bg-rose-50"}`}>
            <p className="font-semibold">{g >= 2 ? "✅ Chính xác!" : g === 1 ? "🟡 Gần đúng" : "❌ Chưa đúng"}</p>
            <div className="flex items-start gap-2 mt-1">
              <button onClick={() => speakTTS(it.en)} aria-label="Nghe">🔊</button>
              <p>
                {dir === "ve" && kind === "sentence" && input.trim()
                  ? diffWords(input, it.en).map((w, k) => <span key={k} className={w.ok ? "" : "text-rose-600 font-semibold"}>{w.w} </span>)
                  : <b>{it.en}</b>}
              </p>
            </div>
            <p className="text-sm text-slate-600 mt-1">{it.vi}</p>
            {dir === "ve" && kind === "sentence" && g < 2 && input.trim() && (
              <p className="text-xs text-slate-500 mt-2">Chữ đỏ là từ trong câu mẫu mà bài của bạn chưa có. Một câu có thể có nhiều cách dịch đúng: nếu bạn chắc câu của mình đúng nghĩa, bấm &quot;Câu của tôi đúng&quot;.</p>
            )}
          </div>
        )}
        {g !== null && (
          <div className="flex gap-2 mt-4">
            {dir === "ve" && kind === "sentence" && g < 2 && input.trim() && <button className="btn-ghost" onClick={() => next(2)}>Câu của tôi đúng</button>}
            <button className="btn-primary flex-1" onClick={() => next()}>{i === items.length - 1 ? "Xem kết quả" : "Tiếp →"}</button>
          </div>
        )}
      </div>
    </div>
  );
}
