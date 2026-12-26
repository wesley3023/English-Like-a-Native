import type { BackdropId } from "@/art/backdrops";
import type { ArtId } from "@/art/sizes";
import { bedroom } from "@/content/bedroom";
import { clinic } from "@/content/clinic";
import { kitchen } from "@/content/kitchen";
import { living } from "@/content/living";
import { park } from "@/content/park";
import { restaurant } from "@/content/restaurant";
import { store } from "@/content/store";
import { street } from "@/content/street";
import type { SceneData } from "@/content/types";

export const SCENES: readonly SceneData[] = [kitchen, living, bedroom, park, street, store, restaurant, clinic];

export const sceneById = (id: BackdropId): SceneData => SCENES.find((s) => s.id === id) ?? kitchen;

export interface Word {
  id: string;
  word: string;
  clue: string;
  art: ArtId;
  state: string;
  scene: BackdropId;
  lines: string[];
}

/** Every word in the course, with the sentences it is first heard in. */
export const WORDS: readonly Word[] = SCENES.flatMap((scene) =>
  scene.things.flatMap((t) =>
    t.word && t.clue
      ? [
          {
            id: t.id,
            word: t.word,
            clue: t.clue,
            art: t.art,
            state: t.card ?? t.s ?? "",
            scene: scene.id,
            lines: scene.beats.filter((b) => b.focus === t.id).flatMap((b) => b.say),
          },
        ]
      : [],
  ),
);

export const wordById = (id: string): Word | undefined => WORDS.find((w) => w.id === id);
