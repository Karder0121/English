"use client";
import Link from "next/link";
import { TOPICS, ACTIVITIES } from "@/data/conversation";
import { useApi } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { LEVEL_COLOR } from "@/lib/labels";

type Row = { topicId: string; activity: string; best: number };

export default function Conversation() {
  const { data: session } = useSession();
  const { data } = useApi<{ rows: Row[] }>(session ? "/api/conversation" : null);
  const done = (id: string) => data?.rows.filter((r) => r.topicId === id && r.best >= 60).length ?? 0;
  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Giao tiếp</h1>
      <p className="text-slate-500 text-sm mb-5">
        Học mẫu câu theo tình huống đời thường, nghe hội thoại mẫu rồi luyện đủ 4 kỹ năng: nghe, nói, đọc, viết.
      </p>
      <Link href="/giao-tiep/cau" className="card p-5 mb-4 flex gap-4 items-center hover:border-indigo-300 border-indigo-200 bg-indigo-50/40">
        <div className="text-4xl">🗂️</div>
        <div>
          <h2 className="font-semibold">Kho câu giao tiếp: hơn 5.000 câu dài có bản dịch</h2>
          <p className="text-sm text-slate-600">Câu hoàn chỉnh theo 12 chủ đề đời sống, nghe được, lọc theo độ dài, có chế độ tự kiểm tra.</p>
        </div>
      </Link>
      <div className="grid sm:grid-cols-2 gap-3">
        {TOPICS.map((t) => {
          const d = done(t.id);
          return (
            <Link key={t.id} href={`/giao-tiep/${t.id}`} className="card p-5 hover:border-indigo-300 flex gap-4">
              <div className="text-4xl">{t.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="font-semibold">{t.title}</h2>
                  <span className={`chip ${LEVEL_COLOR[t.level]}`}>{t.level}</span>
                </div>
                <p className="text-sm text-slate-500 mb-3">{t.intro}</p>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500" style={{ width: `${(d / ACTIVITIES.length) * 100}%` }} />
                </div>
                <p className="text-xs text-slate-400 mt-1">{session ? `${d}/${ACTIVITIES.length} phần đã đạt` : `${t.phrases.length} mẫu câu · 1 hội thoại · 6 bài luyện`}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
