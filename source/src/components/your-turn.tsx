import { Check, Mic, MicOff } from "lucide-react";
import { BigButton } from "@/components/stage";
import { canHear } from "@/lib/speech";
import type { LearnerTurn } from "@/lib/use-turn";

/** The learner's turn: by microphone, or on their own word. */
export function TurnButtons({ turn, showSaid = true }: { turn: LearnerTurn; showSaid?: boolean }) {
  const mic = canHear() && !turn.blocked;
  const hearing = turn.phase === "hearing";
  const off = turn.phase !== "ready";
  return (
    <div className="flex flex-col gap-3 short:gap-1.5">
      <div className="flex flex-wrap gap-2">
        {mic && (
          <BigButton icon={hearing ? MicOff : Mic} off={off} onClick={() => turn.send({ kind: "mic" })}>
            {hearing ? "正在聽" : "按一下，開口說"}
          </BigButton>
        )}
        {showSaid && (
          <BigButton icon={Check} quiet={mic} off={off} onClick={() => turn.send({ kind: "said", index: 0 })}>
            我說了
          </BigButton>
        )}
      </div>
      {turn.note && <p className="text-sm">{turn.note}</p>}
      {mic && <p className="text-xs text-muted-foreground">語音辨識由瀏覽器處理，聲音會傳給瀏覽器廠商。</p>}
    </div>
  );
}
