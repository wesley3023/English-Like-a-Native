/** The small things people say around a word. */

const many = (word: string) => word === "shoes";

const ASK: ((w: string, many: boolean) => string)[] = [
  (w, m) => `Where ${m ? "are" : "is"} the ${w}?`,
  (w) => `Can you find the ${w}?`,
  (w) => `Show me the ${w}.`,
  (w, m) => `I'm looking for the ${w}. Do you see ${m ? "them" : "it"}?`,
  (w) => `Touch the ${w}.`,
  (w, m) => (m ? `Which ones are the ${w}?` : `Which one is the ${w}?`),
];

export const askWhere = (word: string, i: number) => ASK[i % ASK.length](word, many(word));

const YES: ((w: string, many: boolean) => string)[] = [
  (w, m) => (m ? `There they are! The ${w}.` : `There it is! The ${w}.`),
  (w, m) => (m ? `Yes, those are the ${w}.` : `Yes, that's the ${w}.`),
  (w) => `You found the ${w}!`,
  (w) => `That's right. The ${w}!`,
  (w) => `Good job! The ${w}.`,
];

export const sayYes = (word: string, i: number) => YES[i % YES.length](word, many(word));

const NAMES: Record<string, string> = { mia: "Mia", ben: "Ben", rosa: "Rosa" };

/** No "wrong": just say what it really is, the way people do with children. */
export const nameIt = (id: string, word?: string) =>
  NAMES[id] ? `That's ${NAMES[id]}.` : many(word ?? id) ? `Those are the ${word ?? id}.` : `That's the ${word ?? id}.`;
