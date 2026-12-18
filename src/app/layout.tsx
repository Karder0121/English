import type { Metadata, Viewport } from "next";
import "./globals.css";
import Link from "next/link";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Lexi · Học tiếng Anh mỗi ngày",
  description: "Học tiếng Anh theo trình độ: test đầu vào, từ vựng, giao tiếp, luyện nghe nói đọc viết với đề kiểu TOEIC và IELTS.",
};

export const viewport: Viewport = { themeColor: "#4f46e5", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <Nav />
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 pt-4 pb-6 md:pb-10">{children}</main>
        <footer className="w-full max-w-5xl mx-auto px-4 pb-24 md:pb-6 text-xs text-slate-400 flex gap-3 flex-wrap">
          <span>© Lexi · The Forum Center</span>
          <Link href="/chinh-sach" className="hover:text-slate-600">Điều khoản và Chính sách bảo mật</Link>
        </footer>
      </body>
    </html>
  );
}
