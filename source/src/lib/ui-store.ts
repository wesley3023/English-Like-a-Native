import { create } from "zustand";
import type { BackdropId } from "@/art/backdrops";
import { SCENES } from "@/content/index";
import { useProgress } from "@/lib/progress";
import { STEPS, type StepId } from "@/lib/steps";

export type View = StepId | "again" | "all";
export type Panel = "places" | "words" | "settings" | null;

interface UiState {
  scene: BackdropId;
  view: View;
  panel: Panel;
  /** Start the lesson as soon as it is there. */
  begin: boolean;
  openScene: (id: BackdropId, begin?: boolean) => void;
  openView: (view: View, begin?: boolean) => void;
  /** The tour has come to another place. */
  moveTo: (id: BackdropId) => void;
  openPanel: (panel: Panel) => void;
}

/** The first step of a scene that has not been finished yet. */
function nextStep(scene: BackdropId): StepId {
  const { steps } = useProgress.getState().records;
  return (STEPS.find((s) => !steps[`${scene}:${s.id}`]) ?? STEPS[0]).id;
}

/** Where to open: the last place, or the next one if that is finished. */
function firstScene(): BackdropId {
  const { scene, steps } = useProgress.getState().records;
  const at = Math.max(0, SCENES.findIndex((s) => s.id === scene));
  const inOrder = [...SCENES.slice(at), ...SCENES.slice(0, at)];
  return (inOrder.find((s) => STEPS.some((step) => !steps[`${s.id}:${step.id}`])) ?? inOrder[0]).id;
}

const remember = (scene: BackdropId) =>
  useProgress.getState().change((r) => {
    r.scene = scene;
  });

const opening = firstScene();

export const useUi = create<UiState>((set) => ({
  scene: opening,
  view: nextStep(opening),
  panel: null,
  begin: false,
  openScene: (scene, begin = false) => {
    remember(scene);
    set({ scene, view: nextStep(scene), panel: null, begin });
  },
  openView: (view, begin = false) => set({ view, panel: null, begin }),
  moveTo: (scene) => {
    remember(scene);
    set({ scene });
  },
  openPanel: (panel) => set({ panel }),
}));
