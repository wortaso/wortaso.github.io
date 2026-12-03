// Level word lists (A1, A2, B1) for /german-vocabulary/<level>/, /de/wortschatz/<level>/
// and /fa/loghat-almani-<level>/. Regenerate the JSON from the app data with
// scripts/export-level-lists.py (B1 holds only the 1,000 most frequent nouns).
import a1 from "./a1.json";
import a2 from "./a2.json";
import b1 from "./b1.json";
import meta from "./meta.json";

export interface LevelWord {
  word: string;
  article: "der" | "die" | "das";
  gender: "m" | "f" | "ne" | "pl";
  fa: string;
  en: string;
  rank: number;
}

export type Level = "a1" | "a2" | "b1";
export const LEVELS: Level[] = ["a1", "a2", "b1"];

export const levelWords = { a1, a2, b1 } as Record<Level, LevelWord[]>;

// Number of nouns at each level in the app (B1 has more than the page shows).
export const levelTotals: Record<Level, number> = {
  a1: meta.a1.total,
  a2: meta.a2.total,
  b1: meta.b1.total,
};

export const levelHref = {
  en: (l: Level) => `/german-vocabulary/${l}/`,
  de: (l: Level) => `/de/wortschatz/${l}/`,
  fa: (l: Level) => `/fa/loghat-almani-${l}/`,
};

export function articleTally(words: LevelWord[]) {
  const tally = { der: 0, die: 0, das: 0 };
  words.forEach((w) => tally[w.article]++);
  return tally;
}
