// Sends transactional email through Resend (https://resend.com). Needs RESEND_API_KEY.
// EMAIL_FROM must use a domain verified in Resend, e.g. "Lexi <no-reply@forumflashstudy.com>".
// Without a verified domain, Resend's test sender only delivers to the Resend account owner's own address.
export const emailEnabled = () => !!process.env.RESEND_API_KEY;

export async function sendEmail(to: string, subject: string, html: string, text: string) {
  if (!emailEnabled()) {
    console.warn("RESEND_API_KEY is not set: email not sent");
    return;
  }
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ from: process.env.EMAIL_FROM ?? "Lexi <onboarding@resend.dev>", to: [to], subject, html, text }),
  });
  if (!r.ok) console.error("Resend error", r.status, (await r.text()).slice(0, 300));
}
