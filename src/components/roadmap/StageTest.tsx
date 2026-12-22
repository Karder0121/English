"use client";
import { useState } from "react";
import Link from "next/link";
import { PASS, getStage, stageOpen } from "@/data/roadmap";
import { api, useApi } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { speakTTS } from "@/lib/speech";
import { similarity } from "@/lib/textmatch";
import { buildTest, type Question } from "@/lib/stage-test";
import LoginPrompt from "@/components/LoginPrompt";
import type { RoadmapData } from "./RoadmapView";

const LABEL: Record<Question["kind"], string> = { type: "Viết câu tiếng Anh", order: "Xếp thành câu", listen: "Nghe và chọn nghĩa", reply: "Chọn câu đáp" };
const CLOSE = 0.85; // cho phép sai một từ nhỏ trong câu dài

export default function StageTest({ stage }: { stage: number }) {
  const { data: session, isPending } = useSession();
  const { data, error } = useApi<RoadmapData>(session ? "/api/lo-trinh" : null);
  const [qs, setQs] = useState<Question[] | null>(null);
  const [answers, setAnswers] = useState<{ ok: boolean }[]>([]);
  const [saved, setSaved] = useState<{ xp?: number; failed?: boolean } | null>(null);
  const s = getStage(stage)!;

  if (isPending || (session && !data && !error)) return <p className="text-center text-slate-500 py-20">Đang tải...</p>;
  if (error) return <p className="text-center text-slate-600 py-20">Chưa tải được bài kiểm tra. Bạn thử tải lại trang nhé.</p>;
  if (!session) return <LoginPrompt what="làm bài kiểm tra chặng" />;
  if (!stageOpen(data!.progress, stage)) {
    return <div className="card p-8 text-center max-w-md mx-auto mt-10"><p className="mb-5">Chặng {stage} chưa mở. Bạn cần đạt bài kiểm tra chặng {stage - 1} trước.</p><Link className="btn-primary" href="/giao-tiep/lo-trinh">Về lộ trình</Link></div>;
  }
  const start = () => { setQs(buildTest(stage)); setAnswers([]); setSaved(null); };

  async function answer(ok: boolean) {
    const all = [...answers, { ok }];
    setAnswers(all);
    if (all.length < qs!.length) return;
    const score = Math.round((all.filter((a) => a.ok).length / qs!.length) * 100);
    try {
      const r = await api<{ xp: number }>("/api/lo-trinh", { activity: `test-${stage}`, score, results: qs!.flatMap((q, i) => (q.id ? [{ id: q.id, ok: all[i].ok }] : [])) });
      setSaved({ xp: r.xp });
    } catch { setSaved({ failed: true }); }
  }

  const head = (
    <>
      <Link href="/giao-tiep/lo-trinh" className="text-sm text-slate-500">← Lộ trình</Link>
      <h1 className="text-xl font-bold mt-1 mb-4">Kiểm tra chặng {stage}: {s.title}</h1>
    </>
  );
  if (!qs) {
    return (
      <div className="max-w-2xl mx-auto">{head}
        <div className="card p-6">
          <p className="mb-2">Bài có 10 câu: nghe, viết câu, xếp câu và chọn câu đáp. Đúng từ {PASS / 10} câu là đạt.</p>
          <p className="text-slate-600 mb-5">Chưa đạt thì chỉ cần ôn các câu sai rồi thi lại. Mỗi lần thi, câu hỏi được bốc lại.</p>
          <button className="btn-primary w-full" onClick={start}>Bắt đầu</button>
        </div>
      </div>
    );
  }
  const i = answers.length;
  if (i < qs.length) {
    return (
      <div className="max-w-2xl mx-auto">{head}
        <div className="flex gap-1 mb-4" aria-label={`Câu ${i + 1} trên ${qs.length}`}>
          {qs.map((_, k) => <span key={k} className={`flex-1 h-1.5 rounded-full ${k < i ? (answers[k].ok ? "bg-emerald-500" : "bg-rose-400") : k === i ? "bg-indigo-600" : "bg-slate-200"}`} />)}
        </div>
        <One key={i} q={qs[i]} last={i + 1 === qs.length} onNext={answer} />
      </div>
    );
  }
  const good = answers.filter((a) => a.ok).length;
  const ok = good * 10 >= PASS;
  const wrong = qs.filter((_, k) => !answers[k].ok);
  return (
    <div className="max-w-2xl mx-auto">{head}
      <div className="card p-6 text-center">
        <p className="text-5xl font-bold">{good}/10</p>
        <p className="font-semibold text-lg mt-2">{ok ? (stage < 6 ? `Đạt, chặng ${stage + 1} đã mở` : "Đạt, bạn đã xong cả lộ trình 🎉") : `Chưa đạt, cần ${PASS / 10} câu`}</p>
        {saved?.xp && <p className="text-slate-500 text-sm">+{saved.xp} XP</p>}
        {saved?.failed && <p className="text-rose-700 bg-rose-50 rounded-xl p-3 mt-3 text-sm">Chưa lưu được kết quả, có thể do mạng. Bạn kiểm tra mạng rồi thi lại nhé.</p>}
        {wrong.length > 0 && (
          <div className="text-left mt-5"><h2 className="font-semibold mb-1">Câu cần ôn</h2>
            <ul className="divide-y divide-slate-100">{wrong.map((q, k) => <li key={k} className="py-2"><button aria-label="Nghe" onClick={() => speakTTS(q.en)}>🔊</button> <b>{q.en}</b> <span className="text-sm text-slate-500">{q.vi}</span></li>)}</ul>
          </div>
        )}
        <div className="flex flex-col gap-2 mt-6">
          {ok && !saved?.failed ? <Link className="btn-primary" href={stage < 6 ? `/giao-tiep/lo-trinh/${stage * 5 + 1}` : "/giao-tiep/lo-trinh"}>{stage < 6 ? `Sang ngày ${stage * 5 + 1}` : "Về lộ trình"}</Link> : <button className="btn-primary" onClick={start}>Thi lại</button>}
          <Link className="btn-ghost" href="/giao-tiep/lo-trinh">Về lộ trình</Link>
        </div>
      </div>
    </div>
  );
}

function One({ q, last, onNext }: { q: Question; last: boolean; onNext: (ok: boolean) => void }) {
  const [text, setText] = useState("");
  const [built, setBuilt] = useState<number[]>([]);
  const [pick, setPick] = useState<number | null>(null);
  const [ok, setOk] = useState<boolean | null>(null);
  const done = ok !== null;
  const settle = (r: boolean) => { setOk(r); if (q.kind !== "listen") speakTTS(q.en); };

  return (
    <div className="card p-5 sm:p-6">
      <p className="text-sm text-slate-500 mb-2">{LABEL[q.kind]}</p>
      {q.kind === "listen" ? (
        <div className="flex gap-2 mb-4"><button className="btn-primary" onClick={() => speakTTS(q.en)}>🔊 Nghe</button><button className="btn-ghost" onClick={() => speakTTS(q.en, { rate: 0.6 })}>🐢 Chậm</button></div>
      ) : q.kind === "reply" ? (
        <div className="mb-4"><p className="text-xl font-bold">{q.says} <button aria-label="Nghe" onClick={() => speakTTS(q.says, { voice: 1 })}>🔊</button></p><p className="text-slate-600 mt-1">{q.vi}</p></div>
      ) : <p className="text-xl font-bold mb-4">{q.vi}</p>}

      {"options" in q && (
        <div className="grid gap-2">
          {q.options.map((o, i) => (
            <button key={o} disabled={done} onClick={() => { setPick(i); settle(i === q.answer); }}
              className={`justify-start text-left disabled:opacity-100 ${!done ? "btn-ghost" : i === q.answer ? "btn bg-emerald-100 text-emerald-800 border border-emerald-300" : i === pick ? "btn bg-rose-100 text-rose-800 border border-rose-300" : "btn-ghost"}`}>{o}</button>
          ))}
        </div>
      )}
      {q.kind === "type" && (
        <form onSubmit={(e) => { e.preventDefault(); if (!done && text.trim()) settle(Math.max(...q.accept.map((a) => similarity(text, a))) >= CLOSE); }}>
          <label className="text-sm text-slate-600" htmlFor="answer">Bắt đầu bằng: <b>{q.start} ...</b></label>
          <input id="answer" className="input mt-1" value={text} disabled={done} onChange={(e) => setText(e.target.value)} autoCapitalize="off" autoComplete="off" autoCorrect="off" spellCheck={false} />
          {!done && <button className="btn-primary w-full mt-3" disabled={!text.trim()}>Kiểm tra</button>}
        </form>
      )}
      {q.kind === "order" && (
        <>
          <div className="min-h-14 border-b-2 border-slate-200 flex flex-wrap gap-2 pb-2 mb-3">
            {built.map((k) => <button key={k} disabled={done} onClick={() => setBuilt(built.filter((x) => x !== k))} className="rounded-lg bg-indigo-600 text-white px-3 py-1.5">{q.words[k]}</button>)}
          </div>
          <div className="flex flex-wrap gap-2 min-h-11">
            {q.words.map((w, k) => !built.includes(k) && <button key={k} onClick={() => setBuilt([...built, k])} className="rounded-lg border border-slate-300 bg-white px-3 py-1.5">{w}</button>)}
          </div>
          {!done && <button className="btn-primary w-full mt-4" disabled={built.length < q.words.length} onClick={() => settle(similarity(built.map((k) => q.words[k]).join(" "), q.en) === 1)}>Kiểm tra</button>}
        </>
      )}
      {done && (
        <>
          <p className={`rounded-xl p-3 mt-4 ${ok ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}><b>{ok ? "Đúng." : "Chưa đúng."}</b> {q.en}{q.kind === "listen" ? `: ${q.vi}` : ""}</p>
          <button className="btn-primary w-full mt-4" onClick={() => onNext(ok!)}>{last ? "Xem kết quả" : "Câu tiếp →"}</button>
        </>
      )}
    </div>
  );
}
