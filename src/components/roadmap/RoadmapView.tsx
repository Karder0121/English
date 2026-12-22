"use client";
import Link from "next/link";
import { STAGES, daysOf, dayDone, dayOpen, nextStep, passed, stageOpen, PASS, type Progress } from "@/data/roadmap";
import { CHANNELS, VIDEOS } from "@/data/roadmap/videos";
import { useApi } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import StageArt from "./StageArt";

export type RoadmapData = { progress: Progress; due: string[] };

export default function RoadmapView() {
  const { data: session, isPending } = useSession();
  const { data, error } = useApi<RoadmapData>(session ? "/api/lo-trinh" : null);
  const p = data?.progress ?? {};
  const loading = isPending || (!!session && !data && !error);
  const next = nextStep(p);
  const doneDays = STAGES.flatMap((s) => daysOf(s.n)).filter((d) => dayDone(p, d.n)).length;

  return (
    <div className="max-w-3xl mx-auto">
      <Link href="/giao-tiep" className="text-sm text-slate-500">← Giao tiếp</Link>
      <h1 className="text-2xl font-bold mt-1">Lộ trình giao tiếp 30 ngày</h1>
      <p className="text-slate-600 mt-1 mb-5">
        Mỗi ngày khoảng 45 phút: ôn câu cũ, nghe, học khung câu, bật câu trong 3 giây rồi lồng tiếng. Cuối mỗi chặng có bài kiểm tra, đúng từ {PASS}% thì qua chặng mới.
      </p>

      <div className="rounded-2xl bg-indigo-700 text-white p-5 mb-6 flex flex-wrap items-center gap-4 min-h-28">
        {loading ? <p className="text-indigo-200">Đang tải tiến độ...</p> : error ? <p>Chưa tải được tiến độ. Bạn thử tải lại trang nhé.</p> : next ? (
          <>
            <div className="flex-1 min-w-52">
              <p className="text-indigo-200 text-sm">{doneDays ? `Đã xong ${doneDays}/30 ngày. Tiếp theo` : "Bắt đầu từ đây"}</p>
              <p className="text-lg font-bold">{next.title}</p>
              {!!data?.due.length && <p className="text-sm text-indigo-100 mt-0.5">Có {data.due.length} câu đến hạn ôn, nằm ở đầu bài học.</p>}
              {!session && <p className="text-sm text-indigo-100 mt-0.5"><Link href="/login" className="underline">Đăng nhập</Link> để lưu tiến độ và mở các ngày sau.</p>}
            </div>
            <Link href={next.href} className="btn bg-white text-indigo-700 hover:bg-indigo-50">{next.kind === "test" ? "Vào kiểm tra" : "Vào học"}</Link>
          </>
        ) : (
          <div><p className="text-lg font-bold">Bạn đã hoàn thành cả 6 chặng 🎉</p><p className="text-indigo-100 text-sm">{data?.due.length ? `Còn ${data.due.length} câu đến hạn ôn. Mở lại ngày bất kỳ để ôn.` : "Mở lại ngày bất kỳ để ôn khi cần."}</p></div>
        )}
      </div>

      <ol className="space-y-4">
        {STAGES.map((s) => {
          const open = stageOpen(p, s.n);
          const ok = passed(p, s.n);
          const test = p[`test-${s.n}`];
          const videos = VIDEOS.filter((v) => v.stage === s.n);
          return (
            <li key={s.n} className="card p-4 sm:p-5">
              <div className="flex gap-4 items-center">
                <StageArt art={s.art} locked={!open} />
                <div className="min-w-0">
                  <h2 className="font-bold text-lg">Chặng {s.n}: {s.title} {ok && <span className="chip bg-emerald-100 text-emerald-700 align-middle">Đã đạt</span>}</h2>
                  <p className="text-sm text-slate-600">{s.can}</p>
                </div>
              </div>
              <ul className="mt-4 divide-y divide-slate-100 border-t border-slate-100">
                {daysOf(s.n).map((d) => (
                  <Row key={d.n} open={dayOpen(p, d)} href={`/giao-tiep/lo-trinh/${d.n}`} done={dayDone(p, d.n)} label={`Ngày ${d.n}`} title={d.title} right={dayDone(p, d.n) ? `${p[`day-${d.n}`]}%` : `${d.items.length} câu mới`} />
                ))}
                {videos.map((v) => (
                  <Row key={v.id} open href={`/giao-tiep/lo-trinh/video/${v.id}`} done={p[`video-${v.id}`] !== undefined} label="Video" title={v.vi} right={p[`video-${v.id}`] !== undefined ? `${p[`video-${v.id}`]}%` : `${v.segments.length} đoạn`} />
                ))}
                <Row open={open} href={`/giao-tiep/lo-trinh/kiem-tra/${s.n}`} done={ok} label="Kiểm tra" title="10 câu cuối chặng" right={test !== undefined ? `${test}%` : "Cần 80%"} strong />
              </ul>
            </li>
          );
        })}
      </ol>
      <p className="text-sm text-slate-500 mt-5">Đã biết phần đầu? Bạn có thể làm luôn bài kiểm tra của chặng đang mở, đạt là qua chặng mà không cần học đủ 5 ngày.</p>

      <section className="mt-10">
        <h2 className="text-xl font-bold">Kênh YouTube nên xem thêm</h2>
        <p className="text-slate-600 mt-1 mb-3">Xem theo đúng cách nghe chép: tắt phụ đề, dừng từng đoạn, viết lại rồi mới bật phụ đề để dò.</p>
        <ul className="card divide-y divide-slate-100">
          {CHANNELS.map((c) => (
            <li key={c.handle}>
              <a href={`https://www.youtube.com/@${c.handle}`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 p-4 hover:text-indigo-700">
                <span className="flex-1 min-w-0"><span className="font-semibold">{c.name}</span><span className="block text-sm text-slate-600">{c.vi}</span></span>
                <span className="chip bg-slate-100 text-slate-600 whitespace-nowrap">{c.level}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Row({ open, href, done, label, title, right, strong }: { open: boolean; href: string; done: boolean; label: string; title: string; right: string; strong?: boolean }) {
  const body = (
    <>
      <span aria-hidden className={`w-6 h-6 rounded-full grid place-items-center text-xs shrink-0 ${done ? "bg-emerald-500 text-white" : open ? "border-2 border-indigo-400" : "bg-slate-200 text-slate-500"}`}>{done ? "✓" : open ? "" : "🔒"}</span>
      <span className="w-18 shrink-0 text-sm text-slate-500">{label}</span>
      <span className={`flex-1 min-w-0 ${strong ? "font-semibold" : ""}`}>{title}</span>
      <span className="text-sm text-slate-500 whitespace-nowrap">{right}</span>
    </>
  );
  const cls = "flex items-center gap-3 py-3";
  return <li>{open ? <Link href={href} className={`${cls} hover:text-indigo-700`}>{body}</Link> : <div className={`${cls} text-slate-400`}>{body}<span className="sr-only">Chưa mở</span></div>}</li>;
}
