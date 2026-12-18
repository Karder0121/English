import data from "@/data/words.json";

export type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
export const LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

export type Word = {
  id: number;
  w: string;
  alt: string[];
  pos: string[];
  level: Level;
  topics: string[];
  lists?: string[];
  vi?: string;
};

export const WORDS = data as Word[];
const byId = new Map(WORDS.map((w) => [w.id, w]));
export const getWord = (id: number) => byId.get(id);

export function wordsAtLevel(level: Level) {
  return WORDS.filter((w) => w.level === level);
}

export function levelIndex(level: string | null | undefined) {
  const i = LEVELS.indexOf((level ?? "A1") as Level);
  return i < 0 ? 0 : i;
}

export function randomSample<T>(arr: T[], n: number): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}
