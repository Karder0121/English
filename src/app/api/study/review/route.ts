import { db } from "@/db";
import { wordProgress, dailyStat, profile } from "@/db/schema";
import { getUser, getOrCreateProfile, unauthorized } from "@/lib/session";
import { and, eq, sql } from "drizzle-orm";
import { schedule, Grade } from "@/lib/srs";
import { getWord } from "@/lib/words";
import { dayKey, addDays } from "@/lib/day";

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) return unauthorized();
  const { wordId, grade } = (await req.json()) as { wordId: number; grade: Grade };
  if (!getWord(wordId) || ![0, 1, 2, 3].includes(grade)) {
    return Response.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  }
  const p = await getOrCreateProfile(user.id);
  const now = new Date();
  const prev = (
    await db.select().from(wordProgress).where(and(eq(wordProgress.userId, user.id), eq(wordProgress.wordId, wordId)))
  )[0];
  const isNew = !prev;
  const next = schedule(prev ?? { ease: 2.5, interval: 0, reps: 0, lapses: 0 }, grade, now.getTime());

  if (prev) {
    await db
      .update(wordProgress)
      .set({ ...next, updatedAt: now })
      .where(and(eq(wordProgress.userId, user.id), eq(wordProgress.wordId, wordId)));
  } else {
    await db.insert(wordProgress).values({ userId: user.id, wordId, ...next, firstSeen: now, updatedAt: now });
  }

  const xp = grade === 0 ? 2 : isNew ? 10 : 5;
  const today = dayKey();
  await db
    .insert(dailyStat)
    .values({ userId: user.id, day: today, reviews: 1, newWords: isNew ? 1 : 0, correct: grade > 0 ? 1 : 0, xp })
    .onConflictDoUpdate({
      target: [dailyStat.userId, dailyStat.day],
      set: {
        reviews: sql`${dailyStat.reviews} + 1`,
        newWords: sql`${dailyStat.newWords} + ${isNew ? 1 : 0}`,
        correct: sql`${dailyStat.correct} + ${grade > 0 ? 1 : 0}`,
        xp: sql`${dailyStat.xp} + ${xp}`,
      },
    });

  let streak = p.streak;
  if (p.lastStudyDay !== today) streak = p.lastStudyDay === addDays(today, -1) ? p.streak + 1 : 1;
  await db.update(profile).set({ xp: p.xp + xp, streak, lastStudyDay: today }).where(eq(profile.userId, user.id));

  return Response.json({ ok: true, xp, streak, interval: next.interval, due: next.due });
}
