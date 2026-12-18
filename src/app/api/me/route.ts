import { db } from "@/db";
import { wordProgress, dailyStat } from "@/db/schema";
import { getUser, getOrCreateProfile, unauthorized } from "@/lib/session";
import { and, eq, lte, sql } from "drizzle-orm";
import { dayKey, addDays } from "@/lib/day";
import { buildPlan } from "@/lib/plan";

export async function GET() {
  const user = await getUser();
  if (!user) return unauthorized();
  const p = await getOrCreateProfile(user.id);
  const [{ due }] = await db
    .select({ due: sql<number>`count(*)` })
    .from(wordProgress)
    .where(and(eq(wordProgress.userId, user.id), lte(wordProgress.due, new Date())));
  const [{ learned }] = await db
    .select({ learned: sql<number>`count(*)` })
    .from(wordProgress)
    .where(eq(wordProgress.userId, user.id));
  const today = dayKey();
  const t = (await db.select().from(dailyStat).where(and(eq(dailyStat.userId, user.id), eq(dailyStat.day, today))))[0];
  // streak is only alive if the learner studied today or yesterday
  const plan = await buildPlan(user.id, p.level ?? "A1", { due: Number(due), newToday: t?.newWords ?? 0, dailyNew: p.dailyNew });
  const alive = p.lastStudyDay === today || p.lastStudyDay === addDays(today, -1);
  return Response.json({
    user: { name: user.name, email: user.email },
    profile: { ...p, streak: alive ? p.streak : 0, placementDetail: p.placementDetail ? JSON.parse(p.placementDetail) : null },
    due,
    learned,
    today: { reviews: t?.reviews ?? 0, newWords: t?.newWords ?? 0, xp: t?.xp ?? 0 },
    plan,
  });
}
