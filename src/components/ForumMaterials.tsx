"use client";
import { useState } from "react";
import { MATERIALS } from "@/data/materials";

// Lessons from The Forum Center (forumflashstudy.com), shown inside the matching Lexi section.
export default function ForumMaterials({ group }: { group: string }) {
  const list = MATERIALS.filter((m) => m.group === group);
  const [open, setOpen] = useState<string | null>(null);
  if (!list.length) return null;
  return (
    <div className="card p-4 mb-5 border-indigo-200 bg-indigo-50/40">
      <p className="text-sm font-semibold text-indigo-800 mb-2">📺 Học cùng The Forum</p>
      <div className="space-y-3">
        {list.map((m) => (
          <div key={m.id}>
            <button className="text-left w-full" onClick={() => setOpen(open === m.id ? null : m.id)}>
              <span className="font-semibold">{open === m.id ? "▾" : "▸"} {m.title}</span>
              <span className="block text-sm text-slate-600">{m.desc}</span>
            </button>
            {open === m.id && (
              <div className="mt-3 space-y-3">
                {m.youtube && (
                  <div className="aspect-video rounded-xl overflow-hidden bg-black">
                    <iframe className="w-full h-full" src={`https://www.youtube-nocookie.com/embed/${m.youtube}`} title={m.title}
                      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen />
                  </div>
                )}
                {m.doc && (
                  <>
                    <iframe className="w-full h-[60vh] rounded-xl border border-slate-200 bg-white" src={`https://docs.google.com/document/d/${m.doc}/preview`} title={`${m.title} (tài liệu)`} />
                    <div className="flex flex-wrap gap-2">
                      <a className="btn-ghost !py-1 text-sm" href={`https://docs.google.com/document/d/${m.doc}/view`} target="_blank" rel="noreferrer">Mở tài liệu trên Google</a>
                      <a className="btn-ghost !py-1 text-sm" href={`https://docs.google.com/document/d/${m.doc}/export?format=docx`}>Tải bản Word</a>
                      <a className="btn-ghost !py-1 text-sm" href={m.source} target="_blank" rel="noreferrer">Xem trên ForumFlash</a>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
