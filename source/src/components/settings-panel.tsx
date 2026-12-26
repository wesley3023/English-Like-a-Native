import { useState } from "react";
import { ChevronDown, Volume2 } from "lucide-react";
import { MuteHint } from "@/components/mute-hint";
import { AskFirst, Button, Panel, Switch } from "@/components/ui";
import { StorageNote } from "@/components/words-panel";
import { useProgress, useRate, type Speed } from "@/lib/progress";
import { sayOnce } from "@/lib/say-once";
import { useVoice } from "@/lib/speech";
import { useUi } from "@/lib/ui-store";

const SPEEDS: { id: Speed; name: string }[] = [
  { id: "slow", name: "慢" },
  { id: "normal", name: "一般" },
  { id: "native", name: "母語者速度" },
];

export function SettingsPanel() {
  const panel = useUi((s) => s.panel);
  const openPanel = useUi((s) => s.openPanel);
  const { voice, speed, captions } = useProgress((s) => s.records);
  const change = useProgress((s) => s.change);
  const clear = useProgress((s) => s.clear);
  const voices = useVoice((s) => s.voices);
  const rate = useRate(0.95);
  const [asking, setAsking] = useState(false);

  return (
    <Panel open={panel === "settings"} onClose={() => openPanel(null)} title="設定">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="voice" className="text-sm font-medium">
            英語聲音
          </label>
          <div className="relative">
            <select
              id="voice"
              value={voices.some((v) => v.voiceURI === voice) ? voice : ""}
              onChange={(e) =>
                change((r) => {
                  r.voice = e.target.value;
                })
              }
              className="min-h-11 w-full cursor-pointer appearance-none rounded-md border border-control-border bg-background pr-9 pl-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <option value="">自動選最自然的</option>
              {voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          </div>
          <Button variant="outline" className="min-h-11 self-start" onClick={() => sayOnce("Hi there! Nice to meet you.", "main", rate)}>
            <Volume2 aria-hidden="true" />
            試聽
          </Button>
          <MuteHint />
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-medium">語速</legend>
          <div className="flex flex-wrap gap-2">
            {SPEEDS.map((s) => (
              <Button
                key={s.id}
                variant={speed === s.id ? "default" : "outline"}
                aria-pressed={speed === s.id}
                className="min-h-11 px-4"
                onClick={() =>
                  change((r) => {
                    r.speed = s.id;
                  })
                }
              >
                {s.name}
              </Button>
            ))}
          </div>
        </fieldset>

        <div className="flex min-h-11 items-center justify-between gap-4">
          <label htmlFor="captions" className="text-sm font-medium">
            英文字幕
          </label>
          <Switch
            id="captions"
            checked={captions}
            onChange={(on) =>
              change((r) => {
                r.captions = on;
              })
            }
          />
        </div>

        <div className="flex flex-col gap-2 border-t pt-4">
          <StorageNote />
          <Button variant="outline" className="min-h-11 self-start text-destructive" onClick={() => setAsking(true)}>
            清除進度
          </Button>
        </div>
      </div>
      <AskFirst
        open={asking}
        title="清除所有進度？"
        text="聽過、聽懂、說過和會讀的紀錄都會刪除，不能復原。"
        yes="清除"
        onNo={() => setAsking(false)}
        onYes={() => {
          clear();
          setAsking(false);
        }}
      />
    </Panel>
  );
}
