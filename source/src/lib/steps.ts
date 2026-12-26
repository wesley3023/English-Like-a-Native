import { BookOpen, CaseSensitive, Ear, Hand, MessagesSquare, Mic, Shapes, type LucideIcon } from "lucide-react";

export type StepId = "listen" | "do" | "say" | "notice" | "talk" | "story" | "read";

export interface Step {
  id: StepId;
  name: string;
  /** Roughly when a native speaker does this. */
  age: string;
  start: string;
  done: string;
  icon: LucideIcon;
  /** Speech rate: slow and clear first, close to real life later. */
  rate: number;
}

export const STEPS: readonly Step[] = [
  { id: "listen", name: "聽", age: "1 歲前", start: "開始聽", done: "聽完了", icon: Ear, rate: 0.82 },
  { id: "do", name: "做", age: "1–2 歲", start: "開始做", done: "都做到了", icon: Hand, rate: 0.86 },
  { id: "say", name: "說", age: "2–3 歲", start: "開始說", done: "說完了", icon: Mic, rate: 0.86 },
  { id: "notice", name: "規律", age: "3–4 歲", start: "開始找規律", done: "找到兩個規律了", icon: Shapes, rate: 0.86 },
  { id: "talk", name: "聊天", age: "4–5 歲", start: "開始聊天", done: "聊完了", icon: MessagesSquare, rate: 0.96 },
  { id: "story", name: "故事", age: "5–6 歲", start: "開始聽故事", done: "故事說完了", icon: BookOpen, rate: 0.9 },
  { id: "read", name: "認字", age: "6 歲起", start: "開始認字", done: "認完了", icon: CaseSensitive, rate: 0.86 },
];

export const stepById = (id: StepId): Step => STEPS.find((s) => s.id === id) ?? STEPS[0];
