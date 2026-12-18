import { matchFilter } from "@/lib/labels";
import { WORDS, LEVELS } from "@/lib/words";

export async function GET(req: Request) {
  const u = new URL(req.url);
  const level = u.searchParams.get("level");
  const topic = u.searchParams.get("topic");
  const q = (u.searchParams.get("q") ?? "").trim().toLowerCase();
  const page = Math.max(1, Number(u.searchParams.get("page") ?? 1));
  const size = 60;
  let list = WORDS;
  if (level && (LEVELS as string[]).includes(level)) list = list.filter((w) => w.level === level);
  if (topic) list = list.filter((w) => matchFilter(w, topic));
  if (q) list = list.filter((w) => w.w.toLowerCase().includes(q) || (w.vi ?? "").toLowerCase().includes(q));
  return Response.json({ total: list.length, page, size, items: list.slice((page - 1) * size, page * size) });
}
