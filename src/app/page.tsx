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
  plan: { key: string; icon: string; label: string; title: string; href: string; done: boolean }[];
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
      <div className="card p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">📅 Hôm nay học gì</h2>
          <span className="text-sm text-slate-500">{m.plan.filter((x) => x.done).length}/{m.plan.length} xong</span>
        </div>
        <ol className="space-y-2">
          {m.plan.map((x) => (
            <li key={x.key}>
              <Link href={x.href} className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 hover:border-indigo-300 ${x.done ? "bg-emerald-50 border-emerald-200" : "border-slate-200"}`}>
                <span className="text-xl">{x.done ? "✅" : x.icon}</span>
                <span className="flex-1 min-w-0">
                  <span className="block text-xs text-slate-500">{x.label}</span>
                  <span className={`block font-medium line-clamp-2 ${x.done ? "text-slate-500" : ""}`}>{x.title}</span>
                </span>
                <span className="text-indigo-600 text-sm">{x.done ? "Ôn lại" : "Bắt đầu →"}</span>
              </Link>
            </li>
          ))}
        </ol>
        {!m.profile.level && <p className="text-xs text-slate-500 mt-3">Lộ trình đang theo mức A1. Làm test trình độ để Lexi chọn bài vừa sức hơn.</p>}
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
            <h3 className="font-semibold">Luyện tập</h3>
            <span className="chip bg-emerald-100 text-emerald-700 ml-auto">Mới</span>
          </div>
          <p className="text-sm text-slate-600">Từ vựng, nghe, đọc, nói, viết và đề dạng TOEIC · IELTS, có AI chấm bài</p>
        </Link>
        <Link href="/giao-tiep" className="card p-5 hover:border-indigo-300">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">💬</span>
            <h3 className="font-semibold">Giao tiếp</h3>
          </div>
          <p className="text-sm text-slate-600">18 chủ đề từ A1 đến C1: mẫu câu, hội thoại, luyện phản xạ</p>
        </Link>
        <Link href="/luyen-tap/dich" className="card p-5 hover:border-indigo-300">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">🔁</span>
            <h3 className="font-semibold">Luyện dịch</h3>
          </div>
          <p className="text-sm text-slate-600">Dịch từ và câu Anh ⇄ Việt, câu sai tự quay lại để ôn</p>
        </Link>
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
          Học tiếng Anh <span className="text-indigo-600">mỗi ngày</span>, đúng trình độ của bạn
        </h1>
        <p className="text-lg text-slate-600 mb-6">
          Test đầu vào miễn phí, gần 10.000 từ theo khung CEFR, 18 tình huống giao tiếp và luyện đủ nghe, nói, đọc, viết với đề kiểu TOEIC và IELTS.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link href="/signup" className="btn-primary text-lg px-6 py-3">Bắt đầu miễn phí</Link>
          <Link href="/login" className="btn-ghost text-lg px-6 py-3">Đăng nhập</Link>
        </div>
      </section>
      <section className="grid md:grid-cols-2 gap-4">
        <Feature icon="📝" title="Test trình độ đầu vào" text="Đánh giá từ vựng và ngữ pháp, xếp bạn vào trình độ A1–C2." />
        <Feature icon="🧠" title="Học từ nhớ lâu" text="Flashcard lặp lại ngắt quãng nhắc bạn ôn đúng lúc sắp quên, kèm phát âm, IPA và câu ví dụ có bản dịch." />
        <Feature icon="💬" title="Giao tiếp theo tình huống" text="18 chủ đề từ A1 đến C1: mẫu câu, hội thoại, luyện phản xạ nói bằng giọng nói." />
        <Feature icon="✏️" title="Luyện đủ kỹ năng" text="Dịch, nghe chép chính tả, đọc hiểu, nói và viết, có đề kiểu TOEIC/IELTS và AI chấm bài." />
      </section>
      <section className="card p-5 text-sm text-slate-600">
        <h2 className="font-semibold text-slate-800 mb-2">Nguồn dữ liệu</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>Danh sách từ theo trình độ: <b>CEFR-J Wordlist</b> (Tono Laboratory, ĐH Ngoại ngữ Tokyo) và <b>Octanove Vocabulary Profile C1/C2</b> (CC BY-SA 4.0).</li>
          <li>Định nghĩa, phiên âm, ví dụ và audio: <b>Wiktionary</b> qua Free Dictionary API (CC BY-SA).</li>
          <li>Danh sách từ theo mục tiêu: <b>NGSL, NAWL, TSL, BSL</b> (Browne, Culligan &amp; Phillips, CC BY-SA 4.0).</li>
          <li>Câu ví dụ và câu dịch Anh–Việt: <b>Tatoeba</b> (tatoeba.org, CC BY 2.0 FR).</li>
          <li>Nghĩa tiếng Việt, hội thoại, bài nghe, bài đọc và đề luyện: biên soạn cho Lexi. Đề TOEIC/IELTS chỉ theo đúng dạng đề, không lấy từ đề thi thật.</li>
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
