import Link from "next/link";
import { notFound } from "next/navigation";
import { GRAMMAR, GRAMMAR_SETS, getGrammar } from "@/data/grammar";
import ExamPlayer from "@/components/exam/ExamPlayer";
import { LEVEL_COLOR } from "@/lib/labels";

export function generateStaticParams() {
  return GRAMMAR.map((g) => ({ id: g.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const g = getGrammar(id);
  if (!g) notFound();
  const set = GRAMMAR_SETS.find((s) => s.id === `gr-${g.id}`)!;
  const i = GRAMMAR.indexOf(g);
  const next = GRAMMAR[i + 1];
  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <Link href="/ngu-phap" className="text-sm text-slate-500">← Ngữ pháp</Link>
      <header>
        <span className={`chip ${LEVEL_COLOR[g.level]}`}>{g.level}</span>
        <h1 className="text-2xl font-bold mt-1">{g.title}</h1>
        <p className="text-slate-600">{g.vi}</p>
      </header>
      {g.points.map((p) => (
        <section key={p.h} className="card p-5">
          <h2 className="font-semibold mb-1">{p.h}</h2>
          <p className="text-slate-700">{p.text}</p>
          {p.ex.length > 0 && (
            <ul className="mt-3 space-y-2">
              {p.ex.map(([en, vi]) => (
                <li key={en} className="border-l-4 border-indigo-200 pl-3">
                  <p className="font-medium">{en}</p>
                  <p className="text-sm text-slate-500">{vi}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
      {g.mistakes && (
        <section className="card p-5 border-amber-200 bg-amber-50/50">
          <h2 className="font-semibold mb-2">⚠️ Lỗi hay gặp</h2>
          <ul className="space-y-3">
            {g.mistakes.map(([wrong, right, why]) => (
              <li key={wrong}>
                <p><span className="line-through text-rose-600">{wrong}</span> → <span className="text-emerald-700 font-medium">{right}</span></p>
                <p className="text-sm text-slate-600">{why}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className="pt-2">
        <ExamPlayer set={set} />
      </div>
      {next && (
        <Link href={`/ngu-phap/${next.id}`} className="card p-4 block hover:border-indigo-300">
          <span className="text-sm text-slate-500">Bài tiếp theo →</span>
          <p className="font-semibold">{next.title}</p>
        </Link>
      )}
    </div>
  );
}
