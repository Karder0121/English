"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";

const LINKS = [
  { href: "/", label: "Trang chủ", icon: "🏠" },
  { href: "/learn", label: "Học từ", icon: "🧠" },
  { href: "/luyen-tap", label: "Luyện tập", icon: "✏️" },
  { href: "/luyen-nghe", label: "Luyện nghe", icon: "🎧" },
  { href: "/giao-tiep", label: "Giao tiếp", icon: "💬" },
  { href: "/vocab", label: "Từ vựng", icon: "📚", desktopOnly: true },
  { href: "/progress", label: "Tiến độ", icon: "📈" },
  { href: "/placement", label: "Test", icon: "📝", desktopOnly: true },
];

export default function Nav() {
  const path = usePathname();
  const router = useRouter();
  const { data } = useSession();
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <>
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center gap-6">
          <Link href="/" className="font-extrabold text-xl text-indigo-600 tracking-tight">
            Lexi<span className="text-slate-400 font-medium text-sm ml-1">tiếng Anh</span>
          </Link>
          <nav className="hidden md:flex gap-1 flex-1">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`px-2 lg:px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap ${active(l.href) ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-100"}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 text-sm">
            {data?.user ? (
              <>
                <span className="hidden xl:inline text-slate-600">Chào, {data.user.name}</span>
                <button
                  className="text-slate-500 hover:text-slate-900"
                  onClick={async () => {
                    await signOut();
                    router.push("/");
                    router.refresh();
                  }}
                >
                  Đăng xuất
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-slate-600 hover:text-slate-900 px-2">Đăng nhập</Link>
                <Link href="/signup" className="btn-primary !py-1.5 text-sm">Đăng ký</Link>
              </>
            )}
          </div>
        </div>
      </header>
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 grid grid-cols-6 pb-[env(safe-area-inset-bottom)]">
        {LINKS.filter((l) => !("desktopOnly" in l)).map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`flex flex-col items-center py-2 text-[11px] ${active(l.href) ? "text-indigo-600 font-semibold" : "text-slate-500"}`}
          >
            <span className="text-lg leading-none mb-0.5">{l.icon}</span>
            {l.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
