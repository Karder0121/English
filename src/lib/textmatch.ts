// Lenient comparison of learner answers (typed or spoken) with expected English sentences.
const CONTRACTIONS: Record<string, string> = {
  "i'm": "i am", "you're": "you are", "it's": "it is", "that's": "that is", "what's": "what is", "he's": "he is",
  "she's": "she is", "we're": "we are", "they're": "they are", "i'd": "i would", "i'll": "i will", "i've": "i have",
  "can't": "cannot", "can not": "cannot", "don't": "do not", "doesn't": "does not", "isn't": "is not",
  "aren't": "are not", "won't": "will not", "let's": "let us", "you'll": "you will", "we'll": "we will",
  "here's": "here is", "there's": "there is", "how's": "how is", "where's": "where is", "didn't": "did not",
  "i've got": "i have", "wi-fi": "wifi", "mr.": "mr", "mrs.": "mrs", "ok": "okay",
};

export function normalize(s: string) {
  let t = s.toLowerCase().replace(/[’‘`]/g, "'").replace(/wi-fi/g, "wifi");
  t = t.replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
  for (const [k, v] of Object.entries(CONTRACTIONS)) t = t.replace(new RegExp(`\\b${k.replace(/[.]/g, "\\.")}(?=\\s|$)`, "g"), v);
  return t.replace(/'/g, "").replace(/\s+/g, " ").trim();
}

const words = (s: string) => normalize(s).split(" ").filter(Boolean);

function levenshtein<T>(a: T[], b: T[]) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

// 0..1 word-level similarity
export function similarity(answer: string, expected: string) {
  const a = words(answer), b = words(expected);
  if (!a.length || !b.length) return 0;
  return Math.max(0, 1 - levenshtein(a, b) / Math.max(a.length, b.length));
}

// Best score against several acceptable answers. An acceptable answer that appears inside
// the learner's sentence counts as fully correct (e.g. "my name is" + any name).
export function bestMatch(answer: string, accepted: string[]) {
  const a = ` ${normalize(answer)} `;
  let best = 0;
  for (const exp of accepted) {
    const e = normalize(exp);
    if (e && a.includes(` ${e} `)) return 1;
    best = Math.max(best, similarity(answer, exp));
  }
  return best;
}

// Marks each expected word as found/missing for feedback
export function diffWords(answer: string, expected: string) {
  const got = new Set(words(answer));
  return expected.split(" ").map((w) => ({ w, ok: got.has(normalize(w)) || normalize(w) === "" }));
}
