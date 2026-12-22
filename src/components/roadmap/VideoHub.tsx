"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { STAGES } from "@/data/roadmap";
import { CHANNELS, videoHref, videosOf, type Video } from "@/data/roadmap/videos";
import { removeMyVideo, useMyVideos } from "@/lib/my-videos";
import { youtubeId } from "@/lib/transcript";

const watch = (id: string) => `/giao-tiep/lo-trinh/video/xem?v=${id}`;

export default function VideoHub() {
  const router = useRouter();
  const mine = useMyVideos();
  const [link, setLink] = useState("");
  const [bad, setBad] = useState(false);
  const have = new Set(mine.map((m) => m.youtube));
  return (
    <div className="max-w-4xl mx-auto">
      <Link href="/giao-tiep/lo-trinh" className="text-sm text-slate-500">← Lộ trình</Link>
      <h1 className="text-2xl font-bold mt-1">Học qua video</h1>
      <p className="text-slate-600 mt-1">Xem hoạt hình và đoạn phim ngắn đúng chủ đề đang học. Chữ chạy theo tiếng nói, bạn nghe từng câu, nói theo hoặc chép lại.</p>

      <form className="card p-4 my-5" onSubmit={(e) => { e.preventDefault(); const id = youtubeId(link); if (id) router.push(watch(id)); else setBad(true); }}>
        <label htmlFor="link" className="font-semibold">Dán link YouTube bất kỳ</label>
        <div className="flex gap-2 mt-2">
          <input id="link" className="input" inputMode="url" placeholder="https://www.youtube.com/watch?v=..." value={link} onChange={(e) => { setLink(e.target.value); setBad(false); }} />
          <button className="btn-primary shrink-0" disabled={!link.trim()}>Mở</button>
        </div>
        {bad && <p className="text-sm text-rose-700 mt-2">Link này không phải link video YouTube. Bạn copy lại từ thanh địa chỉ hoặc nút Chia sẻ nhé.</p>}
      </form>

      {mine.length > 0 && (
        <section className="mb-6">
          <h2 className="font-bold text-lg mb-2">Video của bạn</h2>
          <ul className="card divide-y divide-slate-100">
            {mine.map((m) => (
              <li key={m.youtube} className="flex items-center gap-3 p-3">
                <Link href={watch(m.youtube)} className="flex-1 min-w-0 font-semibold truncate hover:text-indigo-700">{m.title}</Link>
                <span className="text-sm text-slate-500 whitespace-nowrap">{m.lines.length} câu</span>
                <button className="text-sm text-slate-500 underline" onClick={() => { if (window.confirm(`Xóa "${m.title}" khỏi máy này?`)) removeMyVideo(m.youtube); }}>Xóa</button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {STAGES.map((s) => (
        <section key={s.n} className="mb-6">
          <h2 className="font-bold text-lg mb-2">Chặng {s.n}: {s.title}</h2>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {videosOf(s.n).map((v) => <Card key={v.id} v={v} ready={!!v.lines || have.has(v.youtube)} />)}
          </ul>
        </section>
      ))}

      <details className="card p-4">
        <summary className="font-semibold cursor-pointer">Kênh dạy tiếng Anh nên xem thêm</summary>
        <ul className="mt-2 divide-y divide-slate-100">
          {CHANNELS.map((c) => (
            <li key={c.handle}><a href={`https://www.youtube.com/@${c.handle}`} target="_blank" rel="noopener noreferrer" className="block py-2.5 hover:text-indigo-700"><b>{c.name}</b> <span className="chip bg-slate-100 text-slate-600">{c.level}</span><span className="block text-sm text-slate-600">{c.vi}</span></a></li>
          ))}
        </ul>
      </details>
    </div>
  );
}

function Card({ v, ready }: { v: Video; ready: boolean }) {
  return (
    <li className="card overflow-hidden">
      <Link href={videoHref(v)} className="block hover:text-indigo-700">
        {/* eslint-disable-next-line @next/next/no-img-element -- ảnh bìa lấy thẳng từ YouTube */}
        <img src={`https://i.ytimg.com/vi/${v.youtube}/mqdefault.jpg`} alt="" loading="lazy" className="w-full aspect-video object-cover bg-slate-200" />
        <span className="block p-3">
          <span className="block font-semibold leading-snug">{v.vi}</span>
          <span className="block text-sm text-slate-500 mt-1">{v.from}, {v.level}</span>
          <span className={`block text-sm mt-1 ${ready ? "text-emerald-700" : "text-amber-700"}`}>{ready ? "Có sẵn lời thoại" : "Cần dán lời thoại"}</span>
        </span>
      </Link>
    </li>
  );
}
