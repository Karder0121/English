import { db } from "@/db";
import { conversationProgress, transProgress } from "@/db/schema";
import { getUser, unauthorized } from "@/lib/session";
import { awardXp } from "@/lib/xp";
import { REVIEW_PER_DAY, idFromKey, itemKey, nextReview } from "@/lib/roadmap";
import { getDay, getItem, getStage, stageOpen, dayOpen, type Progress } from "@/data/roadmap";
import { getVideo } from "@/data/roadmap/videos";
import { and, asc, eq, inArray, like, lte } from "drizzle-orm";

const TOPIC = "lo-trinh"; // tiến độ nằm chung bảng conversation_progress, không cần bảng mới

async function loadProgress(userId: string): Promise<Progress> {
  const rows = await db.select().from(conversationProgress).where(and(eq(conversationProgress.userId, userId), eq(conversationProgress.topicId, TOPIC)));
  return Object.fromEntries(rows.map((r) => [r.activity, r.best]));
}

export async function GET() {
  const user = await getUser();
  if (!user) return unauthorized();
  const [progress, due] = await Promise.all([
    loadProgress(user.id),
    db.select({ key: transProgress.itemKey }).from(transProgress)
      .where(and(eq(transProgress.userId, user.id), like(transProgress.itemKey, "r:%"), lte(transProgress.due, new Date())))
      .orderBy(asc(transProgress.due)).limit(REVIEW_PER_DAY),
  ]);
  return Response.json({ progress, due: due.map((d) => idFromKey(d.key)).filter((id) => getItem(id)) });
}

type Body = { activity?: string; score?: number; results?: { id: string; ok: boolean }[] };

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) return unauthorized();
  const { activity, score, results } = (await req.json().catch(() => ({}))) as Body;
  const m = typeof activity === "string" ? activity.match(/^(day|test|video)-([\w-]+)$/) : null;
  const known = m && (m[1] === "day" ? getDay(+m[2]) : m[1] === "test" ? getStage(+m[2]) : getVideo(m[2]));
  if (!activity || !m || !known || !Number.isFinite(score)) return Response.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });

  const progress = await loadProgress(user.id);
  const open = m[1] === "day" ? dayOpen(progress, getDay(+m[2])!) : m[1] === "test" ? stageOpen(progress, +m[2]) : true;
  if (!open) return Response.json({ error: "Phần này chưa mở" }, { status: 403 });

  const s = Math.max(0, Math.min(100, Math.round(score!)));
  const now = new Date();
  const best = Math.max(progress[activity] ?? 0, s);

  const list = [...new Map((Array.isArray(results) ? results : []).filter((r) => r && getItem(r.id)).map((r) => [r.id, !!r.ok])).entries()].slice(0, 60);
  const existing = list.length
    ? new Map((await db.select().from(transProgress).where(and(eq(transProgress.userId, user.id), inArray(transProgress.itemKey, list.map(([id]) => itemKey(id)))))).map((r) => [r.itemKey, r]))
    : new Map();
  const reviews = list.flatMap(([id, ok]) => {
    const next = nextReview(existing.get(itemKey(id)), ok, now);
    if (!next) return [];
    const set = { ...next, updatedAt: now };
    return [db.insert(transProgress).values({ userId: user.id, itemKey: itemKey(id), ...set })
      .onConflictDoUpdate({ target: [transProgress.userId, transProgress.itemKey], set })];
  });
  const attempts = await db.select({ n: conversationProgress.attempts }).from(conversationProgress)
    .where(and(eq(conversationProgress.userId, user.id), eq(conversationProgress.topicId, TOPIC), eq(conversationProgress.activity, activity)));
  const set = { best, attempts: (attempts[0]?.n ?? 0) + 1, updatedAt: now };
  await db.batch([
    db.insert(conversationProgress).values({ userId: user.id, topicId: TOPIC, activity, ...set })
      .onConflictDoUpdate({ target: [conversationProgress.userId, conversationProgress.topicId, conversationProgress.activity], set }),
    ...reviews,
  ]);

  const xp = (m[1] === "test" ? 15 : 10) + Math.round(s / 10) * 2;
  const streak = await awardXp(user.id, xp);
  return Response.json({ ok: true, xp, streak, best });
}
