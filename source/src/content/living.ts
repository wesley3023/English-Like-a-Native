import { living as room, plain, put } from "@/content/pic";
import type { SceneData } from "@/content/types";

const maxInBox = plain("狗在箱子裡睡覺", "rose", put("dog", 206, 156, 184, "sleep"), put("box", 200, 262, 220, "open"));
const bothRun = plain("米亞和班在跑步", "mint", put("mia", 116, 284, 180, "run"), put("ben", 282, 284, 180, "run"));
const zib = plain("班單腳站著轉手臂", "sand", put("ben", 200, 288, 200, "zib"));

export const living: SceneData = {
  id: "living",
  name: "客廳",
  things: [
    { id: "door", art: "door", word: "door", clue: "You open it to go in or out.", cx: 126, base: 462, w: 172, z: 60 },
    { id: "window", art: "window", word: "window", clue: "You look outside through it.", cx: 366, base: 258, w: 190, z: 50, s: "night" },
    { id: "clock", art: "clock", word: "clock", clue: "It tells you the time.", cx: 556, base: 182, w: 100, z: 50, s: "8:00" },
    { id: "lamp", art: "lamp", word: "lamp", clue: "It gives you light.", cx: 806, base: 484, w: 124, z: 90, s: "off", hollow: true },
    { id: "sofa", art: "sofa", word: "sofa", clue: "It's big and soft, and you sit on it.", cx: 506, base: 484, w: 410, z: 100, hollow: true },
    { id: "phone", art: "phone", word: "phone", clue: "You use it to call people.", cx: 624, base: 424, w: 58, z: 120 },
    { id: "ball", art: "ball", word: "ball", clue: "It's round. You throw it and catch it.", cx: 256, base: 604, w: 96, z: 604 },
    { id: "dog", art: "dog", word: "dog", clue: "It says woof, and it loves to run.", cx: 446, base: 622, w: 190, z: 622, s: "stand" },
    { id: "book", art: "book", word: "book", clue: "It has lots of pages, and you read it.", cx: 656, base: 600, w: 124, z: 600 },
    { id: "box", art: "box", word: "box", clue: "You put things inside it.", cx: 862, base: 624, w: 192, z: 624 },
  ],
  beats: [
    { say: ["Hello! Come on in.", "This is the living room.", "Let's look around."], again: ["Come on in. Make yourself at home.", "Don't mind the mess.", "Have a look around."] },
    { focus: "door", say: ["Here's the door.", "Knock, knock! Who's there?", "Open the door. Come in!"], again: ["Somebody's at the door.", "Is the door locked?", "Can you get the door, please?"], then: { door: { s: "open-night" } } },
    { focus: "window", first: { door: { s: "" } }, say: ["This is the window.", "Look out the window. It's dark.", "I can see the moon!"], again: ["Is the window closed?", "I love looking out the window at night.", "Look, there's the moon in the window."] },
    { focus: "lamp", say: ["It's dark in here, too.", "Where's the lamp? Ah, here it is.", "Let's turn on the lamp."], again: ["It's too dark to read.", "Is the lamp plugged in?", "Here, I'll turn the lamp on."], then: { lamp: { s: "on" } } },
    { focus: "sofa", say: ["Ahh, the sofa.", "It's a big, soft sofa.", "I love this sofa."], again: ["Come sit on the sofa with me.", "The dog isn't allowed on the sofa.", "I fell asleep on the sofa last night."] },
    { focus: "phone", first: { phone: { s: "ring" } }, say: ["Ring, ring! It's the phone.", "Who's calling?", "Quick, get the phone!"], again: ["My phone is ringing again.", "Can you answer the phone?", "Put your phone away. It's family time."], then: { phone: { s: "" } } },
    { focus: "clock", say: ["What time is it? Look at the clock.", "The clock says eight.", "Tick, tock, tick, tock."], again: ["Is that clock right?", "It's eight o'clock already!", "That clock is a little fast."] },
    { focus: "book", say: ["Here's a book.", "It's a red book.", "I read this book every night."], again: ["Have you read this book?", "Read me the book, please!", "This book made me cry."] },
    { focus: "ball", say: ["Look, a ball.", "It's a red ball.", "Whose ball is this?"], again: ["Go get the ball!", "Roll the ball to me.", "The ball always goes under the sofa."] },
    { focus: "dog", say: ["It's the dog's ball!", "This is our dog, Max.", "Good dog, Max!"], again: ["The dog is wagging his tail.", "The dog wants to go out.", "Sit, Max. Good dog!"], then: { dog: { s: "sit" } } },
    { focus: "box", say: ["And what's this? A box.", "It's a big brown box.", "What's in the box? Let's see."], again: ["Who left this box here?", "Is there anything in the box?", "Open the box. I can't wait!"], then: { box: { s: "open" } } },
    { say: ["That's our living room.", "Sit down. Stay a while!"], again: ["It's so nice to be home.", "Let's just relax tonight."] },
  ],
  doStart: { lamp: { s: "off" } },
  acts: [
    { ask: "It's dark. Turn on the lamp.", taps: ["lamp"], patches: [{ lamp: { s: "on" } }], yes: "That's better. Now we can see." },
    { ask: "Put the book on the sofa.", taps: ["book", "sofa"], patches: [{}, { book: { cx: 440, base: 426, w: 108, z: 121 } }], yes: "Good. The book is on the sofa." },
    { ask: "Give the ball to the dog.", taps: ["ball", "dog"], patches: [{}, { ball: { cx: 566, base: 622, w: 84, z: 623 }, dog: { s: "sit" } }], yes: "Good boy, Max! He loves that ball." },
    { ask: "Open the box.", taps: ["box"], patches: [{ box: { s: "open" } }], yes: "What's inside? Nothing! It's empty." },
    { ask: "Put the phone in the box.", taps: ["phone", "box"], patches: [{}, { phone: { cx: 862, base: 540, w: 64, z: 623 } }], yes: "Okay. No phones tonight!" },
    { ask: "Turn off the lamp and open the door.", taps: ["lamp", "door"], patches: [{ lamp: { s: "off" } }, { door: { s: "open-night" } }], yes: "Good night, everybody. See you tomorrow!" },
  ],
  sayStart: { lamp: { s: "off" } },
  says: [
    { id: "l1", prompt: "Who's there?", line: "It's me! I'm home!", reply: "Hi! How was your day?", focus: "door", after: { door: { s: "open-night" } } },
    { id: "l2", prompt: "Why is it so dark in here?", line: "Let me turn on the light.", reply: "Thanks. That's much better.", focus: "lamp", before: { door: { s: "" }, lamp: { s: "off" } }, after: { lamp: { s: "on" } } },
    { id: "l3", prompt: "Look! A box came for you.", line: "What's in it?", reply: "I don't know. Open it and see!", focus: "box", before: { box: { s: "" } }, after: { box: { s: "open" } } },
    { id: "l4", prompt: "Did you find the ball?", line: "I found it! It's over here.", reply: "Great! Max was looking for it.", focus: "ball" },
    { id: "l5", prompt: "Max is waiting for you.", line: "Come here, Max!", reply: "Good boy!", focus: "dog", before: { dog: { s: "stand" } }, after: { dog: { s: "run" } } },
    { id: "l6", prompt: "The phone is ringing!", line: "I'll get it!", reply: "Thanks. Who is it?", focus: "phone", before: { phone: { s: "ring" }, dog: { s: "sit" } }, after: { phone: { s: "" } } },
    { id: "l7", prompt: "What are you reading?", line: "Take a look. It's really good.", reply: "Can I read it after you?", focus: "book", after: { book: { s: "open" } } },
    { id: "l8", prompt: "It's already eleven o'clock.", line: "Time for bed. Good night!", reply: "Good night. Sleep well!", focus: "clock", before: { clock: { s: "11:00" }, book: { s: "" } }, after: { lamp: { s: "off" }, dog: { s: "sleep" } } },
  ],
  patterns: [
    {
      id: "now",
      name: "正在做什麼",
      sets: [
        [
          { pic: plain("狗在跑", "mint", put("dog", 200, 250, 270, "run")), text: "Max is running." },
          { pic: plain("狗在睡覺", "mint", put("dog", 200, 236, 280, "sleep")), text: "Max is sleeping." },
        ],
        [
          { pic: plain("米亞在看書", "sand", put("mia", 200, 288, 196, "read")), text: "Mia is reading." },
          { pic: plain("米亞在吃東西", "sand", put("mia", 200, 288, 196, "eat/apple")), text: "Mia is eating." },
        ],
        [
          { pic: plain("班在跳", "sky", put("ben", 200, 288, 196, "jump")), text: "Ben is jumping." },
          { pic: plain("班在揮手", "sky", put("ben", 200, 288, 196, "wave")), text: "Ben is waving." },
        ],
      ],
      tests: [
        { pic: plain("狗跳起來", "sky", put("dog", 200, 252, 270, "jump")), lead: "Look at Max! What's he doing?", options: ["He's jumping.", "He jump."] },
        { pic: plain("米亞在睡覺", "rose", put("mia", 200, 226, 350, "sleep")), lead: "Shh! What's Mia doing?", options: ["She's sleeping.", "She sleep."] },
        { pic: zib, lead: "Ben knows how to zib. Look! What's he doing?", options: ["He's zibbing.", "He's zib."] },
        { pic: bothRun, lead: "What are they doing?", options: ["They're running.", "They running."] },
      ],
      rule: "正在發生的事，用 am、is、are 加上動作 -ing：I'm eating、she's reading、they're running。",
    },
    {
      id: "who",
      name: "他、她、他們",
      sets: [
        [
          { pic: plain("班肚子餓", "sand", put("ben", 200, 288, 196, "hungry")), text: "He is hungry." },
          { pic: plain("米亞肚子餓", "sand", put("mia", 200, 288, 196, "hungry")), text: "She is hungry, too." },
          { pic: plain("兩個人都肚子餓", "sand", put("ben", 122, 288, 186, "hungry"), put("mia", 280, 288, 186, "hungry")), text: "They are so hungry!" },
        ],
        [
          { pic: plain("班拿著帽子", "sky", put("ben", 200, 288, 196, "hold/hat")), text: "This is his hat." },
          { pic: plain("米亞拿著書", "sky", put("mia", 200, 288, 196, "read")), text: "This is her book." },
          { pic: plain("米亞、班和狗", "sky", put("ben", 88, 280, 160), put("mia", 200, 280, 160), put("dog", 318, 286, 130, "sit")), text: "This is their dog." },
        ],
      ],
      tests: [
        { pic: plain("米亞拿著蘋果", "mint", put("mia", 200, 288, 196, "hold/apple")), lead: "Look at Mia.", options: ["She has an apple.", "He has an apple."] },
        { pic: plain("班拿著杯子", "sand", put("ben", 200, 288, 196, "hold/cup")), lead: "Whose cup is this?", options: ["It's his cup.", "It's her cup."] },
        { pic: plain("米亞和班在揮手", "sky", put("mia", 122, 288, 186, "wave"), put("ben", 280, 288, 186, "wave")), lead: "Mia and Ben are here.", options: ["They look happy.", "She looks happy."] },
        { pic: plain("米亞和狗", "rose", put("mia", 126, 286, 180), put("dog", 278, 288, 170, "sit")), lead: "Mia has a dog.", options: ["That's her dog.", "That's his dog."] },
      ],
      rule: "中文的「他、她」聽起來一樣，英文一開口就分開：男生 he、his，女生 she、her，兩個以上 they、their。",
    },
  ],
  talk: {
    who: "mia",
    crop: [330, 60, 560],
    extras: [put("box", 330, 292, 116)],
    first: "a",
    turns: {
      a: {
        text: "Hey, have you seen Max?",
        pose: "wow",
        replies: [
          { text: "No, I haven't. Is he outside?", next: "b1" },
          { text: "I think he's behind the sofa.", next: "b2" },
          { text: "Yes, I can.", react: "You can? Can what? I'm looking for Max!" },
        ],
      },
      b1: {
        text: "No, the door is closed. Where could he be?",
        pose: "sad",
        replies: [
          { text: "Let's look for him.", next: "c" },
          { text: "Maybe he's hungry. Call him!", next: "c" },
          { text: "It's Tuesday.", react: "Tuesday? No, I said, where could he be?" },
        ],
      },
      b2: {
        text: "Let me see. No, he's not there. Where could he be?",
        pose: "sad",
        replies: [
          { text: "Let's look for him.", next: "c" },
          { text: "Maybe he's hungry. Call him!", next: "c" },
          { text: "It's Tuesday.", react: "Tuesday? No, I said, where could he be?" },
        ],
      },
      c: {
        text: "Shh! Did you hear that? Something's in the box!",
        pose: "point",
        replies: [
          { text: "Let's open it!", next: "d" },
          { text: "I'm scared. You open it.", next: "d" },
          { text: "Here you are.", react: "What? No, listen! There's something in the box." },
        ],
      },
      d: {
        text: "It's Max! Silly dog! What are you doing in there?",
        pose: "wave",
        replies: [
          { text: "He looks so happy!", next: "e" },
          { text: "I think he likes the box.", next: "e" },
          { text: "He's a box.", react: "Ha! No, he's a dog. He's in the box." },
        ],
      },
      e: {
        text: "Should we let him sleep?",
        pose: "stand",
        replies: [
          { text: "Yeah, let him sleep.", next: "f1" },
          { text: "No, it's time for dinner.", next: "f2" },
        ],
      },
      f1: { text: "Okay. Good night, Max.", pose: "wave", replies: [] },
      f2: { text: "You're right. Dinner, Max! Ha, look, now he's up!", pose: "wave", replies: [] },
    },
  },
  story: {
    title: "The Best Box",
    pages: [
      { pic: room("班抱著一個大箱子站在門口", put("door", 92, 222, 102, "open"), put("ben", 246, 288, 186, "carry/box")), text: "One day, a big box came to the door." },
      { pic: room("班打開箱子，裡面有一盞燈", put("ben", 106, 284, 180, "wow"), put("lamp", 274, 232, 74, "off"), put("box", 270, 286, 168, "open")), text: "Ben opened the box. Inside, there was a new lamp." },
      { pic: room("班和米亞看著亮起來的燈", put("lamp", 200, 262, 88, "on"), put("ben", 84, 288, 176, "wave"), put("mia", 318, 288, 176, "wow")), text: "\"I love this lamp!\" said Ben. \"I love this lamp!\" said Mia." },
      { pic: room("狗看著箱子", put("lamp", 62, 250, 76, "on"), put("dog", 178, 288, 176, "stand"), put("box", 328, 288, 118)), text: "But Max didn't look at the lamp. Max looked at the box." },
      { pic: room("狗跳進箱子", put("dog", 178, 188, 190, "jump"), put("box", 290, 288, 180, "open")), text: "He sniffed it. He walked around it. And then he jumped in!" },
      { pic: room("晚上，狗在箱子裡睡覺", put("window", 92, 136, 122, "night"), put("dog", 222, 190, 178, "sleep"), put("box", 216, 290, 212, "open")), text: "That night, Ben slept in his bed. Mia slept in her bed. And Max? Max slept in the box." },
    ],
    questions: [
      { text: "What was in the box?", pics: [plain("一盞燈", "sand", put("lamp", 200, 276, 94, "off")), plain("一顆球", "sand", put("ball", 200, 224, 140)), plain("一本書", "sand", put("book", 200, 224, 180))], yes: "Yes! It was a new lamp." },
      { text: "Where did Max sleep?", pics: [maxInBox, plain("狗在沙發上睡覺", "rose", put("sofa", 200, 268, 350), put("dog", 200, 204, 180, "sleep")), plain("狗在桌子下睡覺", "rose", put("dog", 200, 284, 170, "sleep"), put("table", 200, 288, 340))], yes: "Right. Max slept in the box." },
    ],
  },
  families: [
    { word: "dog", part: "og", words: ["dog", "log", "frog"] },
    { word: "box", part: "ox", words: ["box", "fox", "ox"] },
    { word: "ball", part: "all", words: ["ball", "tall", "wall"] },
    { word: "book", part: "ook", words: ["book", "look", "cook"] },
    { word: "clock", part: "ock", words: ["clock", "sock", "rock"] },
  ],
  spell: {
    door: ["floor", "deer"],
    window: ["winter", "widow"],
    clock: ["lock", "click"],
    lamp: ["lump", "camp"],
    sofa: ["soda", "safe"],
    phone: ["bone", "phones"],
    ball: ["bell", "tall"],
    dog: ["dig", "log"],
    book: ["look", "back"],
    box: ["fox", "bus"],
  },
  checks: [
    { text: "The lamp is on.", pics: [plain("亮著的燈", "sand", put("lamp", 200, 282, 92, "on")), plain("關著的燈", "sand", put("lamp", 200, 282, 92, "off")), plain("時鐘", "sand", put("clock", 200, 226, 150, "8:00"))], yes: "Yes. The lamp is on." },
    { text: "Max is sleeping in the box.", pics: [maxInBox, plain("狗在沙發上睡覺", "rose", put("sofa", 200, 268, 350), put("dog", 200, 204, 180, "sleep")), plain("狗在箱子旁邊跑", "rose", put("dog", 130, 262, 200, "run"), put("box", 318, 262, 120, "open"))], yes: "Yes. He's sleeping in the box." },
    { text: "She has a book.", pics: [plain("米亞拿著書", "sky", put("mia", 200, 290, 190, "read")), plain("班拿著書", "sky", put("ben", 200, 290, 190, "read")), plain("米亞拿著球", "sky", put("mia", 200, 290, 190, "hold/ball"))], yes: "Yes. She has a book." },
    { text: "The door is open.", pics: [plain("開著的門", "mint", put("door", 200, 286, 124, "open")), plain("關著的門", "mint", put("door", 200, 286, 124)), plain("窗戶", "mint", put("window", 200, 244, 210, "day"))], yes: "Yes. The door is open. Come in!" },
  ],
};
