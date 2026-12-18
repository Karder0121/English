"use client";
import Link from "next/link";
import { GRAMMAR } from "@/data/grammar";
import { useSession } from "@/lib/auth-client";
import { useSkill, bestOf } from "@/components/skills/Grading";
import { LEVEL_COLOR, LEVEL_DESC } from "@/lib/labels";

const LEVELS = ["A1", "A2", "B1", "B2"] as const;

export default function Page() {
  const { data: session } = useSession();
  const info = useSkill(!!session);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Ngữ pháp</h1>
      <p className="text-slate-500 text-sm mb-5">
        {GRAMMAR.length} bài ngữ pháp từ A1 đến B2. Mỗi bài giải thích ngắn bằng tiếng Việt, có ví dụ, lỗi người Việt hay mắc và bài tập chấm ngay.
        Học theo thứ tự từ trên xuống là hợp lý nhất.
      </p>
      <div className="space-y-6">
        {LEVELS.map((lv) => (
          <section key={lv}>
            <h2 className="font-semibold mb-2 flex items-center gap-2">
              <span className={`chip ${LEVEL_COLOR[lv]}`}>{lv}</span> {LEVEL_DESC[lv]}
            </h2>
            <div className="grid sm:grid-cols-2 gap-2">
              {GRAMMAR.filter((g) => g.level === lv).map((g, i) => {
                const b = bestOf(info.data, "exam", `gr-${g.id}`);
                return (
                  <Link key={g.id} href={`/ngu-phap/${g.id}`} className="card px-4 py-3 hover:border-indigo-300">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400">Bài {i + 1}</span>
                      <span className="text-xs text-slate-500">{g.items.length} câu luyện</span>
                      {b !== undefined && <span className={`chip ml-auto ${b >= 80 ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{b}%</span>}
                    </div>
                    <p className="font-semibold mt-1">{g.title}</p>
                    <p className="text-sm text-slate-500">{g.vi}</p>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
