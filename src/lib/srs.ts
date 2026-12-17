// SM-2 spaced repetition (the algorithm behind SuperMemo/Anki), simplified to 4 buttons.
export type Grade = 0 | 1 | 2 | 3; // 0 = Quên, 1 = Khó, 2 = Nhớ, 3 = Dễ

export type SrsState = { ease: number; interval: number; reps: number; lapses: number };

const DAY = 24 * 60 * 60 * 1000;

export function schedule(s: SrsState, grade: Grade, now = Date.now()) {
  let { ease, interval, reps, lapses } = s;
  if (grade === 0) {
    reps = 0;
    lapses += 1;
    interval = 0;
    ease = Math.max(1.3, ease - 0.2);
    return { ease, interval, reps, lapses, due: new Date(now + 10 * 60 * 1000) }; // again in 10 minutes
  }
  const q = grade + 2; // map to SM-2 quality 3..5
  ease = Math.max(1.3, ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  if (reps === 0) interval = grade === 3 ? 3 : 1;
  else if (reps === 1) interval = grade === 1 ? 3 : grade === 3 ? 8 : 6;
  else interval = Math.round(interval * (grade === 1 ? 1.2 : grade === 3 ? ease * 1.3 : ease));
  reps += 1;
  return { ease, interval, reps, lapses, due: new Date(now + interval * DAY) };
}

// A word counts as "mastered" once its review interval reaches 21 days.
export const MASTERED_DAYS = 21;
