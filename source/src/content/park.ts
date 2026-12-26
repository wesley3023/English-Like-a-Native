import { mark, park as field, plain, put } from "@/content/pic";
import type { SceneData } from "@/content/types";

const kiteInTree = plain("風箏卡在樹上", "sky", put("tree", 200, 292, 184), put("kite", 224, 176, 58, "", { rot: 24 }));
const birdInTree = plain("鳥在樹上", "sky", put("tree", 200, 292, 184), put("bird", 236, 150, 70));
const flowers = (n: number) =>
  plain(`${n} 朵花`, "mint", ...Array.from({ length: n }, (_, i) => put("flower", 200 + (i - (n - 1) / 2) * 104, 246, 92)));

export const park: SceneData = {
  id: "park",
  name: "公園",
  things: [
    { id: "cloud", art: "cloud", word: "cloud", clue: "It's white, and it's up in the sky.", cx: 520, base: 142, w: 210, z: 20 },
    { id: "tree", art: "tree", word: "tree", clue: "It's tall and green, and birds live in it.", cx: 178, base: 476, w: 300, z: 90, hollow: true },
    { id: "bench", art: "bench", word: "bench", clue: "It's long, and you can sit on it.", cx: 584, base: 446, w: 250, z: 100 },
    { id: "bird", art: "bird", word: "bird", clue: "It has wings, and it can sing.", cx: 640, base: 330, w: 96, z: 110 },
    { id: "mia", art: "mia", cx: 838, base: 462, w: 196, z: 120, hollow: true },
    { id: "pond", art: "pond", word: "pond", clue: "It's like a very small lake.", cx: 772, base: 610, w: 390, z: 130, hollow: true },
    { id: "duck", art: "duck", word: "duck", clue: "It swims, and it says quack.", cx: 500, base: 556, w: 124, z: 556 },
    { id: "flower", art: "flower", word: "flower", clue: "It smells nice, and bees like it.", cx: 386, base: 500, w: 68, z: 500 },
    { id: "kite", art: "kite", word: "kite", clue: "It flies in the wind, and it has a long tail.", cx: 936, base: 470, w: 92, z: 140, rot: 18 },
    { id: "bike", art: "bike", word: "bike", clue: "It has two wheels, and your legs make it go.", cx: 150, base: 624, w: 224, z: 624 },
    { id: "hat", art: "hat", word: "hat", clue: "You wear it on your head.", cx: 366, base: 620, w: 118, z: 620 },
  ],
  beats: [
    { say: ["What a beautiful day!", "Let's go to the park.", "Look, we're here!"], again: ["It's so nice out today!", "Let's get some fresh air.", "Did you bring a snack?"] },
    { focus: "tree", say: ["Look at this tree.", "It's a big, tall tree.", "It's nice and cool under the tree."], again: ["I'll race you to the tree!", "Let's sit under that tree.", "This tree is older than my grandpa."] },
    { focus: "bird", say: ["Shh! There's a bird.", "It's a little blue bird.", "Listen. The bird is singing."], again: ["Don't scare the bird.", "The bird is looking at us.", "I wish I could fly like that bird."] },
    { focus: "cloud", say: ["Look up! See that cloud?", "It's a big white cloud.", "That cloud looks like a sheep."], again: ["There's only one cloud in the sky.", "That cloud looks like a dog now.", "Is that a rain cloud?"] },
    { focus: "bench", say: ["Here's a bench.", "Let's sit on the bench.", "This is a good bench."], again: ["Is anybody sitting on this bench?", "My feet hurt. Let's find a bench.", "We can eat lunch on the bench."] },
    { focus: "pond", say: ["And there's the pond.", "The water in the pond is cold.", "Who lives in the pond?"], again: ["Don't get too close to the pond.", "Throw a stone in the pond. Splash!", "The pond freezes in the winter."] },
    { focus: "duck", say: ["A duck! Quack, quack!", "It's a white duck.", "The duck wants to swim."], again: ["Look, the duck is following us!", "Don't give bread to the duck.", "Time for a swim, little duck!"], then: { duck: { cx: 742, base: 576, w: 116, z: 577, s: "swim" } } },
    { focus: "bike", say: ["Whose bike is this?", "It's a red bike.", "I ride my bike every day."], again: ["I learned to ride a bike here.", "Lock up your bike, okay?", "Your bike is faster than mine."] },
    { focus: "flower", say: ["Oh, a flower!", "It's a pink flower.", "Mmm, this flower smells good."], again: ["Don't pick the flower.", "Bees love this flower.", "This flower is my favorite color."] },
    { focus: "hat", say: ["Look, somebody's hat.", "It's a summer hat.", "Put on your hat. It's sunny!"], again: ["Hold on to your hat! It's windy.", "Your hat is on backwards.", "Don't forget your hat."] },
    { focus: "kite", say: ["And here's my new kite.", "Hold on to the kite.", "Run, run, run!"], again: ["It's a perfect day to fly a kite.", "Don't let go of the kite!", "Here we go. Up, up, up!"], then: { kite: { cx: 760, base: 246, w: 104, rot: -12, z: 30 } } },
    { focus: "kite", say: ["Look at the kite fly!", "The kite is so high!"], again: ["The kite is dancing in the wind!", "My kite is higher than yours!"] },
    { say: ["I love the park.", "Come on, let's play!"], again: ["It's getting late. Let's head home.", "Same time tomorrow?"] },
  ],
  doStart: {},
  acts: [
    { ask: "Put the duck in the pond.", taps: ["duck", "pond"], patches: [{}, { duck: { cx: 742, base: 576, w: 116, z: 577, s: "swim" } }], yes: "There it goes! Quack, quack." },
    { ask: "Put the hat on the bench.", taps: ["hat", "bench"], patches: [{}, { hat: { cx: 548, base: 398, w: 100, z: 105 } }], yes: "Good. The hat is on the bench." },
    { ask: "Fly the kite!", taps: ["kite"], patches: [{ kite: { cx: 760, base: 246, w: 104, rot: -12, z: 30 } }], yes: "Wow! Look how high it is!" },
    { ask: "Give the flower to Mia.", taps: ["flower", "mia"], patches: [{}, { flower: { hide: true }, mia: { s: "hold/flower" } }], yes: "Mia says, oh, how pretty!" },
    { ask: "Put the bird in the tree.", taps: ["bird", "tree"], patches: [{}, { bird: { cx: 246, base: 208, w: 92, z: 95 } }], yes: "Now the bird is home." },
    { ask: "Take the bike and put it under the tree.", taps: ["bike", "tree"], patches: [{}, { bike: { cx: 204, base: 508, w: 210, z: 508 } }], yes: "Good idea. It's cool under the tree." },
  ],
  sayStart: {},
  says: [
    { id: "p1", prompt: "What a beautiful day!", line: "I love it here.", reply: "Me too. We should come more often.", focus: "tree" },
    { id: "p2", prompt: "Look up there! That's my kite.", line: "Wow! It's so high!", reply: "I know! It's really windy today.", focus: "kite", before: { kite: { cx: 760, base: 246, w: 104, rot: -12, z: 30 } } },
    { id: "p3", prompt: "This is my new bike.", line: "Can I try?", reply: "Sure. Hold on tight!", focus: "bike" },
    { id: "p4", prompt: "What's that in the pond?", line: "It's a duck! It's coming this way.", reply: "Aww, it's so cute.", focus: "duck", before: { duck: { cx: 742, base: 576, w: 116, z: 577, s: "swim" } }, after: { duck: { cx: 696, base: 586, w: 126, z: 589, s: "swim" } } },
    { id: "p5", prompt: "Whose hat is this?", line: "It's mine. Thank you!", reply: "No problem. Here you go.", focus: "hat" },
    { id: "p6", prompt: "You've had the kite for an hour!", line: "Okay, okay. It's your turn.", reply: "Finally! Thank you.", focus: "kite", before: { kite: { cx: 760, base: 246, w: 104, rot: -12, z: 30 } }, after: { kite: { cx: 936, base: 470, w: 92, z: 140, rot: 18 }, mia: { s: "jump" } } },
    { id: "p7", prompt: "Look at that dark cloud.", line: "I think it's going to rain.", reply: "You're right. Let's go home.", focus: "cloud", before: { cloud: { s: "rain" }, mia: { s: "stand" } } },
    { id: "p8", prompt: "Did you have a good time?", line: "That was so much fun!", reply: "Let's do it again tomorrow.", focus: "mia", before: { cloud: { s: "" }, mia: { s: "wave" } } },
  ],
  patterns: [
    {
      id: "past",
      name: "正在做和做完了",
      sets: [
        [
          { pic: plain("米亞正在跳", "sky", put("mia", 200, 288, 190, "jump")), text: "Mia is jumping." },
          { pic: plain("米亞跳過箱子了", "sky", put("box", 180, 276, 96), { d: "M70 200 Q180 20 286 160", c: "#4595CB", sw: 5, dash: "2 14" }, put("mia", 318, 288, 170)), text: "Mia jumped." },
        ],
        [
          { pic: plain("班正在打開箱子", "sand", put("ben", 116, 288, 186, "open"), put("box", 278, 284, 150)), text: "Ben is opening the box." },
          { pic: plain("箱子打開了", "sand", put("ben", 104, 288, 186), put("box", 276, 284, 150, "open")), text: "Ben opened the box." },
        ],
        [
          { pic: plain("狗正在吃蛋糕", "rose", put("dog", 146, 266, 220, "sniff"), put("cake", 314, 270, 110)), text: "Max is eating the cake." },
          { pic: plain("蛋糕吃完了", "rose", put("dog", 146, 266, 200, "sit"), put("plate", 304, 266, 140, "crumbs")), text: "Max ate the cake." },
        ],
      ],
      tests: [
        { pic: kiteInTree, lead: "What happened to the kite?", options: ["It landed in the tree.", "It land in the tree."] },
        { pic: plain("班踢腿轉身", "sand", put("ben", 200, 288, 196, "rick")), lead: "Ben knows how to rick. He did it yesterday, too.", options: ["Yesterday, he ricked.", "Yesterday, he rick."] },
        { pic: plain("鳥飛走了，只剩長椅", "sky", put("bench", 160, 272, 260), put("bird", 322, 104, 64, "fly")), lead: "Where's the bird?", options: ["It flew away.", "It fly away."] },
        { pic: plain("米亞拿著空杯子", "mint", put("mia", 200, 288, 196, "hold/cup")), lead: "What happened to the milk?", options: ["Mia finished it.", "Mia finish it."] },
      ],
      rule: "做完的事，動作後面多一個聲音：jumped 是 /t/，opened 是 /d/，landed 是 /ɪd/。最常用的動作有自己的樣子，像 ate、flew、went，聽熟就會。",
    },
    {
      id: "more",
      name: "大、更大、最大",
      sets: [
        [
          { pic: plain("一隻大狗", "mint", put("dog", 200, 250, 170, "stand")), text: "This dog is big." },
          { pic: plain("旁邊那隻更大", "mint", put("dog", 96, 256, 130, "stand"), put("dog", 272, 256, 220, "stand"), mark(300, 64)), text: "This dog is bigger." },
          { pic: plain("三隻裡最大的", "mint", put("dog", 50, 262, 74, "stand"), put("dog", 138, 262, 104, "stand"), put("dog", 286, 262, 194, "stand"), mark(312, 92)), text: "This dog is the biggest!" },
        ],
        [
          { pic: plain("一棵高的樹", "sky", put("tree", 200, 286, 110)), text: "This tree is tall." },
          { pic: plain("旁邊那棵更高", "sky", put("tree", 110, 286, 104), put("tree", 270, 286, 150), mark(270, 50)), text: "This tree is taller." },
          { pic: plain("三棵裡最高的", "sky", put("tree", 64, 288, 72), put("tree", 164, 288, 108), put("tree", 306, 288, 160), mark(306, 38)), text: "This tree is the tallest!" },
        ],
      ],
      tests: [
        { pic: plain("三隻小生物，指著最大的", "sky", put("wug", 66, 262, 78), put("wug", 168, 262, 104), put("wug", 308, 262, 168), mark(308, 78)), lead: "Look at this wug!", options: ["It's the biggest.", "It's the bigger."] },
        { pic: plain("兩隻鳥，指著小的", "sand", put("bird", 140, 226, 190), put("bird", 316, 226, 84), mark(320, 146)), lead: "Look at this bird.", options: ["It's smaller.", "It's more small."] },
        { pic: plain("兩朵花，指著高的", "mint", put("flower", 130, 272, 80), put("flower", 272, 272, 136), mark(272, 28)), lead: "Look at this flower.", options: ["It's taller.", "It's more tall."] },
        { pic: plain("兩個風箏，指著飛得高的", "sky", put("kite", 116, 282, 92), put("kite", 288, 202, 92), mark(288, 40)), lead: "Look at this kite.", options: ["It's higher.", "It's more high."] },
      ],
      rule: "兩個比，加 -er：bigger、taller。三個以上的第一名，前面加 the、後面 -est：the biggest。比較長的字改用 more 和 the most，像 more beautiful。",
    },
  ],
  talk: {
    who: "ben",
    crop: [300, 60, 640],
    extras: [put("kite", 334, 292, 66)],
    first: "a",
    turns: {
      a: {
        text: "What a nice day! What do you want to do?",
        pose: "wave",
        replies: [
          { text: "Let's fly the kite!", next: "b1" },
          { text: "Can we ride the bike?", next: "b2" },
          { text: "At three o'clock.", react: "Three o'clock? No, I mean, what do you want to do?" },
        ],
      },
      b1: {
        text: "Good idea. It's windy today. Can you hold this for me?",
        pose: "give/kite",
        replies: [
          { text: "Sure. Like this?", next: "c" },
          { text: "Okay, I've got it.", next: "c" },
          { text: "No, it isn't.", react: "It isn't what? Just hold the kite, please." },
        ],
      },
      b2: {
        text: "Sure! Do you need any help?",
        pose: "point",
        replies: [
          { text: "Yes, please. Don't let go!", next: "c" },
          { text: "No, I can do it by myself.", next: "c" },
          { text: "It's red.", react: "Yes, the bike is red. But do you need any help?" },
        ],
      },
      c: {
        text: "Wow, look at you! You're doing great!",
        pose: "jump",
        replies: [
          { text: "This is so much fun!", next: "d" },
          { text: "Thanks! Watch this!", next: "d" },
          { text: "Nice to meet you.", react: "Ha! We already know each other. I'm Ben, remember?" },
        ],
      },
      d: {
        text: "Are you getting tired?",
        pose: "stand",
        replies: [
          { text: "Just a little.", next: "e" },
          { text: "No! One more time, please!", next: "e" },
        ],
      },
      e: {
        text: "Okay. How about some ice cream before we go home?",
        pose: "point",
        replies: [
          { text: "Yes! Can I have chocolate?", next: "f1" },
          { text: "I'd love some.", next: "f2" },
        ],
      },
      f1: { text: "Chocolate it is. Let's go!", pose: "wave", replies: [] },
      f2: { text: "Me too. Come on, let's go!", pose: "wave", replies: [] },
    },
  },
  story: {
    title: "The Kite in the Tree",
    pages: [
      { pic: field("米亞拉著風箏跑", { d: "M206 136 Q250 164 300 124", c: "#6B5A4A", sw: 3 }, put("kite", 312, 150, 70, "", { rot: 20 }), put("mia", 132, 288, 186, "run")), text: "It was a windy day. Mia ran and ran with her new kite." },
      { pic: field("風箏飛得比樹還高", put("tree", 330, 286, 104), { d: "M146 58 Q184 108 234 98", c: "#6B5A4A", sw: 3 }, put("kite", 238, 104, 58, "", { rot: 10 }), put("mia", 104, 290, 176, "reach")), text: "Up, up, up it went! It was higher than the trees!" },
      { pic: field("風箏掉進大樹裡", put("tree", 236, 292, 194), put("kite", 262, 172, 60, "", { rot: 28 }), put("mia", 74, 290, 130, "wow")), text: "Then the wind stopped. Down, down, down it came, right into the big tree." },
      { pic: field("米亞和班跳起來搆風箏", put("tree", 286, 290, 184), put("kite", 306, 160, 56, "", { rot: 28 }), put("mia", 74, 292, 150, "jump"), put("ben", 176, 292, 150, "jump")), text: "Mia jumped. She couldn't reach it. Ben jumped. He couldn't reach it, either." },
      { pic: field("小鳥拉著風箏的線", put("tree", 214, 440, 380), put("kite", 262, 236, 96, "", { rot: 24 }), put("bird", 154, 208, 100), { d: "M202 168 Q222 196 246 214", c: "#6B5A4A", sw: 4 }), text: "A little bird saw the kite. It pulled, and it pulled, and it pulled." },
      { pic: field("米亞拿著風箏，小鳥在飛", put("mia", 140, 290, 186, "hold/kite"), put("bird", 300, 128, 88, "fly")), text: "Down came the kite! \"Thank you, little bird!\" said Mia." },
    ],
    questions: [
      { text: "Where did the kite land?", pics: [kiteInTree, plain("風箏在長椅上", "sky", put("bench", 200, 268, 300), put("kite", 200, 214, 84)), plain("風箏在池塘裡", "sky", put("pond", 200, 254, 350), put("kite", 200, 196, 84, "", { rot: 40 }))], yes: "Yes, it landed in the tree." },
      { text: "Who helped Mia?", pics: [plain("小鳥", "sand", put("bird", 200, 226, 180)), plain("鴨子", "sand", put("duck", 200, 226, 200)), plain("小狗", "sand", put("dog", 200, 236, 210, "sit"))], yes: "Right! The little bird helped her." },
    ],
  },
  families: [
    { word: "tree", part: "ee", words: ["tree", "see", "bee"] },
    { word: "bike", part: "ike", words: ["bike", "like", "hike"] },
    { word: "hat", part: "at", words: ["hat", "cat", "that"] },
    { word: "duck", part: "uck", words: ["duck", "truck", "luck"] },
    { word: "kite", part: "ite", words: ["kite", "bite", "white"] },
  ],
  spell: {
    cloud: ["loud", "clown"],
    tree: ["three", "free"],
    bench: ["beach", "lunch"],
    bird: ["bed", "beard"],
    pond: ["pound", "bond"],
    duck: ["dock", "truck"],
    flower: ["floor", "shower"],
    kite: ["kit", "cute"],
    bike: ["bake", "back"],
    hat: ["hot", "hut"],
  },
  checks: [
    { text: "The bird is in the tree.", pics: [birdInTree, plain("鳥在長椅上", "sky", put("bench", 200, 272, 290), put("bird", 200, 138, 100)), plain("鴨子在樹下", "sky", put("tree", 200, 268, 170), put("duck", 200, 290, 96))], yes: "Yes. The bird is in the tree." },
    { text: "The kite is in the sky.", pics: [plain("風箏在天上，旁邊有雲", "sky", put("cloud", 116, 116, 150), put("kite", 270, 190, 92, "", { rot: 12 })), kiteInTree, plain("風箏在長椅上", "sky", put("bench", 200, 268, 300), put("kite", 200, 214, 84))], yes: "Yes. It's up in the sky." },
    { text: "There are two flowers.", pics: [flowers(2), flowers(1), flowers(3)], yes: "Yes. Two pink flowers." },
    { text: "The hat is under the bench.", pics: [plain("帽子在長椅下", "mint", put("hat", 200, 282, 104), put("bench", 200, 272, 300)), plain("帽子在長椅上", "mint", put("bench", 200, 272, 300), put("hat", 200, 206, 104)), plain("帽子在箱子裡", "mint", put("hat", 200, 168, 124), put("box", 200, 262, 180, "open"))], yes: "Yes. It's under the bench." },
  ],
};
