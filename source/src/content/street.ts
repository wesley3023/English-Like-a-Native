import { plain, put, street as road } from "@/content/pic";
import type { SceneData } from "@/content/types";

const ask = put("question", 334, 100, 84);
const buses = (n: number) => plain(`${n} 輛公車`, "mint", ...Array.from({ length: n }, (_, i) => put("bus", 200, n === 1 ? 210 : 132 + i * 128, n === 1 ? 300 : 230)));
/** Everybody close together, with Ben holding the big umbrella. */
const under = (rain: boolean) => [
  put("cloud", 330, 52, 120, rain ? "rain" : ""),
  put("ben", 150, 290, 150, "wave"),
  put("umbrella", 197, 142, 320, "wide"),
];

export const street: SceneData = {
  id: "street",
  name: "街上",
  things: [
    { id: "cloud", art: "cloud", cx: 742, base: 92, w: 176, z: 10, decor: true },
    { id: "bus", art: "bus", word: "bus", clue: "It's big, and lots of people ride in it.", cx: 214, base: 448, w: 372, z: 100 },
    { id: "truck", art: "truck", word: "truck", clue: "It's big, and it carries heavy things.", cx: 572, base: 448, w: 252, z: 100 },
    { id: "car", art: "car", word: "car", clue: "It has four wheels, and your family can ride in it.", cx: 640, base: 534, w: 206, z: 120 },
    { id: "scooter", art: "scooter", word: "scooter", clue: "It has two wheels and a motor. Wear a helmet!", cx: 104, base: 612, w: 142, z: 612 },
    { id: "umbrella", art: "umbrella", word: "umbrella", clue: "You open it when it rains.", cx: 228, base: 624, w: 48, z: 624, rot: 12 },
    { id: "mailbox", art: "mailbox", word: "mailbox", clue: "You put your letters in it.", cx: 330, base: 608, w: 90, z: 608 },
    { id: "light", art: "light", word: "light", clue: "Red means stop, and green means go.", cx: 452, base: 602, w: 64, z: 602, s: "green" },
    { id: "map", art: "map", word: "map", clue: "It shows you where to go.", cx: 560, base: 626, w: 112, z: 626 },
    { id: "letter", art: "letter", word: "letter", clue: "You write it, and you send it to a friend.", cx: 692, base: 626, w: 90, z: 626 },
    { id: "ben", art: "ben", cx: 812, base: 606, w: 186, z: 606, hollow: true },
    { id: "sign", art: "sign", word: "sign", clue: "It's red, and it says stop.", cx: 940, base: 604, w: 86, z: 604 },
  ],
  beats: [
    { say: ["Let's go outside.", "This is our street.", "The street is busy today."], again: ["So many cars this morning!", "Stay close to me.", "Listen to all that noise."] },
    { focus: "bus", say: ["Here comes the bus!", "It's a big yellow bus.", "Lots of people ride the bus."], again: ["Run! Don't miss the bus!", "The bus is full today.", "I take the bus to work."] },
    { focus: "truck", say: ["Look at that truck.", "It's a big white truck.", "The truck is full of food."], again: ["That truck is so loud!", "The truck is bigger than the car.", "The truck is bringing bread to the store."] },
    { focus: "car", say: ["And here's a car.", "It's a little red car.", "Vroom! There goes the car."], again: ["Is that your car?", "Everybody, get in the car!", "The car needs a wash."] },
    { focus: "light", first: { light: { s: "green" } }, say: ["See the light? It's green.", "Green means go."], again: ["Wait for the light.", "The light is green. Let's go!"] },
    { focus: "light", first: { light: { s: "red" } }, say: ["Now the light is red.", "Red means stop!"], again: ["The light is red again.", "Don't go. Look at the light!"] },
    { focus: "sign", say: ["That's a stop sign.", "The sign is red, too.", "What does the sign say? It says stop."], again: ["Stop at the sign, and look both ways.", "I can read that sign!", "Every driver knows this sign."] },
    { focus: "scooter", first: { light: { s: "green" } }, say: ["Here's a scooter.", "It's a cool green scooter.", "Put on your helmet before you ride the scooter."], again: ["My friend rides a scooter to work.", "The scooter is faster than my bike.", "Whose scooter is this?"] },
    { focus: "mailbox", say: ["This is the mailbox.", "It's a blue mailbox.", "Is there anything in the mailbox?"], again: ["The mailbox is on the corner.", "Drop it in the mailbox, please.", "I walk to the mailbox every morning."] },
    { focus: "letter", say: ["I have a letter for my grandma.", "There's a heart on the letter.", "Let's mail the letter."], again: ["Who is this letter from?", "I got a letter today!", "Write your name on the letter."] },
    { focus: "map", say: ["Are we lost? Look at the map.", "We're here, on the map.", "The map shows us the way."], again: ["Can you read a map?", "Turn the map around. It's upside down!", "The park is on the map, too."] },
    { focus: "umbrella", first: { cloud: { s: "rain" } }, say: ["Uh-oh, it's raining.", "Quick, where's the umbrella?", "Here it is. A red umbrella!"], again: ["Take an umbrella, just in case.", "My umbrella is broken.", "There's room for two under the umbrella."] },
    { focus: "ben", first: { ben: { s: "wave" }, cloud: { s: "" } }, say: ["Hi, Ben! Where are you going?", "Ben is waiting for the bus."], again: ["Ben is in a hurry today.", "See you later, Ben!"] },
  ],
  doStart: { ben: { s: "stand" } },
  acts: [
    { ask: "Stop the cars! Make the light red.", taps: ["light"], patches: [{ light: { s: "red" } }], yes: "The light is red. Everybody stops." },
    { ask: "Put the letter in the mailbox.", taps: ["letter", "mailbox"], patches: [{}, { letter: { hide: true } }], yes: "Good. The letter is on its way." },
    { ask: "Ben is lost. Give him the map.", taps: ["map", "ben"], patches: [{}, { map: { hide: true }, ben: { s: "hold/map" }, cloud: { s: "rain" } }], yes: "Thank you! Now he knows where to go." },
    { ask: "Oh no, it's raining! Give Ben the umbrella.", taps: ["umbrella", "ben"], patches: [{}, { umbrella: { hide: true }, ben: { s: "umbrella" }, light: { s: "green" } }], yes: "That's better. Now Ben is nice and dry." },
    { ask: "The light is green now. Move the car.", taps: ["car"], patches: [{ car: { cx: 890, base: 534, w: 206, z: 120 } }], yes: "There it goes! Bye-bye, car." },
    { ask: "Here's the bus. Put Ben on the bus.", taps: ["ben", "bus"], patches: [{}, { ben: { hide: true }, bus: { s: "ben", cx: 250, base: 448, w: 372, z: 100 }, cloud: { s: "" } }], yes: "Have a nice trip, Ben!" },
  ],
  sayStart: { ben: { s: "stand" } },
  says: [
    { id: "t1", prompt: "Hi there! Are you lost?", line: "Yes. Where's the bus stop?", reply: "It's right over there, by the sign.", focus: "map" },
    { id: "t2", prompt: "The store is on Green Street.", line: "How do I get there?", reply: "Go straight, and turn left at the light.", focus: "light" },
    { id: "t3", prompt: "You can walk to the park.", line: "Is it far from here?", reply: "Not really. It's about five minutes.", focus: "ben", before: { ben: { s: "point" } }, after: { ben: { s: "stand" } } },
    { id: "t4", prompt: "The light is green!", line: "Let's cross the street.", reply: "Okay. Look both ways first.", focus: "sign" },
    { id: "t5", prompt: "Hey, there's a car!", line: "Watch out!", reply: "Whew! That was close.", focus: "car", before: { ben: { s: "wow" }, car: { cx: 640, base: 534, w: 206, z: 120 } }, after: { car: { cx: 880, base: 534, w: 206, z: 120 }, ben: { s: "stand" } } },
    { id: "t6", prompt: "Oh no! It's raining!", line: "We can share my umbrella.", reply: "Thank you! You're so nice.", focus: "umbrella", before: { cloud: { s: "rain" }, umbrella: { hide: false }, ben: { s: "sad" } }, after: { umbrella: { hide: true }, ben: { s: "umbrella" } } },
    { id: "t7", prompt: "Here comes the bus.", line: "Does this bus go to the park?", reply: "Yes, it does. Get on!", focus: "bus" },
    { id: "t8", prompt: "We're going to be late!", line: "Don't worry. We're almost there.", reply: "Oh, good. I can see it now.", focus: "ben", before: { cloud: { s: "" }, umbrella: { hide: false }, ben: { s: "wow" } }, after: { ben: { s: "wave" } } },
  ],
  patterns: [
    {
      id: "soon",
      name: "快要發生的事",
      sets: [
        [
          { pic: plain("烏雲", "sky", put("cloud", 200, 160, 260, "dark")), text: "It's going to rain." },
          { pic: plain("下雨了", "sky", put("cloud", 200, 160, 260, "rain")), text: "It's raining." },
        ],
        [
          { pic: plain("班站在箱子前", "sand", put("ben", 110, 288, 178), put("box", 268, 286, 130)), text: "Ben is going to jump." },
          { pic: plain("班跳過箱子", "sand", put("box", 226, 288, 104), put("ben", 214, 226, 146, "jump")), text: "He's jumping." },
        ],
        [
          { pic: plain("米亞拿著蘋果", "mint", put("mia", 200, 288, 190, "hold/apple")), text: "Mia is going to eat the apple." },
          { pic: plain("米亞吃蘋果", "mint", put("mia", 200, 288, 190, "eat/apple")), text: "She's eating it." },
        ],
      ],
      tests: [
        { pic: plain("班站著，準備要動", "rose", put("ben", 200, 288, 196)), lead: "Ben knows how to rick. He isn't ricking yet. But wait!", options: ["He's going to rick.", "He going to rick."] },
        { pic: plain("蛋在桌邊", "sand", put("table", 170, 290, 320), put("egg", 318, 178, 50, "", { rot: 40 })), lead: "Oh no! Look at the egg!", options: ["It's going to fall.", "It's going fall."] },
        { pic: plain("公車開到停車標誌前", "sky", put("bus", 150, 262, 270), put("sign", 350, 270, 80)), lead: "Here comes the bus.", options: ["It's going to stop.", "It's going to stops."] },
        { pic: plain("米亞抱著背包站在門邊", "mint", put("door", 312, 288, 116, "open"), put("mia", 140, 288, 186, "hold/backpack")), lead: "Mia has her backpack.", options: ["She's going to leave.", "She's going leave."] },
      ],
      rule: "還沒發生、但看得出快要發生的事，用 am、is、are 加 going to，後面接動作本身：It's going to rain. 說得快的時候，going to 聽起來像 gonna。",
    },
    {
      id: "asking",
      name: "怎麼問問題",
      sets: [
        [
          { pic: plain("米亞在看書", "sand", put("mia", 200, 288, 190, "read")), text: "Mia is reading." },
          { pic: plain("問米亞在看什麼", "sand", put("mia", 160, 288, 190, "read"), ask), text: "What is Mia reading?" },
        ],
        [
          { pic: plain("公車", "sky", put("bus", 200, 250, 320)), text: "The bus is late." },
          { pic: plain("問公車有沒有晚到", "sky", put("bus", 176, 266, 300), ask), text: "Is the bus late?" },
        ],
        [
          { pic: plain("鴨子在游泳", "mint", put("duck", 200, 240, 220, "swim")), text: "The duck can swim." },
          { pic: plain("問鴨子會不會游泳", "mint", put("duck", 160, 250, 200, "swim"), ask), text: "Can the duck swim?" },
        ],
      ],
      tests: [
        { pic: plain("小狗跑走了", "sky", put("dog", 160, 262, 230, "run"), ask), lead: "Look at the dog! Ask about it.", options: ["Where is the dog going?", "Where the dog is going?"] },
        { pic: plain("班在做奇怪的動作", "rose", put("ben", 160, 288, 190, "zib"), ask), lead: "What a funny man! Ask about him.", options: ["What is Ben doing?", "What Ben is doing?"] },
        { pic: plain("一隻小貓", "sand", put("cat", 160, 256, 170), ask), lead: "Such a cute cat! Ask about it.", options: ["How old is the cat?", "How old the cat is?"] },
        { pic: plain("一輛公車", "mint", put("bus", 176, 266, 300), ask), lead: "You want to go to the park. Ask the driver.", options: ["Does this bus go to the park?", "This bus does go to the park?"] },
      ],
      rule: "問問題時，is、are、can 會跑到人或東西的前面：Mia is reading. 變成 Is Mia reading? 其他動作請 do、does 來幫忙：Does this bus go to the park? 有 what、where、how 的時候，放在最前面：What is Mia reading?",
    },
  ],
  talk: {
    who: "ben",
    crop: [190, 130, 640],
    extras: [put("sign", 344, 290, 58)],
    first: "a",
    turns: {
      a: {
        text: "Excuse me. Can you help me?",
        pose: "wave",
        replies: [
          { text: "Sure. What do you need?", next: "b1" },
          { text: "Sorry, I'm in a hurry.", next: "b2" },
          { text: "I'm fine, thank you.", react: "That's good! But I need some help." },
        ],
      },
      b1: {
        text: "I'm looking for the park. Do you know where it is?",
        pose: "hold/map",
        replies: [
          { text: "Go straight, and turn left at the light.", next: "c1" },
          { text: "Sorry, I'm not from around here.", next: "c2" },
          { text: "Yes, I like parks.", react: "Me too! But where is it?" },
        ],
      },
      b2: {
        text: "It's just a quick question. Where's the park?",
        pose: "hold/map",
        replies: [
          { text: "Go straight, and turn left at the light.", next: "c1" },
          { text: "Sorry, I'm not from around here.", next: "c2" },
          { text: "Yes, I like parks.", react: "Me too! But where is it?" },
        ],
      },
      c1: {
        text: "Straight, then left at the light. Got it. Is it far?",
        pose: "point",
        replies: [
          { text: "No, it's about five minutes.", next: "d1" },
          { text: "It's pretty far. You should take the bus.", next: "d2" },
          { text: "It's five dollars.", react: "Five dollars? No, I mean, how far is it?" },
        ],
      },
      c2: {
        text: "Oh, me neither! Let's look at the map together.",
        pose: "hold/map",
        replies: [
          { text: "Look, the park is right here.", next: "d1" },
          { text: "I think we're here, by the river.", next: "d3" },
          { text: "It looks delicious.", react: "Delicious? Ha! Please don't eat my map." },
        ],
      },
      d1: {
        text: "Great, I can walk there. Thank you so much!",
        pose: "wave",
        replies: [
          { text: "No problem. Have fun!", next: "f1" },
          { text: "You're welcome.", next: "f1" },
          { text: "Yes, you are.", react: "Yes, I am what? Ha! I just said thank you." },
        ],
      },
      d2: {
        text: "Good idea. Which bus goes there?",
        pose: "stand",
        replies: [
          { text: "The yellow one. Look, it's coming!", next: "f2" },
          { text: "I'm not sure. Ask the driver.", next: "f3" },
          { text: "Yes, it does.", react: "Yes? But which one? The yellow bus or the red bus?" },
        ],
      },
      d3: {
        text: "You're right! So the park is over there. Thank you!",
        pose: "point",
        replies: [
          { text: "No problem. Have fun!", next: "f1" },
          { text: "You're welcome.", next: "f1" },
        ],
      },
      f1: { text: "You, too! Bye!", pose: "wave", replies: [] },
      f2: { text: "Oh, I have to run! Thanks! Bye!", pose: "run", replies: [] },
      f3: { text: "Okay, I will. Thanks for your help!", pose: "wave", replies: [] },
    },
  },
  story: {
    title: "Under Ben's Umbrella",
    pages: [
      { pic: road("下雨了，班打開大紅傘", ...under(true)), text: "It was raining. Ben opened his big red umbrella." },
      { pic: road("米亞走到傘下", ...under(true), put("mia", 262, 290, 146)), text: "\"Can I come in?\" asked Mia. \"Sure,\" said Ben. \"There's room for you.\"" },
      { pic: road("小狗也來了", ...under(true), put("mia", 258, 290, 146), put("dog", 336, 294, 96, "sit")), text: "Then came the dog. \"There's room for you, too,\" said Ben." },
      { pic: road("貓和鴨子也來了", ...under(true), put("mia", 258, 290, 146), put("dog", 336, 294, 96, "sit"), put("cat", 74, 294, 76), put("duck", 200, 297, 66)), text: "Then came the cat. And then came the duck! \"But you like the rain,\" said Ben. \"Quack,\" said the duck." },
      { pic: road("雨停了，太陽出來", ...under(false), put("mia", 258, 290, 146), put("dog", 336, 294, 96, "sit"), put("cat", 74, 294, 76), put("duck", 200, 297, 66), { d: "M30 34 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0", fill: "#FFD766" }), text: "Then the rain stopped. The sun came out." },
      { pic: road("大家還是待在傘下", ...under(false), put("mia", 258, 290, 146, "wave"), put("dog", 336, 294, 96, "sleep"), put("cat", 74, 294, 88, "sleep"), put("duck", 200, 297, 66), { d: "M30 34 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0", fill: "#FFD766" }), text: "But nobody moved. It was nice and warm under Ben's umbrella." },
    ],
    questions: [
      { text: "Who came in first?", pics: [plain("米亞", "sand", put("mia", 200, 290, 190)), plain("小狗", "sand", put("dog", 200, 246, 210, "sit")), plain("鴨子", "sand", put("duck", 200, 236, 190))], yes: "Yes, Mia came in first." },
      { text: "Who likes the rain?", pics: [plain("鴨子", "sky", put("duck", 200, 236, 190)), plain("貓", "sky", put("cat", 200, 246, 180)), plain("班", "sky", put("ben", 200, 290, 190))], yes: "Right! Ducks love the rain." },
    ],
  },
  families: [
    { word: "bus", part: "us", words: ["bus", "us", "plus"] },
    { word: "car", part: "ar", words: ["car", "far", "star"] },
    { word: "light", part: "ight", words: ["light", "right", "night"] },
    { word: "map", part: "ap", words: ["map", "nap", "clap"] },
    { word: "mailbox", part: "ail", words: ["mail", "tail", "snail"] },
  ],
  spell: {
    bus: ["but", "bush"],
    truck: ["trick", "track"],
    car: ["cart", "care"],
    scooter: ["school", "shooter"],
    umbrella: ["number", "under"],
    mailbox: ["mailman", "inbox"],
    light: ["right", "night"],
    map: ["mop", "nap"],
    letter: ["later", "better"],
    sign: ["sing", "sigh"],
  },
  checks: [
    { text: "The light is red.", pics: [plain("紅燈", "sand", put("light", 200, 290, 62, "red")), plain("綠燈", "sand", put("light", 200, 290, 62, "green")), plain("黃燈", "sand", put("light", 200, 290, 62, "yellow"))], yes: "Yes. It's red. Stop!" },
    { text: "Ben has a map.", pics: [plain("班拿著地圖", "sky", put("ben", 200, 290, 190, "hold/map")), plain("米亞拿著地圖", "sky", put("mia", 200, 290, 190, "hold/map")), plain("班拿著信", "sky", put("ben", 200, 290, 190, "hold/letter"))], yes: "Yes. Ben has a map." },
    { text: "There are two buses.", pics: [buses(2), buses(1), plain("兩輛車", "mint", put("car", 200, 134, 170), put("car", 200, 260, 170))], yes: "Yes. Two yellow buses." },
    { text: "It's going to rain.", pics: [plain("烏雲", "sky", put("cloud", 200, 170, 260, "dark")), plain("晴天的窗外", "sky", put("window", 200, 250, 220, "day")), plain("晚上的窗外", "sky", put("window", 200, 250, 220, "night"))], yes: "Yes. Look at that dark cloud." },
  ],
};
