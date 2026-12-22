import { sql } from "drizzle-orm";
import { connection } from "next/server";

// Diagnostics: reports which settings are present (never their values) and whether the database answers.
export async function GET() {
  await connection(); // always run at request time
  const names = ["BETTER_AUTH_SECRET", "TURSO_DATABASE_URL", "TURSO_AUTH_TOKEN"].filter((k) => !process.env[k]);
  let dbStatus = "ok";
  try {
    const { db } = await import("@/db");
    await db.run(sql`insert into verification (id, identifier, value, expires_at) values ('health', 'health', 'x', 0) on conflict(id) do nothing`);
  } catch (e) {
    dbStatus = String((e as Error)?.cause ?? (e as Error).message).slice(0, 300);
  }
  const optionalMissing = ["ANTHROPIC_API_KEY", "AUTO_VIDEO_EMAILS", "EMAIL_FROM"].filter((k) => !process.env[k]);
  if (!process.env.RESEND_API_KEY && !process.env.Resend_key) optionalMissing.push("RESEND_API_KEY");
  if (!process.env.GEMINI_API_KEY && !process.env.Gemini_key) optionalMissing.push("GEMINI_API_KEY");
  return Response.json({ missingSettings: names, optionalMissing, db: dbStatus, vercelEnv: process.env.VERCEL_ENV ?? null, commit: (process.env.VERCEL_GIT_COMMIT_SHA ?? "").slice(0, 7) });
}
