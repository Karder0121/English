"use client";
import { useEffect, useState } from "react";

// Vietnamese translations for English definitions/examples.
// 1) browser cache  2) shared server cache  3) MyMemory machine translation (then shared with everyone)
const LS_KEY = "lexi-vi-cache-v1";
let mem: Record<string, string> | null = null;
const load = () => {
  if (mem) return mem;
  try { mem = JSON.parse(localStorage.getItem(LS_KEY) ?? "{}"); } catch { mem = {}; }
  return mem!;
};
const persist = () => {
  try {
    const entries = Object.entries(mem ?? {});
    localStorage.setItem(LS_KEY, JSON.stringify(Object.fromEntries(entries.slice(-3000))));
  } catch { /* storage full: ignore */ }
};

async function machine(text: string): Promise<string | null> {
  try {
    const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|vi`);
    const d = await r.json();
    const t: string | undefined = d?.responseData?.translatedText;
    if (!t || d.quotaFinished || d.responseStatus !== 200 || /MYMEMORY WARNING|INVALID/i.test(t)) return null;
    return t;
  } catch {
    return null;
  }
}

// share = false: không đưa bản dịch lên kho dùng chung (lời thoại người học tự dán vào)
export async function translateAll(texts: string[], share = true): Promise<Record<string, string>> {
  const cache = load();
  const out: Record<string, string> = {};
  let missing = texts.filter((t) => { if (cache[t]) { out[t] = cache[t]; return false; } return true; });
  if (!missing.length) return out;
  try {
    const r = await fetch("/api/translate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lookup: missing }) });
    const { map } = (await r.json()) as { map: Record<string, string> };
    Object.assign(out, map); Object.assign(cache, map);
    missing = missing.filter((t) => !map[t]);
  } catch { /* offline: fall through */ }
  const fresh: { src: string; vi: string }[] = [];
  for (const t of missing) {
    const vi = await machine(t);
    if (vi) { out[t] = vi; cache[t] = vi; fresh.push({ src: t, vi }); }
  }
  if (share && fresh.length) {
    fetch("/api/translate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ save: fresh }) }).catch(() => {});
  }
  persist();
  return out;
}

export function useTranslations(texts: string[]) {
  const key = texts.join("\u0001");
  const [state, setState] = useState<{ key: string; map: Record<string, string> }>({ key: "", map: {} });
  useEffect(() => {
    if (!key) return;
    let off = false;
    translateAll(key.split("\u0001")).then((map) => !off && setState({ key, map }));
    return () => { off = true; };
  }, [key]);
  return { map: state.key === key ? state.map : {}, loading: !!key && state.key !== key };
}
