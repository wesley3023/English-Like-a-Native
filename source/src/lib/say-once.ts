import { countLine } from "@/lib/progress";
import { isStop, speak, type Speaker } from "@/lib/speech";

/** Say something on its own, outside a lesson script. */
export function sayOnce(text: string, who: Speaker = "main", rate = 0.86) {
  speak(text, { who, rate })
    .then(countLine)
    .catch((e: unknown) => {
      if (!isStop(e)) throw e;
    });
}
