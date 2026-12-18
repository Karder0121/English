import data from "@/data/sentences.json";

type Row = { id: number; en: string; vi: string; c: string; n: number };
const ROWS = data.rows as unknown as Row[];
const SIZE = 20;
const LEN: Record<string, [number, number]> = { vua: [8, 11], dai: [12, 16], "rat-dai": [17, 99] };

export function GET(req: Request) {
  const u = new URL(req.url);
  const c = u.searchParams.get("c");
  const q = (u.searchParams.get("q") ?? "").trim().toLowerCase();
  const len = LEN[u.searchParams.get("len") ?? ""];
  const page = Math.max(1, Number(u.searchParams.get("page")) || 1);
  let list = ROWS;
  if (c) list = list.filter((r) => r.c === c);
  if (len) list = list.filter((r) => r.n >= len[0] && r.n <= len[1]);
  if (q) list = list.filter((r) => r.en.toLowerCase().includes(q) || r.vi.toLowerCase().includes(q));
  return Response.json({ cats: data.cats, total: list.length, size: SIZE, items: list.slice((page - 1) * SIZE, page * SIZE) });
}
