"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { api, useApi } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { speak } from "@/lib/speech";
import { LEVEL_COLOR, LEVEL_DESC, LISTS_VI, MAIN_TOPICS, TOPIC_VI } from "@/lib/labels";
import WordDetail, { SpeakButton, WordData } from "@/components/WordDetail";
import LoginPrompt from "@/components/LoginPrompt";

type Card = WordData & { isNew: boolean };
type Me = { profile: { level: string | null; dailyNew: number; streak: number; xp: number }; due: number; today: { newWords: number; reviews: number; xp: number } };

const GRADES = [
  { g: 0, label: "Quên", cls: "bg-rose-600 hover:bg-rose-700" },
  { g: 1, label: "Khó", cls: "bg-amber-500 hover:bg-amber-600" },
  { g: 2, label: "Nhớ", cls: "bg-emerald-600 hover:bg-emerald-700" },
  { g: 3, label: "Dễ", cls: "bg-sky-600 hover:bg-sky-700" },
] as const;

export default function Learn() {
  const { data: session, isPending } = useSession();
  const me = useApi<Me>(session ? "/api/me" : null);
  const [queue, setQueue] = useState<Card[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState({ count: 0, xp: 0, correct: 0 });
  const [pickedLevel, setLevel] = useState<string>("");
  const level = pickedLevel || me.data?.profile.level || "A1";
  const [topic, setTopic] = useState("");
  const [busy, setBusy] = useState(false);

  const start = useCallback(async (more = false) => {
    const p = new URLSearchParams();
    if (level) p.set("level", level);
    if (topic) p.set("topic", topic);
    if (more) p.set("more", "1");
    const r = await api<{ reviews: Card[]; fresh: Card[] }>(`/api/study/queue?${p}`);
    // interleave: a few reviews, then a new word
    const out: Card[] = [];
    const rv = [...r.reviews], fr = [...r.fresh];
    while (rv.length || fr.length) {
      out.push(...rv.splice(0, 3));
      if (fr.length) out.push(fr.shift()!);
    }
    setQueue(out);
    setIdx(0);
    setFlipped(false);
    setDone({ count: 0, xp: 0, correct: 0 });
  }, [level, topic]);

  const card = queue?.[idx];
  useEffect(() => { if (card) speak(card.w); }, [card]);

  const grade = useCallback(async (g: number) => {
    if (!card || busy) return;
    setBusy(true);
    try {
      const r = await api<{ xp: number }>("/api/study/review", { wordId: card.id, grade: g });
      setDone((d) => ({ count: d.count + 1, xp: d.xp + r.xp, correct: d.correct + (g > 0 ? 1 : 0) }));
      // forgotten cards come back at the end of this session
      if (g === 0) setQueue((q) => [...q!, { ...card, isNew: false }]);
      setIdx((i) => i + 1);
      setFlipped(false);
    } finally {
      setBusy(false);
    }
  }, [card, busy]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!card) return;
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); setFlipped((f) => !f); }
      if (flipped && ["1", "2", "3", "4"].includes(e.key)) grade(Number(e.key) - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [card, flipped, grade]);

  if (isPending) return null;
  if (!session) return <LoginPrompt what="học và lưu tiến độ" />;

  // ---- start screen ----
  if (!queue) {
    const m = me.data;
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <h1 className="text-2xl font-bold">Học từ vựng</h1>
        {m && !m.profile.level && (
          <div className="card p-4 bg-indigo-50 border-indigo-200 text-sm">
            Bạn chưa làm bài test đầu vào. <Link href="/placement" className="text-indigo-700 font-semibold underline">Làm test (10 phút)</Link> để Lexi chọn đúng trình độ, hoặc tự chọn trình độ bên dưới.
          </div>
        )}
        <div className="card p-5 grid grid-cols-3 text-center">
          <Stat n={m?.due ?? "–"} label="Từ cần ôn" />
          <Stat n={m ? Math.max(0, m.profile.dailyNew - m.today.newWords) : "–"} label="Từ mới hôm nay" />
          <Stat n={m ? `${m.profile.streak}🔥` : "–"} label="Chuỗi ngày" />
        </div>
        <div className="card p-5 space-y-4">
          <div>
            <p className="text-sm font-semibold mb-2">Trình độ từ mới</p>
            <div className="flex gap-2 flex-wrap">
              {["A1", "A2", "B1", "B2", "C1", "C2"].map((l) => (
                <button key={l} onClick={() => setLevel(l)} className={`rounded-xl px-3 py-1.5 text-sm font-semibold border ${level === l ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-300"}`}>
                  {l} <span className="font-normal opacity-75 hidden sm:inline">{LEVEL_DESC[l]}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold mb-2">Chủ đề (tùy chọn)</p>
            <select className="input" value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="">Tất cả chủ đề</option>
              <optgroup label="Danh sách từ theo mục tiêu">{Object.entries(LISTS_VI).map(([k, v]) => <option key={k} value={`list:${k}`}>{v}</option>)}</optgroup>
              <optgroup label="Chủ đề">{MAIN_TOPICS.map((t) => <option key={t} value={t}>{TOPIC_VI[t]}</option>)}</optgroup>
            </select>
          </div>
          <DailyGoal value={m?.profile.dailyNew ?? 10} onSaved={me.reload} />
          <button className="btn-primary w-full py-3 text-lg" onClick={() => start(false)}>Bắt đầu học</button>
        </div>
        <p className="text-xs text-slate-500">
          Lexi dùng phương pháp <b>lặp lại ngắt quãng</b> (thuật toán SM-2): từ bạn nhớ tốt sẽ được ôn thưa dần, từ hay quên sẽ xuất hiện lại sớm hơn. Mẹo: phím Space để lật thẻ, phím 1–4 để chấm.
        </p>
      </div>
    );
  }

  // ---- session finished ----
  if (!card) {
    return (
      <div className="card p-8 max-w-md mx-auto text-center">
        <div className="text-5xl mb-3">{done.count ? "🎉" : "✅"}</div>
        <h2 className="text-2xl font-bold mb-2">{done.count ? "Hoàn thành!" : "Không còn thẻ nào"}</h2>
        {done.count > 0 ? (
          <p className="text-slate-600 mb-6">
            Bạn đã ôn {done.count} lượt, nhớ đúng {Math.round((done.correct / done.count) * 100)}%, nhận <b>+{done.xp} XP</b>.
          </p>
        ) : (
          <p className="text-slate-600 mb-6">Bạn đã ôn hết từ đến hạn và đủ từ mới hôm nay.</p>
        )}
        <div className="flex flex-col gap-2">
          {done.count > 0 && <Link href="/luyen-tap/tu-vung?mode=today" className="btn-primary">✏️ Làm bài tập với từ vừa học</Link>}
          <button className={done.count > 0 ? "btn-ghost" : "btn-primary"} onClick={() => start(true)}>Học thêm 10 từ mới</button>
          <button className="btn-ghost" onClick={() => { setQueue(null); me.reload(); }}>Về màn hình học</button>
        </div>
      </div>
    );
  }

  // ---- flashcard ----
  return (
    <div className="max-w-xl mx-auto">
      <div className="flex justify-between text-sm text-slate-500 mb-2">
        <span>{card.isNew ? <span className="chip bg-indigo-100 text-indigo-700">Từ mới</span> : <span className="chip bg-slate-200 text-slate-700">Ôn tập</span>}</span>
        <span>{idx + 1}/{queue.length} · +{done.xp} XP</span>
      </div>
      <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden mb-4">
        <div className="h-full bg-indigo-500 transition-all" style={{ width: `${(idx / queue.length) * 100}%` }} />
      </div>
      <div className="flip cursor-pointer select-none" onClick={() => setFlipped((f) => !f)}>
        <div className={`flip-inner grid ${flipped ? "flipped" : ""}`}>
          <div className="flip-face card p-8 min-h-[340px] flex flex-col items-center justify-center text-center [grid-area:1/1]">
            <span className={`chip mb-4 ${LEVEL_COLOR[card.level]}`}>{card.level}</span>
            <div className="text-4xl md:text-5xl font-bold mb-4 break-words">{card.w}</div>
            <SpeakButton text={card.w} />
            <p className="text-sm text-slate-400 mt-8">Nhấn vào thẻ để xem nghĩa</p>
          </div>
          <div className="flip-face flip-back card p-6 min-h-[340px] overflow-y-auto [grid-area:1/1]">
            {flipped && <WordDetail word={card} />}
          </div>
        </div>
      </div>
      {flipped ? (
        <div className="grid grid-cols-4 gap-2 mt-4">
          {GRADES.map((b) => (
            <button key={b.g} disabled={busy} onClick={() => grade(b.g)} className={`btn text-white py-3 flex-col !gap-0 ${b.cls}`}>
              {b.label}
              <span className="text-[10px] font-normal opacity-80">phím {b.g + 1}</span>
            </button>
          ))}
        </div>
      ) : (
        <button className="btn-primary w-full mt-4 py-3" onClick={() => setFlipped(true)}>Xem nghĩa</button>
      )}
    </div>
  );
}

function Stat({ n, label }: { n: React.ReactNode; label: string }) {
  return (
    <div>
      <div className="text-2xl font-bold">{n}</div>
      <div className="text-xs text-slate-500">{label}</div>
    </div>
  );
}

function DailyGoal({ value, onSaved }: { value: number; onSaved: () => void }) {
  const [picked, setV] = useState<number | null>(null);
  const v = picked ?? value;
  return (
    <div>
      <p className="text-sm font-semibold mb-2">Số từ mới mỗi ngày</p>
      <div className="flex gap-2 flex-wrap">
        {[5, 10, 15, 20, 30].map((n) => (
          <button
            key={n}
            onClick={async () => { setV(n); await api("/api/settings", { dailyNew: n }); onSaved(); }}
            className={`rounded-xl px-3 py-1.5 text-sm border ${v === n ? "bg-slate-900 text-white border-slate-900" : "bg-white border-slate-300"}`}
          >
            {n} từ
          </button>
        ))}
      </div>
    </div>
  );
}
