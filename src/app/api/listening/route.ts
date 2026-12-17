import { db } from "@/db";
import { listeningProgress } from "@/db/schema";
import { getUser, unauthorized } from "@/lib/session";
import { awardXp } from "@/lib/xp";
import { getLesson } from "@/data/listening";
import { and, eq } from "drizzle-orm";

export async function GET() {
  const user = await getUser();
  if (!user) return unauthorized();
  const rows = await db.select().from(listeningProgress).where(eq(listeningProgress.userId, user.id));
  return Response.json({ rows: rows.map(({ lessonId, best, attempts }) => ({ lessonId, best, attempts })) });
}

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) return unauthorized();
  const { lessonId, score } = (await req.json().catch(() => ({}))) as { lessonId?: string; score?: number };
  if (!lessonId || !getLesson(lessonId) || !Number.isFinite(score)) return Response.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  const s = Math.max(0, Math.min(100, Math.round(score!)));
  const where = and(eq(listeningProgress.userId, user.id), eq(listeningProgress.lessonId, lessonId));
  const prev = (await db.select().from(listeningProgress).where(where))[0];
  if (prev) await db.update(listeningProgress).set({ best: Math.max(prev.best, s), attempts: prev.attempts + 1, updatedAt: new Date() }).where(where);
  else await db.insert(listeningProgress).values({ userId: user.id, lessonId, best: s, attempts: 1, updatedAt: new Date() });
  const xp = 5 + Math.round(s / 10) * 2;
  const streak = await awardXp(user.id, xp);
  return Response.json({ ok: true, xp, streak, best: Math.max(prev?.best ?? 0, s) });
}
