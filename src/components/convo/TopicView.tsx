"use client";
import { useState } from "react";
import Link from "next/link";
import type { Topic, Activity } from "@/data/conversation";
import { api, useApi } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { LEVEL_COLOR } from "@/lib/labels";
import Phrases from "./Phrases";
import Dialogue from "./Dialogue";
import { ListenChoice, Dictation, Reading, WordOrder, Translate, Speak } from "./Exercises";

type Row = { topicId: string; activity: string; best: number; attempts: number };

const EXERCISES: { id: Activity; icon: string; skill: string; title: string; desc: string }[] = [
  { id: "listen", icon: "🎧", skill: "Nghe", title: "Nghe và chọn nghĩa", desc: "Nghe câu tiếng Anh, chọn nghĩa tiếng Việt đúng" },
  { id: "dictation", icon: "✍️", skill: "Nghe", title: "Nghe chép chính tả", desc: "Nghe rồi gõ lại đúng câu tiếng Anh" },
  { id: "reading", icon: "📖", skill: "Đọc", title: "Đọc hiểu hội thoại", desc: "Đọc đoạn hội thoại và trả lời câu hỏi" },
  { id: "order", icon: "🧩", skill: "Viết", title: "Xếp câu", desc: "Sắp xếp các từ thành câu hoàn chỉnh" },
  { id: "translate", icon: "🔁", skill: "Viết", title: "Dịch Việt sang Anh", desc: "Tự viết câu tiếng Anh theo nghĩa cho sẵn" },
  { id: "speak", icon: "🎤", skill: "Nói", title: "Luyện phản xạ nói", desc: "Nghe tình huống, trả lời bằng giọng nói" },
];

export default function TopicView({ topic }: { topic: Topic }) {
  const { data: session } = useSession();
  const progress = useApi<{ rows: Row[] }>(session ? "/api/conversation" : null);
  const [tab, setTab] = useState<"phrases" | "dialogue" | "practice">("phrases");
  const [active, setActive] = useState<Activity | null>(null);
  const [result, setResult] = useState<{ score: number; xp?: number } | null>(null);
  const best = (a: string) => progress.data?.rows.find((r) => r.topicId === topic.id && r.activity === a)?.best;

  async function save(activity: Activity, score: number) {
    if (!session) return undefined;
    try {
      const r = await api<{ xp: number }>("/api/conversation", { topicId: topic.id, activity, score });
      progress.reload();
      return r.xp;
    } catch {
      return undefined;
    }
  }

  async function finish(score: number) {
    const xp = await save(active!, score);
    setResult({ score, xp });
  }

  if (active) {
    const ex = EXERCISES.find((e) => e.id === active)!;
    const close = () => { setActive(null); setResult(null); };
    return (
      <div className="max-w-xl mx-auto">
        <button className="text-sm text-slate-500 mb-3" onClick={close}>← {topic.title}</button>
        <h1 className="text-xl font-bold mb-4">{ex.icon} {ex.title}</h1>
        {result ? (
          <div className="card p-8 text-center">
            <div className="text-5xl mb-3">{result.score >= 80 ? "🎉" : result.score >= 50 ? "👍" : "💪"}</div>
            <p className="text-3xl font-bold mb-1">{result.score}%</p>
            <p className="text-slate-600 mb-6">
              {result.score >= 80 ? "Xuất sắc!" : result.score >= 50 ? "Khá tốt, luyện thêm chút nữa nhé." : "Cố lên, làm lại sẽ tốt hơn!"}
              {result.xp ? ` +${result.xp} XP` : ""}
            </p>
            {!session && <p className="text-sm text-slate-500 mb-4"><Link href="/signup" className="text-indigo-600 underline">Đăng ký</Link> để lưu điểm và nhận XP.</p>}
            <div className="flex flex-col gap-2">
              <button className="btn-primary" onClick={() => setResult(null)}>Làm lại</button>
              <button className="btn-ghost" onClick={close}>Chọn bài khác</button>
            </div>
          </div>
        ) : active === "listen" ? <ListenChoice topic={topic} onDone={finish} />
          : active === "dictation" ? <Dictation topic={topic} onDone={finish} />
          : active === "reading" ? <Reading topic={topic} onDone={finish} />
          : active === "order" ? <WordOrder topic={topic} onDone={finish} />
          : active === "translate" ? <Translate topic={topic} onDone={finish} />
          : <Speak topic={topic} onDone={finish} />}
      </div>
    );
  }

  return (
    <div>
      <Link href="/giao-tiep" className="text-sm text-slate-500">← Tất cả chủ đề</Link>
      <div className="flex items-center gap-3 mt-2 mb-1">
        <span className="text-4xl">{topic.icon}</span>
        <div>
          <h1 className="text-2xl font-bold">{topic.title}</h1>
          <span className={`chip ${LEVEL_COLOR[topic.level]}`}>{topic.level}</span>
        </div>
      </div>
      <p className="text-slate-500 text-sm mb-4">{topic.intro}</p>
      <div className="flex gap-1 bg-slate-200/60 p-1 rounded-xl mb-4 max-w-md">
        {([["phrases", "Mẫu câu"], ["dialogue", "Hội thoại"], ["practice", "Luyện tập"]] as const).map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} className={`flex-1 rounded-lg py-2 text-sm font-semibold ${tab === k ? "bg-white shadow text-indigo-700" : "text-slate-600"}`}>{l}</button>
        ))}
      </div>
      {tab === "phrases" && <Phrases topic={topic} onRead={() => save("phrases", 100)} />}
      {tab === "dialogue" && <Dialogue topic={topic} onRead={() => save("dialogue", 100)} />}
      {tab === "practice" && (
        <div className="grid sm:grid-cols-2 gap-3">
          {EXERCISES.map((e) => {
            const b = best(e.id);
            return (
              <button key={e.id} onClick={() => setActive(e.id)} className="card p-4 text-left hover:border-indigo-300 flex gap-3 items-start">
                <span className="text-3xl">{e.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{e.title}</span>
                    <span className="chip bg-slate-100 text-slate-600">{e.skill}</span>
                  </div>
                  <p className="text-sm text-slate-500">{e.desc}</p>
                  {b !== undefined && <p className={`text-xs mt-1 font-semibold ${b >= 80 ? "text-emerald-600" : "text-amber-600"}`}>Điểm cao nhất: {b}%</p>}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
