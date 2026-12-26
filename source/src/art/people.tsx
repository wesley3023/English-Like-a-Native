import type { ReactNode } from "react";
import { C, E, L, P, R, type Draw } from "@/art/shapes";
import { THINGS } from "@/art/things";
import { artSize, type ArtId } from "@/art/sizes";

type Pt = [number, number];
type Mood = "happy" | "open" | "sad" | "wow" | "sleep";

interface Look {
  skin: string;
  skinDark: string;
  hair: string;
  hairDark: string;
  top: string;
  topDark: string;
  legs: string;
  legsDark: string;
  shoe: string;
  style: "long" | "short" | "bun" | "neat";
  apron?: string;
  coat?: boolean;
}

const LOOKS: Record<"mia" | "ben" | "rosa" | "lee", Look> = {
  mia: { skin: "#F4C6A2", skinDark: "#E3A982", hair: "#4B3026", hairDark: "#38221B", top: "#F0B73E", topDark: "#D59C28", legs: "#3A5C94", legsDark: "#2E4A79", shoe: "#C8503F", style: "long" },
  ben: { skin: "#CB9168", skinDark: "#B27850", hair: "#2B221E", hairDark: "#1D1613", top: "#4A8F78", topDark: "#3A7461", legs: "#46525F", legsDark: "#37414C", shoe: "#7A5236", style: "short" },
  rosa: { skin: "#E8B48D", skinDark: "#D1966C", hair: "#94512F", hairDark: "#753D22", top: "#B9546F", topDark: "#9B425A", legs: "#46525F", legsDark: "#37414C", shoe: "#30363C", style: "bun", apron: "#F8F2E6" },
  lee: { skin: "#EFC29B", skinDark: "#D9A177", hair: "#8D9499", hairDark: "#6F767B", top: "#F7FAFB", topDark: "#D8E2E6", legs: "#3E566E", legsDark: "#304459", shoe: "#30363C", style: "neat", coat: true },
};

interface Pose {
  dy?: number;
  lean?: number;
  head?: [number, number, number];
  armBack: string;
  handBack: Pt;
  armFront: string;
  handFront: Pt;
  legBack: string;
  footBack: [number, number, number];
  legFront: string;
  footFront: [number, number, number];
  /** Where a held thing sits, and how wide it is. */
  hold?: { at: Pt; w: number; over?: boolean };
  mood?: Mood;
  extra?: ReactNode;
}

const legsStand = {
  legBack: "M88 172 L87 250",
  footBack: [85, 258, -1] as [number, number, number],
  legFront: "M112 172 L113 250",
  footFront: [115, 258, 1] as [number, number, number],
};
const armsDown = {
  armBack: "M76 108 Q60 138 66 168",
  handBack: [66, 174] as Pt,
  armFront: "M124 108 Q140 138 134 168",
  handFront: [134, 174] as Pt,
};
const swirl = (
  <L d="M22 92 q-10 -16 6 -24 M172 170 q14 6 8 20 M176 62 q12 -10 4 -22" c="#E08A3A" w={4} cls="art-ring" />
);

const POSES: Record<string, Pose> = {
  stand: { ...legsStand, ...armsDown },
  sad: { ...legsStand, ...armsDown, head: [0, 5, 0], mood: "sad" },
  wow: { ...legsStand, armBack: "M76 108 Q52 122 58 88", handBack: [59, 82], armFront: "M124 108 Q148 122 142 88", handFront: [141, 82], mood: "wow" },
  wave: { ...legsStand, ...armsDown, armFront: "M124 108 Q160 108 162 68", handFront: [163, 58], mood: "open" },
  hungry: { ...legsStand, armBack: "M76 108 Q56 144 90 150", handBack: [94, 150], armFront: "M124 108 Q146 142 112 152", handFront: [106, 152], mood: "sad" },
  hold: { ...legsStand, armBack: "M76 108 Q58 142 82 154", handBack: [84, 154], armFront: "M124 108 Q142 142 118 154", handFront: [116, 154], hold: { at: [100, 146], w: 56 } },
  carry: { ...legsStand, armBack: "M76 108 Q46 136 54 160", handBack: [56, 164], armFront: "M124 108 Q154 136 146 160", handFront: [144, 164], hold: { at: [100, 142], w: 100 } },
  eat: { ...legsStand, ...armsDown, armFront: "M124 110 Q168 132 128 96", handFront: [122, 92], hold: { at: [116, 78], w: 36, over: true }, mood: "open" },
  give: { ...legsStand, ...armsDown, armFront: "M124 108 Q148 128 172 122", handFront: [178, 121], hold: { at: [186, 104], w: 44, over: true } },
  point: { ...legsStand, ...armsDown, armFront: "M124 108 L174 98", handFront: [182, 96], mood: "open" },
  read: { ...legsStand, armBack: "M76 108 Q56 140 74 152", handBack: [76, 154], armFront: "M124 108 Q144 140 126 152", handFront: [124, 154], hold: { at: [100, 138], w: 74 }, head: [0, 4, 0] },
  reach: { legBack: "M90 170 L88 248", footBack: [86, 256, -1], legFront: "M110 170 L112 248", footFront: [114, 256, 1], armBack: "M74 108 Q52 66 56 26", handBack: [56, 18], armFront: "M126 108 Q150 66 146 22", handFront: [146, 14], head: [0, -2, -4], mood: "open" },
  jump: { dy: -28, armBack: "M76 108 Q48 92 42 56", handBack: [41, 48], armFront: "M124 108 Q152 92 158 56", handFront: [159, 48], legBack: "M88 172 L70 208 L88 238", footBack: [82, 244, -1], legFront: "M112 172 L132 208 L114 238", footFront: [120, 244, 1], mood: "open" },
  run: { lean: 10, armBack: "M82 108 L52 132 L34 110", handBack: [30, 105], armFront: "M118 110 L148 140 L172 120", handFront: [177, 115], legBack: "M92 172 L74 214 L36 222", footBack: [28, 218, -70], legFront: "M108 172 L148 198 L142 242", footFront: [146, 250, 1], mood: "open" },
  sit: { dy: 40, armBack: "M76 108 Q58 142 84 160", handBack: [86, 162], armFront: "M124 108 Q142 142 120 160", handFront: [118, 162], legBack: "M90 174 L126 180 L128 212", footBack: [131, 220, 1], legFront: "M108 176 L148 184 L150 214", footFront: [153, 222, 1] },
  open: { ...legsStand, armBack: "M76 108 Q84 142 132 140", handBack: [138, 140], armFront: "M124 108 Q146 132 166 126", handFront: [172, 124], mood: "wow" },
  umbrella: { ...legsStand, ...armsDown, armFront: "M124 108 Q154 130 142 100", handFront: [141, 94], hold: { at: [139, 18], w: 184 } },
  zib: { ...legsStand, armBack: "M76 108 Q40 106 44 72", handBack: [45, 64], armFront: "M124 108 Q170 122 154 156", handFront: [150, 162], legFront: "M112 172 L148 192 L112 214", footFront: [104, 218, -30], mood: "open", extra: swirl },
  rick: { ...legsStand, lean: -14, armBack: "M76 108 Q36 118 30 146", handBack: [28, 154], armFront: "M124 108 Q170 90 176 124", handFront: [177, 132], legFront: "M112 172 L156 188 L176 162", footFront: [184, 158, -50], mood: "open", extra: swirl },
};

const shoe = ([x, y, dir]: [number, number, number], color: string) => {
  const flat = Math.abs(dir) === 1;
  const transform = flat ? `translate(${x} ${y}) scale(${dir} 1)` : `translate(${x} ${y}) rotate(${dir})`;
  return (
    <g transform={transform}>
      <P d="M-13 -10 H7 Q24 -8 24 5 V9 H-13 Q-16 -1 -13 -10 Z" f={color} />
      <R b={[-14, 6, 39, 6]} r={3} f="#F4F0E6" />
    </g>
  );
};

const face = (look: Look, mood: Mood, nose = true) => {
  const brow = mood === "sad" ? "M82 45 l11 -4 M118 45 l-11 -4" : mood === "wow" ? "M82 38 q6 -4 11 -1 M118 38 q-6 -4 -11 -1" : "M82 42 q6 -4 11 -1 M118 42 q-6 -4 -11 -1";
  return (
    <>
      <L d={brow} c={look.hairDark} w={3} />
      {mood === "sleep" ? (
        <L d="M82 53 q6 5 12 0 M106 53 q6 5 12 0" c="#2A2320" w={3} />
      ) : (
        <>
          <E at={[88, 53]} r={[3.6, 4.6]} f="#2A2320" />
          <E at={[112, 53]} r={[3.6, 4.6]} f="#2A2320" />
        </>
      )}
      <C at={[79, 64]} r={6} f="#EE8E78" o={0.4} />
      <C at={[121, 64]} r={6} f="#EE8E78" o={0.4} />
      {nose && <L d="M100 56 q3 5 -1 7" c={look.skinDark} w={2.6} />}
      {mood === "happy" && <L d="M90 70 Q100 79 110 70" c="#8A3B2E" w={3.2} />}
      {mood === "sleep" && <L d="M95 72 Q100 75 105 72" c="#8A3B2E" w={3} />}
      {mood === "sad" && <L d="M91 76 Q100 68 109 76" c="#8A3B2E" w={3.2} />}
      {mood === "wow" && <E at={[100, 73]} r={[5, 6.5]} f="#8A3B2E" />}
      {mood === "open" && (
        <>
          <P d="M89 68 H111 Q109 82 100 82 Q91 82 89 68 Z" f="#8A3B2E" />
          <P d="M94 79 Q100 73 106 79 Q103 82 100 82 Q97 82 94 79 Z" f="#EE8E78" />
        </>
      )}
    </>
  );
};

const hairBack = (look: Look) =>
  look.style === "long" ? (
    <P d="M64 54 Q60 12 100 12 Q140 12 136 54 L142 108 Q132 118 120 110 L118 60 H82 L80 110 Q68 118 58 108 Z" f={look.hairDark} />
  ) : look.style === "bun" ? (
    <>
      <C at={[100, 10]} r={14} f={look.hairDark} />
      <P d="M68 58 Q62 14 100 14 Q138 14 132 58 Z" f={look.hairDark} />
    </>
  ) : null;

const hairFront = (look: Look) => {
  if (look.style === "long") return <P d="M68 56 Q64 16 100 16 Q136 16 132 56 Q128 38 112 30 Q100 42 78 40 Q70 46 68 56 Z" f={look.hair} />;
  if (look.style === "neat")
    return (
      <>
        <P d="M68 54 Q62 14 102 14 Q140 14 132 54 Q128 38 122 32 Q104 24 86 34 Q74 38 68 54 Z" f={look.hair} />
        <P d="M100 14 Q140 14 132 54 Q128 38 122 32 Q112 26 100 28 Z" f={look.hairDark} o={0.5} />
      </>
    );
  if (look.style === "bun") return <P d="M69 54 Q66 18 100 18 Q134 18 131 54 Q124 34 100 32 Q76 34 69 54 Z" f={look.hair} />;
  return (
    <>
      <P d="M68 52 Q62 12 102 14 Q140 12 132 52 Q130 38 118 34 Q92 40 78 32 Q70 40 68 52 Z" f={look.hair} />
      <P d="M69 58 Q70 90 100 90 Q130 90 131 58 Q127 68 118 66 Q100 60 82 66 Q73 68 69 58 Z" f={look.hair} />
    </>
  );
};

const head = (look: Look, mood: Mood) => (
  <>
    <C at={[70, 56]} r={7} f={look.skinDark} />
    <C at={[130, 56]} r={7} f={look.skinDark} />
    <E at={[100, 54]} r={[30, 33]} f={look.skin} />
    {hairFront(look)}
    {face(look, mood)}
    {look.style === "neat" && (
      <>
        <circle cx={88} cy={53} r={10} fill="none" stroke="#3E4A54" strokeWidth={2.6} />
        <circle cx={112} cy={53} r={10} fill="none" stroke="#3E4A54" strokeWidth={2.6} />
        <L d="M98 52 h4 M78 51 l-6 -1 M122 51 l6 -1" c="#3E4A54" w={2.4} />
      </>
    )}
  </>
);

/** Ben's head on its own, big. The nose and the ears are drawn as pieces of their own. */
export const bigHead: Draw = (state) => {
  const ben = LOOKS.ben;
  const mood: Mood = state === "laugh" ? "open" : state === "sad" || state === "wow" ? state : "happy";
  if (state === "whole")
    return (
      <g transform="translate(14 14) scale(0.845)">
        <g transform="translate(-14 88)">{THINGS.ear("")}</g>
        <g transform="translate(194 88) scale(-1 1)">{THINGS.ear("")}</g>
        {bigHead("")}
        <g transform="translate(68 76)">{THINGS.nose("")}</g>
      </g>
    );
  return (
    <g transform="translate(-143 -24) scale(2.33)">
      <E at={[100, 54]} r={[32, 33]} f={ben.skin} />
      {hairFront(ben)}
      {face(ben, state === "sneeze" ? "wow" : mood, false)}
      {state === "sneeze" && <L d="M124 84 l12 8 M116 90 l6 12 M128 74 l14 2" c="#8FCDE3" w={3} cls="art-ring" />}
    </g>
  );
};

const heldThing = (id: string, state: string, at: Pt, w: number) => {
  if (!(id in THINGS)) return null;
  const art = id as keyof typeof THINGS;
  const [aw, ah] = artSize(art as ArtId, state);
  const k = w / aw;
  return <g transform={`translate(${at[0] - w / 2} ${at[1] - (ah * k) / 2}) scale(${k})`}>{THINGS[art](state)}</g>;
};

const HOLD_WIDTH: Record<string, number> = {
  box: 116, cake: 84, flower: 40, apple: 38, bread: 52, cup: 44, book: 74, milk: 48, egg: 32, cookie: 32, hat: 72, kite: 62, basket: 92, bag: 66, fish: 78, ball: 52, money: 60, shoes: 82, shirt: 84, orange: 38, carrot: 74, phone: 38,
  bear: 78, pillow: 92, blanket: 88, jacket: 96, pants: 66, socks: 72, backpack: 82, glasses: 62, umbrella: 184, map: 84, letter: 58, menu: 58, dish: 78, fork: 74, knife: 74, pizza: 96, slice: 42, salad: 70, bowl: 72, water: 34, coffee: 54, medicine: 38, bandage: 58, mouse: 56,
};

const lying = (look: Look) => (
  <>
    <E at={[150, 122]} r={[140, 7]} f="#2A1E12" o={0.13} />
    <R b={[4, 56, 112, 56]} r={24} f="#FFFFFF" />
    <R b={[4, 84, 112, 28]} r={14} f="#E6ECEF" />
    <g transform="translate(-34 8) rotate(-12 100 60)">
      {look.style === "long" ? (
        <P d="M64 54 Q60 12 100 12 Q140 12 136 54 L134 84 H60 Z" f={look.hairDark} />
      ) : (
        hairBack(look)
      )}
      {head(look, "sleep")}
    </g>
    <P d="M92 78 Q120 48 180 58 Q262 54 292 96 Q298 118 284 118 H98 Q84 118 88 98 Z" f="#6E9BC4" />
    <P d="M92 78 Q104 66 122 60 Q128 88 118 118 H98 Q84 118 88 98 Z" f="#F4F8FB" />
    <L d="M170 62 Q184 88 172 114 M226 62 Q240 88 230 114" c="#5A88B2" w={4} />
    <L d="M112 22 h14 l-14 14 h14 M136 6 h10 l-10 10 h10" c="#6E7F8C" w={3.5} />
  </>
);

/** state = pose[/thing[/thingState]] — e.g. "eat/apple", "hold/cup/full", "read". */
const drawPerson =
  (who: keyof typeof LOOKS): Draw =>
  (state) => {
    const look = LOOKS[who];
    const [poseId = "stand", thing = "", thingState = ""] = (state || "stand").split("/");
    if (poseId === "sleep") return lying(look);
    const pose = POSES[poseId] ?? POSES.stand;
    const mood = pose.mood ?? "happy";
    const heldId = thing || (poseId === "read" ? "book" : poseId === "umbrella" ? "umbrella" : "");
    const heldState = heldId === "book" || poseId === "umbrella" ? "open" : thingState;
    const held =
      heldId && pose.hold
        ? heldThing(heldId, heldState, pose.hold.at, HOLD_WIDTH[heldId] ?? pose.hold.w)
        : null;
    const [hx, hy, hr] = pose.head ?? [0, 0, 0];
    return (
      <>
        <E at={[100, 270]} r={[pose.dy && pose.dy < 0 ? 34 : 46, 6]} f="#2A1E12" o={0.14} />
        <g transform={`translate(0 ${pose.dy ?? 0})`}>
          <L d={pose.legBack} c={look.legsDark} w={24} />
          {shoe(pose.footBack, look.shoe)}
          <L d={pose.legFront} c={look.legs} w={24} />
          {shoe(pose.footFront, look.shoe)}
          <g transform={pose.lean ? `rotate(${pose.lean} 100 172)` : undefined}>
            <g transform={`translate(${hx} ${hy}) rotate(${hr} 100 80)`}>{hairBack(look)}</g>
          </g>
          <L d={pose.armBack} c={look.topDark} w={18} />
          <C at={pose.handBack} r={9.5} f={look.skinDark} />
          <g transform={pose.lean ? `rotate(${pose.lean} 100 172)` : undefined}>
            <R b={[90, 76, 20, 26]} r={8} f={look.skinDark} />
            <P d="M68 112 Q68 94 88 92 Q100 100 112 92 Q132 94 132 112 L126 176 Q100 186 74 176 Z" f={look.top} />
            <P d="M116 93 Q132 96 132 112 L126 176 Q116 181 106 182 Q122 136 116 93 Z" f={look.topDark} />
            {look.coat && (
              <>
                <P d="M69 112 Q69 94 88 92 L100 116 L112 92 Q131 94 131 112 L134 212 Q117 218 101 212 V120 H99 V212 Q83 218 66 212 Z" f="#FFFFFF" />
                <P d="M118 93 Q131 97 131 112 L134 212 Q126 216 116 215 Q124 150 118 93 Z" f="#DDE6EA" />
                <P d="M88 92 L100 116 L112 92 Q100 100 88 92 Z" f="#4589C2" />
                <L d="M100 120 V210" c="#C5D2D8" w={2.5} />
                <L d="M86 94 Q82 124 96 130 M114 94 Q118 122 108 132" c="#3E4A54" w={3.4} />
                <C at={[108, 137]} r={5.5} f="#8C969E" />
                <R b={[74, 150, 18, 4]} r={2} f="#C5D2D8" />
              </>
            )}
            {look.apron && (
              <>
                <P d="M80 112 H120 L128 206 Q100 214 72 206 Z" f={look.apron} />
                <L d="M80 112 Q78 98 86 92 M120 112 Q122 98 114 92" c={look.apron} w={5} />
                <R b={[88, 150, 24, 22]} r={4} f="#E4D8C2" />
              </>
            )}
            <g transform={`translate(${hx} ${hy}) rotate(${hr} 100 80)`}>{head(look, mood)}</g>
          </g>
          {!pose.hold?.over && held}
          <L d={pose.armFront} c={look.top} w={18} />
          {pose.hold?.over && held}
          <C at={pose.handFront} r={9.5} f={look.skin} />
          {pose.extra}
        </g>
      </>
    );
  };

export const PEOPLE: Record<keyof typeof LOOKS, Draw> = {
  mia: drawPerson("mia"),
  ben: drawPerson("ben"),
  rosa: drawPerson("rosa"),
  lee: drawPerson("lee"),
};
