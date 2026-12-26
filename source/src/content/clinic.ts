import { clinic as office, plain, put } from "@/content/pic";
import type { SceneData } from "@/content/types";

const teeth = (n: number) =>
  plain(`${n} 顆牙齒`, "sky", ...Array.from({ length: n }, (_, i) => put("tooth", 200 + (i - (n - 1) / 2) * 92, 214, n === 1 ? 110 : 82)));
const mice = (n: number) =>
  plain(`${n} 隻老鼠`, "mint", ...Array.from({ length: n }, (_, i) => put("mouse", n === 1 ? 200 : 116 + (i % 2) * 168, n <= 2 ? 226 : 150 + Math.floor(i / 2) * 116, n === 1 ? 190 : 140)));
const feet = (n: number) =>
  plain(`${n} 隻腳`, "sand", ...Array.from({ length: n }, (_, i) => put("foot", 200 + (i - (n - 1) / 2) * 150, 226, 140)));

export const clinic: SceneData = {
  id: "clinic",
  name: "診所",
  things: [
    { id: "medicine", art: "medicine", word: "medicine", clue: "You take it when you're sick.", cx: 92, base: 396, w: 72, z: 40 },
    { id: "bandage", art: "bandage", word: "bandage", clue: "You put it on a cut.", cx: 206, base: 396, w: 118, z: 40 },
    { id: "doctor", art: "lee", word: "doctor", clue: "This person helps you when you're sick.", cx: 872, base: 632, w: 330, z: 200, hollow: true },
    { id: "exam-bed", art: "exambed", cx: 524, base: 612, w: 470, z: 90, decor: true },
    { id: "body", art: "body", cx: 524, base: 434, w: 226, z: 110, decor: true },
    { id: "arm-2", art: "arm", as: "arm", cx: 640, base: 432, w: 68, z: 120, flip: true },
    { id: "hand-2", art: "hand", as: "hand", cx: 650, base: 492, w: 66, z: 122, flip: true },
    { id: "leg-2", art: "leg", as: "leg", cx: 580, base: 592, w: 84, z: 130, flip: true },
    { id: "foot-2", art: "foot", as: "foot", cx: 586, base: 634, w: 90, z: 132, flip: true },
    { id: "ear", art: "ear", word: "ear", whose: "Ben's", clue: "You have two of them, and you hear with them.", cx: 428, base: 176, w: 40, z: 140, on: "head" },
    { id: "ear-2", art: "ear", as: "ear", cx: 620, base: 176, w: 40, z: 140, flip: true },
    { id: "head", art: "head", word: "head", whose: "Ben's", clue: "Your hair is on it, and you put a hat on it.", cx: 524, base: 232, w: 200, z: 150, card: "whole", hollow: true },
    { id: "nose", art: "nose", word: "nose", whose: "Ben's", clue: "It's on your face, and you smell with it.", cx: 524, base: 148, w: 48, z: 160, tight: true, on: "head" },
    { id: "arm", art: "arm", word: "arm", whose: "Ben's", clue: "It's long, and your hand is at the end of it.", cx: 408, base: 432, w: 68, z: 120, card: "whole" },
    { id: "hand", art: "hand", word: "hand", whose: "Ben's", clue: "It has five fingers.", cx: 398, base: 492, w: 66, z: 122 },
    { id: "leg", art: "leg", word: "leg", whose: "Ben's", clue: "It's long, and your foot is at the end of it.", cx: 468, base: 592, w: 84, z: 130, card: "whole" },
    { id: "foot", art: "foot", word: "foot", whose: "Ben's", clue: "You put a sock and a shoe on it.", cx: 462, base: 634, w: 90, z: 132 },
  ],
  beats: [
    { first: { head: { s: "sneeze" } }, say: ["Achoo! Ben doesn't feel well.", "Let's go to the doctor.", "This is the doctor's office."], again: ["Come on in, Ben. Have a seat.", "Don't worry.", "This won't take long."] },
    { focus: "doctor", first: { head: { s: "" }, doctor: { s: "wave" } }, say: ["Hello, Doctor Lee!", "Doctor Lee is a very nice doctor.", "The doctor will help Ben."], again: ["The doctor is wearing a white coat.", "The doctor has a lot of patients today.", "Don't be scared of the doctor."], then: { doctor: { s: "stand" } } },
    { focus: "head", say: ["Let's look at your head.", "Does your head hurt?", "Nod your head. Good."], again: ["Ouch! I bumped my head.", "Turn your head this way.", "I can stand on my head!"] },
    { focus: "ear", say: ["Now your ears. One ear, two ears.", "Does your ear hurt?", "The doctor looks in your ear."], again: ["There's water in my ear.", "He whispered in my ear.", "Cover your ears. It's loud!"] },
    { focus: "nose", say: ["And here's your nose.", "Your nose is a little red.", "Blow your nose. Honk!"], again: ["My nose is running. I need a tissue.", "Breathe in through your nose.", "I'll touch your nose. Beep!"] },
    { focus: "arm", say: ["Next, your arm.", "Hold out your arm.", "Oh, there's a little cut on your arm."], again: ["Lift your arm up high.", "Roll up your sleeve and show me your arm.", "I fell and hurt my arm."] },
    { focus: "bandage", say: ["You need a bandage.", "Here's a small bandage.", "Put the bandage on the cut."], again: ["Don't pull off the bandage yet.", "I want a bandage with stars on it.", "A bandage makes everything better."] },
    { focus: "hand", say: ["Show me your hand.", "One hand has five fingers.", "Wave your hand. Hi!"], again: ["Raise your hand if you're sick.", "Hold my hand. Squeeze!", "Your hand is so cold."] },
    { focus: "leg", say: ["This is your leg.", "Kick your leg. Good!", "That's a strong leg."], again: ["My leg fell asleep.", "Can you stand on one leg?", "I broke my leg last year."] },
    { focus: "foot", say: ["Last one, your foot.", "Wiggle your toes and move your foot.", "That's a big foot!"], again: ["Ouch! You're standing on my foot.", "I hurt my foot playing soccer.", "Tap your foot to the music."] },
    { focus: "medicine", say: ["Here's your medicine.", "Take the medicine twice a day.", "This medicine tastes terrible!"], again: ["Did you take your medicine?", "Take your medicine with some water.", "The medicine is working. I feel better."] },
    { first: { doctor: { s: "wave" } }, say: ["Get some rest, Ben.", "You'll feel better soon!"], again: ["All done! That wasn't so bad.", "Thank you, doctor. Bye!"] },
  ],
  doStart: { doctor: { s: "stand" }, head: { s: "" } },
  acts: [
    { ask: "Put the bandage on Ben's arm.", taps: ["bandage", "arm"], patches: [{}, { bandage: { hide: true }, arm: { s: "bandage" } }], yes: "There. That's better already." },
    { ask: "Tap on Ben's leg.", taps: ["leg"], patches: [{ leg: { cx: 442, base: 576, rot: 30 }, foot: { cx: 396, base: 610, rot: 30 } }], yes: "Whoa! That's a strong leg!" },
    { ask: "Tickle Ben's nose.", taps: ["nose"], patches: [{ head: { s: "sneeze" }, leg: { cx: 468, base: 592, rot: 0 }, foot: { cx: 462, base: 634, rot: 0 } }], yes: "Achoo! Bless you, Ben!" },
    { ask: "Give the medicine to the doctor.", taps: ["medicine", "doctor"], patches: [{}, { medicine: { hide: true }, doctor: { s: "hold/medicine" }, head: { s: "" } }], yes: "Thank you. Take this before bed, Ben." },
    { ask: "Tickle Ben's foot.", taps: ["foot"], patches: [{ head: { s: "laugh" }, foot: { cx: 452, base: 628, rot: 16 } }], yes: "Ha ha! Stop it! That tickles!" },
    { ask: "It's time to go. Wave Ben's hand.", taps: ["hand"], patches: [{ arm: { cx: 366, base: 330, rot: 128 }, hand: { cx: 306, base: 208, rot: 168 }, foot: { cx: 462, base: 634, rot: 0 }, doctor: { s: "wave" }, medicine: { hide: false } }], yes: "Bye, Ben! Feel better soon!" },
  ],
  sayStart: { doctor: { s: "stand" }, head: { s: "" }, arm: { s: "" } },
  says: [
    { id: "c1", prompt: "Hi! What brings you in today?", line: "I don't feel well.", reply: "Oh, I'm sorry to hear that.", focus: "head", before: { head: { s: "sad" }, doctor: { s: "wave" } }, after: { doctor: { s: "stand" } } },
    { id: "c2", prompt: "Where does it hurt?", line: "My head hurts.", reply: "Okay. Let me take a look.", focus: "head", before: { head: { s: "sad" }, doctor: { s: "stand" } }, after: { doctor: { s: "stand", cx: 800 } } },
    { id: "c3", prompt: "Do you have a cold?", line: "I think so. I can't stop sneezing.", reply: "Bless you! Here's a tissue.", focus: "nose", before: { head: { s: "sneeze" }, doctor: { s: "stand", cx: 872 } }, after: { head: { s: "sad" } } },
    { id: "c4", prompt: "How long have you been sick?", line: "Since yesterday.", reply: "I see. Did you sleep okay?", focus: "doctor" },
    { id: "c5", prompt: "I'm going to give you a shot.", line: "Is it going to hurt?", reply: "Just a little. Ready?", focus: "arm", before: { head: { s: "wow" }, arm: { s: "" } } },
    { id: "c6", prompt: "All done!", line: "That wasn't so bad.", reply: "See? You did great.", focus: "arm", before: { head: { s: "" }, arm: { s: "bandage" } } },
    { id: "c7", prompt: "Take this three times a day.", line: "Before or after meals?", reply: "After meals, with some water.", focus: "medicine", before: { medicine: { hide: false } } },
    { id: "c8", prompt: "Get some rest, okay?", line: "Thanks, doctor. I will.", reply: "Feel better soon!", focus: "doctor", before: { head: { s: "" }, doctor: { s: "stand" } }, after: { doctor: { s: "wave" } } },
  ],
  patterns: [
    {
      id: "feet",
      name: "不加 s 的「很多」",
      sets: [
        [
          { pic: feet(1), text: "One foot." },
          { pic: feet(2), text: "Two feet." },
        ],
        [
          { pic: teeth(1), text: "One tooth." },
          { pic: teeth(3), text: "Three teeth." },
        ],
        [
          { pic: mice(1), text: "One mouse." },
          { pic: mice(2), text: "Two mice." },
        ],
      ],
      tests: [
        { pic: mice(4), lead: "Eek! Look at the floor!", options: ["There are four mice.", "There are four mouses."] },
        { pic: plain("米亞笑著，旁邊有牙齒", "rose", put("mia", 124, 288, 188, "wave"), put("tooth", 240, 232, 50), put("tooth", 296, 232, 50), put("tooth", 352, 232, 50)), lead: "Time for bed! What does Mia do first?", options: ["She brushes her teeth.", "She brushes her tooths."] },
        { pic: plain("兩隻大腳和一雙鞋子", "sand", put("foot", 96, 230, 116), put("foot", 210, 230, 116), put("shoes", 332, 230, 104)), lead: "These shoes are too small for Ben.", options: ["He has big feet.", "He has big foots."] },
        { pic: teeth(1), lead: "Ouch! What's wrong?", options: ["My tooth hurts.", "My teeth hurts."] },
      ],
      rule: "大部分的字加 s 就是很多個，最常用的幾個卻是整個換掉：foot 變 feet、tooth 變 teeth、mouse 變 mice。母語者小時候也會說 foots，聽久了才改過來。",
    },
    {
      id: "him-her",
      name: "給他、給她、給他們",
      sets: [
        [
          { pic: plain("班不開心", "sky", put("ben", 200, 288, 196, "sad")), text: "He's sad. Let's help him." },
          { pic: plain("米亞不開心", "sky", put("mia", 200, 288, 196, "sad")), text: "She's sad. Let's help her." },
          { pic: plain("兩個人都不開心", "sky", put("ben", 122, 288, 186, "sad"), put("mia", 280, 288, 186, "sad")), text: "They're sad. Let's help them." },
        ],
        [
          { pic: plain("班想要球", "mint", put("ben", 130, 288, 186, "point"), put("ball", 318, 262, 84)), text: "He wants the ball. Give him the ball." },
          { pic: plain("米亞想要球", "mint", put("mia", 130, 288, 186, "point"), put("ball", 318, 262, 84)), text: "She wants the ball. Give her the ball." },
          { pic: plain("兩個人都想要球", "mint", put("ben", 82, 288, 168, "point"), put("mia", 206, 288, 168, "point"), put("ball", 344, 262, 78)), text: "They want the ball. Give them the ball." },
        ],
      ],
      tests: [
        { pic: plain("米亞肚子餓，旁邊有麵包", "sand", put("mia", 130, 288, 186, "hungry"), put("bread", 306, 262, 122)), lead: "Mia is hungry.", options: ["Give her some bread.", "Give she some bread."] },
        { pic: plain("班找不到貓，貓在箱子裡", "rose", put("ben", 112, 288, 180, "wow"), put("cat", 300, 196, 96), put("box", 300, 272, 140, "open")), lead: "Ben can't find the cat.", options: ["Can you help him?", "Can you help he?"] },
        { pic: plain("米亞和班在揮手", "sky", put("mia", 122, 288, 186, "wave"), put("ben", 280, 288, 186, "wave")), lead: "Look! Here come Mia and Ben!", options: ["Let's say hi to them.", "Let's say hi to they."] },
        { pic: plain("醫生看著米亞", "mint", put("lee", 116, 288, 190, "point"), put("mia", 296, 288, 180, "sad")), lead: "Mia is sick today.", options: ["The doctor is helping her.", "The doctor is helping him."] },
      ],
      rule: "做事的人用 he、she、they；給他、幫他、看著他的時候，換成 him、her、them。中文的「他」放在哪裡都一樣，英文換了位置就要換字。",
    },
  ],
  talk: {
    who: "lee",
    crop: [62, 90, 580],
    extras: [put("medicine", 34, 212, 42), put("bandage", 106, 212, 66)],
    first: "a",
    turns: {
      a: {
        text: "Hi, I'm Doctor Lee. What's the problem today?",
        pose: "wave",
        replies: [
          { text: "I have a bad cold.", next: "b1" },
          { text: "My foot hurts.", next: "b2" },
          { text: "Nice to meet you, too.", react: "Nice to meet you! So, why are you here today?" },
        ],
      },
      b1: {
        text: "Oh, that's no fun. How long have you had it?",
        pose: "stand",
        replies: [
          { text: "Since Monday.", next: "c1" },
          { text: "For about three days.", next: "c1" },
          { text: "It's very long.", react: "Very long? I mean, how many days have you been sick?" },
        ],
      },
      b2: {
        text: "Let me see. Does it hurt when I touch it here?",
        pose: "point",
        replies: [
          { text: "Ouch! Yes, it does!", next: "c2" },
          { text: "No, not really.", next: "c3" },
          { text: "Please don't touch my car.", react: "Your car? No, no! I'm touching your foot. Does it hurt?" },
        ],
      },
      c1: {
        text: "I see. Are you drinking enough water?",
        pose: "stand",
        replies: [
          { text: "I think so.", next: "d1" },
          { text: "Probably not.", next: "d1" },
          { text: "No, thanks. I'm not thirsty.", react: "Ha! I'm not giving you any. I mean every day, at home." },
        ],
      },
      c2: {
        text: "Okay. You need to rest that foot for a while.",
        pose: "hold/bandage",
        replies: [
          { text: "Can I still play soccer?", next: "d2" },
          { text: "For how long?", next: "d3" },
          { text: "My foot isn't tired.", react: "Ha! I mean, sit down, and don't walk on it too much." },
        ],
      },
      c3: {
        text: "Good news. It's nothing serious.",
        pose: "wave",
        replies: [
          { text: "Oh, that's a relief!", next: "e1" },
          { text: "So what should I do?", next: "d3" },
          { text: "That's very bad.", react: "Bad? No, no! Nothing serious means you're okay!" },
        ],
      },
      d1: {
        text: "Take this medicine, and get lots of sleep.",
        pose: "hold/medicine",
        replies: [
          { text: "How often should I take it?", next: "d4" },
          { text: "Does it taste bad?", next: "d5" },
          { text: "Take it where?", react: "Ha! Nowhere! When you take medicine, you drink it." },
        ],
      },
      d2: {
        text: "Not this week. Maybe next week.",
        pose: "stand",
        replies: [
          { text: "Okay. I'll be careful.", next: "e1" },
          { text: "Aww! But I have a game on Sunday!", next: "e2" },
        ],
      },
      d3: {
        text: "Just stay off it for a few days, and you'll be fine.",
        pose: "point",
        replies: [
          { text: "Great. Thank you so much!", next: "e1" },
          { text: "Should I come back?", next: "e3" },
        ],
      },
      d4: {
        text: "Twice a day, after meals.",
        pose: "hold/medicine",
        replies: [
          { text: "Got it. Thank you so much!", next: "e1" },
          { text: "Should I come back?", next: "e3" },
        ],
      },
      d5: {
        text: "A little! But it works.",
        pose: "wave",
        replies: [
          { text: "Okay, okay. I'll take it.", next: "e1" },
          { text: "Should I come back?", next: "e3" },
        ],
      },
      e1: { text: "Take care! Feel better soon!", pose: "wave", replies: [] },
      e2: { text: "I'm sorry. You can still go and cheer for your team!", pose: "wave", replies: [] },
      e3: { text: "Only if it doesn't get better. Take care!", pose: "wave", replies: [] },
    },
  },
  story: {
    title: "Hic!",
    pages: [
      { pic: office("一隻打嗝的老鼠來看醫生", put("lee", 104, 288, 184, "wow"), put("mouse", 284, 288, 132, "hic")), text: "A little mouse went to the doctor. \"Hic!\" said the mouse. \"I can't stop. Hic!\"" },
      { pic: office("老鼠喝光了水", put("lee", 88, 288, 184), put("mouse", 226, 290, 124, "hic"), put("water", 342, 288, 64, "empty")), text: "\"Drink some water,\" said Doctor Lee. The mouse drank it all. \"Hic!\"" },
      { pic: office("班教老鼠憋氣", put("ben", 98, 288, 186, "point"), put("mouse", 284, 290, 132, "hic")), text: "\"Hold your breath,\" said Ben. One, two, three, four, five. \"Hic!\"" },
      { pic: office("老鼠倒立", put("mia", 98, 288, 186, "wave"), put("mouse", 286, 288, 132, "hic", { rot: 180 })), text: "\"Stand on your head,\" said Mia. So the mouse stood on its head. \"Hic!\"" },
      { pic: office("門打開，走進一隻貓", put("door", 78, 290, 112, "open"), put("cat", 148, 292, 168, "walk"), put("mouse", 326, 290, 108)), text: "Then the door opened, and in walked a cat. A big cat. The mouse didn't move." },
      { pic: office("老鼠好了，換貓打嗝", put("mouse", 98, 290, 116), put("cat", 262, 288, 168), { d: "M330 116 l14 -18 M346 134 l22 -8 M312 104 l2 -22", c: "#E08A3A", sw: 7 }), text: "No more hiccups! \"Thank you, cat!\" said the mouse, and it ran home. \"You're welcome,\" said the cat. \"Hic!\"" },
    ],
    questions: [
      { text: "Who went to the doctor?", pics: [plain("老鼠", "sand", put("mouse", 200, 226, 200)), plain("小狗", "sand", put("dog", 200, 246, 210, "sit")), plain("鴨子", "sand", put("duck", 200, 236, 190))], yes: "Yes, a little mouse with the hiccups." },
      { text: "What stopped the hiccups?", pics: [plain("一隻大貓", "sky", put("cat", 200, 254, 210)), plain("一杯水", "sky", put("water", 200, 262, 124)), plain("藥", "sky", put("medicine", 200, 262, 118))], yes: "Right! The cat scared them away." },
    ],
  },
  families: [
    { word: "nose", part: "ose", words: ["nose", "rose", "those"] },
    { word: "hand", part: "and", words: ["hand", "sand", "stand"] },
    { word: "arm", part: "arm", words: ["arm", "farm", "charm"] },
    { word: "ear", part: "ear", words: ["ear", "hear", "near"] },
    { word: "doctor", part: "ctor", words: ["doctor", "actor", "tractor"] },
  ],
  spell: {
    doctor: ["actor", "daughter"],
    medicine: ["magazine", "machine"],
    bandage: ["garbage", "cabbage"],
    head: ["heat", "bread"],
    ear: ["eat", "year"],
    nose: ["noise", "rose"],
    arm: ["art", "farm"],
    hand: ["hard", "sand"],
    leg: ["log", "let"],
    foot: ["food", "boot"],
  },
  checks: [
    { text: "There's a bandage on his arm.", pics: [plain("手臂上有貼布", "sand", put("arm", 206, 226, 74, "bandage"), put("hand", 194, 288, 70)), plain("手臂上沒有貼布，貼布在旁邊", "sand", put("arm", 136, 226, 74), put("hand", 124, 288, 70), put("bandage", 290, 250, 120)), plain("腿上有貼布", "sand", put("leg", 200, 240, 96), put("foot", 194, 288, 102), put("bandage", 200, 196, 72))], yes: "Yes. The bandage is on his arm." },
    { text: "Mia gave him the medicine.", pics: [plain("米亞把藥拿給班", "sky", put("mia", 118, 290, 186, "give/medicine"), put("ben", 296, 290, 186)), plain("班把藥拿給米亞", "sky", put("ben", 118, 290, 186, "give/medicine"), put("mia", 296, 290, 186)), plain("米亞把蘋果拿給班", "sky", put("mia", 118, 290, 186, "give/apple"), put("ben", 296, 290, 186))], yes: "Yes. She gave him the medicine." },
    { text: "There are two mice in the box.", pics: [plain("箱子裡有兩隻老鼠", "mint", put("mouse", 150, 176, 104), put("mouse", 250, 176, 104), put("box", 200, 268, 214, "open")), plain("箱子裡有一隻老鼠", "mint", put("mouse", 200, 176, 116), put("box", 200, 268, 214, "open")), plain("箱子裡有兩隻貓", "mint", put("cat", 146, 206, 106), put("cat", 254, 206, 106), put("box", 200, 268, 214, "open"))], yes: "Yes. Two little mice." },
    { text: "The cat is looking at the mouse.", pics: [plain("貓看著老鼠", "rose", put("cat", 126, 266, 168, "walk"), { ...put("mouse", 310, 266, 120), flip: true }), plain("狗看著老鼠", "rose", put("dog", 126, 266, 176, "stand"), { ...put("mouse", 310, 266, 120), flip: true }), plain("貓看著鳥", "rose", put("cat", 126, 266, 168, "walk"), { ...put("bird", 310, 260, 110), flip: true })], yes: "Yes. Run, little mouse!" },
  ],
};
