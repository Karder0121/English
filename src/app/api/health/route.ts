import { sql } from "drizzle-orm";
import { connection } from "next/server";

// Diagnostics: reports which settings are present (never their values) and whether the database answers.
export async function GET() {
  await connection(); // always run at request time
  const names = Object.keys(process.env).filter((k) => /TURSO|DATABASE|LIBSQL|BETTER_AUTH/i.test(k)).sort();
  let dbStatus = "ok";
  try {
    const { db } = await import("@/db");
    await db.run(sql`insert into verification (id, identifier, value, expires_at) values ('health', 'health', 'x', 0) on conflict(id) do nothing`);
  } catch (e) {
    dbStatus = String((e as Error)?.cause ?? (e as Error).message).slice(0, 300);
  }
  return Response.json({ env: names, db: dbStatus, vercelEnv: process.env.VERCEL_ENV ?? null, commit: (process.env.VERCEL_GIT_COMMIT_SHA ?? "").slice(0, 7) });
}
