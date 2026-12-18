// Grammar lessons (A1–B2): short explanations in Vietnamese + an exercise set per lesson.
// All explanations, examples and exercises are written for Lexi.
import type { ExamSet, Item } from "../exams";
import { BASIC } from "./a";
import { INTERMEDIATE } from "./b";

export type Point = { h: string; text: string; ex: [string, string][] }; // heading, explanation, [English, Vietnamese] examples
export type GrammarLesson = {
  id: string;
  level: "A1" | "A2" | "B1" | "B2";
  title: string;
  vi: string; // one-line summary
  points: Point[];
  mistakes?: [string, string, string][]; // [wrong, right, why]
  items: Item[];
};

export const GRAMMAR: GrammarLesson[] = [...BASIC, ...INTERMEDIATE];
export const getGrammar = (id: string) => GRAMMAR.find((g) => g.id === id);

// Each lesson's exercise is an ExamSet so it reuses the exam player and score saving.
export const GRAMMAR_SETS: ExamSet[] = GRAMMAR.map((g) => ({
  id: `gr-${g.id}`,
  exam: "general",
  skill: "grammar",
  part: g.level,
  title: `Bài tập: ${g.title}`,
  vi: "Chọn đáp án đúng hoặc gõ từ còn thiếu. Nộp bài để xem đáp án và giải thích.",
  minutes: Math.max(3, Math.round(g.items.length * 0.6)),
  items: g.items,
}));
