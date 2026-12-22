"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Segment, Video } from "@/data/roadmap/videos";
import { api } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { check, mask, type Check } from "@/lib/dictation";
import { useDub } from "@/lib/dub";
import { useYouTube } from "@/lib/youtube";

type Mode = "write" | "dub";

export default function VideoLesson({ video }: { video: Video }) {
  const { data: session } = useSession();
  const { box, state, playSegment, stop } = useYouTube(video.youtube);
  const [mode, setMode] = useState<Mode>("write");
  const [i, setI] = useState(0);
  const [clean, setClean] = useState<boolean[]>([]);
  const [end, setEnd] = useState<{ score: number; xp?: number; failed?: boolean } | null>(null);
  const seg = video.segments[i];

  async function next(ok: boolean) {
    stop();
    const all = [...clean.slice(0, i), ok];
    setClean(all);
    if (i + 1 < video.segments.length) return setI(i + 1);
    const score = Math.round((all.filter(Boolean).length / video.segments.length) * 100);
    setEnd({ score });
    if (!session) return;
    try {
      const r = await api<{ xp: number }>("/api/lo-trinh", { activity: `video-${video.id}`, score });
      setEnd({ score, xp: r.xp });
    } catch { setEnd({ score, failed: true }); }
  }
  const change = (m: Mode) => { stop(); setMode(m); setI(0); setClean([]); setEnd(null); };

  return (
    <div className="max-w-2xl mx-auto">
      <Link href="/giao-tiep/lo-trinh" className="text-sm text-slate-500">← Lộ trình</Link>
      <h1 className="text-xl font-bold mt-1">{video.vi}</h1>
      <p className="text-sm text-slate-500 mb-4">{video.title}</p>
      <div className="flex gap-1 bg-slate-200/60 p-1 rounded-xl mb-4">
        {([["write", "Nghe và chép"], ["dub", "Lồng tiếng"]] as const).map(([k, l]) => (
          <button key={k} aria-pressed={mode === k} onClick={() => change(k)} className={`flex-1 rounded-lg py-2 text-sm font-semibold ${mode === k ? "bg-white shadow text-indigo-700" : "text-slate-600"}`}>{l}</button>
        ))}
      </div>
      <div ref={box} className="aspect-video rounded-xl overflow-hidden bg-slate-900 mb-4 [&_iframe]:w-full [&_iframe]:h-full" />
      {state === "error" ? (
        <p className="card p-4">Không phát được video ở đây. Kiểm tra mạng rồi tải lại trang, hoặc <a className="text-indigo-700 underline" href={`https://www.youtube.com/watch?v=${video.youtube}`} target="_blank" rel="noreferrer">xem trên YouTube</a>.</p>
      ) : end && mode === "write" ? (
        <div className="card p-6 text-center">
          <p className="text-3xl font-bold">{clean.filter(Boolean).length}/{video.segments.length}</p>
          <p className="text-slate-600">đoạn chép đúng mà không mở gợi ý{end.xp ? `, +${end.xp} XP` : ""}</p>
          {end.failed && <p className="text-sm text-rose-700 mt-2">Chưa lưu được kết quả, có thể do mạng.</p>}
          {!session && <p className="text-sm text-slate-500 mt-2"><Link href="/login" className="text-indigo-700 underline">Đăng nhập</Link> để lưu điểm.</p>}
          <div className="flex flex-col gap-2 mt-5">
            <button className="btn-primary" onClick={() => change("dub")}>Sang phần lồng tiếng</button>
            <button className="btn-ghost" onClick={() => change("write")}>Chép lại từ đầu</button>
          </div>
        </div>
      ) : mode === "write" ? (
        <Write key={i} seg={seg} i={i} n={video.segments.length} ready={state === "ready"} play={playSegment} onNext={next} />
      ) : (
        <Dub key={i} seg={seg} i={i} n={video.segments.length} ready={state === "ready"} play={playSegment} stop={stop} onNext={() => { stop(); setI((i + 1) % video.segments.length); }} />
      )}
      <p className="text-xs text-slate-500 mt-5">Video: <a className="underline" href={video.page} target="_blank" rel="noreferrer">VOA Learning English, learningenglish.voanews.com</a>. Bản dịch và cách chia đoạn do Lexi làm.</p>
    </div>
  );
}

type Play = (from: number, to: number, o?: { rate?: number; muted?: boolean }) => Promise<void>;

function Write({ seg, i, n, ready, play, onNext }: { seg: Segment; i: number; n: number; ready: boolean; play: Play; onNext: (clean: boolean) => void }) {
  const [text, setText] = useState("");
  const [res, setRes] = useState<Check | null>(null);
  const [hint, setHint] = useState(0); // 0 ẩn, 1 chữ cái đầu, 2 đáp án
  const [slip, setSlip] = useState(false);
  const words = seg.en.split(/\s+/);
  const done = !!res?.ok || hint === 2;
  const submit = () => { if (!text.trim()) return; const r = check(text, seg.en); setRes(r); if (!r.ok) setSlip(true); };
  return (
    <div className="card p-5">
      <p className="text-sm text-slate-500 mb-3">Đoạn {i + 1}/{n}. Nghe rồi viết lại bằng tiếng Anh, nghe bao nhiêu lần cũng được.</p>
      <div className="flex flex-wrap gap-2 mb-4">
        <button className="btn-primary" disabled={!ready} onClick={() => play(seg.from, seg.to)}>▶ Nghe đoạn này</button>
        <button className="btn-ghost" disabled={!ready} onClick={() => play(seg.from, seg.to, { rate: 0.75 })}>🐢 Chậm</button>
      </div>
      <textarea className="input min-h-24 text-lg" aria-label="Viết lại câu bạn nghe được" placeholder="Viết những gì bạn nghe được" value={text} disabled={done}
        onChange={(e) => { setText(e.target.value); setRes(null); }} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); } }}
        autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} />
      {res && !res.ok && !done && (
        <div className="mt-3 rounded-xl bg-rose-50 p-3">
          <p className="text-lg">{words.map((w, k) => <span key={k} className={k < res.matched ? "text-emerald-700" : k === res.matched ? "text-rose-600 font-bold" : "text-slate-400"}>{k < res.matched ? w : mask(w)} </span>)}</p>
          <p className="text-sm text-rose-700 mt-1">{res.matched >= words.length ? "Câu của bạn thừa từ ở cuối." : `Từ thứ ${res.matched + 1} chưa đúng.`} Nghe lại rồi sửa nhé.</p>
        </div>
      )}
      {hint === 1 && !done && <p className="mt-3 rounded-xl bg-amber-50 p-3 text-lg">{words.map((w) => w.replace(/[A-Za-z0-9]/g, (c, k) => (k === w.search(/[A-Za-z0-9]/) ? c : "_"))).join("  ")}</p>}
      {done && <div className={`mt-3 rounded-xl p-3 ${res?.ok ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-900"}`}><b>{seg.en}</b><p className="text-sm mt-1">{seg.vi}</p></div>}
      {done ? <button className="btn-primary w-full mt-4" onClick={() => onNext(!!res?.ok && !slip && hint === 0)}>{i + 1 < n ? "Đoạn tiếp →" : "Xem kết quả"}</button> : (
        <div className="flex gap-2 mt-4">
          <button className="btn-ghost" onClick={() => setHint(hint + 1)}>{hint === 0 ? "Mở gợi ý" : "Xem đáp án"}</button>
          <button className="btn-primary flex-1" disabled={!text.trim()} onClick={submit}>Kiểm tra</button>
        </div>
      )}
    </div>
  );
}

function Dub({ seg, i, n, ready, play, stop, onNext }: { seg: Segment; i: number; n: number; ready: boolean; play: Play; stop: () => void; onNext: () => void }) {
  const dub = useDub();
  const [show, setShow] = useState(false);
  const [clip, setClip] = useState<string | null>(null);
  const [busy, setBusy] = useState<"" | "rec" | "play">("");
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);

  async function record() {
    if (!(await dub.open())) return;
    setBusy("rec");
    const [url] = await Promise.all([dub.clip((seg.to - seg.from) * 1000 + 1200), play(seg.from, seg.to, { muted: true })]);
    dub.close();
    if (alive.current) { setClip(url); setBusy(""); }
  }
  async function replay() {
    if (!clip) return;
    setBusy("play");
    await Promise.all([play(seg.from, seg.to, { muted: true }), dub.play(clip)]);
    if (alive.current) setBusy("");
  }
  return (
    <div className="card p-5">
      <p className="text-sm text-slate-500 mb-3">Đoạn {i + 1}/{n}. Nghe mẫu, rồi thu giọng bạn khi video chạy không tiếng.</p>
      <p className="text-lg font-semibold">{seg.vi}</p>
      {show ? <p className="text-indigo-700 font-semibold mt-1">{seg.en}</p> : <button className="text-sm text-indigo-700 underline mt-1" onClick={() => setShow(true)}>Hiện câu tiếng Anh</button>}
      <div className="flex flex-wrap gap-2 mt-4">
        <button className="btn-ghost" disabled={!ready || !!busy} onClick={() => play(seg.from, seg.to)}>▶ Nghe mẫu</button>
        <button className="btn-primary" disabled={!ready || !!busy} onClick={record}>🎙️ {busy === "rec" ? "Đang thu, nói đi" : clip ? "Thu lại" : "Lồng tiếng"}</button>
        {clip && <button className="btn-ghost" disabled={!!busy} onClick={replay}>▶ Xem bản của mình</button>}
        {busy && <button className="btn-ghost" onClick={() => { dub.stopClip(); dub.close(); stop(); setBusy(""); }}>■ Dừng</button>}
      </div>
      {dub.error && <p className="text-sm text-rose-600 mt-3">{dub.error}</p>}
      <p className="text-xs text-slate-500 mt-3">Bản thu chỉ nằm trên máy bạn, không gửi đi đâu.</p>
      <button className="btn-ghost w-full mt-4" disabled={!!busy} onClick={onNext}>{i + 1 < n ? "Đoạn tiếp →" : "Quay lại đoạn 1"}</button>
    </div>
  );
}
