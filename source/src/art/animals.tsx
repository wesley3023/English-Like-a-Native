import { C, E, L, P, R, Shadow, type Draw } from "@/art/shapes";

const FUR = "#EA9A45";
const FUR_DARK = "#CC7A2B";
const CREAM = "#FFF1DC";

const catFace = (x: number, y: number, eyes: "open" | "closed" | "peek") => (
  <g transform={`translate(${x} ${y})`}>
    <P d="M-29 -14 L-32 -46 L-6 -28 Z" f={FUR} />
    <P d="M29 -14 L32 -46 L6 -28 Z" f={FUR} />
    <P d="M-25 -20 L-27 -37 L-13 -27 Z" f="#F8C9A8" />
    <P d="M25 -20 L27 -37 L13 -27 Z" f="#F8C9A8" />
    <E at={[0, 0]} r={[34, 30]} f={FUR} />
    <L d="M0 -28 V-18 M-10 -26 L-8 -17 M10 -26 L8 -17" c={FUR_DARK} w={4} />
    <L d="M-32 2 L-24 3 M32 2 L24 3" c={FUR_DARK} w={4} />
    <E at={[0, 12]} r={[15, 11]} f={CREAM} />
    {eyes === "closed" ? (
      <L d="M-18 -2 q6 6 12 0 M6 -2 q6 6 12 0" c="#3A2A1E" w={3} />
    ) : eyes === "peek" ? (
      <>
        <L d="M-18 -2 q6 6 12 0" c="#3A2A1E" w={3} />
        <E at={[12, -3]} r={[5, 6.5]} f="#2B2118" />
        <C at={[14, -6]} r={1.8} f="#FFFFFF" />
      </>
    ) : (
      <>
        <E at={[-12, -3]} r={[5, 6.5]} f="#2B2118" />
        <E at={[12, -3]} r={[5, 6.5]} f="#2B2118" />
        <C at={[-10, -6]} r={1.8} f="#FFFFFF" />
        <C at={[14, -6]} r={1.8} f="#FFFFFF" />
      </>
    )}
    <P d="M-4 6 H4 L0 11 Z" f="#D8705A" />
    <L d="M0 11 q-5 7 -9 3 M0 11 q5 7 9 3" c="#8A5A3A" w={2.4} />
  </g>
);

export const drawCat: Draw = (s) => {
  if (s === "sleep" || s === "peek")
    return (
      <>
        <E at={[104, 98]} r={[88, 6]} f="#2A1E12" o={0.13} />
        <P d="M26 78 Q34 26 108 24 Q188 26 190 74 Q190 98 160 98 H50 Q26 98 26 78 Z" f={FUR} />
        <L d="M112 26 q-6 16 0 28 M136 28 q-6 16 0 28 M160 38 q-6 12 0 22" c={FUR_DARK} w={6} />
        <L d="M178 84 Q150 100 96 92" c={FUR_DARK} w={15} />
        <L d="M104 93 L94 91" c={CREAM} w={15} />
        <g transform="rotate(-6 48 62)">{catFace(48, 64, s === "peek" ? "peek" : "closed")}</g>
        <R b={[42, 86, 34, 12]} r={6} f={CREAM} />
      </>
    );
  if (s === "walk")
    return (
      <>
        <E at={[98, 134]} r={[74, 6]} f="#2A1E12" o={0.13} />
        <L d="M44 74 Q14 66 20 26" c={FUR_DARK} w={13} />
        <L d="M60 96 L50 126 M126 96 L140 124" c={FUR_DARK} w={15} />
        <P d="M36 78 Q36 56 62 56 H132 Q152 58 150 82 Q148 104 124 104 H62 Q36 102 36 78 Z" f={FUR} />
        <L d="M74 58 v16 M92 57 v16 M110 58 v16" c={FUR_DARK} w={6} />
        <L d="M70 98 L74 128 M116 98 L112 128" c={FUR} w={15} />
        <L d="M74 128 h4 M112 128 h4 M140 124 h4 M50 126 h4" c={CREAM} w={12} />
        {catFace(152, 52, "open")}
      </>
    );
  return (
    <>
      <Shadow x={76} y={145} w={52} />
      <L d="M106 130 Q142 130 140 96 Q138 78 124 82" c={FUR_DARK} w={14} />
      <P d="M40 146 Q32 100 54 78 H96 Q118 100 110 146 Z" f={FUR} />
      <P d="M58 146 Q54 106 75 98 Q96 106 92 146 Z" f={CREAM} />
      <L d="M42 112 h10 M41 126 h10 M108 112 h-10 M109 126 h-10" c={FUR_DARK} w={5} />
      <R b={[50, 134, 22, 13]} r={6.5} f={CREAM} />
      <R b={[78, 134, 22, 13]} r={6.5} f={CREAM} />
      {catFace(75, 54, "open")}
    </>
  );
};

const COAT = "#BC7F50";
const COAT_DARK = "#8D5938";
const LIGHT = "#F3DDBE";

const dogHead = (x: number, y: number, opts: { sleeping?: boolean; rot?: number; happy?: boolean } = {}) => (
  <g transform={`translate(${x} ${y}) rotate(${opts.rot ?? 0})`}>
    <E at={[0, 0]} r={[31, 28]} f={COAT} />
    <R b={[4, -4, 40, 25]} r={12} f={LIGHT} />
    <E at={[41, 0]} r={[7, 5.5]} f="#2B2320" />
    {opts.sleeping ? (
      <L d="M0 -5 q6 5 12 0" c="#2B2320" w={3} />
    ) : (
      <>
        <C at={[8, -8]} r={4.4} f="#2B2320" />
        <C at={[9.6, -9.6]} r={1.5} f="#FFFFFF" />
      </>
    )}
    {opts.happy && <P d="M20 14 Q30 20 36 13 Q36 30 28 30 Q20 30 20 14 Z" f="#E8797F" />}
    <L d="M18 14 Q28 19 38 11" c="#6B3F2A" w={2.6} />
    <P d="M-14 -22 Q-36 -20 -34 10 Q-30 26 -18 18 Q-8 4 -8 -16 Q-8 -22 -14 -22 Z" f={COAT_DARK} />
  </g>
);

const collar = (d: string) => <L d={d} c="#D9483B" w={7} />;

export const drawDog: Draw = (s) => {
  if (s === "sleep")
    return (
      <>
        <E at={[102, 98]} r={[92, 6]} f="#2A1E12" o={0.13} />
        <L d="M182 78 Q196 92 164 94" c={COAT_DARK} w={13} />
        <P d="M44 76 Q52 30 116 28 Q186 30 188 76 Q188 98 162 98 H66 Q44 98 44 76 Z" f={COAT} />
        <P d="M70 98 Q100 78 150 98 Z" f={LIGHT} />
        <R b={[8, 84, 60, 14]} r={7} f={LIGHT} />
        <g transform="translate(106 0) scale(-1 1)">{dogHead(52, 66, { sleeping: true, rot: 8 })}</g>
      </>
    );
  if (s === "run" || s === "jump")
    return (
      <>
        {s === "run" && <E at={[98, 154]} r={[78, 6]} f="#2A1E12" o={0.13} />}
        {s === "jump" && <E at={[98, 156]} r={[58, 5]} f="#2A1E12" o={0.1} />}
        <g transform={s === "jump" ? "translate(-4 -4) rotate(-20 100 96)" : "translate(0 4)"}>
          <L d="M44 82 Q20 78 10 54" c={COAT_DARK} w={12} />
          <L d="M62 104 L30 128 M130 100 L164 118" c={COAT_DARK} w={16} />
          <P d="M40 84 Q42 62 72 64 L132 58 Q152 62 148 86 Q144 110 116 110 H66 Q40 108 40 84 Z" f={COAT} />
          <P d="M70 108 Q100 116 132 104 Q110 96 70 108 Z" f={LIGHT} />
          <L d="M72 104 L48 138 M120 104 L148 134" c={COAT} w={17} />
          <L d="M48 138 l-4 4 M148 134 l6 3 M30 128 l-6 2 M164 118 l6 1" c={LIGHT} w={14} />
          {dogHead(150, 46, { happy: true, rot: -6 })}
          {collar("M128 62 Q138 76 154 74")}
        </g>
      </>
    );
  if (s.startsWith("sit"))
    return (
      <>
        <Shadow x={100} y={155} w={62} />
        <L d="M62 142 Q28 142 26 112" c={COAT_DARK} w={12} />
        <E at={[84, 120]} r={[40, 35]} f={COAT_DARK} />
        <P d="M62 152 Q60 76 116 66 Q144 74 142 152 Z" f={COAT} />
        <P d="M104 152 Q98 100 126 82 Q142 100 141 152 Z" f={LIGHT} />
        <R b={[66, 142, 40, 13]} r={6.5} f={COAT} />
        <R b={[110, 142, 34, 13]} r={6.5} f={LIGHT} />
        {dogHead(120, 46, { happy: true })}
        {collar("M98 68 Q116 84 138 72")}
      </>
    );
  const sniff = s === "sniff";
  return (
    <>
      <Shadow x={98} y={155} w={70} />
      <L d="M46 80 Q18 70 20 38" c={COAT_DARK} w={12} />
      <L d="M62 106 V146 M130 106 V146" c={COAT_DARK} w={17} />
      <P d="M38 86 Q38 60 70 60 H128 Q152 60 152 86 Q152 114 124 114 H66 Q38 114 38 86 Z" f={COAT} />
      <P d="M64 112 Q98 122 130 110 Q100 100 64 112 Z" f={LIGHT} />
      <L d="M76 106 V146 M114 106 V146" c={COAT} w={17} />
      <L d="M76 148 h5 M114 148 h5 M62 148 h4 M130 148 h4" c={LIGHT} w={11} />
      {sniff ? dogHead(158, 98, { rot: 34 }) : dogHead(152, 46, { happy: true })}
      {collar(sniff ? "M134 74 Q136 92 150 94" : "M130 66 Q142 80 158 72")}
    </>
  );
};
