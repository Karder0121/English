import { LEVELS, Level, WORDS, randomSample } from "./words";

/*
 Placement test, two parts:
 1. Vocabulary "Yes/No" test (method of Meara's X_Lex / Y_Lex lexical decision tests):
    real words sampled from each CEFR level of the CEFR-J / Octanove word lists,
    mixed with made-up pseudowords so guessing is penalised.
 2. Grammar & usage multiple choice, written for this site, tagged by CEFR level.
*/

export const PSEUDOWORDS = [
  "blantic", "drowsle", "fendable", "glimmerous", "harlock", "jaspen", "kelving", "lorrify",
  "mantiful", "nebrid", "quarrent", "rindle", "spactor", "unflent", "vardish", "wimbering",
  "yestful", "zorrow", "abrigate", "dispunct", "frandible", "grovish", "hestitude", "mollicate",
  "tranticle", "pronulate",
];

const REAL_PER_LEVEL = 8;
const PSEUDO_COUNT = 14;

export type VocabItem = { id: string; word: string };

export function buildVocabItems(): VocabItem[] {
  const items: VocabItem[] = [];
  for (const lv of LEVELS) {
    const pool = WORDS.filter((w) => w.level === lv && /^[a-z]+$/.test(w.w) && w.w.length > 2);
    for (const w of randomSample(pool, REAL_PER_LEVEL)) items.push({ id: `w${w.id}`, word: w.w });
  }
  randomSample(PSEUDOWORDS, PSEUDO_COUNT).forEach((p) => items.push({ id: `p${PSEUDOWORDS.indexOf(p)}`, word: p }));
  return randomSample(items, items.length);
}

export type GrammarQ = { id: string; level: Level; q: string; options: string[]; answer: number };

export const GRAMMAR: GrammarQ[] = [
  { id: "g1", level: "A1", q: "My sister ___ a teacher.", options: ["am", "is", "are", "be"], answer: 1 },
  { id: "g2", level: "A1", q: "___ you like coffee?", options: ["Does", "Are", "Do", "Is"], answer: 2 },
  { id: "g3", level: "A1", q: "There are three ___ on the table.", options: ["apple", "apples", "an apple", "the apple"], answer: 1 },
  { id: "g4", level: "A2", q: "I ___ to Da Nang last summer.", options: ["go", "have gone", "went", "was go"], answer: 2 },
  { id: "g5", level: "A2", q: "This bag is ___ than that one.", options: ["more cheap", "cheaper", "cheapest", "the cheaper"], answer: 1 },
  { id: "g6", level: "A2", q: "She was cooking when the phone ___.", options: ["rang", "was ringing", "rings", "has rung"], answer: 0 },
  { id: "g7", level: "A2", q: "We're ___ visit our grandparents this weekend.", options: ["go to", "going to", "will to", "goes to"], answer: 1 },
  { id: "g8", level: "B1", q: "I ___ here since 2020.", options: ["live", "am living", "have lived", "lived"], answer: 2 },
  { id: "g9", level: "B1", q: "If it rains tomorrow, we ___ at home.", options: ["stay", "will stay", "would stay", "stayed"], answer: 1 },
  { id: "g10", level: "B1", q: "The film, ___ I saw last night, was amazing.", options: ["that", "what", "which", "who"], answer: 2 },
  { id: "g11", level: "B1", q: "You ___ wear a uniform; it's optional.", options: ["mustn't", "don't have to", "can't", "shouldn't to"], answer: 1 },
  { id: "g12", level: "B2", q: "If I ___ about the meeting, I would have come.", options: ["knew", "had known", "would know", "have known"], answer: 1 },
  { id: "g13", level: "B2", q: "The report ___ by the end of the week.", options: ["will finish", "will have been finished", "is finishing", "has finished"], answer: 1 },
  { id: "g14", level: "B2", q: "She suggested ___ a taxi to the airport.", options: ["to take", "taking", "take", "us take to"], answer: 1 },
  { id: "g15", level: "B2", q: "I'm not used to ___ up so early.", options: ["get", "getting", "got", "have got"], answer: 1 },
  { id: "g16", level: "C1", q: "___ had I arrived than it started to pour.", options: ["Hardly", "No sooner", "Barely", "Scarcely"], answer: 1 },
  { id: "g17", level: "C1", q: "The proposal was rejected, ___ came as no surprise.", options: ["that", "what", "which", "it"], answer: 2 },
  { id: "g18", level: "C1", q: "Were the company ___ its prices, sales would fall.", options: ["raise", "to raise", "raising", "raised"], answer: 1 },
  { id: "g19", level: "C2", q: "Little ___ that the decision would cost him his career.", options: ["he knew", "did he know", "he did know", "knew he"], answer: 1 },
  { id: "g20", level: "C2", q: "The minister's remarks were ___ to provoke a backlash.", options: ["bound", "due", "liable to be", "apt"], answer: 0 },
];

export function publicGrammar() {
  return GRAMMAR.map((q) => ({ id: q.id, level: q.level, q: q.q, options: q.options }));
}

export type PlacementAnswers = {
  vocab: { id: string; yes: boolean }[];
  grammar: { id: string; choice: number }[];
};

const realIds = new Set(WORDS.map((w) => `w${w.id}`));
const levelOf = new Map(WORDS.map((w) => [`w${w.id}`, w.level]));

export function scorePlacement(a: PlacementAnswers) {
  // Vocabulary: hit rate per level, corrected for false alarms on pseudowords
  const pseudo = a.vocab.filter((v) => v.id.startsWith("p"));
  const fa = pseudo.length ? pseudo.filter((v) => v.yes).length / pseudo.length : 0;
  const vocabByLevel = LEVELS.map((lv) => {
    const items = a.vocab.filter((v) => realIds.has(v.id) && levelOf.get(v.id) === lv);
    const hit = items.length ? items.filter((v) => v.yes).length / items.length : 0;
    const adj = fa >= 1 ? 0 : Math.max(0, (hit - fa) / (1 - fa));
    return { level: lv, score: Math.round(adj * 100) };
  });
  // Grammar: percent correct per level
  const grammarByLevel = LEVELS.map((lv) => {
    const qs = GRAMMAR.filter((q) => q.level === lv);
    const ok = qs.filter((q) => a.grammar.find((g) => g.id === q.id)?.choice === q.answer).length;
    return { level: lv, score: qs.length ? Math.round((ok / qs.length) * 100) : 0 };
  });
  const reached = (rows: { score: number }[], pass: number) => {
    let i = -1;
    for (let k = 0; k < rows.length; k++) {
      if (rows[k].score >= pass) i = k;
      else break;
    }
    return i;
  };
  const v = reached(vocabByLevel, 60);
  const g = reached(grammarByLevel, 60);
  // Overall level = the level the learner should study next
  const idx = Math.min(5, Math.max(0, Math.floor((v + g) / 2) + 1));
  const total = Math.round(
    (vocabByLevel.reduce((s, r) => s + r.score, 0) + grammarByLevel.reduce((s, r) => s + r.score, 0)) / 12,
  );
  return {
    level: LEVELS[idx],
    total,
    falseAlarmRate: Math.round(fa * 100),
    vocabByLevel,
    grammarByLevel,
  };
}
