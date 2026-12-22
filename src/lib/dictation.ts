// So từng từ từ đầu câu, như giáo viên chấm chính tả. Dùng chung cho Luyện nghe và video của lộ trình.
const NUM: Record<string, string> = {
  zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9", ten: "10",
  eleven: "11", twelve: "12", thirteen: "13", fourteen: "14", fifteen: "15", sixteen: "16", seventeen: "17", eighteen: "18",
  nineteen: "19", twenty: "20", thirty: "30", forty: "40", fifty: "50", hundred: "100",
};
const norm = (w: string) => {
  const t = w.toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9']/g, "").replace(/'/g, "");
  return NUM[t] ?? t;
};
const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

export type Check = { ok: boolean; matched: number };
export function check(input: string, expected: string): Check {
  const exp = expected.split(/\s+/).filter(Boolean);
  if (squash(input) === squash(expected)) return { ok: true, matched: exp.length };
  const got = input.split(/\s+/).filter(Boolean);
  let i = 0;
  while (i < exp.length && i < got.length && norm(got[i]) === norm(exp[i])) i++;
  return { ok: i === exp.length && got.length === exp.length, matched: i };
}
export const mask = (w: string) => w.replace(/[A-Za-z0-9]/g, "*");
