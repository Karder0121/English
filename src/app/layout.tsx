import type { Metadata, Viewport } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Lexi · Học tiếng Anh mỗi ngày",
  description: "Học từ vựng tiếng Anh theo trình độ, test đầu vào, flashcard lặp lại ngắt quãng.",
};

export const viewport: Viewport = { themeColor: "#4f46e5", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <Nav />
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 pt-4 pb-24 md:pb-10">{children}</main>
      </body>
    </html>
  );
}
