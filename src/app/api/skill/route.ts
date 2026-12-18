import { db } from "@/db";
import { skillAttempt } from "@/db/schema";
import { getUser, unauthorized } from "@/lib/session";
import { awardXp } from "@/lib/xp";
import { getSpeaking, getWriting } from "@/data/prompts";
import { getExam } from "@/data/exams";
import { and, eq, gte, sql } from "drizzle-orm";
import { dayKey } from "@/lib/day";

const DAILY_LIMIT = Number(process.env.AI_DAILY_LIMIT ?? 15);

// Best score per task, and whether AI grading is switched on.
export async function GET() {
  const user = await getUser();
  if (!user) return unauthorized();
  const rows = await db
    .select({ kind: skillAttempt.kind, taskId: skillAttempt.taskId, best: sql<number>`max(${skillAttempt.score})` })
    .from(skillAttempt)
    .where(eq(skillAttempt.userId, user.id))
    .groupBy(skillAttempt.kind, skillAttempt.taskId);
  const [{ n }] = await db
    .select({ n: sql<number>`count(*)` })
    .from(skillAttempt)
    .where(and(eq(skillAttempt.userId, user.id), eq(skillAttempt.ai, true), gte(skillAttempt.createdAt, new Date(`${dayKey()}T00:00:00+07:00`))));
  return Response.json({ rows, aiEnabled: !!process.env.ANTHROPIC_API_KEY, aiLeft: Math.max(0, DAILY_LIMIT - Number(n)) });
}

// Saves an attempt graded without AI (reading aloud, self-check, exam sets).
export async function POST(req: Request) {
  const user = await getUser();
  if (!user) return unauthorized();
  const { kind, taskId, score } = (await req.json().catch(() => ({}))) as { kind?: string; taskId?: string; score?: number };
  const ok = kind === "read" ? typeof taskId === "string" && taskId.length < 80 : kind === "write" ? !!getWriting(taskId ?? "") : kind === "speak" ? !!getSpeaking(taskId ?? "") : kind === "exam" ? !!getExam(taskId ?? "") : false;
  if (!ok || !Number.isFinite(score)) return Response.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  const s = Math.max(0, Math.min(100, Math.round(score!)));
  await db.insert(skillAttempt).values({ userId: user.id, kind: kind!, taskId: taskId!, score: s, ai: false, createdAt: new Date() });
  const xp = 3 + Math.round(s / 20);
  await awardXp(user.id, xp);
  return Response.json({ ok: true, xp });
}
