import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/db";
import * as schema from "@/db/schema";

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL ?? (vercelUrl ? `https://${vercelUrl}` : undefined),
  database: drizzleAdapter(db, { provider: "sqlite", schema }),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  session: { expiresIn: 60 * 60 * 24 * 30 },
  // Limits per IP, stored in the database so they hold across all server instances.
  // Sign-up allows a whole class on one network (e.g. a language centre) to register together.
  rateLimit: {
    enabled: process.env.NODE_ENV === "production",
    storage: "database",
    window: 60,
    max: 100,
    customRules: {
      "/sign-up/email": { window: 600, max: 40 },
      "/sign-in/email": { window: 60, max: 20 },
    },
  },
  plugins: [nextCookies()],
});
