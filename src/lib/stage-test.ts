import { daysOf, REPLIES, TRANSLATIONS, type Item } from "@/data/roadmap";
import { randomSample } from "./shuffle";

export type Question =
  | { kind: "type"; id: string; vi: string; en: string; accept: string[]; start: string }
  | { kind: "order"; id: string; vi: string; en: string; words: string[] }
  | { kind: "listen"; id: string; en: string; vi: string; options: string[]; answer: number }
  | { kind: "reply"; id: string; says: string; en: string; vi: string; options: string[]; answer: number };

const plain = (s: string) => s.toLowerCase().replace(/[^a-z' ’]/g, "").trim();
const count = (i: Item) => i.en.split(" ").length;

// 10 câu: 4 gõ câu, 2 xếp câu, 2 nghe, 2 chọn câu đáp. Mỗi lần thi bốc câu khác nhau.
export function buildTest(stage: number): Question[] {
  const learned = daysOf(stage).flatMap((d) => d.items);
  const full = learned.filter((i) => count(i) >= 4 && count(i) <= 9);
  const trans = randomSample(TRANSLATIONS.filter((t) => t.stage === stage), 3);
  const seen = new Set(trans.map((t) => plain(t.en)));
  const rest = randomSample(full.filter((i) => !seen.has(plain(i.en))), 5);

  const type = [...trans, rest[0]].map((i): Question => ({
    kind: "type", id: i.id, vi: i.vi, en: i.en,
    accept: [i.en, ...("alt" in i ? ((i.alt as string[] | undefined) ?? []) : [])],
    start: i.en.split(" ").slice(0, count(i) > 4 ? 2 : 1).join(" "),
  }));
  const order = rest.slice(1, 3).map((i): Question => {
    const words = i.en.split(" ");
    let mixed = randomSample(words, words.length);
    while (mixed.join(" ") === i.en) mixed = randomSample(words, words.length);
    return { kind: "order", id: i.id, vi: i.vi, en: i.en, words: mixed };
  });
  const listen = rest.slice(3, 5).map((i): Question => {
    const others = randomSample([...new Set(learned.map((x) => x.vi))].filter((v) => v !== i.vi), 2);
    const options = randomSample([i.vi, ...others], 3);
    return { kind: "listen", id: i.id, en: i.en, vi: i.vi, options, answer: options.indexOf(i.vi) };
  });
  const reply = randomSample(REPLIES.filter((r) => r.stage === stage), 2).map((r): Question => {
    const options = randomSample(r.options, r.options.length);
    return { kind: "reply", id: "", says: r.says, vi: r.situation, en: r.options[r.answer], options, answer: options.indexOf(r.options[r.answer]) };
  });
  return [listen[0], type[0], reply[0], order[0], type[1], listen[1], type[2], order[1], reply[1], type[3]];
}
