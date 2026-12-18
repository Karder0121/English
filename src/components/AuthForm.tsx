"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn, signUp } from "@/lib/auth-client";

export default function AuthForm({ mode, resetEnabled = false }: { mode: "login" | "signup"; resetEnabled?: boolean }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const res =
      mode === "signup"
        ? await signUp.email({ name: name.trim() || email.split("@")[0], email, password })
        : await signIn.email({ email, password });
    setBusy(false);
    if (res.error) {
      const code = res.error.code ?? "";
      setError(
        code.includes("ALREADY_EXISTS") ? "Email này đã có tài khoản. Hãy đăng nhập."
        : code.includes("INVALID_EMAIL_OR_PASSWORD") ? "Email hoặc mật khẩu không đúng."
        : code.includes("PASSWORD_TOO_SHORT") ? "Mật khẩu cần ít nhất 8 ký tự."
        : code.includes("INVALID_EMAIL") ? "Email không hợp lệ."
        : res.error.message || "Có lỗi xảy ra, vui lòng thử lại.",
      );
      return;
    }
    router.push(mode === "signup" ? "/placement" : "/");
    router.refresh();
  }

  return (
    <div className="max-w-sm mx-auto mt-8 card p-6">
      <h1 className="text-2xl font-bold mb-1">{mode === "signup" ? "Tạo tài khoản" : "Đăng nhập"}</h1>
      <p className="text-slate-500 mb-5 text-sm">
        {mode === "signup" ? "Tiến độ học sẽ được lưu riêng cho tài khoản của bạn." : "Chào mừng bạn quay lại!"}
      </p>
      <form onSubmit={submit} className="space-y-3">
        {mode === "signup" && (
          <input className="input" placeholder="Tên của bạn" value={name} onChange={(e) => setName(e.target.value)} />
        )}
        <input className="input" type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        <input
          className="input"
          type="password"
          required
          minLength={8}
          placeholder="Mật khẩu (ít nhất 8 ký tự)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
        />
        {error && <p className="text-sm text-rose-600">{error}</p>}
        {mode === "login" && resetEnabled && (
          <p className="text-right text-sm"><Link href="/quen-mat-khau" className="text-indigo-600">Quên mật khẩu?</Link></p>
        )}
        {mode === "signup" && (
          <p className="text-xs text-slate-500">
            Khi đăng ký, bạn đồng ý với <Link href="/chinh-sach" className="text-indigo-600">Điều khoản và Chính sách bảo mật</Link> của Lexi.
          </p>
        )}
        <button className="btn-primary w-full" disabled={busy}>
          {busy ? "Đang xử lý..." : mode === "signup" ? "Đăng ký" : "Đăng nhập"}
        </button>
      </form>
      <p className="text-sm text-slate-500 mt-4 text-center">
        {mode === "signup" ? (
          <>Đã có tài khoản? <Link href="/login" className="text-indigo-600 font-medium">Đăng nhập</Link></>
        ) : (
          <>Chưa có tài khoản? <Link href="/signup" className="text-indigo-600 font-medium">Đăng ký miễn phí</Link></>
        )}
      </p>
    </div>
  );
}
