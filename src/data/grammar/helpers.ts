import type { ChoiceItem, GapItem } from "../exams";

export const C = (q: string, options: string[], answer: number, explain: string): ChoiceItem => ({ kind: "choice", q, options, answer, explain });
export const G = (q: string, answer: string[], explain: string): GapItem => ({ kind: "gap", q, answer, explain });
