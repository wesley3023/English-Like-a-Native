import { kitchen as room, plain, put } from "@/content/pic";
import type { SceneData } from "@/content/types";

const table = put("table", 200, 288, 320);
const catUnder = plain("貓在桌子下面", "sand", put("cat", 200, 284, 96), table);
const catOn = plain("貓在桌子上面", "sand", table, put("cat", 200, 172, 96));
const catInBox = plain("貓在箱子裡", "sand", put("cat", 200, 190, 118), put("box", 200, 262, 180, "open"));

const eggs = (n: number) =>
  plain(`${n} 顆蛋`, "rose", ...Array.from({ length: n }, (_, i) => put("egg", 200 + (i - (n - 1) / 2) * 96, 214, 78)));

export const kitchen: SceneData = {
  id: "kitchen",
  name: "廚房",
  things: [
    { id: "fridge", art: "fridge", word: "fridge", clue: "It's big, and it keeps food cold.", cx: 179, base: 484, w: 190, z: 100, hollow: true },
    { id: "milk", art: "milk", word: "milk", clue: "It's white, and you can drink it.", cx: 143, base: 244, w: 64, z: 150, hide: true },
    { id: "egg", art: "egg", word: "egg", clue: "It comes from a chicken.", cx: 146, base: 359, w: 56, z: 150, hide: true },
    { id: "mia", art: "mia", cx: 912, base: 480, w: 214, z: 300, s: "wave", hollow: true },
    { id: "table", art: "table", word: "table", clue: "We sit around it to eat.", cx: 610, base: 622, w: 560, z: 380, hollow: true },
    { id: "bread", art: "bread", word: "bread", clue: "You make a sandwich with it.", cx: 470, base: 392, w: 152, z: 391 },
    { id: "cup", art: "cup", word: "cup", clue: "You drink from it.", cx: 758, base: 390, w: 92, z: 390 },
    { id: "bowl", art: "bowl", word: "bowl", clue: "You put soup in it.", cx: 632, base: 446, w: 144, z: 446 },
    { id: "spoon", art: "spoon", word: "spoon", clue: "You eat soup with it.", cx: 470, base: 446, w: 140, z: 447 },
    { id: "apple", art: "apple", word: "apple", clue: "It's a red fruit. Crunch, crunch!", cx: 796, base: 450, w: 80, z: 450 },
    { id: "cat", art: "cat", word: "cat", clue: "It's small and soft, and it says meow.", cx: 300, base: 616, w: 134, z: 616 },
  ],
  beats: [
    { say: ["Good morning!", "Come in, come in.", "This is the kitchen."], again: ["Breakfast time!", "Something smells good in here.", "Let's see what we have."] },
    { focus: "mia", say: ["Look, here's Mia.", "Hi, Mia!"], again: ["Mia is up early today.", "Did you sleep well, Mia?"] },
    { focus: "fridge", say: ["What's this? It's the fridge.", "It's a big fridge.", "Let's open it."], again: ["What's in the fridge today?", "It's cold in the fridge.", "Open the fridge and take a look."], then: { fridge: { s: "open" }, milk: { hide: false }, egg: { hide: false } } },
    { focus: "milk", say: ["Look, milk!", "Here's the milk.", "Mmm, cold milk."], again: ["We're almost out of milk.", "Is this milk still good?", "Do you want some milk with that?"] },
    { focus: "egg", say: ["And here's an egg.", "One little egg.", "Careful with the egg!"], again: ["Do you want an egg for breakfast?", "Crack the egg into the bowl.", "This egg is still warm."] },
    { focus: "table", say: ["This is the table.", "We eat at the table."], again: ["Can you set the table?", "Get your feet off the table!"] },
    { focus: "bread", say: ["What's on the table? Bread!", "It's warm bread.", "I love bread."], again: ["Do you want some bread and butter?", "The bread is still warm.", "Save me a piece of bread!"] },
    { focus: "bowl", say: ["Here's a bowl.", "It's a yellow bowl.", "The soup goes in the bowl."], again: ["Whose bowl is this?", "Put some fruit in the bowl.", "Can you pass me that bowl?"] },
    { focus: "spoon", say: ["And here's a spoon.", "It's a big spoon.", "We eat soup with a spoon."], again: ["I need a clean spoon.", "Stir it with a spoon.", "Lick the spoon! It's chocolate."] },
    { focus: "cup", say: ["Look, a cup.", "It's a blue cup.", "The cup is empty."], again: ["Is this your cup?", "Would you like a cup of tea?", "Careful, don't drop the cup."] },
    { focus: "apple", say: ["Here's an apple!", "It's a big red apple.", "Crunch! What a good apple."], again: ["An apple a day keeps the doctor away.", "Wash the apple first.", "Do you want to share this apple?"] },
    { focus: "cat", say: ["Who's this? It's the cat.", "Hello, little cat.", "The cat is hungry, too."], again: ["The cat wants some milk.", "Aww, the cat likes you.", "This cat is always hungry."] },
    { say: ["Okay, everybody. Let's eat!"], again: ["Breakfast is ready. Dig in!"] },
  ],
  doStart: { fridge: { s: "open" }, milk: { hide: false }, egg: { hide: false }, mia: { s: "stand" } },
  acts: [
    { ask: "Put the egg on the table.", taps: ["egg", "table"], patches: [{}, { egg: { cx: 566, base: 392, w: 62, z: 389 } }], yes: "Good. The egg is on the table." },
    { ask: "Now close the fridge.", taps: ["fridge"], patches: [{ fridge: { s: "" }, milk: { hide: true } }], yes: "Thank you! The fridge is closed." },
    { ask: "Put the apple in the bowl.", taps: ["apple", "bowl"], patches: [{}, { apple: { cx: 632, base: 386, w: 80, z: 445 }, bowl: { s: "side" } }], yes: "Great. The apple is in the bowl." },
    { ask: "Give the bread to Mia.", taps: ["bread", "mia"], patches: [{}, { bread: { hide: true }, mia: { s: "eat/bread" } }], yes: "Yum! Mia loves bread." },
    { ask: "Open the fridge and take out the milk.", taps: ["fridge", "milk"], patches: [{ fridge: { s: "open" }, milk: { hide: false } }, { milk: { cx: 470, base: 394, w: 80, z: 392 } }], yes: "Perfect. The milk is on the table." },
    { ask: "Pour the milk into the cup.", taps: ["milk", "cup"], patches: [{}, { milk: { cx: 690, base: 318, w: 80, z: 392, rot: 62 }, cup: { s: "full" } }], yes: "Mmm. Now the cup is full." },
  ],
  sayStart: { fridge: { s: "" }, milk: { hide: false, cx: 566, base: 394, w: 78, z: 389 }, egg: { hide: true }, mia: { s: "stand" } },
  says: [
    { id: "k1", prompt: "Are you okay?", line: "I'm hungry.", reply: "Me too. Let's eat!", focus: "mia", before: { mia: { s: "hungry" } }, after: { mia: { s: "wave" } } },
    { id: "k2", prompt: "What would you like?", line: "Can I have an apple, please?", reply: "Sure. Here you go.", focus: "apple", after: { apple: { cx: 620, base: 486, w: 160, z: 700 } } },
    { id: "k3", prompt: "Here's your apple.", line: "Thank you!", reply: "You're welcome.", focus: "apple", before: { apple: { cx: 620, base: 486, w: 160, z: 700 } }, after: { apple: { cx: 796, base: 450, w: 80, z: 450 } } },
    { id: "k4", prompt: "Do you want some milk?", line: "Yes, please. Just a little.", reply: "Okay. Here you are.", focus: "milk", before: { cup: { s: "" } }, after: { cup: { s: "full" } } },
    { id: "k5", prompt: "How's your milk?", line: "It's all gone!", reply: "Wow, that was fast!", focus: "cup", before: { cup: { s: "" } } },
    { id: "k6", prompt: "What are you looking for?", line: "Where's my spoon?", reply: "It's right there, next to the bowl.", focus: "spoon" },
    { id: "k7", prompt: "The soup is ready!", line: "Careful, it's hot!", reply: "Ooh, you're right. Let's wait.", focus: "bowl", before: { bowl: { s: "soup" } } },
    { id: "k8", prompt: "Do you want some more bread?", line: "No, thanks. I'm full.", reply: "Okay. All done!", focus: "bread", before: { bowl: { s: "" } } },
  ],
  patterns: [
    {
      id: "plural",
      name: "一個和兩個",
      sets: [
        [
          { pic: plain("一個杯子", "sky", put("cup", 206, 226, 140)), text: "One cup." },
          { pic: plain("兩個杯子", "sky", put("cup", 126, 226, 126), put("cup", 286, 226, 126)), text: "Two cups." },
        ],
        [
          { pic: eggs(1), text: "One egg." },
          { pic: eggs(3), text: "Three eggs." },
        ],
        [
          { pic: plain("一支湯匙", "mint", put("spoon", 200, 180, 230)), text: "One spoon." },
          { pic: plain("兩支湯匙", "mint", put("spoon", 200, 140, 220), put("spoon", 200, 214, 220)), text: "Two spoons." },
        ],
        [
          { pic: plain("一個箱子", "sand", put("box", 200, 230, 190)), text: "One box." },
          { pic: plain("兩個箱子", "sand", put("box", 112, 230, 150), put("box", 288, 230, 150)), text: "Two boxes." },
        ],
      ],
      tests: [
        { pic: plain("三顆蘋果", "mint", put("apple", 90, 214, 92), put("apple", 200, 214, 92), put("apple", 310, 214, 92)), lead: "What do you see?", options: ["Three apples.", "Three apple."] },
        { pic: plain("兩隻紫色的小生物", "sky", put("wug", 120, 236, 140), put("wug", 282, 236, 140)), lead: "This is a wug. Now there are two.", options: ["Two wugs.", "Two wug."] },
        { pic: plain("一個碗", "sand", put("bowl", 200, 214, 200)), lead: "And here?", options: ["One bowl.", "One bowls."] },
        { pic: plain("三個箱子", "rose", put("box", 116, 256, 150), put("box", 284, 256, 150), put("box", 200, 140, 150)), lead: "Look at all this!", options: ["Three boxes.", "Three box."] },
      ],
      rule: "超過一個，字尾就多一個聲音：cups 是 /s/，eggs 是 /z/，boxes 多一個音節 /ɪz/。",
    },
    {
      id: "place",
      name: "東西在哪裡",
      sets: [
        [
          { pic: plain("蘋果在碗裡", "sand", table, put("apple", 200, 134, 60), put("bowl", 200, 176, 124, "side")), text: "The apple is in the bowl." },
          { pic: plain("蘋果在桌子上", "sand", table, put("apple", 200, 172, 64)), text: "The apple is on the table." },
          { pic: plain("蘋果在桌子下", "sand", put("apple", 200, 284, 64), table), text: "The apple is under the table." },
        ],
        [
          { pic: catInBox, text: "The cat is in the box." },
          { pic: plain("貓在箱子上", "sand", put("box", 200, 282, 170), put("cat", 200, 176, 124)), text: "The cat is on the box." },
          { pic: plain("貓在箱子旁邊", "sand", put("box", 126, 262, 170), put("cat", 292, 262, 130)), text: "The cat is next to the box." },
        ],
      ],
      tests: [
        { pic: plain("杯子在箱子上", "mint", put("box", 200, 278, 170), put("cup", 204, 164, 100)), lead: "Where's the cup?", options: ["It's on the box.", "It's in the box."] },
        { pic: catUnder, lead: "Where's the cat?", options: ["It's under the table.", "It's on the table."] },
        { pic: plain("湯匙在杯子裡", "sky", put("spoon", 214, 130, 170, "", { rot: -68 }), put("cup", 200, 250, 150, "side")), lead: "Where's the spoon?", options: ["It's in the cup.", "It's next to the cup."] },
        { pic: plain("小生物在沙發上", "rose", put("sofa", 200, 268, 340), put("wug", 214, 206, 100)), lead: "Where's the wug?", options: ["It's on the sofa.", "It's under the sofa."] },
      ],
      rule: "in 在裡面，on 碰到表面，under 在下方，next to 在旁邊。聽到時先想畫面，不必先翻成中文。",
    },
  ],
  talk: {
    who: "ben",
    crop: [330, 90, 560],
    extras: [put("table", 200, 404, 400), put("bread", 100, 262, 86), put("cup", 302, 268, 50)],
    first: "a",
    turns: {
      a: {
        text: "Good morning! Did you sleep well?",
        pose: "wave",
        replies: [
          { text: "Yes, I did. Thanks!", next: "b1" },
          { text: "Not really. I'm still tired.", next: "b2" },
          { text: "Yes, please.", react: "Huh? I mean, how was your sleep?" },
        ],
      },
      b1: {
        text: "Great! Are you hungry?",
        pose: "stand",
        replies: [
          { text: "Yes! I'm starving.", next: "c" },
          { text: "A little bit.", next: "c" },
          { text: "It's on the table.", react: "On the table? No, no. Are you hungry?" },
        ],
      },
      b2: {
        text: "Oh no. Breakfast will help. Are you hungry?",
        pose: "wow",
        replies: [
          { text: "Yes! I'm starving.", next: "c" },
          { text: "A little bit.", next: "c" },
          { text: "It's on the table.", react: "On the table? No, no. Are you hungry?" },
        ],
      },
      c: {
        text: "How about some eggs?",
        pose: "hold/bowl",
        replies: [
          { text: "Sounds good!", next: "d1" },
          { text: "Can I just have some bread, please?", next: "d2" },
          { text: "I'm fine, and you?", react: "I'm fine, too! But do you want some eggs?" },
        ],
      },
      d1: {
        text: "And some milk, too?",
        pose: "hold/milk",
        replies: [
          { text: "Yes, please.", next: "e" },
          { text: "No, thanks. I'm good.", next: "e" },
          { text: "You're welcome.", react: "Ha! I didn't say thank you. Do you want some milk?" },
        ],
      },
      d2: {
        text: "Sure. Do you want some milk with that?",
        pose: "hold/milk",
        replies: [
          { text: "Yes, please.", next: "e" },
          { text: "No, thanks. I'm good.", next: "e" },
          { text: "You're welcome.", react: "Ha! I didn't say thank you. Do you want some milk?" },
        ],
      },
      e: {
        text: "Okay! Breakfast in five minutes.",
        pose: "point",
        replies: [
          { text: "Can I help?", next: "f1" },
          { text: "Thanks! I'll be right back.", next: "f2" },
        ],
      },
      f1: { text: "That would be great. Can you get the spoons, please?", pose: "wave", replies: [] },
      f2: { text: "Okay. Don't be long!", pose: "wave", replies: [] },
    },
  },
  story: {
    title: "The Runaway Egg",
    pages: [
      { pic: room("米亞打開冰箱，手上拿著一顆蛋", put("fridge", 104, 262, 118, "open"), put("mia", 262, 280, 172, "hold/egg")), text: "One morning, Mia opened the fridge. She took out one little egg." },
      { pic: room("蛋放在桌上", put("mia", 320, 250, 160), put("table", 190, 290, 330), put("egg", 150, 172, 48)), text: "She put the egg on the table. But the egg didn't stay there." },
      { pic: room("蛋滾到桌邊", put("mia", 334, 250, 160, "wow"), put("table", 180, 290, 330), { d: "M60 160 H214 M92 146 H200 M80 174 H206", c: "#FFFFFF", sw: 5 }, put("egg", 256, 178, 48, "", { rot: 70 })), text: "It rolled, and it rolled, and it rolled." },
      { pic: room("蛋掉在貓的背上", put("table", 116, 262, 250), { d: "M240 118 Q298 112 300 160", c: "#FFFFFF", sw: 5, dash: "2 13" }, put("cat", 290, 288, 190, "sleep"), put("egg", 300, 220, 44)), text: "Oh no! Down it went! But it didn't break. It landed on the cat." },
      { pic: room("貓睜開一隻眼睛", put("cat", 200, 272, 320, "peek"), put("egg", 226, 152, 74)), text: "The cat opened one eye. She looked at the egg. Then she went back to sleep." },
      { pic: room("米亞吃麵包，貓背著蛋睡覺", put("mia", 112, 284, 172, "eat/bread"), put("cat", 288, 290, 176, "sleep"), put("egg", 298, 227, 40)), text: "\"Thank you, little cat,\" said Mia. And she had bread for breakfast." },
    ],
    questions: [
      { text: "Where did the egg land?", pics: [plain("蛋在貓身上", "sand", put("cat", 200, 250, 260, "sleep"), put("egg", 216, 154, 62)), plain("蛋在碗裡", "sand", put("egg", 200, 170, 84), put("bowl", 200, 240, 200, "side")), plain("蛋在箱子裡", "sand", put("egg", 200, 172, 90), put("box", 200, 258, 200, "open"))], yes: "Yes, it landed on the cat!" },
      { text: "What did Mia have for breakfast?", pics: [plain("麵包", "mint", put("bread", 200, 218, 210)), plain("蛋", "mint", put("egg", 200, 220, 120)), plain("蘋果", "mint", put("apple", 200, 222, 140))], yes: "Right. She had bread. The egg was too busy!" },
    ],
  },
  families: [
    { word: "cat", part: "at", words: ["cat", "hat", "sat"] },
    { word: "cup", part: "up", words: ["cup", "up", "pup"] },
    { word: "spoon", part: "oon", words: ["spoon", "moon", "soon"] },
    { word: "egg", part: "eg", words: ["egg", "leg", "beg"] },
    { word: "bread", part: "ead", words: ["bread", "head", "spread"] },
  ],
  spell: {
    fridge: ["bridge", "fridges"],
    milk: ["silk", "mill"],
    egg: ["leg", "edge"],
    table: ["cable", "tail"],
    bread: ["bed", "bird"],
    cup: ["cap", "cut"],
    bowl: ["ball", "bow"],
    spoon: ["soon", "spin"],
    apple: ["able", "maple"],
    cat: ["cut", "cap"],
  },
  checks: [
    { text: "The cat is under the table.", pics: [catUnder, catOn, catInBox], yes: "Yes. The cat is under the table." },
    { text: "The cup is full.", pics: [plain("裝滿牛奶的杯子", "sky", put("cup", 206, 232, 150, "full")), plain("空的杯子", "sky", put("cup", 206, 232, 150)), plain("一碗湯", "sky", put("bowl", 200, 232, 190, "soup"))], yes: "Yes. The cup is full of milk." },
    { text: "There are three eggs.", pics: [eggs(3), eggs(1), eggs(2)], yes: "Yes. One, two, three eggs." },
    { text: "Mia is eating an apple.", pics: [plain("米亞吃蘋果", "mint", put("mia", 200, 290, 190, "eat/apple")), plain("米亞吃麵包", "mint", put("mia", 200, 290, 190, "eat/bread")), plain("班吃蘋果", "mint", put("ben", 200, 290, 190, "eat/apple"))], yes: "Yes. She's eating an apple." },
  ],
};
