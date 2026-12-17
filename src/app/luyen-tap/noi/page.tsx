"use client";
import { useEffect, useState } from "react";
import { LESSONS } from "@/data/listening";
import { SPEAKING, type SpeakingTask } from "@/data/prompts";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { LEVEL_COLOR } from "@/lib/labels";
import { useRecognition } from "@/lib/recognition";
import { randomSample } from "@/lib/shuffle";
import { speakTTS } from "@/lib/speech";
import { diffWords, similarity } from "@/lib/textmatch";
import LoginPrompt from "@/components/LoginPrompt";
import { Bar } from "@/components/convo/Exercises";
import { SelfCheck } from "@/components/practice/Practice";
import { AiNote, GradeView, ScoreBadge, SelfGrade, bestOf, useGrader, useSkill, type SkillInfo } from "@/components/skills/Grading";

const GROUPS = [
  { id: "basic", label: "Cơ bản (A1–A2)", levels: ["A1", "A2"] },
  { id: "mid", label: "Trung cấp (B1–B2)", levels: ["B1", "B2"] },
];

function sentencePool(levels: string[]) {
  const out: string[] = [];
  for (const l of LESSONS) {
    if (!l.lines || !levels.includes(l.level)) continue;
    for (const x of l.lines) {
      const n = x.en.split(" ").length;
      if (n >= 4 && n <= 18) out.push(x.en);
    }
  }
  return out;
}

export default function Page() {
  const { data: session, isPending } = useSession();
  const skill = useSkill(!!session);
  const [mode, setMode] = useState<"read" | "answer">("read");
  const [read, setRead] = useState<{ group: string; lines: string[] } | null>(null);
  const [task, setTask] = useState<SpeakingTask | null>(null);
  if (isPending) return null;
  if (!session) return <LoginPrompt what="luyện nói và được chấm điểm" />;
  const back = () => { setRead(null); setTask(null); skill.reload(); };
  if (read) return <ReadAloud group={read.group} lines={read.lines} onBack={back} />;
  if (task) return <Answer task={task} info={skill.data} onBack={back} onSaved={skill.reload} />;
  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Luyện nói</h1>
      <p className="text-slate-500 text-sm mb-4">Nói vào micro, web nhận giọng của bạn thành chữ rồi chấm điểm. Dùng Google Chrome hoặc Microsoft Edge để nhận giọng tốt nhất.</p>
      <div className="flex gap-2 mb-5">
        {([["read", "🗣️ Đọc to câu mẫu"], ["answer", "💬 Trả lời câu hỏi"]] as const).map(([m, l]) => (
          <button key={m} onClick={() => setMode(m)}
            className={`rounded-xl px-3 py-2 text-sm font-semibold border ${mode === m ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-300 text-slate-700"}`}>{l}</button>
        ))}
      </div>
      {mode === "read" ? (
        <div>
          <p className="text-sm text-slate-600 mb-3">Mỗi lượt có 8 câu. Nghe mẫu, đọc to theo, web sẽ tô xanh những từ bạn đọc đúng và đỏ những từ chưa nghe rõ.</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {GROUPS.map((gr) => (
              <button key={gr.id} className="card p-5 text-left hover:border-indigo-300"
                onClick={() => setRead({ group: gr.id, lines: randomSample(sentencePool(gr.levels), 8) })}>
                <div className="flex justify-between items-center">
                  <h2 className="font-semibold">{gr.label}</h2>
                  <ScoreBadge best={bestOf(skill.data, "read", `read-${gr.id}`)} />
                </div>
                <p className="text-sm text-slate-600">Câu lấy từ các bài nghe trình độ {gr.levels.join(", ")}</p>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <p className="text-sm text-slate-600 mb-2">Nghe câu hỏi, bấm micro và trả lời bằng tiếng Anh trong vài câu. AI sẽ chấm ý, ngữ pháp, từ vựng và gợi ý câu trả lời hay hơn.</p>
          <div className="mb-4"><AiNote info={skill.data} /></div>
          <div className="grid sm:grid-cols-2 gap-3">
            {SPEAKING.map((s) => (
              <button key={s.id} onClick={() => setTask(s)} className="card p-4 text-left hover:border-indigo-300">
                <div className="flex gap-2 items-center mb-1 flex-wrap">
                  <span className={`chip ${LEVEL_COLOR[s.level]}`}>{s.level}</span>
                  <span className="chip bg-slate-100 text-slate-600">{s.part}</span>
                  <ScoreBadge best={bestOf(skill.data, "speak", s.id)} />
                </div>
                <p className="font-semibold">{s.question}</p>
                <p className="text-sm text-slate-600">{s.vi}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MicButton({ listening, onClick, label }: { listening: boolean; onClick: () => void; label: string }) {
  return (
    <div className="text-center">
      <button onClick={onClick}
        className={`w-20 h-20 rounded-full text-3xl text-white shadow-lg transition ${listening ? "bg-rose-500 animate-pulse" : "bg-indigo-600 hover:bg-indigo-700"}`}
        aria-label={listening ? "Dừng" : "Bấm để nói"}>🎤</button>
      <p className="text-sm text-slate-500 mt-2">{listening ? "Đang nghe... bấm để dừng" : label}</p>
    </div>
  );
}

function NoMic({ rec }: { rec: ReturnType<typeof useRecognition> }) {
  return (
    <>
      {rec.error || `${rec.unsupportedBrowser ? `Trình duyệt ${rec.unsupportedBrowser}` : "Trình duyệt này"} không có dịch vụ nhận giọng nói. Hãy mở web bằng Google Chrome hoặc Microsoft Edge.`}
    </>
  );
}

/* ---------- read aloud ---------- */
function ReadAloud({ group, lines, onBack }: { group: string; lines: string[]; onBack: () => void }) {
  const rec = useRecognition();
  const [i, setI] = useState(0);
  const [heard, setHeard] = useState<string | null>(null);
  const [scores, setScores] = useState<number[]>([]);
  const [saved, setSaved] = useState(false);
  const line = lines[i];
  const finished = i >= lines.length;
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  const cur = scores[i];

  useEffect(() => {
    if (!finished || saved) return;
    let live = true;
    api("/api/skill", { kind: "read", taskId: `read-${group}`, score: avg }).catch(() => {}).finally(() => live && setSaved(true));
    return () => { live = false; };
  }, [finished, saved, group, avg]);

  function setScore(s: number) {
    const next = [...scores];
    next[i] = Math.max(next[i] ?? 0, s);
    setScores(next);
  }
  async function record() {
    const alts = await rec.listen();
    if (!alts.length) return;
    const best = alts.map((a) => ({ a, s: similarity(a, line) })).sort((x, y) => y.s - x.s)[0];
    setHeard(best.a);
    setScore(Math.round(best.s * 100));
  }
  function next() { setHeard(null); setI(i + 1); }

  if (finished) {
    return (
      <div className="card p-8 text-center max-w-lg mx-auto">
        <div className="text-5xl mb-2">{avg >= 80 ? "🎉" : avg >= 50 ? "👍" : "💪"}</div>
        <p className="text-4xl font-bold text-indigo-600">{avg} điểm</p>
        <p className="text-slate-600 mt-2">Điểm trung bình phát âm của {lines.length} câu.</p>
        <button className="btn-primary mt-5" onClick={onBack}>Xong</button>
      </div>
    );
  }
  const micOk = rec.supported && !rec.serviceDown;
  return (
    <div className="max-w-2xl mx-auto">
      <button className="text-sm text-slate-500 mb-3" onClick={onBack}>← Luyện nói</button>
      <Bar i={i} n={lines.length} />
      <div className="card p-6 text-center">
        <p className="text-sm text-slate-500 mb-2">Đọc to câu này</p>
        <p className="text-xl font-semibold mb-3">
          {heard === null ? line : diffWords(heard, line).map((w, k) => (
            <span key={k} className={w.ok ? "text-emerald-600" : "text-rose-600 underline decoration-dotted"}>{w.w} </span>
          ))}
        </p>
        <div className="flex justify-center gap-2 mb-5">
          <button className="btn-ghost !py-1 text-sm" onClick={() => speakTTS(line)}>🔊 Nghe mẫu</button>
          <button className="btn-ghost !py-1 text-sm" onClick={() => speakTTS(line, { rate: 0.6 })}>🐢 Chậm</button>
        </div>
        {micOk ? (
          <>
            <MicButton listening={rec.listening} onClick={rec.listening ? rec.stop : record} label={heard === null ? "Bấm micro rồi đọc câu trên" : "Bấm để đọc lại"} />
            {rec.error && <p className="text-sm text-rose-600 mt-2 text-left">{rec.error}</p>}
            {heard !== null && (
              <div className="mt-4 text-left">
                <p className="text-sm text-slate-500">Web nghe được: <b className="text-slate-800">&quot;{heard}&quot;</b></p>
                <p className={`text-lg font-bold mt-1 ${cur >= 80 ? "text-emerald-600" : cur >= 50 ? "text-amber-600" : "text-rose-600"}`}>{cur} điểm {cur >= 80 ? "· Tốt lắm!" : "· Nghe mẫu và thử lại nhé"}</p>
              </div>
            )}
          </>
        ) : (
          <SelfCheck key={i} text={line} note={rec.error || "Trình duyệt này không nhận được giọng nói (hãy dùng Chrome hoặc Edge)."}
            onAnswer={(ok) => setScore(ok ? 90 : 40)} />
        )}
        <div className="flex gap-2 mt-5">
          {cur === undefined && <button className="btn-ghost flex-1" onClick={() => { setScore(0); next(); }}>Bỏ qua</button>}
          {cur !== undefined && <button className="btn-primary flex-1" onClick={next}>{i === lines.length - 1 ? "Xem kết quả" : "Câu tiếp →"}</button>}
        </div>
      </div>
    </div>
  );
}

/* ---------- answer a question ---------- */
function Answer({ task, info, onBack, onSaved }: { task: SpeakingTask; info: SkillInfo | null; onBack: () => void; onSaved: () => void }) {
  const rec = useRecognition();
  const g = useGrader();
  const [text, setText] = useState("");
  const [showVi, setShowVi] = useState(false);
  const [showSample, setShowSample] = useState(false);
  useEffect(() => { speakTTS(task.question, { voice: 1 }); }, [task]);
  async function record() {
    const alts = await rec.listen();
    if (alts[0]) setText((t) => (t ? `${t} ${alts[0]}` : alts[0]));
  }
  const out = g.out;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const micOk = rec.supported && !rec.serviceDown;
  return (
    <div className="max-w-3xl">
      <button className="text-sm text-slate-500 mb-3" onClick={onBack}>← Luyện nói</button>
      <div className="card p-5 mb-4">
        <div className="flex gap-2 items-center mb-2 flex-wrap">
          <span className={`chip ${LEVEL_COLOR[task.level]}`}>{task.level}</span>
          <span className="chip bg-slate-100 text-slate-600">{task.part}</span>
        </div>
        <div className="flex gap-2 items-start">
          <button className="text-2xl" onClick={() => speakTTS(task.question, { voice: 1 })} aria-label="Nghe câu hỏi">🔊</button>
          <h1 className="text-xl font-bold">{task.question}</h1>
        </div>
        <button className="text-sm text-indigo-600 mt-2" onClick={() => setShowVi(!showVi)}>{showVi ? "Ẩn" : "Xem"} nghĩa và gợi ý</button>
        {showVi && <p className="text-sm text-slate-600 mt-1">{task.vi}<br />💡 {task.tips}</p>}
      </div>
      {!out && (
        <div className="card p-5">
          {micOk ? (
            <>
              <MicButton listening={rec.listening} onClick={rec.listening ? rec.stop : record} label={text ? "Bấm để nói tiếp" : "Bấm micro rồi trả lời (có thể nói nhiều lần)"} />
              {rec.error && <p className="text-sm text-rose-600 mt-2">{rec.error}</p>}
            </>
          ) : (
            <p className="text-sm text-amber-800 bg-amber-50 rounded-lg p-2"><NoMic rec={rec} /> Tạm thời bạn có thể gõ câu trả lời vào ô bên dưới.</p>
          )}
          <p className="text-sm text-slate-500 mt-4 mb-1">Câu trả lời của bạn ({words} từ){micOk && ", có thể sửa chữ nếu web nghe nhầm"}:</p>
          <textarea className="input min-h-32" value={text} onChange={(e) => setText(e.target.value)} disabled={g.busy}
            placeholder={micOk ? "Những gì bạn nói sẽ hiện ở đây..." : "Gõ câu trả lời bằng tiếng Anh..."} />
          <div className="flex gap-2 mt-3">
            <button className="btn-ghost" disabled={!text || g.busy} onClick={() => setText("")}>Xóa</button>
            <button className="btn-primary flex-1" disabled={words < 3 || g.busy || rec.listening} onClick={() => g.grade("speak", task.id, text)}>
              {g.busy ? "AI đang chấm..." : "Nộp câu trả lời"}
            </button>
          </div>
          {g.error && <p className="text-sm text-rose-600 mt-2">{g.error}</p>}
          {!info?.aiEnabled && <div className="mt-3"><AiNote info={info} /></div>}
        </div>
      )}
      {out && (
        <div>
          <p className="text-sm text-slate-500 mb-3">Bạn đã trả lời: <i className="text-slate-800">&quot;{text}&quot;</i></p>
          {out.ai ? <GradeView r={out.result} xp={out.xp} left={out.left} /> : <SelfGrade sample={task.sample} kind="speak" taskId={task.id} onSaved={onSaved} />}
          {out.ai && (
            <div className="card p-5 mt-4">
              <button className="font-semibold" onClick={() => setShowSample(!showSample)}>{showSample ? "▾" : "▸"} Câu trả lời mẫu</button>
              {showSample && <p className="text-slate-800 mt-2">{task.sample} <button onClick={() => speakTTS(task.sample)}>🔊</button></p>}
            </div>
          )}
          <div className="flex gap-2 mt-4">
            <button className="btn-ghost flex-1" onClick={() => { g.reset(); setText(""); }}>🎤 Trả lời lại</button>
            <button className="btn-primary flex-1" onClick={onBack}>Câu hỏi khác</button>
          </div>
        </div>
      )}
    </div>
  );
}
