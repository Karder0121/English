import { db } from "@/db";
import { wordProgress, dailyStat } from "@/db/schema";
import { getUser, getOrCreateProfile, unauthorized } from "@/lib/session";
import { desc, eq } from "drizzle-orm";
import { getWord, LEVELS, WORDS } from "@/lib/words";
import { MASTERED_DAYS } from "@/lib/srs";
import { dayKey, addDays } from "@/lib/day";

export async function GET() {
  const user = await getUser();
  if (!user) return unauthorized();
  const p = await getOrCreateProfile(user.id);
  const rows = await db.select().from(wordProgress).where(eq(wordProgress.userId, user.id));
  const byLevel = LEVELS.map((lv) => {
    const total = WORDS.filter((w) => w.level === lv).length;
    const mine = rows.filter((r) => getWord(r.wordId)?.level === lv);
    return {
      level: lv,
      total,
      learning: mine.filter((r) => r.interval < MASTERED_DAYS).length,
      mastered: mine.filter((r) => r.interval >= MASTERED_DAYS).length,
    };
  });
  const stats = await db.select().from(dailyStat).where(eq(dailyStat.userId, user.id)).orderBy(desc(dailyStat.day)).limit(30);
  const today = dayKey();
  const last14 = Array.from({ length: 14 }, (_, i) => {
    const d = addDays(today, i - 13);
    const s = stats.find((x) => x.day === d);
    return { day: d, reviews: s?.reviews ?? 0, newWords: s?.newWords ?? 0, correct: s?.correct ?? 0, xp: s?.xp ?? 0 };
  });
  const hard = rows
    .filter((r) => r.lapses > 0)
    .sort((a, b) => b.lapses - a.lapses)
    .slice(0, 12)
    .map((r) => ({ ...getWord(r.wordId)!, lapses: r.lapses }));
  return Response.json({ profile: p, byLevel, last14, hard, totalLearned: rows.length });
}
