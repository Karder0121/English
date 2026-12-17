"use client";
import { useDictionary } from "@/lib/dictionary";
import { speak } from "@/lib/speech";
import { LEVEL_COLOR, POS_VI } from "@/lib/labels";

export type WordData = { id: number; w: string; alt: string[]; pos: string[]; level: string; topics: string[]; vi?: string };

export function SpeakButton({ text, className = "" }: { text: string; className?: string }) {
  return (
    <button
      type="button"
      aria-label={`Phát âm ${text}`}
      onClick={(e) => { e.stopPropagation(); speak(text); }}
      className={`rounded-full w-10 h-10 inline-flex items-center justify-center bg-indigo-50 text-indigo-600 hover:bg-indigo-100 text-lg ${className}`}
    >
      🔊
    </button>
  );
}

export default function WordDetail({ word, showVi = true }: { word: WordData; showVi?: boolean }) {
  const { entry, loading } = useDictionary(word.w);
  return (
    <div className="text-left">
      <div className="flex items-center gap-3 flex-wrap">
        <h2 className="text-3xl font-bold">{word.w}</h2>
        <SpeakButton text={word.w} />
        {entry?.audio && (
          <button
            type="button"
            className="text-xs text-indigo-600 underline"
            onClick={(e) => { e.stopPropagation(); new Audio(entry.audio).play(); }}
          >
            nghe giọng thật
          </button>
        )}
      </div>
      <div className="flex items-center gap-2 mt-1 text-sm text-slate-500 flex-wrap">
        {entry?.phonetic && <span className="font-mono">{entry.phonetic}</span>}
        <span className={`chip ${LEVEL_COLOR[word.level]}`}>{word.level}</span>
        <span>{word.pos.map((p) => POS_VI[p] ?? p).join(", ")}</span>
        {word.alt.length > 0 && <span>· cũng viết: {word.alt.join(", ")}</span>}
      </div>
      {showVi && word.vi && <p className="text-xl text-indigo-700 font-semibold mt-3">{word.vi}</p>}
      <div className="mt-4 space-y-3">
        {loading && <p className="text-sm text-slate-400">Đang tải định nghĩa...</p>}
        {entry?.senses.map((s, i) => (
          <div key={i} className="text-sm">
            <span className="text-slate-400 italic mr-1">{s.pos}</span>
            <span className="text-slate-800">{s.def}</span>
            {s.example && (
              <p className="text-slate-500 mt-0.5 flex items-start gap-1">
                <span>“{s.example}”</span>
                <button type="button" className="shrink-0" aria-label="Đọc câu ví dụ" onClick={(e) => { e.stopPropagation(); speak(s.example!); }}>🔈</button>
              </p>
            )}
          </div>
        ))}
        {!loading && !entry && <p className="text-sm text-slate-400">Chưa có định nghĩa tiếng Anh cho từ này.</p>}
      </div>
      {entry && <p className="text-[11px] text-slate-400 mt-4">Định nghĩa: Wiktionary qua Free Dictionary API (CC BY-SA)</p>}
    </div>
  );
}
