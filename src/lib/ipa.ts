"use client";
import { useEffect, useState } from "react";

// Phiên âm IPA giọng Mỹ, tạo từ CMU Pronouncing Dictionary (public/ipa.txt). Chỉ tải khi cần.
let loading: Promise<Map<string, string>> | null = null;
const load = () => (loading ??= fetch("/ipa.txt")
  .then((r) => { if (!r.ok) throw new Error("ipa"); return r.text(); })
  .then((t) => new Map(t.split("\n").map((l) => { const i = l.indexOf(" "); return [l.slice(0, i), l.slice(i + 1)] as const; })))
  .catch((e) => { loading = null; throw e; }));

export function useIpa(on: boolean) {
  const [map, setMap] = useState<Map<string, string> | null>(null);
  useEffect(() => {
    if (!on || map) return;
    let off = false;
    load().then((m) => !off && setMap(m)).catch(() => {});
    return () => { off = true; };
  }, [on, map]);
  return (word: string) => {
    if (!on || !map) return "";
    const w = word.toLowerCase().replace(/[’‘]/g, "'").replace(/^[^a-z']+|[^a-z']+$/g, "");
    return map.get(w) ?? map.get(w.replace(/^'|'$/g, "")) ?? w.split("-").map((p) => map.get(p)).filter(Boolean).join("-");
  };
}
