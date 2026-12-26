import type { BackdropId } from "@/art/backdrops";
import type { ArtId } from "@/art/sizes";

/** A drawing on the ground line: cx = centre, base = bottom edge, w = width. */
export interface Placed {
  a: ArtId;
  cx: number;
  base: number;
  w: number;
  s?: string;
  rot?: number;
  flip?: boolean;
}

export interface Stroke {
  d: string;
  c?: string;
  sw?: number;
  fill?: string;
  dash?: string;
}

/** A small picture in a 400 x 300 box. */
export interface Pic {
  alt: string;
  bg: BackdropId | `#${string}`;
  /** x, y and width of the part of the 1000 x 640 backdrop to show. */
  crop?: [number, number, number];
  items: (Placed | Stroke)[];
}

export interface Spot {
  cx: number;
  base: number;
  w: number;
  z?: number;
  s?: string;
  rot?: number;
  flip?: boolean;
  hide?: boolean;
}

/** Something in the scene. Things with a `word` are the words to learn. */
export interface Thing extends Spot {
  id: string;
  art: ArtId;
  word?: string;
  clue?: string;
  /** Not tappable: part of the furniture. */
  decor?: boolean;
  /** Only the painted part takes taps (big things that sit behind others). */
  hollow?: boolean;
  /** Small and in the middle of something bigger: a little more room to tap. */
  tight?: boolean;
  /** Part of something bigger: whoever looks for that one has found it, too. */
  on?: string;
  /** The second one of a pair counts as the first: the other ear is still "the ear". */
  as?: string;
  /** "Ben's" nose, not "the" nose. */
  whose?: string;
  /** How it looks on its own, away from the scene. */
  card?: string;
}

export type Patch = Record<string, Partial<Spot>>;

/** A few short sentences about one thing, the way people talk to a small child. */
export interface Beat {
  focus?: string;
  first?: Patch;
  say: string[];
  /** The same moment in other words, for every second time around. */
  again: string[];
  then?: Patch;
}

export interface Act {
  ask: string;
  taps: string[];
  patches: Patch[];
  yes: string;
}

export interface SayItem {
  id: string;
  prompt: string;
  line: string;
  reply: string;
  focus: string;
  before?: Patch;
  after?: Patch;
}

export interface Example {
  pic: Pic;
  text: string;
}

export interface PatternTest {
  pic: Pic;
  lead: string;
  /** The first one is what people say. Shown in random order. */
  options: [string, string];
}

export interface Pattern {
  id: string;
  name: string;
  sets: Example[][];
  tests: PatternTest[];
  rule: string;
}

export interface Reply {
  text: string;
  next?: string;
  /** Set when the reply does not fit: what the other person says back. */
  react?: string;
}

export interface Turn {
  text: string;
  pose: string;
  replies: Reply[];
}

export interface Talk {
  who: "mia" | "ben" | "rosa" | "lee";
  crop: [number, number, number];
  extras?: Placed[];
  first: string;
  turns: Record<string, Turn>;
}

export interface Page {
  pic: Pic;
  text: string;
}

/** Pictures to choose from; the first one is right. Shown in random order. */
export interface Choice {
  text: string;
  pics: [Pic, Pic, Pic];
  yes: string;
}

export interface Story {
  title: string;
  pages: Page[];
  questions: Choice[];
}

export interface Family {
  word: string;
  part: string;
  words: string[];
}

export interface SceneData {
  id: BackdropId;
  name: string;
  things: Thing[];
  beats: Beat[];
  doStart: Patch;
  acts: Act[];
  sayStart: Patch;
  says: SayItem[];
  patterns: Pattern[];
  talk: Talk;
  story: Story;
  families: Family[];
  /** Look-alike spellings for each word. */
  spell: Record<string, [string, string]>;
  checks: Choice[];
}
