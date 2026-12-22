// "Hôm nay học gì": a short daily plan built from the learner's level and what they have already done.
// 1) words (flashcards)  2) next grammar lesson  3) next conversation topic  4) one skill that rotates by weekday.
import { db } from "@/db";
import { conversationProgress, listeningProgress, skillAttempt } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { GRAMMAR } from "@/data/grammar";
import { TOPICS, ACTIVITIES } from "@/data/conversation";
import { nextStep } from "@/data/roadmap";
import { LESSONS } from "@/data/listening";
import { EXAMS } from "@/data/exams";
import { SPEAKING, WRITING } from "@/data/prompts";
import { dayKey } from "./day";

export type PlanItem = { key: string; icon: string; label: string; title: string; href: string; done: boolean };

const ORDER = ["A1", "A2", "B1", "B2", "C1", "C2"];
const rank = (l: string) => ORDER.indexOf(l);

// First item not yet mastered, preferring the learner's level, then easier levels, then harder ones.
function pick<T extends { level: string }>(list: T[], level: string, mastered: (t: T) => boolean): T | undefined {
  const open = list.filter((t) => !mastered(t));
  return (
    open.find((t) => t.level === level) ??
    open.filter((t) => rank(t.level) < rank(level)).at(-1) ??
    open.find((t) => rank(t.level) > rank(level)) ??
    list.find((t) => t.level === level) ??
    list[0]
  );
}

export async function buildPlan(userId: string, level: string, words: { due: number; newToday: number; dailyNew: number }): Promise<PlanItem[]> {
  const today = dayKey();
  const startOfToday = new Date(`${today}T00:00:00+07:00`);
  const [attempts, convo, listen] = await Promise.all([
    db.select({ kind: skillAttempt.kind, taskId: skillAttempt.taskId, best: sql<number>`max(${skillAttempt.score})`, last: sql<number>`max(${skillAttempt.createdAt})` })
      .from(skillAttempt).where(eq(skillAttempt.userId, userId)).groupBy(skillAttempt.kind, skillAttempt.taskId),
    db.select().from(conversationProgress).where(eq(conversationProgress.userId, userId)),
    db.select().from(listeningProgress).where(eq(listeningProgress.userId, userId)),
  ]);
  const best = new Map(attempts.map((a) => [`${a.kind}:${a.taskId}`, Number(a.best)]));
  const doneToday = (pred: (a: (typeof attempts)[number]) => boolean) => attempts.some((a) => pred(a) && Number(a.last) >= startOfToday.getTime());

  const items: PlanItem[] = [];

  items.push({
    key: "words", icon: "🧠", label: "Từ vựng",
    title: words.due > 0 ? `Ôn ${words.due} từ và học ${Math.max(0, words.dailyNew - words.newToday)} từ mới` : `Học ${Math.max(0, words.dailyNew - words.newToday)} từ mới`,
    href: "/learn",
    done: words.due === 0 && words.newToday >= words.dailyNew,
  });

  const gLevel = rank(level) > rank("B2") ? "B2" : level;
  const g = pick(GRAMMAR, gLevel, (x) => (best.get(`exam:gr-${x.id}`) ?? 0) >= 80);
  if (g) items.push({ key: "grammar", icon: "📘", label: "Ngữ pháp", title: g.title, href: `/ngu-phap/${g.id}`, done: doneToday((a) => a.kind === "exam" && a.taskId.startsWith("gr-")) });

  const passed = (id: string) => convo.filter((r) => r.topicId === id && r.best >= 60).length;
  const tLevel = rank(level) > rank("C1") ? "C1" : level;
  // Learners who started the 30-day roadmap continue it here instead of getting a separate topic.
  const road = convo.filter((r) => r.topicId === "lo-trinh");
  const step = road.length ? nextStep(Object.fromEntries(road.map((r) => [r.activity, r.best]))) : null;
  const t = pick(TOPICS, tLevel, (x) => passed(x.id) >= ACTIVITIES.length);
  if (step) items.push({ key: "convo", icon: "💬", label: "Lộ trình giao tiếp", title: step.title, href: step.href, done: road.some((r) => r.updatedAt.getTime() >= startOfToday.getTime()) });
  else if (t) items.push({ key: "convo", icon: "💬", label: "Giao tiếp", title: `${t.title} (${passed(t.id)}/${ACTIVITIES.length} phần)`, href: `/giao-tiep/${t.id}`, done: convo.some((r) => r.topicId !== "video-ai" && r.updatedAt.getTime() >= startOfToday.getTime()) });

  // One skill per day, rotating through the week.
  const weekday = new Date(`${today}T12:00:00Z`).getUTCDay(); // 0 = Sunday
  const skill = ["doc", "nghe", "doc", "noi", "viet", "dich", "nghe"][weekday];
  const sLevel = rank(level) > rank("B2") ? "B2" : level;
  if (skill === "nghe") {
    const lessons = LESSONS.filter((l) => l.lines);
    const l = pick(lessons, sLevel, (x) => (listen.find((r) => r.lessonId === x.id)?.best ?? 0) >= 80);
    if (l) items.push({ key: "skill", icon: "🎧", label: "Nghe", title: `Chép chính tả: ${l.title}`, href: `/luyen-tap/nghe/${l.id}`, done: listen.some((r) => r.updatedAt.getTime() >= startOfToday.getTime()) });
  } else if (skill === "doc") {
    const reads = EXAMS.filter((e) => e.skill === "reading" && e.exam === "general").map((e) => ({ ...e, level: e.part }));
    const r = pick(reads, level, (x) => (best.get(`exam:${x.id}`) ?? 0) >= 80);
    if (r) items.push({ key: "skill", icon: "📖", label: "Đọc", title: r.title, href: `/luyen-tap/doc/${r.id}`, done: doneToday((a) => a.kind === "exam" && reads.some((x) => x.id === a.taskId)) });
  } else if (skill === "noi") {
    const s = pick(SPEAKING, sLevel, (x) => best.has(`speak:${x.id}`));
    if (s) items.push({ key: "skill", icon: "🎤", label: "Nói", title: s.question, href: "/luyen-tap/noi", done: doneToday((a) => a.kind === "speak" || a.kind === "read") });
  } else if (skill === "viet") {
    const w = pick(WRITING, sLevel, (x) => best.has(`write:${x.id}`));
    if (w) items.push({ key: "skill", icon: "✍️", label: "Viết", title: w.title, href: "/luyen-tap/viet", done: doneToday((a) => a.kind === "write") });
  } else {
    items.push({ key: "skill", icon: "🔁", label: "Dịch", title: "Dịch 10 câu Việt → Anh", href: "/luyen-tap/dich", done: false });
  }
  return items;
}
