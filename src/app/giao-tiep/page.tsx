"use client";
import Link from "next/link";
import { TOPICS, ACTIVITIES } from "@/data/conversation";
import { useApi } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { LEVEL_COLOR } from "@/lib/labels";

const GROUPS = [
  { name: "Cơ bản (A1–A2)", levels: ["A1", "A2"] },
  { name: "Trung cấp (B1)", levels: ["B1"] },
  {
    name: "Nâng cao (B2–C1): phỏng vấn, đàm phán, tranh luận…",
    levels: ["B2", "C1"],
  },
];

type Row = { topicId: string; activity: string; best: number };

export default function Conversation() {
  const { data: session } = useSession();
  const { data } = useApi<{ rows: Row[] }>(
    session ? "/api/conversation" : null,
  );
  const done = (id: string) =>
    data?.rows.filter((r) => r.topicId === id && r.best >= 60).length ?? 0;
  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Giao tiếp</h1>
      <p className="text-slate-500 text-sm mb-5">
        Học mẫu câu theo tình huống đời thường, nghe hội thoại mẫu rồi luyện đủ
        4 kỹ năng: nghe, nói, đọc, viết.
      </p>
      <Link href="/giao-tiep/lo-trinh" className="block rounded-2xl bg-indigo-700 text-white p-5 mb-6 hover:bg-indigo-800">
        <h2 className="text-lg font-bold">Lộ trình giao tiếp 30 ngày →</h2>
        <p className="text-indigo-100 text-sm mt-1">Chưa biết bắt đầu từ đâu? Học theo 6 chặng, mỗi ngày một tình huống, cuối chặng có bài kiểm tra.</p>
      </Link>
      {GROUPS.map((g) => (
        <section key={g.name} className="mb-6">
          <h2 className="font-semibold text-slate-700 mb-2">{g.name}</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {TOPICS.filter((t) => g.levels.includes(t.level)).map((t) => {
              const d = done(t.id);
              return (
                <Link
                  key={t.id}
                  href={`/giao-tiep/${t.id}`}
                  className="card p-5 hover:border-indigo-300 flex gap-4"
                >
                  <div className="text-4xl">{t.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="font-semibold">{t.title}</h2>
                      <span className={`chip ${LEVEL_COLOR[t.level]}`}>
                        {t.level}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 mb-3">{t.intro}</p>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500"
                        style={{ width: `${(d / ACTIVITIES.length) * 100}%` }}
                      />
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      {session
                        ? `${d}/${ACTIVITIES.length} phần đã đạt`
                        : `${t.phrases.length} mẫu câu · 1 hội thoại · 6 bài luyện`}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
