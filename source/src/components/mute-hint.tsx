import { APPLE_TOUCH } from "@/lib/device";

/** On an iPhone the silent switch also silences the reading voice, and a page cannot tell. */
export const MuteHint = () =>
  APPLE_TOUCH ? <p className="text-sm text-muted-foreground">聽不到聲音時，先關掉 iPhone 的靜音模式，再調大音量。</p> : null;
