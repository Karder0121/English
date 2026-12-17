import { db } from "@/db";
import { wordProgress } from "@/db/schema";
import { getUser, unauthorized } from "@/lib/session";
import { and, eq } from "drizzle-orm";
import { awardXp } from "@/lib/xp";
import { schedule, Grade } from "@/lib/srs";
import { getWord } from "@/lib/words";

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) return unauthorized();
  const { wordId, grade } = (await req.json()) as { wordId: number; grade: Grade };
  if (!getWord(wordId) || ![0, 1, 2, 3].includes(grade)) {
    return Response.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  }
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
  const streak = await awardXp(user.id, xp, { reviews: 1, newWords: isNew ? 1 : 0, correct: grade > 0 ? 1 : 0 });

  return Response.json({ ok: true, xp, streak, interval: next.interval, due: next.due });
}
