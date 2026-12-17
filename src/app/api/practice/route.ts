import { db } from "@/db";
import { wordProgress } from "@/db/schema";
import { getUser, unauthorized } from "@/lib/session";
import { awardXp } from "@/lib/xp";
import { getWord, randomSample, WORDS, type Word } from "@/lib/words";
import { dayKey } from "@/lib/day";
import { and, desc, eq, gte, inArray, sql } from "drizzle-orm";

const MODES = ["today", "recent", "weak"] as const;
type Mode = (typeof MODES)[number];
const SIZE = 10;

const startOfToday = () => new Date(`${dayKey()}T00:00:00+07:00`);

function pick(w: Word) {
  return { id: w.id, w: w.w, vi: w.vi ?? "", level: w.level, pos: w.pos, alt: w.alt };
}

// Wrong options for multiple-choice questions: words of the same level with a different meaning.
function distractors(w: Word, n: number) {
  const pool = WORDS.filter((x) => x.level === w.level && x.id !== w.id && x.vi && x.vi !== w.vi && x.w.toLowerCase() !== w.w.toLowerCase());
  return randomSample(pool, n).map(pick);
}

// Words the learner has already met, for vocabulary practice.
export async function GET(req: Request) {
  const user = await getUser();
  if (!user) return unauthorized();
  const mode = (new URL(req.url).searchParams.get("mode") ?? "recent") as Mode;
  const mine = eq(wordProgress.userId, user.id);
  const weakCond = sql`(${wordProgress.lapses} > 0 or ${wordProgress.ease} < 2.3)`;

  const [counts] = await db
    .select({
      total: sql<number>`count(*)`,
      today: sql<number>`sum(case when ${wordProgress.firstSeen} >= ${startOfToday().getTime()} then 1 else 0 end)`,
      weak: sql<number>`sum(case when ${weakCond} then 1 else 0 end)`,
    })
    .from(wordProgress)
    .where(mine);

  let rows: { wordId: number }[] = [];
  if (MODES.includes(mode)) {
    const q = db.select({ wordId: wordProgress.wordId }).from(wordProgress);
    rows =
      mode === "today"
        ? await q.where(and(mine, gte(wordProgress.firstSeen, startOfToday()))).orderBy(desc(wordProgress.firstSeen)).limit(40)
        : mode === "weak"
          ? await q.where(and(mine, weakCond)).orderBy(desc(wordProgress.lapses), wordProgress.ease).limit(25)
          : await q.where(mine).orderBy(desc(wordProgress.firstSeen)).limit(30);
  }
  const words = randomSample(rows.map((r) => getWord(r.wordId)).filter((w): w is Word => !!w), SIZE);
  return Response.json({
    counts: { total: Number(counts?.total ?? 0), today: Number(counts?.today ?? 0), weak: Number(counts?.weak ?? 0) },
    items: words.map((w) => ({ ...pick(w), others: distractors(w, 3) })),
  });
}

// Saves a finished practice round: XP for correct answers, and words answered wrong come back for review now.
export async function POST(req: Request) {
  const user = await getUser();
  if (!user) return unauthorized();
  const body = await req.json().catch(() => null);
  const results = Array.isArray(body?.results) ? (body.results as { id: unknown; ok: unknown }[]) : null;
  if (!results || results.length > 50) return Response.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  const wrong = results.filter((r) => !r.ok && Number.isInteger(r.id)).map((r) => r.id as number);
  const correct = results.filter((r) => r.ok).length;
  if (wrong.length) {
    const now = new Date();
    await db
      .update(wordProgress)
      .set({ due: now, updatedAt: now })
      .where(and(eq(wordProgress.userId, user.id), inArray(wordProgress.wordId, wrong), gte(wordProgress.due, now)));
  }
  const xp = results.length ? 5 + correct * 2 : 0;
  const streak = xp ? await awardXp(user.id, xp) : null;
  return Response.json({ ok: true, xp, streak, review: wrong.length });
}
