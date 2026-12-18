"use client";
import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES, LESSONS, type CatId } from "@/data/listening";
import { useApi } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { LEVEL_COLOR } from "@/lib/labels";
import ExamList from "@/components/exam/ExamList";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <ListeningHome />
    </Suspense>
  );
}

function ListeningHome() {
  const params = useSearchParams();
  const router = useRouter();
  const isExam = params.get("cat") === "exam";
  const cat = (CATEGORIES.find((c) => c.id === params.get("cat"))?.id ?? "stories") as CatId;
  const { data: session } = useSession();
  const { data } = useApi<{ rows: { lessonId: string; best: number }[] }>(session ? "/api/listening" : null);
  const best = (id: string) => data?.rows.find((r) => r.lessonId === id)?.best;
  const lessons = LESSONS.filter((l) => l.cat === cat);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Luyện nghe chép chính tả</h1>
      <p className="text-slate-500 text-sm mb-5">
        Nghe từng câu, gõ lại những gì bạn nghe được rồi bấm Kiểm tra. Web sẽ chỉ ra từ nào chưa đúng để bạn nghe lại và sửa.
        Cách luyện này giúp tai quen với tốc độ, nối âm và chính tả tiếng Anh.
      </p>
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 -mx-4 px-4">
        {CATEGORIES.map((c) => (
          <button key={c.id} onClick={() => router.replace(`/luyen-tap/nghe?cat=${c.id}`, { scroll: false })}
            className={`shrink-0 rounded-xl px-3 py-2 text-sm font-semibold border ${!isExam && cat === c.id ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-300 text-slate-700"}`}>
            {c.icon} {c.title}
          </button>
        ))}
        <button onClick={() => router.replace("/luyen-tap/nghe?cat=exam", { scroll: false })}
          className={`shrink-0 rounded-xl px-3 py-2 text-sm font-semibold border ${isExam ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-300 text-slate-700"}`}>
          📝 Luyện đề TOEIC · IELTS
        </button>
      </div>
      {isExam ? (
        <>
          <p className="text-sm text-slate-500 mb-3">Đề nghe đúng dạng thi: TOEIC Part 2 (hỏi đáp), Part 3 (hội thoại), IELTS Section 1 (điền phiếu), Section 2 (chọn đáp án). Nộp bài xong có lời thoại và giải thích.</p>
          <ExamList skill="listening" base="/luyen-tap/nghe" />
        </>
      ) : (<>
      <p className="text-sm text-slate-500 mb-3">{CATEGORIES.find((c) => c.id === cat)?.desc}</p>
      <div className="grid sm:grid-cols-2 gap-2">
        {lessons.map((l, i) => {
          const b = best(l.id);
          return (
            <Link key={l.id} href={`/luyen-tap/nghe/${l.id}`} className="card px-4 py-3 flex items-center gap-3 hover:border-indigo-300">
              <span className="text-slate-400 font-mono text-sm w-6">{i + 1}.</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold truncate">{l.title}</span>
                  <span className={`chip ${LEVEL_COLOR[l.level]}`}>{l.level}</span>
                </div>
                <div className="text-sm text-slate-500 truncate">{l.vi} · {l.lines ? `${l.lines.length} câu` : "đề ngẫu nhiên"}</div>
              </div>
              {b !== undefined && <span className={`chip ${b >= 80 ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{b}%</span>}
            </Link>
          );
        })}
      </div>
      </>)}
      <p className="text-xs text-slate-400 mt-6">Bài nghe do Lexi tự soạn, đọc bằng giọng đọc có sẵn trong trình duyệt. Bài kiểu TOEIC/IELTS chỉ mô phỏng định dạng đề, không lấy từ đề thi thật.</p>
    </div>
  );
}
