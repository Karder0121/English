"use client";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { useApi } from "@/lib/api";
import { LEVEL_COLOR, LEVEL_DESC } from "@/lib/labels";

type Me = {
  user: { name: string };
  profile: { level: string | null; dailyNew: number; streak: number; xp: number };
  due: number;
  learned: number;
  today: { newWords: number; reviews: number; xp: number };
};

export default function Home() {
  const { data: session, isPending } = useSession();
  if (isPending) return null;
  return session ? <Dashboard /> : <Landing />;
}

function Dashboard() {
  const { data: m } = useApi<Me>("/api/me");
  if (!m) return <p className="text-slate-500">Đang tải...</p>;
  const goalPct = Math.min(100, Math.round((m.today.newWords / Math.max(1, m.profile.dailyNew)) * 100));
  return (
    <div className="space-y-4">
      <div className="card p-6 bg-gradient-to-br from-indigo-600 to-violet-600 text-white border-0">
        <p className="opacity-80">Xin chào, {m.user.name}!</p>
        <h1 className="text-2xl font-bold mt-1 mb-4">
          {m.due > 0 ? `Hôm nay bạn có ${m.due} từ cần ôn` : "Bạn đã ôn hết từ đến hạn 👏"}
        </h1>
        <div className="h-2 bg-white/25 rounded-full overflow-hidden mb-1">
          <div className="h-full bg-white" style={{ width: `${goalPct}%` }} />
        </div>
        <p className="text-sm opacity-90 mb-4">Mục tiêu từ mới: {m.today.newWords}/{m.profile.dailyNew}</p>
        <Link href="/learn" className="btn bg-white text-indigo-700 hover:bg-indigo-50">Học ngay →</Link>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <Tile n={`${m.profile.streak}🔥`} label="Chuỗi ngày" />
        <Tile n={m.learned} label="Từ đã học" />
        <Tile n={m.profile.xp} label="XP" />
      </div>
      <div className="card p-5 flex items-center gap-4">
        {m.profile.level ? (
          <>
            <span className={`chip text-lg px-3 py-1 ${LEVEL_COLOR[m.profile.level]}`}>{m.profile.level}</span>
            <div className="flex-1">
              <p className="font-semibold">Trình độ: {LEVEL_DESC[m.profile.level]}</p>
              <p className="text-sm text-slate-500">Theo bài test đầu vào</p>
            </div>
            <Link href="/placement" className="text-sm text-indigo-600">Làm lại test</Link>
          </>
        ) : (
          <>
            <div className="text-3xl">📝</div>
            <div className="flex-1">
              <p className="font-semibold">Bạn chưa làm test trình độ</p>
              <p className="text-sm text-slate-500">10 phút để Lexi xếp lộ trình phù hợp</p>
            </div>
            <Link href="/placement" className="btn-primary">Làm test</Link>
          </>
        )}
      </div>
      <div className="grid md:grid-cols-2 gap-3">
        <Link href="/luyen-tap" className="card p-5 hover:border-indigo-300">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">✏️</span>
            <h3 className="font-semibold">Luyện tập từ đã học</h3>
            <span className="chip bg-emerald-100 text-emerald-700 ml-auto">Mới</span>
          </div>
          <p className="text-sm text-slate-600">8 dạng bài với chính từ bạn vừa học: chọn nghĩa, nghe chép, viết, điền câu, nói, ghép cặp</p>
        </Link>
        <Link href="/luyen-nghe" className="card p-5 hover:border-indigo-300">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">🎧</span>
            <h3 className="font-semibold">Luyện nghe chép chính tả</h3>
            <span className="chip bg-emerald-100 text-emerald-700 ml-auto">Mới</span>
          </div>
          <p className="text-sm text-slate-600">Nghe từng câu rồi gõ lại: truyện ngắn, hội thoại, kiểu TOEIC, IELTS, số và đánh vần</p>
        </Link>
        <Link href="/giao-tiep" className="card p-5 hover:border-indigo-300">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">💬</span>
            <h3 className="font-semibold">Giao tiếp</h3>
          </div>
          <p className="text-sm text-slate-600">8 chủ đề đời thường: mẫu câu, hội thoại, luyện nghe, nói, đọc, viết</p>
        </Link>
        <Link href="/vocab" className="card p-5 hover:border-indigo-300">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">📚</span>
            <h3 className="font-semibold">Kho từ vựng</h3>
          </div>
          <p className="text-sm text-slate-600">8.648 từ từ A1 đến C2, có nghĩa tiếng Việt, phát âm và ví dụ</p>
        </Link>
        <Soon icon="🎯" title="IELTS · TOEIC" text="Luyện đề đúng định dạng, có chấm điểm" />
        <Soon icon="🎮" title="Game ôn tập" text="Ghép từ, nghe chép chính tả, xếp câu, bảng xếp hạng" />
      </div>
    </div>
  );
}

function Landing() {
  return (
    <div className="space-y-10 py-6">
      <section className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          Học từ vựng tiếng Anh <span className="text-indigo-600">mỗi ngày</span>, đúng trình độ của bạn
        </h1>
        <p className="text-lg text-slate-600 mb-6">
          Test đầu vào miễn phí, 8.600+ từ theo khung CEFR từ nguồn học thuật uy tín, flashcard lặp lại ngắt quãng giúp nhớ lâu.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link href="/signup" className="btn-primary text-lg px-6 py-3">Bắt đầu miễn phí</Link>
          <Link href="/vocab" className="btn-ghost text-lg px-6 py-3">Xem kho từ vựng</Link>
        </div>
      </section>
      <section className="grid md:grid-cols-2 gap-4">
        <Feature icon="📝" title="Test trình độ đầu vào" text="Đánh giá từ vựng và ngữ pháp, xếp bạn vào trình độ A1–C2." />
        <Feature icon="🧠" title="Nhớ lâu với SM-2" text="Thuật toán lặp lại ngắt quãng nhắc bạn ôn đúng lúc sắp quên." />
        <Feature icon="💬" title="Giao tiếp đời thường" text="8 tình huống thực tế, luyện phản xạ nói bằng giọng nói và chấm tự động." />
        <Feature icon="🔊" title="Phát âm và ví dụ" text="Nghe phát âm, xem phiên âm IPA, định nghĩa và câu ví dụ cho từng từ." />
      </section>
      <section className="card p-5 text-sm text-slate-600">
        <h2 className="font-semibold text-slate-800 mb-2">Nguồn dữ liệu</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>Danh sách từ theo trình độ: <b>CEFR-J Wordlist</b> (Tono Laboratory, ĐH Ngoại ngữ Tokyo) và <b>Octanove Vocabulary Profile C1/C2</b> (CC BY-SA 4.0).</li>
          <li>Định nghĩa, phiên âm, ví dụ và audio: <b>Wiktionary</b> qua Free Dictionary API (CC BY-SA).</li>
          <li>Nghĩa tiếng Việt: biên soạn cho Lexi.</li>
        </ul>
      </section>
    </div>
  );
}

function Tile({ n, label }: { n: React.ReactNode; label: string }) {
  return (
    <div className="card p-4 text-center">
      <div className="text-2xl font-bold">{n}</div>
      <div className="text-xs text-slate-500">{label}</div>
    </div>
  );
}

function Feature({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div className="card p-5">
      <div className="text-3xl mb-2">{icon}</div>
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-sm text-slate-600">{text}</p>
    </div>
  );
}

function Soon({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div className="card p-5 opacity-80">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-2xl">{icon}</span>
        <h3 className="font-semibold">{title}</h3>
        <span className="chip bg-slate-100 text-slate-500 ml-auto">Sắp có</span>
      </div>
      <p className="text-sm text-slate-600">{text}</p>
    </div>
  );
}
