"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { dayOpen, getDay, getDialogue, getItem, nextStep, type Item } from "@/data/roadmap";
import { api, useApi } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { speakTTS, stopSpeaking } from "@/lib/speech";
import LoginPrompt from "@/components/LoginPrompt";
import type { RoadmapData } from "./RoadmapView";
import Reflex from "./Reflex";
import DubScene from "./DubScene";
import FreeTalk from "./FreeTalk";

const NAMES = { review: "Ôn câu cũ", listen: "Nghe", learn: "Khung câu", reflex: "Phản xạ", dub: "Lồng tiếng", talk: "Nói 2 phút" };
type Step = keyof typeof NAMES;

export default function LessonView({ n }: { n: number }) {
  const { data: session, isPending } = useSession();
  const { data, error } = useApi<RoadmapData>(session ? "/api/lo-trinh" : null);
  const day = getDay(n)!;
  if (isPending || (session && !data && !error)) return <p className="text-center text-slate-500 py-20">Đang tải bài học...</p>;
  if (error) return <p className="text-center text-slate-600 py-20">Chưa tải được bài học. Bạn thử tải lại trang nhé.</p>;
  if (!session && n !== 1) return <LoginPrompt what="học tiếp lộ trình" />;
  if (session && !dayOpen(data!.progress, day)) {
    const next = nextStep(data!.progress);
    return (
      <div className="card p-8 text-center max-w-md mx-auto mt-10">
        <p className="mb-5">Ngày {n} chưa mở. Bạn học xong phần trước rồi quay lại nhé.</p>
        {next && <Link className="btn-primary" href={next.href}>{next.title}</Link>}
      </div>
    );
  }
  const due = (data?.due ?? []).map(getItem).filter((x): x is Item => !!x);
  return <Lesson n={n} due={due} saves={!!session} />;
}

function Lesson({ n, due: dueNow, saves }: { n: number; due: Item[]; saves: boolean }) {
  const day = getDay(n)!;
  const scene = getDialogue(n);
  const [due] = useState(dueNow); // giữ nguyên danh sách ôn trong suốt buổi học
  const steps = useMemo<Step[]>(() => [...(due.length ? ["review" as const] : []), "listen", "learn", "reflex", "dub", ...(n === 30 ? ["talk" as const] : [])], [due, n]);
  const [at, setAt] = useState(0);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [score, setScore] = useState(0);
  const [end, setEnd] = useState<{ xp?: number; failed?: boolean } | null>(null);

  const go = () => { stopSpeaking(); setAt(at + 1); window.scrollTo({ top: 0 }); };
  async function finish(dubScore: number) {
    const known = day.items.filter((i) => results[i.id]).length / day.items.length;
    const s = Math.round(known * 50 + dubScore / 2);
    setScore(s);
    if (saves) {
      try {
        const r = await api<{ xp: number }>("/api/lo-trinh", { activity: `day-${n}`, score: s, results: Object.entries(results).map(([id, ok]) => ({ id, ok })) });
        setEnd({ xp: r.xp });
      } catch { setEnd({ failed: true }); }
    } else setEnd({});
    if (n === 30) go();
  }

  const showEnd = end && steps[at] !== "talk";
  return (
    <div className="max-w-2xl mx-auto">
      <Link href="/giao-tiep/lo-trinh" className="text-sm text-slate-500">← Lộ trình</Link>
      <h1 className="text-xl font-bold mt-1 mb-4">Ngày {n}: {day.title}</h1>
      {!showEnd && (
        <ol className="flex gap-1.5 mb-5" aria-label="Các bước của bài">
          {steps.map((s, i) => (
            <li key={s} aria-current={i === at ? "step" : undefined} className="flex-1 min-w-0">
              <div className={`h-1.5 rounded-full ${i <= at ? "bg-indigo-600" : "bg-slate-200"}`} />
              <span className={`text-xs sm:text-sm ${i === at ? "font-semibold text-indigo-700" : "text-slate-500"}`}>{NAMES[s]}</span>
            </li>
          ))}
        </ol>
      )}
      {showEnd ? <End n={n} score={score} end={end} saves={saves} wrong={[...due, ...day.items].filter((i) => results[i.id] === false)} />
        : steps[at] === "review" ? <><Intro>Các câu đến hạn ôn hôm nay. Nhìn tiếng Việt, nói tiếng Anh trong 3 giây.</Intro><Reflex key="review" items={due} onDone={(r) => { setResults(r); go(); }} /></>
        : steps[at] === "listen" ? <Listen n={n} onDone={go} />
        : steps[at] === "learn" ? <Learn items={day.items} onDone={go} />
        : steps[at] === "reflex" ? <><Intro>Giờ tới các câu vừa học. Câu nào chưa bật ra sẽ được hỏi lại.</Intro><Reflex key="reflex" items={day.items} onDone={(r) => { setResults((x) => ({ ...x, ...r })); go(); }} /></>
        : steps[at] === "dub" ? <DubScene scene={scene} onDone={finish} />
        : <FreeTalk onDone={() => setAt(at + 1)} />}
    </div>
  );
}

const Intro = ({ children }: { children: React.ReactNode }) => <p className="text-slate-600 mb-3">{children}</p>;

function Listen({ n, onDone }: { n: number; onDone: () => void }) {
  const d = getDialogue(n);
  const [show, setShow] = useState<"none" | "en" | "vi">("none");
  const [pick, setPick] = useState<number | null>(null);
  const [now, setNow] = useState<number | null>(null);
  const right = pick === d.q.answer;
  async function play(rate: number) {
    stopSpeaking();
    for (let i = 0; i < d.lines.length; i++) {
      setNow(i);
      await speakTTS(d.lines[i].en, { rate, voice: d.lines[i].s === "A" ? 0 : 1, queue: true });
    }
    setNow(null);
  }
  return (
    <>
      <Intro>{d.scene}. Nghe trước khi nhìn chữ, chưa cần hiểu hết.</Intro>
      <div className="card p-5">
        <div className="flex flex-wrap gap-2">
          <button className="btn-primary" disabled={now !== null} onClick={() => play(0.95)}>▶ Nghe cả đoạn</button>
          <button className="btn-ghost" disabled={now !== null} onClick={() => play(0.65)}>🐢 Nghe chậm</button>
        </div>
        <p className="font-semibold mt-5 mb-2">{d.q.q}</p>
        <div className="grid gap-2">
          {d.q.options.map((o, i) => (
            <button key={o} onClick={() => setPick(i)} className={`justify-start text-left ${pick === i ? (right ? "btn bg-emerald-100 text-emerald-800 border border-emerald-300" : "btn bg-rose-100 text-rose-800 border border-rose-300") : "btn-ghost"}`}>{o}</button>
          ))}
        </div>
        {pick !== null && !right && <p className="text-sm text-rose-700 mt-2">Chưa đúng. Nghe lại rồi chọn tiếp, hoặc mở lời thoại bên dưới.</p>}
        {show === "none" ? <button className="text-sm text-indigo-700 underline mt-4" onClick={() => setShow("en")}>Mở lời thoại</button> : (
          <div className="mt-5 space-y-2">
            {d.lines.map((l, i) => (
              <button key={i} onClick={() => speakTTS(l.en, { voice: l.s === "A" ? 0 : 1 })} className={`block w-full text-left rounded-xl px-3 py-2 ${now === i ? "bg-indigo-100" : "bg-slate-50 hover:bg-slate-100"}`}>
                <span className="text-sm text-slate-500">{l.s === "A" ? d.a : d.b}: </span>{l.en}
                {show === "vi" && <span className="block text-sm text-slate-500">{l.vi}</span>}
              </button>
            ))}
            <button className="text-sm text-indigo-700 underline" onClick={() => setShow(show === "en" ? "vi" : "en")}>{show === "en" ? "Hiện nghĩa tiếng Việt" : "Ẩn nghĩa tiếng Việt"}</button>
          </div>
        )}
      </div>
      <button className="btn-primary w-full mt-4" disabled={!right} onClick={onDone}>Tiếp tục →</button>
    </>
  );
}

function Learn({ items, onDone }: { items: Item[]; onDone: () => void }) {
  const [heard, setHeard] = useState<Record<string, boolean>>({});
  const [ph, setPh] = useState(false);
  const groups: { frame?: string; items: Item[] }[] = [];
  for (const i of items) {
    const last = groups.at(-1);
    if (last && i.frame && last.frame === i.frame) last.items.push(i);
    else if (last && !i.frame && !last.frame) last.items.push(i);
    else groups.push({ frame: i.frame, items: [i] });
  }
  const left = items.filter((i) => !heard[i.id]).length;
  return (
    <>
      <Intro>Bấm vào từng câu để nghe, rồi nói theo 2 lần. Với khung câu, thử tự thay một từ khác vào.</Intro>
      {items.some((i) => i.ph) && <label className="flex items-center gap-2 text-sm text-slate-600 mb-3"><input type="checkbox" checked={ph} onChange={(e) => setPh(e.target.checked)} /> Hiện cách đọc gần giống sau khi đã nghe</label>}
      <div className="space-y-3">
        {groups.map((g) => (
          <section key={g.items[0].id} className="card p-4">
            {g.frame && <h2 className="font-bold text-indigo-700 mb-1">{g.frame}</h2>}
            <ul className="divide-y divide-slate-100">
              {g.items.map((i) => (
                <li key={i.id} className="flex items-start gap-3 py-2">
                  <button className="flex-1 text-left" onClick={() => { speakTTS(i.en); setHeard((h) => ({ ...h, [i.id]: true })); }}>
                    <span className="font-semibold"><span aria-hidden>{heard[i.id] ? "✓ " : "🔊 "}</span>{i.en}</span>
                    <span className="block text-slate-600">{i.vi}</span>
                    {ph && heard[i.id] && i.ph && <span className="block text-sm text-slate-500">{i.ph}</span>}
                    {i.note && <span className="block text-sm text-slate-500">{i.note}</span>}
                  </button>
                  <button aria-label="Nghe chậm" className="text-lg p-1" onClick={() => { speakTTS(i.en, { rate: 0.6 }); setHeard((h) => ({ ...h, [i.id]: true })); }}>🐢</button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <button className="btn-primary w-full mt-4" onClick={onDone}>{left ? `Tiếp tục (còn ${left} câu chưa nghe)` : "Tiếp tục →"}</button>
    </>
  );
}

function End({ n, score, end, saves, wrong }: { n: number; score: number; end: { xp?: number; failed?: boolean }; saves: boolean; wrong: Item[] }) {
  const last = n % 5 === 0;
  return (
    <div className="card p-6 text-center">
      <p className="text-4xl font-bold">{score}%</p>
      <p className="text-slate-600 mt-1">Xong ngày {n}{end.xp ? `, +${end.xp} XP` : ""}</p>
      {end.failed && <p className="text-rose-700 bg-rose-50 rounded-xl p-3 mt-4 text-sm">Chưa lưu được kết quả, có thể do mạng. Bạn kiểm tra mạng rồi làm lại bài này để mở ngày tiếp theo.</p>}
      {wrong.length > 0 && (
        <div className="text-left mt-5">
          <h2 className="font-semibold mb-1">{saves ? "Hẹn ôn lại ngày mai" : "Câu cần ôn lại"}</h2>
          <ul className="text-sm divide-y divide-slate-100">{wrong.map((i) => <li key={i.id} className="py-1.5"><b>{i.en}</b> <span className="text-slate-500">{i.vi}</span></li>)}</ul>
        </div>
      )}
      <div className="flex flex-col gap-2 mt-6">
        {!saves ? <Link className="btn-primary" href="/signup">Đăng ký để lưu và học tiếp</Link>
          : !end.failed && <Link className="btn-primary" href={last ? `/giao-tiep/lo-trinh/kiem-tra/${n / 5}` : `/giao-tiep/lo-trinh/${n + 1}`}>{last ? "Làm bài kiểm tra chặng" : `Sang ngày ${n + 1}`}</Link>}
        <Link className="btn-ghost" href="/giao-tiep/lo-trinh">Về lộ trình</Link>
      </div>
    </div>
  );
}
