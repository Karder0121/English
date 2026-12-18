"use client";
import { useState } from "react";
import { WRITING, type WritingTask } from "@/data/prompts";
import { useSession } from "@/lib/auth-client";
import { LEVEL_COLOR } from "@/lib/labels";
import LoginPrompt from "@/components/LoginPrompt";
import ForumMaterials from "@/components/ForumMaterials";
import { AiNote, GradeView, ScoreBadge, SelfGrade, bestOf, useGrader, useSkill } from "@/components/skills/Grading";

export default function Page() {
  const { data: session, isPending } = useSession();
  const skill = useSkill(!!session);
  const [task, setTask] = useState<WritingTask | null>(null);
  if (isPending) return null;
  if (!session) return <LoginPrompt what="luyện viết và được chấm bài" />;
  if (task) return <Writer task={task} info={skill.data} onBack={() => { setTask(null); skill.reload(); }} onSaved={skill.reload} />;
  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Luyện viết</h1>
      <p className="text-slate-500 text-sm mb-3">Chọn một đề, viết bài bằng tiếng Anh rồi nộp. AI sẽ chấm điểm, chỉ ra lỗi, giải thích bằng tiếng Việt và viết lại bài cho hay hơn.</p>
      <div className="mb-5"><AiNote info={skill.data} /></div>
      <ForumMaterials group="IELTS" />
      <div className="grid sm:grid-cols-2 gap-3">
        {WRITING.map((w) => (
          <button key={w.id} onClick={() => setTask(w)} className="card p-4 text-left hover:border-indigo-300">
            <div className="flex gap-2 items-center mb-1 flex-wrap">
              <span className={`chip ${LEVEL_COLOR[w.level]}`}>{w.level}</span>
              <span className="chip bg-slate-100 text-slate-600">{w.type}</span>
              <ScoreBadge best={bestOf(skill.data, "write", w.id)} />
            </div>
            <h2 className="font-semibold">{w.title}</h2>
            <p className="text-sm text-slate-600">{w.vi}</p>
            <p className="text-xs text-slate-400 mt-1">{w.minWords}–{w.maxWords} từ</p>
          </button>
        ))}
      </div>
    </div>
  );
}

function Writer({ task, info, onBack, onSaved }: { task: WritingTask; info: ReturnType<typeof useSkill>["data"]; onBack: () => void; onSaved: () => void }) {
  const [text, setText] = useState("");
  const [showVi, setShowVi] = useState(false);
  const g = useGrader();
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const tooShort = words < Math.ceil(task.minWords / 2);
  const out = g.out;
  const done = out !== null;
  return (
    <div className="max-w-3xl">
      <button className="text-sm text-slate-500 mb-3" onClick={onBack}>← Các đề viết</button>
      <div className="card p-5 mb-4">
        <div className="flex gap-2 items-center mb-2 flex-wrap">
          <span className={`chip ${LEVEL_COLOR[task.level]}`}>{task.level}</span>
          <span className="chip bg-slate-100 text-slate-600">{task.type}</span>
          <span className="text-xs text-slate-400">{task.minWords}–{task.maxWords} từ</span>
        </div>
        <h1 className="text-xl font-bold mb-2">{task.title}</h1>
        <p className="text-slate-800">{task.task}</p>
        <button className="text-sm text-indigo-600 mt-2" onClick={() => setShowVi(!showVi)}>{showVi ? "Ẩn" : "Xem"} đề tiếng Việt</button>
        {showVi && <p className="text-sm text-slate-600 mt-1">{task.vi}</p>}
      </div>
      <textarea className="input min-h-64 font-[inherit] leading-relaxed" value={text} disabled={done || g.busy}
        onChange={(e) => setText(e.target.value)} placeholder="Viết bài của bạn bằng tiếng Anh ở đây..." spellCheck={false} />
      <div className="flex justify-between items-center mt-2 text-sm">
        <span className={words > task.maxWords * 1.3 || (words > 0 && words < task.minWords) ? "text-amber-600" : "text-slate-500"}>
          {words} từ {words > 0 && words < task.minWords && `(nên viết ít nhất ${task.minWords})`}
        </span>
        {!done && (
          <button className="btn-primary" disabled={tooShort || g.busy} onClick={() => g.grade("write", task.id, text)}>
            {g.busy ? "AI đang chấm bài..." : "Nộp bài"}
          </button>
        )}
      </div>
      {g.busy && <p className="text-sm text-slate-500 mt-2">Thường mất khoảng 10–30 giây.</p>}
      {g.error && <p className="text-sm text-rose-600 mt-2">{g.error}</p>}
      {!info?.aiEnabled && !done && <div className="mt-3"><AiNote info={info} /></div>}
      {out && (
        <div className="mt-5">
          {out.ai ? <GradeView r={out.result} xp={out.xp} left={out.left} /> : <SelfGrade sample={task.sample} kind="write" taskId={task.id} onSaved={onSaved} />}
          {out.ai && (
            <details className="card p-5 mt-4">
              <summary className="font-semibold cursor-pointer">Xem bài mẫu</summary>
              <p className="whitespace-pre-line text-slate-800 mt-2">{task.sample}</p>
            </details>
          )}
          <div className="flex gap-2 mt-4">
            <button className="btn-ghost flex-1" onClick={() => g.reset()}>✏️ Sửa bài và nộp lại</button>
            <button className="btn-primary flex-1" onClick={onBack}>Chọn đề khác</button>
          </div>
        </div>
      )}
    </div>
  );
}
