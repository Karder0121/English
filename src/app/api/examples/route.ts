import data from "@/data/vocab/examples.json";

const EX = data as unknown as Record<string, [string, string][]>;

// Human-translated example sentences for one word (Tatoeba, CC BY 2.0 FR).
export function GET(req: Request) {
  const w = new URL(req.url).searchParams.get("w") ?? "";
  return Response.json({ items: EX[w] ?? [] }, { headers: { "cache-control": "public, max-age=86400" } });
}
