import { db } from "@/db";
import { conversationProgress } from "@/db/schema";
import { dayKey } from "@/lib/day";
import { getUser, unauthorized } from "@/lib/session";
import { linesFromAi, youtubeId, type AiLine } from "@/lib/transcript";
import { sql } from "drizzle-orm";

export const maxDuration = 300;

const MODEL = process.env.GEMINI_MODEL ?? "gemini-3.8-flash";
const API = process.env.GEMINI_BASE_URL ?? "https://generativelanguage.googleapis.com";
const DAILY_LIMIT = 20;
const MAX_SECONDS = 600; // chỉ nghe 10 phút đầu
const TOPIC = "video-ai"; // đếm lượt trong bảng conversation_progress, mỗi ngày một dòng

// Điều khoản Gemini API không cho dùng trong trang có người dưới 18 tuổi, nên chỉ bật cho các tài khoản được ghi tên.
const allowed = (email: string) =>
  (process.env.AUTO_VIDEO_EMAILS ?? "").toLowerCase().split(",").map((s) => s.trim()).includes(email.toLowerCase());

const PROMPT = `Listen to this video and write down everything that is said in English, for a Vietnamese learner who will repeat it line by line.
- One line per sentence or short phrase, at most about 12 words, in the order spoken. Split long sentences at natural pauses.
- Write exactly what is said, with normal punctuation. No sound effects, music or descriptions.
- "start" and "end" are when the line starts and ends in the video, as MM:SS.s (minutes, seconds, tenths).
- "vi" is a natural Vietnamese translation of the line.
- "title" is a short Vietnamese title for the video.
If nobody speaks English in the video, return an empty list of lines.`;

const SCHEMA = {
  type: "OBJECT",
  properties: {
    title: { type: "STRING" },
    lines: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: { start: { type: "STRING" }, end: { type: "STRING" }, en: { type: "STRING" }, vi: { type: "STRING" } },
        required: ["start", "end", "en", "vi"],
      },
    },
  },
  required: ["title", "lines"],
};

const fail = (error: string, status = 502) => Response.json({ error }, { status });

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) return unauthorized();
  const body = (await req.json().catch(() => ({}))) as { youtube?: string };
  const id = youtubeId(String(body.youtube ?? ""));
  if (!id) return fail("Link video chưa đúng", 400);
  const key = process.env.GEMINI_API_KEY ?? process.env.Gemini_key; // trên Vercel khóa đang đặt tên là Gemini_key
  if (!key || !allowed(user.email)) return Response.json({ auto: false });

  const now = new Date();
  const [used] = await db.insert(conversationProgress)
    .values({ userId: user.id, topicId: TOPIC, activity: dayKey(), best: 0, attempts: 1, updatedAt: now })
    .onConflictDoUpdate({
      target: [conversationProgress.userId, conversationProgress.topicId, conversationProgress.activity],
      set: { attempts: sql`${conversationProgress.attempts} + 1`, updatedAt: now },
    })
    .returning({ n: conversationProgress.attempts });
  if (used.n > DAILY_LIMIT) return fail(`Hôm nay bạn đã dùng hết ${DAILY_LIMIT} lượt tự động. Bạn dán lời thoại bằng tay, hoặc quay lại ngày mai nhé.`, 429);

  try {
    const r = await fetch(`${API}/v1beta/models/${MODEL}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      signal: AbortSignal.timeout(280_000),
      body: JSON.stringify({
        contents: [{ parts: [
          { file_data: { file_uri: `https://www.youtube.com/watch?v=${id}` }, video_metadata: { end_offset: `${MAX_SECONDS}s` } },
          { text: PROMPT },
        ] }],
        generationConfig: { responseMimeType: "application/json", responseSchema: SCHEMA, mediaResolution: "MEDIA_RESOLUTION_LOW" },
      }),
    });
    if (!r.ok) {
      console.error("video-transcript", r.status, (await r.text()).slice(0, 500));
      if (r.status === 429) return fail("Hôm nay đã hết lượt miễn phí của Google. Bạn dán lời thoại bằng tay, hoặc thử lại sau nhé.", 429);
      if (r.status === 400 || r.status === 403 || r.status === 404) return fail("Google không mở được video này. Video cần để công khai trên YouTube.");
      return fail("Dịch vụ của Google đang bận. Bạn thử lại sau ít phút nhé.");
    }
    const data = (await r.json()) as { candidates?: { finishReason?: string; content?: { parts?: { text?: string }[] } }[] };
    const c = data.candidates?.[0];
    if (c?.finishReason !== "STOP") {
      console.error("video-transcript", "finish", c?.finishReason);
      return fail("AI không chép được lời của video này. Bạn dán lời thoại bằng tay nhé.");
    }
    const out = JSON.parse((c.content?.parts ?? []).map((p) => p.text ?? "").join("")) as { title?: string; lines?: AiLine[] };
    const lines = linesFromAi(out.lines ?? []);
    if (lines.length < 2) return fail("Không nghe thấy lời nói tiếng Anh trong video này.", 422);
    return Response.json({ auto: true, title: String(out.title ?? "").slice(0, 100), lines });
  } catch (e) {
    console.error("video-transcript", (e as Error).message);
    return fail("Không lấy được lời thoại lần này. Bạn thử lại sau ít phút nhé.");
  }
}
