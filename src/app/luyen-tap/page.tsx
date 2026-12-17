import Link from "next/link";
import { SKILLS } from "@/data/skills";

export default function Page() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Luyện tập</h1>
      <p className="text-slate-500 text-sm mb-5">Chọn kỹ năng bạn muốn luyện hôm nay.</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {SKILLS.map((s) => (
          <Link key={s.href} href={s.href} className="card p-5 hover:border-indigo-300 flex gap-4 items-start">
            <span className="text-4xl">{s.icon}</span>
            <div>
              <h2 className="font-semibold text-lg">{s.label}</h2>
              <p className="text-sm text-slate-600">{s.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
