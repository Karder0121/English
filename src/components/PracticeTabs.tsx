"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SKILLS } from "@/data/skills";


export default function PracticeTabs() {
  const path = usePathname();
  if (path === "/luyen-tap") return null;
  return (
    <div className="flex gap-1 mb-5 border-b border-slate-200 overflow-x-auto">
      {SKILLS.map((s) => {
        const on = path.startsWith(s.href);
        return (
          <Link key={s.href} href={s.href}
            className={`shrink-0 px-3 py-2 text-sm font-semibold border-b-2 -mb-px ${on ? "border-indigo-600 text-indigo-700" : "border-transparent text-slate-500 hover:text-slate-800"}`}>
            {s.icon} {s.label}
          </Link>
        );
      })}
    </div>
  );
}
