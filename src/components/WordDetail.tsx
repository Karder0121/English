"use client";
import { useDictionary } from "@/lib/dictionary";
import { useTranslations } from "@/lib/translate";
import { useApi } from "@/lib/api";
import { speak } from "@/lib/speech";
import { LEVEL_COLOR, POS_VI } from "@/lib/labels";

export type WordData = { id: number; w: string; alt: string[]; pos: string[]; level: string; topics: string[]; lists?: string[]; vi?: string };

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
  const texts = entry ? entry.senses.flatMap((s) => (s.example ? [s.def, s.example] : [s.def])) : [];
  const tr = useTranslations(texts);
  return (
    <div className="text-left">
      <div className="flex items-center gap-3 flex-wrap">
        <h2 className="text-3xl font-bold">{word.w}</h2>
        <SpeakButton text={word.w} />
        {entry?.audio && <span className="text-xs text-emerald-600">giọng người thật</span>}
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
            <span className="text-slate-400 italic mr-1">({POS_VI[s.pos] ?? s.pos})</span>
            <span className="text-slate-800">{s.def}</span>
            <Vi text={tr.map[s.def]} loading={tr.loading} />
            {s.example && (
              <p className="text-slate-500 mt-0.5 flex items-start gap-1">
                <span>“{s.example}”</span>
                <button type="button" className="shrink-0" aria-label="Đọc câu ví dụ" onClick={(e) => { e.stopPropagation(); speak(s.example!); }}>🔈</button>
              </p>
            )}
            {s.example && (
              <Vi text={tr.map[s.example]} loading={tr.loading} />
            )}
          </div>
        ))}
        {!loading && !entry && <p className="text-sm text-slate-400">Chưa có định nghĩa tiếng Anh cho từ này.</p>}
      </div>
      <Examples word={word.w} />
      {entry && <p className="text-[11px] text-slate-400 mt-4">Định nghĩa: Wiktionary qua Free Dictionary API (CC BY-SA). Bản dịch tiếng Việt của định nghĩa và ví dụ là dịch máy (MyMemory), chỉ để tham khảo.</p>}
    </div>
  );
}

function Vi({ text, loading }: { text?: string; loading: boolean }) {
  if (text) return <span className="block text-indigo-700/80 text-[13px]">→ {text}</span>;
  if (loading) return <span className="block text-slate-300 text-[13px]">đang dịch...</span>;
  return null;
}

function Examples({ word }: { word: string }) {
  const { data } = useApi<{ items: [string, string][] }>(`/api/examples?w=${encodeURIComponent(word)}`);
  if (!data?.items.length) return null;
  return (
    <div className="mt-4 rounded-xl bg-slate-50 p-3">
      <p className="text-xs font-semibold text-slate-500 mb-2">Câu ví dụ có bản dịch</p>
      <ul className="space-y-2 text-sm">
        {data.items.map(([en, vi]) => (
          <li key={en}>
            <span className="text-slate-800">{en}</span>
            <button type="button" className="ml-1" aria-label="Đọc câu" onClick={(e) => { e.stopPropagation(); speak(en); }}>🔈</button>
            <span className="block text-indigo-700/80 text-[13px]">→ {vi}</span>
          </li>
        ))}
      </ul>
      <p className="text-[11px] text-slate-400 mt-2">Nguồn: Tatoeba (CC BY 2.0 FR), bản dịch do người thật dịch.</p>
    </div>
  );
}
