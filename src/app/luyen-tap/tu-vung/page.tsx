"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { api, useApi } from "@/lib/api";
import { speak } from "@/lib/speech";
import LoginPrompt from "@/components/LoginPrompt";
import Practice, { TYPES, type Item, type QType, type Results } from "@/components/practice/Practice";

type Mode = "today" | "recent" | "weak";
type Counts = { total: number; today: number; weak: number };
const MODES: { id: Mode; icon: string; label: string; desc: string; count: (c: Counts) => number }[] = [
  { id: "today", icon: "☀️", label: "Từ học hôm nay", desc: "Củng cố ngay các từ mới vừa học", count: (c) => c.today },
  { id: "recent", icon: "🕘", label: "Từ mới học gần đây", desc: "30 từ bạn gặp gần nhất", count: (c) => c.total },
  { id: "weak", icon: "🎯", label: "Từ hay quên", desc: "Những từ bạn từng chọn Quên hoặc Khó", count: (c) => c.weak },
];

export default function Page() {
  return (
    <Suspense fallback={null}>
      <PracticePage />
    </Suspense>
  );
}

function PracticePage() {
  const { data: session, isPending } = useSession();
  const params = useSearchParams();
  const [mode, setMode] = useState<Mode>((["today", "recent", "weak"] as const).find((m) => m === params.get("mode")) ?? "recent");
  const [type, setType] = useState<QType | "mix">("mix");
  const [items, setItems] = useState<Item[] | null>(null);
  const [round, setRound] = useState(0);
  const [result, setResult] = useState<{ r: Results; items: Item[]; xp?: number } | null>(null);
  const [err, setErr] = useState("");
  const info = useApi<{ counts: Counts }>(session ? "/api/practice?mode=none" : null);

  if (isPending) return null;
  if (!session) return <LoginPrompt what="luyện tập từ vựng đã học" />;

  const start = async () => {
    setErr("");
    try {
      const d = await api<{ items: Item[] }>(`/api/practice?mode=${mode}`);
      if (!d.items.length) return setErr("Chưa có từ nào ở mục này. Hãy học vài thẻ ở phần Học từ trước nhé.");
      setResult(null);
      setItems(d.items);
      setRound((x) => x + 1);
    } catch (e) {
      setErr((e as Error).message);
    }
  };

  const finish = async (r: Results) => {
    const done = items!;
    setItems(null);
    setResult({ r, items: done });
    try {
      const res = await api<{ xp: number }>("/api/practice", { results: Object.entries(r).map(([id, ok]) => ({ id: +id, ok })) });
      setResult({ r, items: done, xp: res.xp });
      info.reload();
    } catch {
      /* result still shown even if saving fails */
    }
  };

  // ---- running a round ----
  if (items) {
    return (
      <div>
        <div className="max-w-xl mx-auto flex items-center mb-3">
          <button className="text-sm text-slate-500" onClick={() => setItems(null)}>← Thoát</button>
        </div>
        <Practice key={round} items={items} type={type} onFinish={finish} />
      </div>
    );
  }

  // ---- result ----
  if (result) {
    const ids = Object.keys(result.r).map(Number);
    const right = ids.filter((id) => result.r[id]).length;
    const wrong = result.items.filter((it) => result.r[it.id] === false);
    return (
      <div className="card p-8 max-w-md mx-auto text-center">
        <div className="text-5xl mb-3">{wrong.length === 0 ? "🏆" : right >= ids.length / 2 ? "🎉" : "💪"}</div>
        <h2 className="text-2xl font-bold mb-1">Đúng {right}/{ids.length} từ</h2>
        <p className="text-slate-600 mb-5">{result.xp !== undefined ? <>Nhận <b>+{result.xp} XP</b>. </> : null}
          {wrong.length > 0 && "Các từ làm sai đã được đưa vào lượt ôn flashcard tiếp theo."}</p>
        {wrong.length > 0 && (
          <div className="text-left mb-5">
            <p className="text-sm font-semibold mb-2">Từ cần ôn lại:</p>
            <ul className="space-y-1.5">
              {wrong.map((w) => (
                <li key={w.id} className="flex items-center gap-2 rounded-lg bg-rose-50 px-3 py-2 text-sm">
                  <button onClick={() => speak(w.w)} aria-label="Nghe">🔊</button>
                  <b>{w.w}</b><span className="text-slate-600">{w.vi}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="flex flex-col gap-2">
          {wrong.length > 0 && (
            <button className="btn-primary" onClick={() => { setResult(null); setItems(wrong); setRound((x) => x + 1); }}>Luyện lại {wrong.length} từ sai</button>
          )}
          <button className={wrong.length ? "btn-ghost" : "btn-primary"} onClick={start}>Luyện lượt mới</button>
          <button className="btn-ghost" onClick={() => setResult(null)}>Đổi dạng bài</button>
        </div>
      </div>
    );
  }

  // ---- setup ----
  const c = info.data?.counts;
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-1">Luyện tập từ vựng</h1>
      <p className="text-slate-500 text-sm mb-5">Bài tập ứng dụng với chính những từ bạn đã học: nghe, nói, đọc, viết và trò chơi ghép cặp.</p>

      <h2 className="font-semibold mb-2">1. Chọn nhóm từ</h2>
      <div className="grid sm:grid-cols-3 gap-2 mb-6">
        {MODES.map((m) => (
          <button key={m.id} onClick={() => setMode(m.id)}
            className={`card p-4 text-left transition ${mode === m.id ? "!border-indigo-500 ring-2 ring-indigo-200" : "hover:border-indigo-300"}`}>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">{m.icon}</span>
              <span className="font-semibold text-sm">{m.label}</span>
            </div>
            <p className="text-xs text-slate-500">{m.desc}</p>
            {c && <p className="text-xs font-semibold text-indigo-700 mt-1">{m.id === "recent" ? `${c.total} từ đã học` : `${m.count(c)} từ`}</p>}
          </button>
        ))}
      </div>

      <h2 className="font-semibold mb-2">2. Chọn dạng bài</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-6">
        <button onClick={() => setType("mix")}
          className={`card p-3 text-left col-span-2 sm:col-span-3 ${type === "mix" ? "!border-indigo-500 ring-2 ring-indigo-200" : "hover:border-indigo-300"}`}>
          <span className="font-semibold text-sm">🎲 Trộn tất cả (khuyên dùng)</span>
          <span className="block text-xs text-slate-500">Mỗi từ một dạng bài khác nhau, cuối lượt có trò ghép cặp</span>
        </button>
        {TYPES.map((t) => (
          <button key={t.id} onClick={() => setType(t.id)}
            className={`card p-3 text-left ${type === t.id ? "!border-indigo-500 ring-2 ring-indigo-200" : "hover:border-indigo-300"}`}>
            <span className="font-semibold text-sm">{t.icon} {t.label}</span>
            <span className="block text-xs text-slate-500">{t.skill}</span>
          </button>
        ))}
      </div>

      {err && <p className="text-sm text-rose-700 bg-rose-50 rounded-lg p-3 mb-3">{err} {err.includes("Học từ") && <Link href="/learn" className="underline font-semibold">Đi học từ</Link>}</p>}
      <button className="btn-primary w-full text-lg py-3" onClick={start}>Bắt đầu luyện (10 từ)</button>
    </div>
  );
}
