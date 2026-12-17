import { db } from "@/db";
import { conversationProgress } from "@/db/schema";
import { getUser, unauthorized } from "@/lib/session";
import { awardXp } from "@/lib/xp";
import { ACTIVITIES, getTopic } from "@/data/conversation";
import { and, eq } from "drizzle-orm";

export async function GET() {
  const user = await getUser();
  if (!user) return unauthorized();
  const rows = await db.select().from(conversationProgress).where(eq(conversationProgress.userId, user.id));
  return Response.json({ rows: rows.map(({ topicId, activity, best, attempts }) => ({ topicId, activity, best, attempts })) });
}

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) return unauthorized();
  const { topicId, activity, score } = await req.json();
  if (!getTopic(topicId) || !(ACTIVITIES as readonly string[]).includes(activity) || !Number.isFinite(score)) {
    return Response.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  }
  const s = Math.max(0, Math.min(100, Math.round(score)));
  const where = and(
    eq(conversationProgress.userId, user.id),
    eq(conversationProgress.topicId, topicId),
    eq(conversationProgress.activity, activity),
  );
  const prev = (await db.select().from(conversationProgress).where(where))[0];
  if (prev) {
    await db.update(conversationProgress).set({ best: Math.max(prev.best, s), attempts: prev.attempts + 1, updatedAt: new Date() }).where(where);
  } else {
    await db.insert(conversationProgress).values({ userId: user.id, topicId, activity, best: s, attempts: 1, updatedAt: new Date() });
  }
  // reading phrases/dialogue gives a small reward; exercises reward by score
  const xp = activity === "phrases" || activity === "dialogue" ? 5 : 5 + Math.round(s / 10) * 2;
  const streak = await awardXp(user.id, xp);
  return Response.json({ ok: true, xp, streak, best: Math.max(prev?.best ?? 0, s) });
}
