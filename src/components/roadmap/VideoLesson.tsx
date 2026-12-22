"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Line } from "@/data/roadmap/videos";
import { api } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { useIpa } from "@/lib/ipa";
import { translateAll } from "@/lib/translate";
import { useYouTube } from "@/lib/youtube";
import { DictationLine, SpeakLine } from "./VideoPractice";

type Mode = "watch" | "write";
export type Lesson = { youtube: string; title: string; subtitle?: string; lines: Line[]; saveAs?: string; credit?: { href: string; text: string } };

const RATES = [0.5, 0.75, 1, 1.25];
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

// Màn hình học qua video: video và nút điều khiển một bên, lời thoại chạy theo tiếng nói một bên.
export default function VideoLesson({ lesson }: { lesson: Lesson }) {
  const { lines } = lesson;
  const { data: session } = useSession();
  const { box, state, playing, t, duration, play, pause, resume, release, setRate: setSpeed } = useYouTube(lesson.youtube);
  const [single, setSingle] = useState(false); // đang phát riêng một câu, không phải cả video
  const [mode, setMode] = useState<Mode>("watch");
  const [picked, setPicked] = useState(0);
  const [loop, setLoop] = useState(false);
  const [rate, setRate] = useState(1);
  const [showIpa, setShowIpa] = useState(true);
  const [showVi, setShowVi] = useState(true);
  const [vi, setVi] = useState<Record<string, string>>({});
  const [spoken, setSpoken] = useState<Record<number, boolean>>({});
  const [written, setWritten] = useState<Record<number, boolean>>({}); // true: tự chép đúng, false: đã xem đáp án
  const [saved, setSaved] = useState("");
  const ipa = useIpa(showIpa && mode === "watch");
  const panel = useRef<HTMLOListElement>(null);

  // Câu đang phát: câu cuối cùng đã bắt đầu. Khi video dừng thì giữ câu người học vừa chọn.
  let live = -1;
  if (playing && single) live = picked;
  else if (playing) for (let i = 0; i < lines.length && lines[i].from <= t + 0.05; i++) live = i;
  const [lastLive, setLastLive] = useState(-1);
  if (live !== -1 && live !== lastLive) { setLastLive(live); if (mode === "watch") setPicked(live); }
  const cur = mode === "watch" && live !== -1 ? live : picked;

  useEffect(() => {
    const box = panel.current;
    const row = box?.children[cur] as HTMLElement | undefined;
    if (box && row) box.scrollTo({ top: row.offsetTop - box.clientHeight / 3, behavior: "smooth" });
  }, [cur, mode]);

  // Video tự thêm chưa có nghĩa: dịch dần câu đang học và vài câu kế tiếp.
  useEffect(() => {
    if (!showVi || mode !== "watch") return;
    const need = lines.slice(cur, cur + 4).filter((l) => !l.vi && !vi[l.en]).map((l) => l.en);
    if (!need.length) return;
    let off = false;
    const wait = setTimeout(() => translateAll(need, false).then((m) => !off && Object.keys(m).length && setVi((v) => ({ ...v, ...m }))), 400);
    return () => { off = true; clearTimeout(wait); };
  }, [cur, showVi, mode, lines, vi]);

  const end = (i: number) => Math.min(lines[i].to + 0.25, lines[i + 1]?.from ?? Infinity);
  const playOn = (from: number) => { setSingle(false); setLoop(false); play(from); };
  const playLine = (i: number, o: { loop?: boolean; muted?: boolean } = {}) => {
    setPicked(i);
    setSingle(true);
    play(Math.max(0, lines[i].from - 0.15), end(i), o.loop ?? loop, o.muted);
  };
  const step = (d: number) => playLine(Math.max(0, Math.min(lines.length - 1, cur + d)));
  const toggleLoop = () => {
    const on = !loop;
    setLoop(on);
    if (on) playLine(cur, { loop: true }); else { release(); setSingle(false); }
  };
  const change = (m: Mode) => { pause(); release(); setLoop(false); setMode(m); };
  const pickRate = (r: number) => { setRate(r); setSpeed(r); };

  const doneCount = mode === "write" ? Object.values(written).filter(Boolean).length : Object.values(spoken).filter(Boolean).length;
  async function save() {
    setSaved("Đang lưu...");
    try {
      const r = await api<{ xp: number }>("/api/lo-trinh", { activity: `video-${lesson.saveAs}`, score: Math.round((doneCount / lines.length) * 100) });
      setSaved(`Đã lưu, +${r.xp} XP`);
    } catch { setSaved("Chưa lưu được, có thể do mạng. Bạn thử lại nhé."); }
  }

  return (
    <div>
      <Link href="/giao-tiep/lo-trinh/video" className="text-sm text-slate-500">← Video</Link>
      <h1 className="text-xl font-bold mt-1">{lesson.title}</h1>
      {lesson.subtitle && <p className="text-sm text-slate-500">{lesson.subtitle}</p>}
      <div className="flex gap-1 bg-slate-200/60 p-1 rounded-xl my-4 max-w-md">
        {([["watch", "Nghe và nói theo"], ["write", "Nghe và chép"]] as const).map(([k, l]) => (
          <button key={k} aria-pressed={mode === k} onClick={() => change(k)} className={`flex-1 rounded-lg py-2 text-sm font-semibold ${mode === k ? "bg-white shadow text-indigo-700" : "text-slate-600"}`}>{l}</button>
        ))}
      </div>
      <p className="text-sm text-slate-600 mb-4">
        {mode === "watch" ? "Bấm ▶ để xem, chữ sáng lên theo tiếng nói. Bấm vào một câu để nghe lại đúng câu đó, rồi bấm “Nói theo” để thu giọng bạn và so với bản gốc."
          : "Lời thoại được giấu đi. Nghe từng câu rồi gõ lại bằng tiếng Anh. Không nghe ra thì mới mở gợi ý."}
      </p>

      <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
        <div className="sticky top-14 z-20 bg-slate-50 pb-2 lg:top-20">
          <div ref={box} className="aspect-video rounded-xl overflow-hidden bg-slate-900 [&_iframe]:w-full [&_iframe]:h-full max-h-[34vh] lg:max-h-none mx-auto" />
          {state === "error" ? (
            <p className="card p-4 mt-3">Không phát được video ở đây, có thể kênh đã chặn hoặc do mạng. Bạn tải lại trang, hoặc <a className="text-indigo-700 underline" href={`https://www.youtube.com/watch?v=${lesson.youtube}`} target="_blank" rel="noreferrer">xem trên YouTube</a>.</p>
          ) : (
            <div className="card p-3 mt-3">
              <div className="flex items-center gap-3 text-xs text-slate-500 tabular-nums">
                {clock(t)}
                <input type="range" aria-label="Tua video" className="flex-1 accent-indigo-600" min={0} max={Math.max(1, Math.floor(duration || lines.at(-1)!.to))} value={Math.floor(t)} disabled={state !== "ready"} onChange={(e) => playOn(+e.target.value)} />
                {clock(duration || lines.at(-1)!.to)}
              </div>
              <div className="flex items-center justify-center gap-2 mt-2">
                <Round label="Câu trước" disabled={state !== "ready"} onClick={() => step(-1)}><path d="M18 6 9 12l9 6V6ZM6 6v12" /></Round>
                <Round label={playing ? "Dừng" : "Phát"} big disabled={state !== "ready"}
                  onClick={() => { if (playing) pause(); else if (mode === "write" || loop) playLine(cur); else if (t) { setSingle(false); resume(); } else playOn(Math.max(0, lines[0].from - 1)); }}>
                  {playing ? <path d="M8 5v14M16 5v14" /> : <path d="M7 4.5v15L19.5 12 7 4.5Z" fill="currentColor" />}
                </Round>
                <Round label="Câu sau" disabled={state !== "ready"} onClick={() => step(1)}><path d="m6 6 9 6-9 6V6ZM18 6v12" /></Round>
                <Round label="Lặp câu này" on={loop} disabled={state !== "ready"} onClick={toggleLoop}><path d="M4 11V9a3 3 0 0 1 3-3h12m-3-3 3 3-3 3M20 13v2a3 3 0 0 1-3 3H5m3 3-3-3 3-3" /></Round>
                <select aria-label="Tốc độ" className="rounded-full border border-slate-300 bg-white h-10 px-2 text-sm" value={rate} onChange={(e) => pickRate(+e.target.value)}>
                  {RATES.map((r) => <option key={r} value={r}>{r}x</option>)}
                </select>
              </div>
              {mode === "watch" && (
                <div className="flex justify-center gap-2 mt-3 text-sm">
                  <Toggle on={showIpa} onClick={() => setShowIpa(!showIpa)}>Phiên âm</Toggle>
                  <Toggle on={showVi} onClick={() => setShowVi(!showVi)}>Nghĩa tiếng Việt</Toggle>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="card overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 flex items-baseline justify-between">
            <h2 className="font-bold">Lời thoại</h2>
            <span className="text-sm text-slate-500">{doneCount}/{lines.length} câu {mode === "write" ? "chép đúng" : "nói đạt"}</span>
          </div>
          <ol ref={panel} className="relative overflow-y-auto overscroll-contain h-[48vh] lg:h-[calc(100vh-15rem)] p-2">
            {lines.map((l, i) => (
              <li key={i} aria-current={i === cur ? "true" : undefined} className={`rounded-xl ${i === cur ? "bg-indigo-50" : ""}`}>
                {mode === "write" ? (
                  i in written ? <Row l={l} vi={l.vi} mark={written[i] ? "✓" : "👀"} onClick={() => playLine(i)} />
                    : i === cur ? <DictationLine key={i} line={l} ready={state === "ready"} onPlay={() => playLine(i)}
                      onDone={(ok) => { setWritten((w) => ({ ...w, [i]: ok })); }} />
                    : <button className="w-full text-left px-3 py-2.5 text-slate-400" onClick={() => playLine(i)}><Who l={l} />Câu {i + 1}, {l.en.split(" ").length} từ</button>
                ) : (
                  <>
                    <Row l={l} active={i === live ? t : undefined} ipa={showIpa ? ipa : undefined} vi={showVi ? l.vi ?? vi[l.en] : undefined} mark={spoken[i] ? "✓" : ""} onClick={() => playLine(i)} />
                    {i === cur && <SpeakLine key={i} line={l} onStart={() => { pause(); release(); setLoop(false); }} onReplay={() => playLine(i, { loop: false, muted: true })} onOk={() => setSpoken((s) => ({ ...s, [i]: true }))} />}
                  </>
                )}
              </li>
            ))}
          </ol>
          {mode === "write" && picked in written && picked + 1 < lines.length && (
            <div className="p-3 border-t border-slate-100"><button className="btn-primary w-full" onClick={() => playLine(picked + 1)}>Câu tiếp theo →</button></div>
          )}
          {lesson.saveAs && doneCount > 0 && (
            <div className="p-3 border-t border-slate-100 text-sm flex items-center gap-3">
              {session ? <><button className="btn-ghost" disabled={saved.startsWith("Đang")} onClick={save}>Lưu kết quả</button><span className="text-slate-600">{saved}</span></>
                : <span className="text-slate-500"><Link href="/login" className="text-indigo-700 underline">Đăng nhập</Link> để lưu kết quả.</span>}
            </div>
          )}
        </div>
      </div>
      {lesson.credit && <p className="text-xs text-slate-500 mt-5">Nguồn: <a className="underline" href={lesson.credit.href} target="_blank" rel="noreferrer">{lesson.credit.text}</a>. Bản dịch và cách chia câu do Lexi làm.</p>}
    </div>
  );
}

const Who = ({ l }: { l: Line }) => (l.who ? <span className="block text-xs text-slate-500">{l.who}</span> : null);

function Row({ l, active, ipa, vi, mark, onClick }: { l: Line; active?: number; ipa?: (w: string) => string; vi?: string; mark?: string; onClick: () => void }) {
  let now = -1;
  if (active !== undefined && active < l.to + 0.3) l.w.forEach((s, k) => { if (s <= active + 0.05) now = k; });
  return (
    <button className="w-full text-left px-3 py-2.5" onClick={onClick}>
      <Who l={l} />
      <span className="flex flex-wrap gap-x-1.5 gap-y-1">
        {l.en.split(" ").map((w, k) => (
          <span key={k} className={`rounded px-0.5 ${k === now ? "bg-indigo-200 text-indigo-900" : ""}`}>
            <span className="font-semibold">{w}</span>
            {ipa && <span className="block text-xs text-slate-500 min-h-4">{ipa(w)}</span>}
          </span>
        ))}
        {mark && <span className="text-emerald-600">{mark}</span>}
      </span>
      {vi && <span className="block text-sm text-teal-700 mt-1">{vi}</span>}
    </button>
  );
}

function Round({ label, big, on, disabled, onClick, children }: { label: string; big?: boolean; on?: boolean; disabled?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button aria-label={label} title={label} aria-pressed={on} disabled={disabled} onClick={onClick}
      className={`grid place-items-center rounded-full shrink-0 disabled:opacity-40 ${big ? "w-12 h-12 bg-indigo-600 text-white hover:bg-indigo-700" : `w-10 h-10 ${on ? "bg-indigo-100 text-indigo-700 ring-2 ring-indigo-500" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}`}>
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{children}</svg>
    </button>
  );
}

const Toggle = ({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) => (
  <button aria-pressed={on} onClick={onClick} className={`rounded-full px-3 py-1.5 border ${on ? "border-indigo-500 bg-indigo-50 text-indigo-700" : "border-slate-300 bg-white text-slate-500"}`}>{children}</button>
);
