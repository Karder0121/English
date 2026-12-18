import { matchFilter } from "@/lib/labels";
import { db } from "@/db";
import { wordProgress, dailyStat } from "@/db/schema";
import { getUser, getOrCreateProfile, unauthorized } from "@/lib/session";
import { and, asc, eq, lte } from "drizzle-orm";
import { getWord, LEVELS, WORDS, levelIndex } from "@/lib/words";
import { dayKey } from "@/lib/day";

// Returns today's study queue: due reviews first, then new words at the learner's level.
export async function GET(req: Request) {
  const user = await getUser();
  if (!user) return unauthorized();
  const p = await getOrCreateProfile(user.id);
  const u = new URL(req.url);
  const wantLevel = u.searchParams.get("level");
  const topic = u.searchParams.get("topic");

  const dueRows = await db
    .select()
    .from(wordProgress)
    .where(and(eq(wordProgress.userId, user.id), lte(wordProgress.due, new Date())))
    .orderBy(asc(wordProgress.due))
    .limit(100);

  const today = (await db.select().from(dailyStat).where(and(eq(dailyStat.userId, user.id), eq(dailyStat.day, dayKey()))))[0];
  const extra = u.searchParams.get("more") === "1";
  const newLeft = extra ? 10 : Math.max(0, p.dailyNew - (today?.newWords ?? 0));

  let fresh: typeof WORDS = [];
  if (newLeft > 0) {
    const seen = new Set(
      (await db.select({ id: wordProgress.wordId }).from(wordProgress).where(eq(wordProgress.userId, user.id))).map((r) => r.id),
    );
    // Start from the chosen level (or the placement level) and move up when a level is finished.
    const start = levelIndex(wantLevel ?? p.level);
    for (let i = start; i < LEVELS.length && fresh.length < newLeft; i++) {
      const pool = WORDS.filter(
        (w) => w.level === LEVELS[i] && !seen.has(w.id) && (!topic || matchFilter(w, topic)),
      );
      // words with a Vietnamese meaning first
      pool.sort((a, b) => Number(!!b.vi) - Number(!!a.vi));
      fresh = fresh.concat(pool.slice(0, newLeft - fresh.length));
    }
  }

  return Response.json({
    reviews: dueRows.map((r) => ({ ...getWord(r.wordId)!, isNew: false })).filter((w) => w.id),
    fresh: fresh.map((w) => ({ ...w, isNew: true })),
    newLeft,
  });
}
