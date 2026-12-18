"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";

function ResetForm() {
  const params = useSearchParams();
  const token = params.get("token");
  const linkError = params.get("error");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");

  if (!token || linkError) {
    return (
      <div className="text-sm text-slate-600 space-y-3 mt-3">
        <p>Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn (liên kết chỉ dùng được 1 lần, trong 1 giờ).</p>
        <Link href="/quen-mat-khau" className="btn-primary w-full">Gửi liên kết mới</Link>
      </div>
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (pw.length < 8) return setError("Mật khẩu cần ít nhất 8 ký tự.");
    if (pw !== pw2) return setError("Hai mật khẩu chưa khớp nhau.");
    setState("busy");
    const res = await authClient.resetPassword({ newPassword: pw, token: token! });
    if (res.error) {
      setState("idle");
      setError((res.error.code ?? "").includes("INVALID_TOKEN") ? "Liên kết đã hết hạn hoặc đã được dùng. Hãy gửi liên kết mới." : "Có lỗi xảy ra, vui lòng thử lại.");
      return;
    }
    setState("done");
  }

  if (state === "done") {
    return (
      <div className="text-sm text-slate-600 space-y-3 mt-3">
        <p>Đã đặt mật khẩu mới. Vì an toàn, bạn đã được đăng xuất khỏi mọi thiết bị.</p>
        <Link href="/login" className="btn-primary w-full">Đăng nhập</Link>
      </div>
    );
  }
  return (
    <form onSubmit={submit} className="space-y-3 mt-4">
      <input className="input" type="password" required minLength={8} placeholder="Mật khẩu mới (ít nhất 8 ký tự)" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" />
      <input className="input" type="password" required minLength={8} placeholder="Nhập lại mật khẩu mới" value={pw2} onChange={(e) => setPw2(e.target.value)} autoComplete="new-password" />
      {error && <p className="text-sm text-rose-600">{error}</p>}
      <button className="btn-primary w-full" disabled={state === "busy"}>{state === "busy" ? "Đang lưu..." : "Lưu mật khẩu mới"}</button>
    </form>
  );
}

export default function Page() {
  return (
    <div className="max-w-sm mx-auto mt-8 card p-6">
      <h1 className="text-2xl font-bold mb-1">Đặt mật khẩu mới</h1>
      <Suspense fallback={<p className="text-sm text-slate-500 mt-3">Đang tải...</p>}>
        <ResetForm />
      </Suspense>
    </div>
  );
}
