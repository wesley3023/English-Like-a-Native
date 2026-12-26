import { WORDS, type Word } from "@/content/index";
import type { Records } from "@/lib/progress";

/** Words understood before whose day has come. */
export const dueWords = (records: Records, now: number): Word[] =>
  WORDS.filter((w) => {
    const r = records.words[w.id];
    return r !== undefined && r.due > 0 && r.due <= now;
  }).sort((a, b) => records.words[a.id].due - records.words[b.id].due);

/** Every word understood at least once. */
export const knownWords = (records: Records): Word[] => WORDS.filter((w) => (records.words[w.id]?.got ?? 0) > 0);
