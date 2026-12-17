import { db } from "@/db";
import { profile } from "@/db/schema";
import { buildVocabItems, publicGrammar, scorePlacement, PlacementAnswers } from "@/lib/placement";
import { getUser, getOrCreateProfile, unauthorized } from "@/lib/session";
import { eq } from "drizzle-orm";

export async function GET() {
  return Response.json({ vocab: buildVocabItems(), grammar: publicGrammar() });
}

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) return unauthorized();
  const body = (await req.json()) as PlacementAnswers;
  if (!Array.isArray(body?.vocab) || !Array.isArray(body?.grammar)) {
    return Response.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  }
  const result = scorePlacement(body);
  await getOrCreateProfile(user.id);
  await db
    .update(profile)
    .set({ level: result.level, placementScore: result.total, placementDetail: JSON.stringify(result), placementAt: new Date() })
    .where(eq(profile.userId, user.id));
  return Response.json(result);
}
