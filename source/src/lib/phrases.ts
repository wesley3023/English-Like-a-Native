/** The small things people say around a word. */

const PAIRS = new Set(["shoes", "socks", "pants", "glasses"]);
const many = (word: string) => PAIRS.has(word);

/** "the nose", or "Ben's nose". */
const named = (word: string, whose?: string) => `${whose ?? "the"} ${word}`;

const ASK: ((it: string, many: boolean) => string)[] = [
  (it, m) => `Where ${m ? "are" : "is"} ${it}?`,
  (it) => `Can you find ${it}?`,
  (it) => `Show me ${it}.`,
  (it, m) => `I'm looking for ${it}. Do you see ${m ? "them" : "it"}?`,
  (it) => `Touch ${it}.`,
  (it, m) => (m ? `Which ones are ${it}?` : `Which one is ${it}?`),
];
/** Nobody asks "which one is Ben's nose". */
const ASK_BODY = ASK.slice(0, 5);

export const askWhere = (word: string, i: number, whose?: string) => {
  const ways = whose ? ASK_BODY : ASK;
  return ways[i % ways.length](named(word, whose), many(word));
};

const first = (text: string) => text[0].toUpperCase() + text.slice(1);

const YES: ((it: string, many: boolean) => string)[] = [
  (it, m) => (m ? `There they are! ${first(it)}.` : `There it is! ${first(it)}.`),
  (it, m) => (m ? `Yes, those are ${it}.` : `Yes, that's ${it}.`),
  (it) => `You found ${it}!`,
  (it) => `That's right. ${first(it)}!`,
  (it) => `Good job! ${first(it)}.`,
];

export const sayYes = (word: string, i: number, whose?: string) => YES[i % YES.length](named(word, whose), many(word));

export const PEOPLE_NAMES: Record<string, string> = { mia: "Mia", ben: "Ben", rosa: "Rosa", lee: "Doctor Lee" };

/** No "wrong": just say what it really is, the way people do with children. */
export const nameIt = (id: string, word?: string, whose?: string) => {
  if (PEOPLE_NAMES[id]) return `That's ${PEOPLE_NAMES[id]}.`;
  const it = word ?? id;
  return many(it) ? `Those are ${named(it, whose)}.` : `That's ${named(it, whose)}.`;
};

/** The second hint in a riddle. */
export const itIs = (word: string) => (many(word) ? `They're the ${word}.` : `It's the ${word}.`);
