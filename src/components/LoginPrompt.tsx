import Link from "next/link";
export default function LoginPrompt({ what }: { what: string }) {
  return (
    <div className="card p-8 text-center max-w-md mx-auto mt-10">
      <div className="text-4xl mb-3">🔒</div>
      <p className="mb-5 text-slate-600">Bạn cần đăng nhập để {what}. Tiến độ sẽ được lưu vào tài khoản của bạn.</p>
      <div className="flex gap-2 justify-center">
        <Link href="/signup" className="btn-primary">Đăng ký miễn phí</Link>
        <Link href="/login" className="btn-ghost">Đăng nhập</Link>
      </div>
    </div>
  );
}
