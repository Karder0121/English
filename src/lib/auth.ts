import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { sendEmail } from "./email";

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
// Bản xem thử của Vercel chạy ở địa chỉ riêng: cho phép đăng nhập từ chính địa chỉ đó. Bản chính thức không đổi.
const previewOrigins = process.env.VERCEL_ENV === "preview"
  ? [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL].filter((h): h is string => !!h).map((h) => `https://${h}`)
  : [];

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL ?? (vercelUrl ? `https://${vercelUrl}` : undefined),
  trustedOrigins: previewOrigins,
  database: drizzleAdapter(db, { provider: "sqlite", schema }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    revokeSessionsOnPasswordReset: true,
    resetPasswordTokenExpiresIn: 60 * 60,
    sendResetPassword: async ({ user, url }) => {
      const name = user.name || "bạn";
      await sendEmail(
        user.email,
        "Đặt lại mật khẩu Lexi",
        `<p>Chào ${escapeHtml(name)},</p><p>Bạn (hoặc ai đó) vừa yêu cầu đặt lại mật khẩu tài khoản Lexi.</p><p><a href="${url}" style="display:inline-block;background:#4f46e5;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none">Đặt mật khẩu mới</a></p><p>Liên kết có hiệu lực trong 1 giờ. Nếu bạn không yêu cầu, hãy bỏ qua email này, mật khẩu của bạn vẫn giữ nguyên.</p><p>Lexi</p>`,
        `Chào ${name},\n\nMở liên kết sau để đặt mật khẩu mới (hiệu lực 1 giờ):\n${url}\n\nNếu bạn không yêu cầu, hãy bỏ qua email này.\n\nLexi`,
      );
    },
  },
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
      "/request-password-reset": { window: 600, max: 5 },
    },
  },
  plugins: [nextCookies()],
});

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
