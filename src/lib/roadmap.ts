import { addDays, dayKey } from "./day";

// Lịch ôn của lộ trình: trả lời sai thì ôn lại sau 1 ngày, đúng thì giãn dần 3, 7, 14, 30 ngày.
export const LADDER = [1, 3, 7, 14, 30];
export const REVIEW_PER_DAY = 15;
const KEY = "r:";

export const itemKey = (id: string) => KEY + id;
export const idFromKey = (key: string) => key.slice(KEY.length);

export type Prev = { reps: number; lapses: number; interval: number; updatedAt: Date } | undefined;

// Hẹn theo ngày (giờ Việt Nam) chứ không theo đúng 24 giờ, để học lúc nào trong ngày cũng thấy câu đến hạn.
// Trả về null khi câu đã được trả lời đúng trong hôm nay: làm lại bài không đẩy lịch ôn ra xa hơn.
export function nextReview(prev: Prev, ok: boolean, now = new Date()) {
  if (ok && prev && dayKey(prev.updatedAt) === dayKey(now)) return null;
  const reps = ok ? Math.min((prev?.reps ?? 0) + 1, LADDER.length - 1) : 0;
  const interval = LADDER[reps];
  return {
    reps,
    interval,
    lapses: (prev?.lapses ?? 0) + (ok ? 0 : 1),
    due: new Date(`${addDays(dayKey(now), interval)}T00:00:00+07:00`),
  };
}
