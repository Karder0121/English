"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { LEVEL_COLOR, LEVEL_DESC } from "@/lib/labels";
import LoginPrompt from "@/components/LoginPrompt";

type VocabItem = { id: string; word: string };
type GQ = { id: string; level: string; q: string; options: string[] };
type Result = {
  level: string;
  total: number;
  falseAlarmRate: number;
  vocabByLevel: { level: string; score: number }[];
  grammarByLevel: { level: string; score: number }[];
};

export default function Placement() {
  const { data: session, isPending } = useSession();
  const [stage, setStage] = useState<"intro" | "vocab" | "grammar" | "saving" | "result">("intro");
  const [test, setTest] = useState<{ vocab: VocabItem[]; grammar: GQ[] } | null>(null);
  const [vi, setVi] = useState(0);
  const [gi, setGi] = useState(0);
  const [vocabAns, setVocabAns] = useState<{ id: string; yes: boolean }[]>([]);
  const [grammarAns, setGrammarAns] = useState<{ id: string; choice: number }[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    api<{ vocab: VocabItem[]; grammar: GQ[] }>("/api/placement").then(setTest);
  }, []);

  if (isPending) return null;
  if (!session) return <LoginPrompt what="làm bài test trình độ" />;

  async function finish(gAns: { id: string; choice: number }[]) {
    setStage("saving");
    try {
      const r = await api<Result>("/api/placement", { vocab: vocabAns, grammar: gAns });
      setResult(r);
      setStage("result");
    } catch (e) {
      setErr((e as Error).message);
      setStage("grammar");
    }
  }

  if (stage === "intro")
    return (
      <div className="card p-6 md:p-8 max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-2">Bài test trình độ đầu vào</h1>
        <p className="text-slate-600 mb-4">Khoảng 10 phút, gồm 2 phần. Kết quả giúp Lexi chọn từ vựng đúng trình độ cho bạn.</p>
        <ol className="space-y-3 mb-6 text-slate-700">
          <li><b>Phần 1 – Từ vựng ({test?.vocab.length ?? 62} từ):</b> với mỗi từ, chọn <i>&quot;Tôi biết&quot;</i> nếu bạn hiểu nghĩa của nó. Lưu ý: có một số <b>từ giả</b> không tồn tại để kiểm tra việc đoán mò, đừng chọn bừa nhé.</li>
          <li><b>Phần 2 – Ngữ pháp ({test?.grammar.length ?? 20} câu):</b> chọn đáp án đúng để điền vào chỗ trống, độ khó tăng dần.</li>
        </ol>
        <p className="text-xs text-slate-500 mb-6">Phương pháp: test Yes/No từ vựng (theo X_Lex/Y_Lex của Paul Meara) với từ lấy từ danh sách CEFR-J, kết hợp câu hỏi ngữ pháp theo khung CEFR. Đây là ước lượng để xếp lộ trình, không phải chứng chỉ chính thức.</p>
        <button className="btn-primary w-full md:w-auto" disabled={!test} onClick={() => setStage("vocab")}>Bắt đầu</button>
      </div>
    );

  if (stage === "vocab" && test) {
    const item = test.vocab[vi];
    const answer = (yes: boolean) => {
      setVocabAns((a) => [...a, { id: item.id, yes }]);
      if (vi + 1 < test.vocab.length) setVi(vi + 1);
      else setStage("grammar");
    };
    return (
      <div className="max-w-xl mx-auto">
        <Progress label="Phần 1 · Từ vựng" value={vi} total={test.vocab.length} />
        <div className="card p-10 text-center mt-4">
          <p className="text-sm text-slate-500 mb-4">Bạn có biết nghĩa của từ này không?</p>
          <div className="text-4xl md:text-5xl font-bold mb-8 break-words">{item.word}</div>
          <div className="grid grid-cols-2 gap-3">
            <button className="btn-ghost py-4 text-lg" onClick={() => answer(false)}>Không biết</button>
            <button className="btn-primary py-4 text-lg" onClick={() => answer(true)}>Tôi biết</button>
          </div>
        </div>
      </div>
    );
  }

  if ((stage === "grammar" || stage === "saving") && test) {
    const q = test.grammar[gi];
    const pick = (choice: number) => {
      const next = [...grammarAns, { id: q.id, choice }];
      setGrammarAns(next);
      if (gi + 1 < test.grammar.length) setGi(gi + 1);
      else finish(next);
    };
    return (
      <div className="max-w-xl mx-auto">
        <Progress label="Phần 2 · Ngữ pháp" value={gi} total={test.grammar.length} />
        <div className="card p-6 md:p-8 mt-4">
          <p className="text-xl md:text-2xl font-medium mb-6">{q.q}</p>
          <div className="grid gap-3">
            {q.options.map((o, i) => (
              <button key={i} disabled={stage === "saving"} className="btn-ghost justify-start text-left py-3" onClick={() => pick(i)}>
                <span className="text-slate-400 w-5">{"ABCD"[i]}</span> {o}
              </button>
            ))}
          </div>
          {stage === "saving" && <p className="mt-4 text-slate-500">Đang chấm điểm...</p>}
          {err && <p className="mt-4 text-rose-600">{err}</p>}
        </div>
      </div>
    );
  }

  if (stage === "result" && result)
    return (
      <div className="max-w-2xl mx-auto card p-6 md:p-8">
        <p className="text-slate-500">Trình độ đề xuất của bạn</p>
        <div className="flex items-center gap-3 my-2">
          <span className={`chip text-2xl px-4 py-1 ${LEVEL_COLOR[result.level]}`}>{result.level}</span>
          <span className="text-xl font-semibold">{LEVEL_DESC[result.level]}</span>
        </div>
        <p className="text-slate-600 mb-6">Lexi sẽ bắt đầu cho bạn học từ vựng ở trình độ {result.level}. Bạn có thể đổi trình độ bất cứ lúc nào trong trang Học.</p>
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <Bars title="Từ vựng" rows={result.vocabByLevel} />
          <Bars title="Ngữ pháp" rows={result.grammarByLevel} />
        </div>
        {result.falseAlarmRate > 25 && (
          <p className="text-sm text-amber-700 bg-amber-50 rounded-lg p-3 mb-4">
            Bạn đã chọn &quot;Tôi biết&quot; với {result.falseAlarmRate}% từ giả, nên điểm từ vựng đã bị trừ bớt. Lần sau hãy chỉ chọn những từ bạn thực sự biết nghĩa.
          </p>
        )}
        <Link href="/learn" className="btn-primary w-full md:w-auto">Bắt đầu học ngay</Link>
      </div>
    );

  return <p className="text-slate-500">Đang tải bài test...</p>;
}

function Progress({ label, value, total }: { label: string; value: number; total: number }) {
  return (
    <div>
      <div className="flex justify-between text-sm text-slate-500 mb-1">
        <span>{label}</span>
        <span>{value + 1}/{total}</span>
      </div>
      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
        <div className="h-full bg-indigo-500 transition-all" style={{ width: `${(value / total) * 100}%` }} />
      </div>
    </div>
  );
}

function Bars({ title, rows }: { title: string; rows: { level: string; score: number }[] }) {
  return (
    <div>
      <h3 className="font-semibold mb-2">{title}</h3>
      {rows.map((r) => (
        <div key={r.level} className="flex items-center gap-2 mb-1.5 text-sm">
          <span className="w-7 font-medium">{r.level}</span>
          <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
            <div className={`h-full ${r.score >= 60 ? "bg-emerald-500" : "bg-slate-400"}`} style={{ width: `${r.score}%` }} />
          </div>
          <span className="w-10 text-right text-slate-500">{r.score}%</span>
        </div>
      ))}
    </div>
  );
}
