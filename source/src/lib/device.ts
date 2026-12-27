import { create } from "zustand";

/** Chrome, Edge and Android offer to add the page to the device; an iPhone only does it from its own menu. */
interface InstallPrompt extends Event {
  prompt: () => Promise<unknown>;
}

interface DeviceState {
  /** The page is kept on the device and opens without the internet. */
  offline: boolean;
  install: InstallPrompt | null;
}

export const useDevice = create<DeviceState>(() => ({ offline: false, install: null }));

const inBrowser = typeof window !== "undefined";

/** An iPhone or an iPad (which calls itself a Mac). */
export const APPLE_TOUCH =
  inBrowser &&
  (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent)));

/** Used with a finger. On these, the voice stops when the page is left; a computer reads on in the background. */
export const TOUCH = inBrowser && (APPLE_TOUCH || window.matchMedia("(pointer: coarse)").matches);

/** Opened from the home screen, without the browser around it. */
export const ON_HOME_SCREEN =
  inBrowser &&
  (window.matchMedia("(display-mode: standalone)").matches || (navigator as { standalone?: boolean }).standalone === true);

/** Only on a website: opened from a folder, the file is on the device already. */
export function prepareDevice() {
  if (!/^https?:$/.test(window.location.protocol)) return;

  const manifest = document.createElement("link");
  manifest.rel = "manifest";
  manifest.href = "manifest.webmanifest";
  document.head.append(manifest);

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    useDevice.setState({ install: e as InstallPrompt });
  });
  window.addEventListener("appinstalled", () => useDevice.setState({ install: null }));

  // Asks the browser not to clear the progress when the device runs out of space.
  if (ON_HOME_SCREEN) void navigator.storage?.persist?.().catch(() => false);

  if (!("serviceWorker" in navigator)) return;
  const keep = () =>
    navigator.serviceWorker
      .register("sw.js")
      .then(() => navigator.serviceWorker.ready)
      .then(() => useDevice.setState({ offline: true }))
      .catch(() => {
        // No copy on this device: everything still works while there is internet.
      });
  if (document.readyState === "complete") void keep();
  else window.addEventListener("load", () => void keep(), { once: true });
}

export async function installHere() {
  const { install } = useDevice.getState();
  if (!install) return;
  await install.prompt();
  // The browser allows each offer to be used once.
  useDevice.setState({ install: null });
}
