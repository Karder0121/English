"use client";
import { useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function Page() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "sent" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    const res = await authClient.requestPasswordReset({ email, redirectTo: "/dat-lai-mat-khau" });
    if (res.error) {
      setState("error");
      setMsg(res.error.status === 429 ? "Bạn đã yêu cầu quá nhiều lần. Hãy thử lại sau 10 phút." : "Có lỗi xảy ra, vui lòng thử lại.");
      return;
    }
    setState("sent");
  }

  return (
    <div className="max-w-sm mx-auto mt-8 card p-6">
      <h1 className="text-2xl font-bold mb-1">Quên mật khẩu</h1>
      {state === "sent" ? (
        <div className="text-sm text-slate-600 space-y-3 mt-3">
          <p>Nếu <b>{email}</b> có tài khoản Lexi, bạn sẽ nhận được email kèm liên kết đặt mật khẩu mới trong vài phút.</p>
          <p>Không thấy email? Hãy xem thư mục Spam/Quảng cáo. Liên kết có hiệu lực trong 1 giờ.</p>
          <Link href="/login" className="btn-ghost w-full">Quay lại đăng nhập</Link>
        </div>
      ) : (
        <>
          <p className="text-slate-500 mb-5 text-sm">Nhập email bạn đã dùng để đăng ký. Lexi sẽ gửi liên kết để bạn đặt mật khẩu mới.</p>
          <form onSubmit={submit} className="space-y-3">
            <input className="input" type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            {state === "error" && <p className="text-sm text-rose-600">{msg}</p>}
            <button className="btn-primary w-full" disabled={state === "busy"}>{state === "busy" ? "Đang gửi..." : "Gửi liên kết"}</button>
          </form>
          <p className="text-sm text-slate-500 mt-4 text-center"><Link href="/login" className="text-indigo-600">Quay lại đăng nhập</Link></p>
        </>
      )}
    </div>
  );
}
