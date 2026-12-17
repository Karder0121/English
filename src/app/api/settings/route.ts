import { db } from "@/db";
import { profile } from "@/db/schema";
import { getUser, getOrCreateProfile, unauthorized } from "@/lib/session";
import { LEVELS } from "@/lib/words";
import { eq } from "drizzle-orm";

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) return unauthorized();
  await getOrCreateProfile(user.id);
  const body = await req.json();
  const set: { dailyNew?: number; level?: string } = {};
  if (Number.isInteger(body.dailyNew) && body.dailyNew >= 0 && body.dailyNew <= 50) set.dailyNew = body.dailyNew;
  if (LEVELS.includes(body.level)) set.level = body.level;
  if (Object.keys(set).length) await db.update(profile).set(set).where(eq(profile.userId, user.id));
  return Response.json({ ok: true });
}
