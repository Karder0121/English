"use client";
import { useState } from "react";
import { api, useApi } from "@/lib/api";
import { speakTTS } from "@/lib/speech";
import type { GradeResult } from "@/app/api/grade/route";

export type SkillInfo = { rows: { kind: string; taskId: string; best: number }[]; aiEnabled: boolean; aiLeft: number };
export function useSkill(on: boolean) {
  return useApi<SkillInfo>(on ? "/api/skill" : null);
}
export const bestOf = (info: SkillInfo | null, kind: string, id: string) =>
  info?.rows.find((r) => r.kind === kind && r.taskId === id)?.best;

export function ScoreBadge({ best }: { best?: number }) {
  if (best === undefined) return null;
  const c = best >= 80 ? "bg-emerald-100 text-emerald-700" : best >= 50 ? "bg-amber-100 text-amber-700" : "bg-rose-100 text-rose-700";
  return <span className={`chip ${c}`}>{best} điểm</span>;
}

type Outcome = { ai: true; xp: number; result: GradeResult; left: number } | { ai: false };

// Sends an answer to the AI grader. Returns null and sets error when it fails.
export function useGrader() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [out, setOut] = useState<Outcome | null>(null);
  async function grade(kind: "write" | "speak", taskId: string, text: string) {
    setBusy(true);
    setError("");
    try {
      setOut(await api<Outcome>("/api/grade", { kind, taskId, text }));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return { busy, error, out, grade, reset: () => { setOut(null); setError(""); } };
}

export function AiNote({ info }: { info: SkillInfo | null }) {
  if (!info) return null;
  return info.aiEnabled ? (
    <p className="text-xs text-slate-500">🤖 Bài sẽ được AI chấm và sửa lỗi. Hôm nay bạn còn <b>{info.aiLeft}</b> lượt chấm bằng AI.</p>
  ) : (
    <p className="text-xs text-amber-800 bg-amber-50 rounded-lg p-2">🤖 Chấm bằng AI chưa được bật trên web này. Bạn vẫn luyện được: sau khi nộp bài, web sẽ hiện bài mẫu để bạn tự so sánh và tự chấm.</p>
  );
}

export function GradeView({ r, xp, left }: { r: GradeResult; xp: number; left: number }) {
  const color = r.score >= 80 ? "text-emerald-600" : r.score >= 50 ? "text-amber-600" : "text-rose-600";
  return (
    <div className="space-y-4">
      <div className="card p-5 flex gap-5 items-center">
        <div className="text-center shrink-0">
          <div className={`text-5xl font-bold ${color}`}>{r.score}</div>
          <div className="text-xs text-slate-500">/ 100</div>
        </div>
        <div>
          <p className="text-sm"><span className="chip bg-indigo-100 text-indigo-700 mr-2">Trình độ ước tính: {r.level}</span><span className="chip bg-amber-100 text-amber-700">+{xp} XP</span></p>
          <p className="mt-2 text-slate-700">{r.summary}</p>
        </div>
      </div>
      {r.criteria.length > 0 && (
        <div className="card p-5">
          <h3 className="font-semibold mb-3">Điểm theo tiêu chí</h3>
          <div className="space-y-3">
            {r.criteria.map((c) => (
              <div key={c.name}>
                <div className="flex justify-between text-sm font-semibold"><span>{c.name}</span><span>{c.score}/10</span></div>
                <div className="h-2 bg-slate-100 rounded-full mt-1"><div className="h-2 bg-indigo-500 rounded-full" style={{ width: `${Math.max(0, Math.min(10, c.score)) * 10}%` }} /></div>
                <p className="text-sm text-slate-600 mt-1">{c.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      {r.corrections.length > 0 && (
        <div className="card p-5">
          <h3 className="font-semibold mb-3">Lỗi cần sửa</h3>
          <ul className="space-y-3">
            {r.corrections.map((c, i) => (
              <li key={i} className="text-sm">
                <p><span className="line-through text-rose-600">{c.original}</span> → <b className="text-emerald-700">{c.corrected}</b></p>
                <p className="text-slate-600">{c.explanation}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="card p-5">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold">Bài đã sửa và nâng cấp</h3>
          <button className="btn-ghost !py-1 text-sm" onClick={() => speakTTS(r.improved)}>🔊 Nghe</button>
        </div>
        <p className="whitespace-pre-line text-slate-800">{r.improved}</p>
      </div>
      {r.tips.length > 0 && (
        <div className="card p-5">
          <h3 className="font-semibold mb-2">Lần sau bạn nên</h3>
          <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">{r.tips.map((t, i) => <li key={i}>{t}</li>)}</ul>
        </div>
      )}
      <p className="text-xs text-slate-400">Còn {left} lượt chấm bằng AI hôm nay. Điểm do AI ước tính, chỉ để tham khảo.</p>
    </div>
  );
}

// Shown when AI grading is off: sample answer + self-assessment.
export function SelfGrade({ sample, kind, taskId, onSaved }: { sample: string; kind: "write" | "speak"; taskId: string; onSaved: () => void }) {
  const [saved, setSaved] = useState<number | null>(null);
  const levels = [{ s: 40, l: "Còn nhiều lỗi" }, { s: 70, l: "Khá ổn" }, { s: 90, l: "Gần giống bài mẫu" }];
  return (
    <div className="space-y-4">
      <div className="card p-5">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold">Bài mẫu để bạn so sánh</h3>
          <button className="btn-ghost !py-1 text-sm" onClick={() => speakTTS(sample)}>🔊 Nghe</button>
        </div>
        <p className="whitespace-pre-line text-slate-800">{sample}</p>
      </div>
      <div className="card p-5">
        <h3 className="font-semibold mb-2">Bạn tự chấm bài của mình</h3>
        {saved === null ? (
          <div className="grid sm:grid-cols-3 gap-2">
            {levels.map((x) => (
              <button key={x.s} className="btn-ghost" onClick={async () => {
                setSaved(x.s);
                await api("/api/skill", { kind, taskId, score: x.s }).catch(() => {});
                onSaved();
              }}>{x.l}</button>
            ))}
          </div>
        ) : <p className="text-sm text-emerald-700">Đã lưu kết quả. Bạn có thể làm lại để tiến bộ hơn.</p>}
      </div>
    </div>
  );
}
