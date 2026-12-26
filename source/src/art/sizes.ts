/** Every drawable thing. Art is drawn in its own w x h box and scaled by width. */
const SIZES = {
  // kitchen
  fridge: [200, 400],
  milk: [84, 130],
  egg: [64, 80],
  table: [560, 270],
  cup: [100, 100],
  bowl: [160, 104],
  spoon: [170, 44],
  apple: [96, 104],
  bread: [170, 110],
  // living room
  sofa: [400, 190],
  lamp: [130, 330],
  book: [140, 96],
  ball: [90, 90],
  box: [190, 150],
  door: [180, 390],
  clock: [100, 100],
  phone: [70, 116],
  window: [200, 190],
  // park
  tree: [290, 430],
  bird: [100, 80],
  duck: [130, 104],
  pond: [420, 140],
  bench: [280, 150],
  bike: [240, 150],
  kite: [120, 200],
  flower: [70, 120],
  hat: [130, 80],
  cloud: [220, 100],
  // store
  basket: [210, 170],
  orange: [80, 80],
  carrot: [150, 56],
  fish: [160, 80],
  cake: [150, 130],
  cookie: [80, 80],
  shoes: [170, 90],
  shirt: [160, 150],
  bag: [140, 176],
  money: [150, 90],
  // extras
  plate: [140, 34],
  counter: [380, 230],
  wug: [120, 120],
  oggle: [120, 130],
  // living things
  cat: [150, 150],
  dog: [200, 160],
  mia: [200, 280],
  ben: [200, 280],
  rosa: [200, 280],
} as const satisfies Record<string, readonly [number, number]>;

export type ArtId = keyof typeof SIZES;

/** A few poses are wider or lower than the default box. */
const POSE_SIZES: Record<string, readonly [number, number]> = {
  "cat:sleep": [200, 104],
  "cat:peek": [200, 104],
  "cat:walk": [200, 140],
  "dog:sleep": [200, 104],
  "mia:sleep": [300, 130],
  "ben:sleep": [300, 130],
};

export function artSize(id: ArtId, state = ""): readonly [number, number] {
  return POSE_SIZES[`${id}:${state.split("/")[0]}`] ?? SIZES[id];
}
