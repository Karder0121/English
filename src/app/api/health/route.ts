import { db } from "@/db";
import { sql } from "drizzle-orm";

// Diagnostics: reports which settings are present (never their values) and whether the database answers.
export async function GET() {
  const names = Object.keys(process.env).filter((k) => /TURSO|DATABASE|LIBSQL|BETTER_AUTH/i.test(k)).sort();
  let dbStatus = "ok";
  try {
    await db.run(sql`select count(*) from user`);
  } catch (e) {
    dbStatus = String((e as Error)?.cause ?? (e as Error).message).slice(0, 300);
  }
  return Response.json({ env: names, db: dbStatus });
}
