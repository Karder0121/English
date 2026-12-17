"use client";
import { useEffect, useState } from "react";

// English definitions, examples, IPA and recorded audio from the Free Dictionary API
// (https://dictionaryapi.dev, data from Wiktionary, CC BY-SA). Fetched in the browser and cached.
export type DictEntry = {
  phonetic?: string;
  audio?: string;
  senses: { pos: string; def: string; example?: string }[];
};

const cache = new Map<string, DictEntry | null>();

type ApiEntry = {
  phonetic?: string;
  phonetics?: { text?: string; audio?: string }[];
  meanings?: { partOfSpeech: string; definitions: { definition: string; example?: string }[] }[];
};

export async function lookup(word: string): Promise<DictEntry | null> {
  const key = word.toLowerCase();
  if (cache.has(key)) return cache.get(key)!;
  try {
    const r = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(key)}`);
    if (!r.ok) throw new Error("not found");
    const data = (await r.json()) as ApiEntry[];
    const phonetics = data.flatMap((e) => e.phonetics ?? []);
    const entry: DictEntry = {
      phonetic: data.find((e) => e.phonetic)?.phonetic ?? phonetics.find((p) => p.text)?.text,
      audio: phonetics.find((p) => p.audio?.includes("-us"))?.audio || phonetics.find((p) => p.audio?.includes("-uk"))?.audio || phonetics.find((p) => p.audio)?.audio || undefined,
      senses: data
        .flatMap((e) => e.meanings ?? [])
        .flatMap((m) => m.definitions.slice(0, 2).map((d) => ({ pos: m.partOfSpeech, def: d.definition, example: d.example })))
        .slice(0, 4),
    };
    cache.set(key, entry);
    return entry;
  } catch {
    cache.set(key, null);
    return null;
  }
}

export function useDictionary(word: string | undefined) {
  const [state, setState] = useState<{ word?: string; entry: DictEntry | null }>({ entry: null });
  useEffect(() => {
    if (!word) return;
    let off = false;
    lookup(word).then((entry) => !off && setState({ word, entry }));
    return () => {
      off = true;
    };
  }, [word]);
  const ready = state.word === word;
  return { entry: ready ? state.entry : null, loading: !!word && !ready };
}
