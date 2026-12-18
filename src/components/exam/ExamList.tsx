"use client";
import Link from "next/link";
import { EXAMS, type ExamSet } from "@/data/exams";
import { useSession } from "@/lib/auth-client";
import { useSkill, bestOf } from "@/components/skills/Grading";

const EXAM_COLOR = { general: "bg-emerald-100 text-emerald-700", toeic: "bg-sky-100 text-sky-700", ielts: "bg-rose-100 text-rose-700" };

export default function ExamList({ skill, base }: { skill: ExamSet["skill"]; base: string }) {
  const { data: session } = useSession();
  const info = useSkill(!!session);
  const groups: [ExamSet["exam"], string][] = [["general", "📚 Đọc hiểu theo trình độ"], ["toeic", "💼 TOEIC"], ["ielts", "🎓 IELTS"]];
  return (
    <div className="space-y-5">
      {groups.map(([exam, label]) => {
        const sets = EXAMS.filter((e) => e.skill === skill && e.exam === exam);
        if (exam === "general") sets.sort((a, b) => a.part.localeCompare(b.part));
        if (!sets.length) return null;
        return (
          <div key={exam}>
            <h2 className="font-semibold mb-2">{label}</h2>
            <div className="grid sm:grid-cols-2 gap-2">
              {sets.map((e) => {
                const b = bestOf(info.data, "exam", e.id);
                return (
                  <Link key={e.id} href={`${base}/${e.id}`} className="card px-4 py-3 hover:border-indigo-300">
                    <div className="flex items-center gap-2">
                      <span className={`chip ${EXAM_COLOR[exam]}`}>{e.part}</span>
                      <span className="text-xs text-slate-500">{e.items.length} câu · {e.minutes} phút</span>
                      {b !== undefined && <span className={`chip ml-auto ${b >= 80 ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{b}%</span>}
                    </div>
                    <p className="font-semibold mt-1">{e.title}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
