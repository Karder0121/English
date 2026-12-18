"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useApi } from "@/lib/api";
import { speakTTS } from "@/lib/speech";

type Row = { id: number; en: string; vi: string; c: string; n: number };
type Res = { cats: { id: string; title: string }[]; total: number; size: number; items: Row[] };
const LENS = [["", "Mọi độ dài"], ["vua", "8–11 từ"], ["dai", "12–16 từ"], ["rat-dai", "17 từ trở lên"]];

export default function Page() {
  const [c, setC] = useState("");
  const [len, setLen] = useState("");
  const [q, setQ] = useState("");
  const [debQ, setDebQ] = useState("");
  const [page, setPage] = useState(1);
  const [mode, setMode] = useState<"read" | "quiz">("read");
  const [shown, setShown] = useState<Record<number, boolean>>({});
  useEffect(() => {
    const t = setTimeout(() => { setDebQ(q); setPage(1); }, 300);
    return () => clearTimeout(t);
  }, [q]);
  const params = new URLSearchParams({ page: String(page) });
  if (c) params.set("c", c);
  if (len) params.set("len", len);
  if (debQ) params.set("q", debQ);
  const { data, loading } = useApi<Res>(`/api/sentences?${params}`);
  const pages = data ? Math.max(1, Math.ceil(data.total / data.size)) : 1;
  const chip = (on: boolean) => `shrink-0 rounded-xl px-3 py-1.5 text-sm font-semibold border ${on ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-300 text-slate-700"}`;

  return (
    <div>
      <Link href="/giao-tiep" className="text-sm text-slate-500">← Giao tiếp</Link>
      <h1 className="text-2xl font-bold mt-2 mb-1">Kho câu giao tiếp</h1>
      <p className="text-slate-500 text-sm mb-4">
        Hơn 5.000 câu dài, câu đầy đủ dùng trong đời sống, có bản dịch tiếng Việt do người thật dịch. Nghe, đọc theo, hoặc bật chế độ
        tự kiểm tra: nhìn câu tiếng Việt, tự nói câu tiếng Anh rồi bấm để xem đáp án.
      </p>
      <input className="input mb-3" placeholder="Tìm câu có chứa từ... (tiếng Anh hoặc tiếng Việt)" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="flex gap-2 overflow-x-auto pb-2 mb-2">
        <button className={chip(c === "")} onClick={() => { setC(""); setPage(1); }}>Tất cả</button>
        {data?.cats.map((x) => <button key={x.id} className={chip(c === x.id)} onClick={() => { setC(x.id); setPage(1); }}>{x.title}</button>)}
      </div>
      <div className="flex flex-wrap gap-2 items-center mb-4">
        <select className="input !w-auto !py-1.5" value={len} onChange={(e) => { setLen(e.target.value); setPage(1); }}>
          {LENS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        <div className="flex rounded-xl border border-slate-300 overflow-hidden text-sm">
          <button className={`px-3 py-1.5 ${mode === "read" ? "bg-indigo-600 text-white" : "bg-white"}`} onClick={() => setMode("read")}>📖 Đọc và nghe</button>
          <button className={`px-3 py-1.5 ${mode === "quiz" ? "bg-indigo-600 text-white" : "bg-white"}`} onClick={() => { setMode("quiz"); setShown({}); }}>🧠 Tự kiểm tra</button>
        </div>
        {data && <span className="text-sm text-slate-500 ml-auto">{data.total.toLocaleString("vi-VN")} câu</span>}
      </div>
      <div className={`space-y-2 ${loading ? "opacity-60" : ""}`}>
        {data?.items.map((r) => {
          const open = mode === "read" || shown[r.id];
          return (
            <div key={r.id} className="card p-4">
              {mode === "quiz" && <p className="text-slate-800 mb-2">🇻🇳 {r.vi}</p>}
              {open ? (
                <div className="flex gap-2 items-start">
                  <div className="flex gap-1 shrink-0">
                    <button className="text-lg" onClick={() => speakTTS(r.en)} aria-label="Nghe">🔊</button>
                    <button className="text-lg" onClick={() => speakTTS(r.en, { rate: 0.65 })} aria-label="Nghe chậm">🐢</button>
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{r.en}</p>
                    {mode === "read" && <p className="text-sm text-slate-600 mt-0.5">{r.vi}</p>}
                  </div>
                </div>
              ) : (
                <button className="btn-ghost !py-1 text-sm" onClick={() => { setShown({ ...shown, [r.id]: true }); speakTTS(r.en); }}>Xem câu tiếng Anh</button>
              )}
            </div>
          );
        })}
        {data && data.total === 0 && <p className="text-slate-500 text-sm">Không tìm thấy câu nào.</p>}
      </div>
      {pages > 1 && (
        <div className="flex justify-center items-center gap-3 mt-5">
          <button className="btn-ghost" disabled={page <= 1} onClick={() => { setPage(page - 1); window.scrollTo(0, 0); }}>←</button>
          <span className="text-sm text-slate-600">Trang {page}/{pages}</span>
          <button className="btn-ghost" disabled={page >= pages} onClick={() => { setPage(page + 1); window.scrollTo(0, 0); }}>→</button>
        </div>
      )}
      <p className="text-xs text-slate-400 mt-6">
        Câu và bản dịch lấy từ <a className="underline" href="https://tatoeba.org" target="_blank" rel="noreferrer">Tatoeba</a>, giấy phép CC BY 2.0 FR. Một số câu có thể có tên riêng như Tom, Mary.
      </p>
    </div>
  );
}
