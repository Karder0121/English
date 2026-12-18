import { db } from "@/db";
import { translationCache } from "@/db/schema";
import { getUser, unauthorized } from "@/lib/session";
import { and, eq, gte, inArray, sql } from "drizzle-orm";

const MAX = 500;
const SAVES_PER_DAY = 300; // per user
const LINK = /https?:|www\.|<|>/i;
const clean = (a: unknown) => (Array.isArray(a) ? a : []).filter((s): s is string => typeof s === "string" && s.length > 0 && s.length <= MAX).slice(0, 20);

// POST { lookup: string[] } -> cached translations
// POST { save: {src, vi}[] } -> store new translations (signed-in users only, never overwrites)
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (body.save) {
    const user = await getUser();
    if (!user) return unauthorized();
    const items = (Array.isArray(body.save) ? body.save : [])
      .filter((x: { src?: unknown; vi?: unknown }) => typeof x?.src === "string" && typeof x?.vi === "string" && x.src.length <= MAX && x.vi.length > 0 && x.vi.length <= MAX * 2 && !LINK.test(x.vi))
      .slice(0, 20)
      .map((x: { src: string; vi: string }) => ({ src: x.src, vi: x.vi, savedBy: user.id, createdAt: new Date() }));
    const [{ n }] = await db
      .select({ n: sql<number>`count(*)` })
      .from(translationCache)
      .where(and(eq(translationCache.savedBy, user.id), gte(translationCache.createdAt, new Date(Date.now() - 864e5))));
    if (Number(n) >= SAVES_PER_DAY) return Response.json({ ok: true, saved: 0 });
    if (items.length) await db.insert(translationCache).values(items).onConflictDoNothing();
    return Response.json({ ok: true, saved: items.length });
  }
  const texts = clean(body.lookup);
  if (!texts.length) return Response.json({ map: {} });
  const rows = await db.select().from(translationCache).where(inArray(translationCache.src, texts));
  return Response.json({ map: Object.fromEntries(rows.map((r) => [r.src, r.vi])) });
}
