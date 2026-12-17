"use client";
import { useEffect, useState } from "react";
import { useApi } from "@/lib/api";
import { LEVEL_COLOR, LEVEL_DESC, MAIN_TOPICS, TOPIC_VI } from "@/lib/labels";
import WordDetail, { SpeakButton, WordData } from "@/components/WordDetail";

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

export default function Vocab() {
  const [level, setLevel] = useState("A1");
  const [topic, setTopic] = useState("");
  const [q, setQ] = useState("");
  const [debQ, setDebQ] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<WordData | null>(null);
  useEffect(() => {
    const t = setTimeout(() => { setDebQ(q); setPage(1); }, 300);
    return () => clearTimeout(t);
  }, [q]);
  const params = new URLSearchParams({ page: String(page) });
  if (!debQ) params.set("level", level);
  if (topic) params.set("topic", topic);
  if (debQ) params.set("q", debQ);
  const { data, loading } = useApi<{ total: number; size: number; items: WordData[] }>(`/api/words?${params}`);
  const pages = data ? Math.ceil(data.total / data.size) : 1;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Kho từ vựng</h1>
      <p className="text-slate-500 text-sm mb-4">
        8.648 từ xếp theo trình độ CEFR, theo danh sách CEFR-J (Tono Lab, ĐH Ngoại ngữ Tokyo) và Octanove C1–C2.
      </p>
      <input className="input mb-3" placeholder="Tìm từ tiếng Anh hoặc nghĩa tiếng Việt..." value={q} onChange={(e) => setQ(e.target.value)} />
      {!debQ && (
        <div className="flex gap-2 overflow-x-auto pb-2 mb-2">
          {LEVELS.map((l) => (
            <button
              key={l}
              onClick={() => { setLevel(l); setPage(1); }}
              className={`shrink-0 rounded-xl px-3 py-1.5 text-sm font-semibold border ${level === l ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-300 text-slate-700"}`}
            >
              {l} <span className="font-normal opacity-75">{LEVEL_DESC[l]}</span>
            </button>
          ))}
        </div>
      )}
      <select className="input mb-4 md:w-72" value={topic} onChange={(e) => { setTopic(e.target.value); setPage(1); }}>
        <option value="">Tất cả chủ đề</option>
        {MAIN_TOPICS.map((t) => <option key={t} value={t}>{TOPIC_VI[t]}</option>)}
      </select>
      <p className="text-sm text-slate-500 mb-2">{loading ? "Đang tải..." : `${data?.total ?? 0} từ`}</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {data?.items.map((w) => (
          <div key={w.id} onClick={() => setOpen(w)} className="card px-4 py-3 flex items-center gap-3 cursor-pointer hover:border-indigo-300">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold truncate">{w.w}</span>
                <span className={`chip ${LEVEL_COLOR[w.level]}`}>{w.level}</span>
              </div>
              <div className="text-sm text-slate-500 truncate">{w.vi ?? "Nhấn để xem định nghĩa"}</div>
            </div>
            <SpeakButton text={w.w} className="!w-8 !h-8 !text-base" />
          </div>
        ))}
      </div>
      {pages > 1 && (
        <div className="flex items-center justify-center gap-3 mt-6">
          <button className="btn-ghost" disabled={page <= 1} onClick={() => setPage(page - 1)}>← Trước</button>
          <span className="text-sm text-slate-500">Trang {page}/{pages}</span>
          <button className="btn-ghost" disabled={page >= pages} onClick={() => setPage(page + 1)}>Sau →</button>
        </div>
      )}
      {open && (
        <div className="fixed inset-0 z-40 bg-black/40 flex items-end md:items-center justify-center" onClick={() => setOpen(null)}>
          <div className="bg-white w-full md:max-w-lg rounded-t-2xl md:rounded-2xl p-6 max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <WordDetail word={open} />
            <button className="btn-ghost w-full mt-6" onClick={() => setOpen(null)}>Đóng</button>
          </div>
        </div>
      )}
    </div>
  );
}
