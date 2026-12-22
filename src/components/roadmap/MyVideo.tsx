"use client";
import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SUGGESTED } from "@/data/roadmap/videos";
import { saveMyVideo, useMyVideos } from "@/lib/my-videos";
import { parseTranscript, youtubeId } from "@/lib/transcript";
import VideoLesson from "./VideoLesson";

// Video gợi ý hoặc video người học tự dán link. Lần đầu cần dán bản chép lời từ YouTube.
export default function MyVideo() {
  const id = youtubeId(useSearchParams().get("v") ?? "");
  const mine = useMyVideos();
  const [editing, setEditing] = useState(false);
  if (!id) return <p className="text-center py-20 text-slate-600">Link video chưa đúng. <Link className="text-indigo-700 underline" href="/giao-tiep/lo-trinh/video">Chọn video khác</Link></p>;
  const found = mine.find((m) => m.youtube === id);
  const hint = SUGGESTED.find((s) => s.youtube === id);
  if (!found || editing) return <Setup key={id} id={id} title={found?.title ?? hint?.vi ?? ""} subtitle={hint && `${hint.title} (${hint.from})`} onDone={() => setEditing(false)} />;
  return (
    <>
      <VideoLesson key={id} lesson={{ youtube: id, title: found.title, subtitle: hint?.title, lines: found.lines }} />
      <button className="text-sm text-slate-500 underline mt-4" onClick={() => setEditing(true)}>Dán lại lời thoại</button>
    </>
  );
}

function Setup({ id, title: first, subtitle, onDone }: { id: string; title: string; subtitle?: string; onDone: () => void }) {
  const [title, setTitle] = useState(first);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const count = parseTranscript(text).length;
  const save = () => {
    const lines = parseTranscript(text);
    if (lines.length < 2) return setError("Chưa đọc được mốc thời gian. Bản chép lời cần có các số như 0:05 ở trước mỗi câu. Trong khung bản chép lời của YouTube, bấm ⋮ rồi bật dấu thời gian.");
    if (!saveMyVideo({ youtube: id, title: title.trim() || "Video của mình", lines, at: Date.now() })) return setError("Máy này không cho lưu dữ liệu. Bạn tắt chế độ ẩn danh rồi thử lại nhé.");
    onDone();
  };
  return (
    <div className="max-w-2xl mx-auto">
      <Link href="/giao-tiep/lo-trinh/video" className="text-sm text-slate-500">← Video</Link>
      <h1 className="text-xl font-bold mt-1">{first || "Thêm video của bạn"}</h1>
      {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
      <div className="card p-5 mt-4">
        <p className="font-semibold">Lấy lời thoại từ YouTube, chỉ cần làm một lần</p>
        <ol className="list-decimal pl-5 mt-2 space-y-1.5 text-slate-700">
          <li><a className="text-indigo-700 underline" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">Mở video trên YouTube</a> bằng máy tính.</li>
          <li>Dưới video, bấm <b>...thêm</b>, rồi bấm <b>Hiện bản chép lời</b> (Show transcript).</li>
          <li>Bôi đen hết phần chữ hiện ra, copy rồi dán vào ô dưới đây.</li>
        </ol>
        <label className="block mt-4 text-sm font-semibold" htmlFor="name">Tên video</label>
        <input id="name" className="input mt-1" value={title} maxLength={100} onChange={(e) => setTitle(e.target.value)} placeholder="Ví dụ: Peppa đi siêu thị" />
        <label className="block mt-3 text-sm font-semibold" htmlFor="lines">Lời thoại tiếng Anh</label>
        <textarea id="lines" className="input mt-1 min-h-48" value={text} onChange={(e) => { setText(e.target.value); setError(""); }} placeholder={"0:01\nHello, I'm Peppa Pig.\n0:04\nThis is my little brother, George."} spellCheck={false} />
        {count > 0 && <p className="text-sm text-emerald-700 mt-1">Đọc được {count} câu.</p>}
        {error && <p className="text-sm text-rose-700 mt-2">{error}</p>}
        <button className="btn-primary w-full mt-4" disabled={!text.trim()} onClick={save}>Bắt đầu học</button>
        <p className="text-xs text-slate-500 mt-3">Lời thoại chỉ lưu trong trình duyệt trên máy này.</p>
      </div>
    </div>
  );
}
