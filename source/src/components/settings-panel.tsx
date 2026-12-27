import { useState } from "react";
import { ChevronDown, MonitorDown, Volume2 } from "lucide-react";
import { Backup } from "@/components/backup";
import { MuteHint } from "@/components/mute-hint";
import { AskFirst, Button, Panel, Switch } from "@/components/ui";
import { StorageNote } from "@/components/words-panel";
import { APPLE_TOUCH, installHere, ON_HOME_SCREEN, useDevice } from "@/lib/device";
import { useProgress, useRate, type Speed } from "@/lib/progress";
import { sayOnce } from "@/lib/say-once";
import { useVoice, voiceName } from "@/lib/speech";
import { useUi } from "@/lib/ui-store";

const SPEEDS: { id: Speed; name: string }[] = [
  { id: "slow", name: "慢" },
  { id: "normal", name: "一般" },
  { id: "native", name: "母語者速度" },
];

/** How to keep the tool on the device. Nothing to say when it is there already. */
function HomeScreen() {
  const install = useDevice((s) => s.install);
  if (ON_HOME_SCREEN || !(APPLE_TOUCH || install)) return null;
  return (
    <div className="flex flex-col gap-2 border-t pt-4">
      <h3 className="text-sm font-medium">加到主畫面</h3>
      {APPLE_TOUCH ? (
        <div className="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
          <p>在 Safari 按「⋯」再按「分享」，往下選「加入主畫面」，就能像 App 一樣打開。沒有「⋯」時，直接按「分享」。</p>
          <p>主畫面版的進度和瀏覽器分開。先按下面的「複製」，再到主畫面版的設定按「貼上」，就能接著學。</p>
        </div>
      ) : (
        <Button variant="outline" className="min-h-11 self-start" onClick={() => void installHere()}>
          <MonitorDown aria-hidden="true" />
          安裝到這台裝置
        </Button>
      )}
    </div>
  );
}

export function SettingsPanel() {
  const panel = useUi((s) => s.panel);
  const openPanel = useUi((s) => s.openPanel);
  const { voice, speed, captions } = useProgress((s) => s.records);
  const change = useProgress((s) => s.change);
  const clear = useProgress((s) => s.clear);
  const voices = useVoice((s) => s.voices);
  const rate = useRate(0.95);
  const offline = useDevice((s) => s.offline);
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
                  {voiceName(v)}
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
          {speed === "slow" && <p className="mt-2 text-sm text-muted-foreground">句子中間也會停久一點，讓你有時間想。</p>}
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

        <HomeScreen />

        <div className="flex flex-col gap-3 border-t pt-4">
          <StorageNote />
          <Backup />
          <Button variant="outline" className="mt-2 min-h-11 self-start text-destructive" onClick={() => setAsking(true)}>
            清除進度
          </Button>
        </div>

        <p className="text-xs text-muted-foreground">
          {`版本 ${__VERSION__}`}
          {offline && "，沒有網路也能打開"}
        </p>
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
