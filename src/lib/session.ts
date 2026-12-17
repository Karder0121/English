import { headers } from "next/headers";
import { auth } from "./auth";
import { db } from "@/db";
import { profile } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function getUser() {
  const s = await auth.api.getSession({ headers: await headers() });
  return s?.user ?? null;
}

export async function getOrCreateProfile(userId: string) {
  const rows = await db.select().from(profile).where(eq(profile.userId, userId));
  if (rows[0]) return rows[0];
  await db.insert(profile).values({ userId }).onConflictDoNothing();
  return (await db.select().from(profile).where(eq(profile.userId, userId)))[0];
}

export function unauthorized() {
  return Response.json({ error: "Bạn cần đăng nhập" }, { status: 401 });
}
