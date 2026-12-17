"use client";
import { useApi } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { LEVEL_COLOR } from "@/lib/labels";
import LoginPrompt from "@/components/LoginPrompt";
import { SpeakButton } from "@/components/WordDetail";

type P = {
  profile: { level: string | null; xp: number; streak: number };
  byLevel: { level: string; total: number; learning: number; mastered: number }[];
  last14: { day: string; reviews: number; newWords: number; correct: number; xp: number }[];
  hard: { id: number; w: string; vi?: string; level: string; lapses: number }[];
  totalLearned: number;
};

export default function Progress() {
  const { data: session, isPending } = useSession();
  const { data } = useApi<P>(session ? "/api/progress" : null);
  if (isPending) return null;
  if (!session) return <LoginPrompt what="xem tiến độ học" />;
  if (!data) return <p className="text-slate-500">Đang tải...</p>;
  const max = Math.max(1, ...data.last14.map((d) => d.reviews));
  const week = data.last14.slice(7);
  const weekReviews = week.reduce((s, d) => s + d.reviews, 0);
  const weekCorrect = week.reduce((s, d) => s + d.correct, 0);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Tiến độ của bạn</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Tile n={data.totalLearned} label="Từ đã học" />
        <Tile n={`${data.profile.streak}🔥`} label="Chuỗi ngày" />
        <Tile n={data.profile.xp} label="Tổng XP" />
        <Tile n={weekReviews ? `${Math.round((weekCorrect / weekReviews) * 100)}%` : "–"} label="Nhớ đúng (7 ngày)" />
      </div>

      <div className="card p-5">
        <h2 className="font-semibold mb-4">Số lượt ôn 14 ngày qua</h2>
        <div className="flex items-end gap-1.5 h-36">
          {data.last14.map((d) => (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-1 h-full justify-end" title={`${d.day}: ${d.reviews} lượt, ${d.newWords} từ mới`}>
              <span className="text-[10px] text-slate-500">{d.reviews || ""}</span>
              <div className="w-full bg-indigo-500 rounded-t" style={{ height: `${(d.reviews / max) * 100}%`, minHeight: d.reviews ? 4 : 1 }} />
              <span className="text-[10px] text-slate-400">{d.day.slice(8)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-5">
        <h2 className="font-semibold mb-1">Từ vựng theo trình độ</h2>
        <p className="text-xs text-slate-500 mb-4">&quot;Thuộc&quot; = từ đã nhớ được ít nhất 21 ngày.</p>
        {data.byLevel.map((r) => (
          <div key={r.level} className="mb-3">
            <div className="flex justify-between text-sm mb-1">
              <span className={`chip ${LEVEL_COLOR[r.level]}`}>{r.level}</span>
              <span className="text-slate-500">{r.mastered} thuộc · {r.learning} đang học · {r.total} từ</span>
            </div>
            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden flex">
              <div className="bg-emerald-500" style={{ width: `${(r.mastered / r.total) * 100}%` }} />
              <div className="bg-indigo-300" style={{ width: `${(r.learning / r.total) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>

      {data.hard.length > 0 && (
        <div className="card p-5">
          <h2 className="font-semibold mb-3">Từ hay quên</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {data.hard.map((w) => (
              <div key={w.id} className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-2">
                <div className="flex-1 min-w-0">
                  <span className="font-semibold">{w.w}</span>
                  <span className="text-sm text-slate-500 ml-2">{w.vi}</span>
                </div>
                <span className="text-xs text-rose-600">quên {w.lapses} lần</span>
                <SpeakButton text={w.w} className="!w-8 !h-8 !text-base" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Tile({ n, label }: { n: React.ReactNode; label: string }) {
  return (
    <div className="card p-4">
      <div className="text-2xl font-bold">{n}</div>
      <div className="text-xs text-slate-500">{label}</div>
    </div>
  );
}
