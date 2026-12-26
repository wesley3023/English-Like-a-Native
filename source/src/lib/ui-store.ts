import { create } from "zustand";
import type { BackdropId } from "@/art/backdrops";
import { SCENES } from "@/content/index";
import { useProgress } from "@/lib/progress";
import { STEPS, type StepId } from "@/lib/steps";

export type View = StepId | "again";
export type Panel = "places" | "words" | "settings" | null;

interface UiState {
  scene: BackdropId;
  view: View;
  panel: Panel;
  openScene: (id: BackdropId) => void;
  openView: (view: View) => void;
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

const opening = firstScene();

export const useUi = create<UiState>((set) => ({
  scene: opening,
  view: nextStep(opening),
  panel: null,
  openScene: (scene) => {
    useProgress.getState().change((r) => {
      r.scene = scene;
    });
    set({ scene, view: nextStep(scene), panel: null });
  },
  openView: (view) => set({ view }),
  openPanel: (panel) => set({ panel }),
}));
