import { db } from "@/db";
import { transProgress } from "@/db/schema";
import { getUser, unauthorized } from "@/lib/session";
import { awardXp } from "@/lib/xp";
import { schedule, type Grade } from "@/lib/srs";
import { LEVELS, WORDS, randomSample } from "@/lib/words";
import data from "@/data/vocab/sentences.json";
import { and, asc, eq, inArray, like, lte, sql } from "drizzle-orm";

type Row = { id: number; en: string; vi: string; c: string; n: number };
const ROWS = data.rows as unknown as Row[];
const byId = new Map(ROWS.map((r) => [r.id, r]));
const wordById = new Map(WORDS.map((w) => [w.id, w]));
const SIZE = 10;

type Item = { key: string; en: string; vi: string; alt?: string[]; options?: string[]; isNew: boolean };

function lookup(key: string): { en: string; vi: string; alt?: string[]; pool: string[] } | null {
  const m = key.match(/^([sw])(\d+)(ev|ve)$/);
  if (!m) return null;
  if (m[1] === "s") {
    const r = byId.get(Number(m[2]));
    if (!r) return null;
    return { en: r.en, vi: r.vi, pool: ROWS.filter((x) => x.c === r.c && x.id !== r.id).map((x) => x.vi) };
  }
  const w = wordById.get(Number(m[2]));
  if (!w?.vi) return null;
  return { en: w.w, vi: w.vi, alt: w.alt, pool: WORDS.filter((x) => x.level === w.level && x.vi && x.vi !== w.vi).map((x) => x.vi!) };
}

function build(key: string, isNew: boolean): Item | null {
  const x = lookup(key);
  if (!x) return null;
  const item: Item = { key, en: x.en, vi: x.vi, alt: x.alt, isNew };
  if (key.endsWith("ev")) item.options = randomSample([x.vi, ...randomSample(x.pool, 3)], 4);
  return item;
}

// A round of translation practice: items due for review first, then new ones.
export async function GET(req: Request) {
  const user = await getUser();
  if (!user) return unauthorized();
  const u = new URL(req.url);
  const kind = u.searchParams.get("kind") === "word" ? "w" : "s";
  const dir = u.searchParams.get("dir") === "ve" ? "ve" : "ev";
  const cat = u.searchParams.get("c") ?? "";
  const level = u.searchParams.get("level") ?? "";
  const prefix = `${kind}%${dir}`;
  const mine = and(eq(transProgress.userId, user.id), like(transProgress.itemKey, prefix));

  const [counts] = await db
    .select({ learned: sql<number>`count(*)`, due: sql<number>`sum(case when ${transProgress.due} <= ${Date.now()} then 1 else 0 end)` })
    .from(transProgress).where(mine);
  if (u.searchParams.get("count") === "1") return Response.json({ learned: Number(counts.learned ?? 0), due: Number(counts.due ?? 0) });

  const dueRows = await db.select({ key: transProgress.itemKey }).from(transProgress)
    .where(and(mine, lte(transProgress.due, new Date()))).orderBy(asc(transProgress.due)).limit(SIZE);
  const items: Item[] = dueRows.map((r) => build(r.key, false)).filter((x): x is Item => !!x);

  if (items.length < SIZE) {
    const seen = new Set((await db.select({ key: transProgress.itemKey }).from(transProgress).where(mine)).map((r) => r.key));
    let pool: string[];
    if (kind === "s") {
      pool = ROWS.filter((r) => (!cat || r.c === cat) && !seen.has(`s${r.id}${dir}`)).slice(0, 300).map((r) => `s${r.id}${dir}`);
    } else {
      const lv = (LEVELS as string[]).includes(level) ? level : "A1";
      pool = WORDS.filter((w) => w.level === lv && w.vi && !seen.has(`w${w.id}${dir}`)).slice(0, 300).map((w) => `w${w.id}${dir}`);
    }
    for (const key of randomSample(pool, SIZE - items.length)) {
      const it = build(key, true);
      if (it) items.push(it);
    }
  }
  return Response.json({ items: randomSample(items, items.length), learned: Number(counts.learned ?? 0), due: Number(counts.due ?? 0) });
}

// Saves results: grade 0 (wrong, review again soon) .. 3 (easy).
export async function POST(req: Request) {
  const user = await getUser();
  if (!user) return unauthorized();
  const { results } = (await req.json().catch(() => ({}))) as { results?: { key: string; grade: number }[] };
  const list = (results ?? []).filter((r) => lookup(r.key) && [0, 1, 2, 3].includes(r.grade)).slice(0, 30);
  if (!list.length) return Response.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  const keys = list.map((r) => r.key);
  const existing = new Map(
    (await db.select().from(transProgress).where(and(eq(transProgress.userId, user.id), inArray(transProgress.itemKey, keys)))).map((r) => [r.itemKey, r]),
  );
  const now = new Date();
  const writes = list.map((r) => {
    const prev = existing.get(r.key) ?? { ease: 2.5, interval: 0, reps: 0, lapses: 0 };
    const next = schedule(prev, r.grade as Grade);
    return db.insert(transProgress)
      .values({ userId: user.id, itemKey: r.key, ...next, updatedAt: now })
      .onConflictDoUpdate({ target: [transProgress.userId, transProgress.itemKey], set: { ...next, updatedAt: now } });
  });
  await db.batch(writes as [(typeof writes)[number], ...typeof writes]); // one round trip instead of up to 30
  const correct = list.filter((r) => r.grade >= 2).length;
  const xp = 3 + correct * 2;
  await awardXp(user.id, xp);
  return Response.json({ ok: true, xp });
}
