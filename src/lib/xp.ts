import { db } from "@/db";
import { dailyStat, profile } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { dayKey, addDays } from "./day";
import { getOrCreateProfile } from "./session";

// Adds XP for today and keeps the daily streak up to date. Returns the new streak.
export async function awardXp(userId: string, xp: number, extra: { reviews?: number; newWords?: number; correct?: number } = {}) {
  const p = await getOrCreateProfile(userId);
  const today = dayKey();
  const r = extra.reviews ?? 0, n = extra.newWords ?? 0, c = extra.correct ?? 0;
  await db
    .insert(dailyStat)
    .values({ userId, day: today, reviews: r, newWords: n, correct: c, xp })
    .onConflictDoUpdate({
      target: [dailyStat.userId, dailyStat.day],
      set: {
        reviews: sql`${dailyStat.reviews} + ${r}`,
        newWords: sql`${dailyStat.newWords} + ${n}`,
        correct: sql`${dailyStat.correct} + ${c}`,
        xp: sql`${dailyStat.xp} + ${xp}`,
      },
    });
  let streak = p.streak;
  if (p.lastStudyDay !== today) streak = p.lastStudyDay === addDays(today, -1) ? p.streak + 1 : 1;
  await db.update(profile).set({ xp: sql`${profile.xp} + ${xp}`, streak, lastStudyDay: today }).where(eq(profile.userId, userId));
  return streak;
}
