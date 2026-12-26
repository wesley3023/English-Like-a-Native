import { bedroom as room, plain, put } from "@/content/pic";
import type { SceneData } from "@/content/types";

const daily = put("calendar", 344, 98, 74);
const onBed = plain("熊在床上", "sky", put("bed", 200, 262, 340), put("bear", 230, 184, 84));
const bothRun = [put("mia", 88, 288, 158, "run"), put("ben", 216, 288, 158, "run")];

export const bedroom: SceneData = {
  id: "bedroom",
  name: "臥室",
  things: [
    { id: "night", art: "nightwindow", cx: 714, base: 244, w: 248, z: 10, decor: true, hide: true },
    { id: "mirror", art: "mirror", word: "mirror", clue: "You look in it, and you see yourself.", cx: 96, base: 502, w: 128, z: 60 },
    { id: "mia", art: "mia", cx: 240, base: 484, w: 192, z: 90, hollow: true },
    { id: "jacket", art: "jacket", word: "jacket", clue: "You wear it when it's cold outside.", cx: 400, base: 230, w: 118, z: 40 },
    { id: "pants", art: "pants", word: "pants", clue: "You wear them on your legs.", cx: 498, base: 220, w: 80, z: 40 },
    { id: "glasses", art: "glasses", word: "glasses", clue: "They help you see better.", cx: 392, base: 416, w: 80, z: 70 },
    { id: "bed", art: "bed", word: "bed", clue: "You sleep in it.", cx: 716, base: 560, w: 510, z: 100, hollow: true },
    { id: "bear", art: "bear", word: "bear", clue: "It's a soft, brown toy. It's good to hug.", cx: 800, base: 424, w: 106, z: 110 },
    { id: "backpack", art: "backpack", word: "backpack", clue: "You put your books in it, and you wear it on your back.", cx: 98, base: 624, w: 122, z: 624 },
    { id: "pillow", art: "pillow", word: "pillow", clue: "It's soft, and you put your head on it.", cx: 292, base: 620, w: 134, z: 620 },
    { id: "blanket", art: "blanket", word: "blanket", clue: "It keeps you warm at night.", cx: 478, base: 630, w: 148, z: 630 },
    { id: "socks", art: "socks", word: "socks", clue: "You put them on before your shoes.", cx: 656, base: 632, w: 98, z: 632 },
  ],
  beats: [
    { say: ["Good morning! Wake up!", "The sun is up.", "This is the bedroom."], again: ["Rise and shine!", "It's a new day.", "Let's get ready."] },
    { focus: "bed", say: ["Here's the bed.", "It's a big, comfy bed.", "Did you sleep well?"], again: ["I don't want to get out of bed!", "This bed is so warm.", "Somebody needs to make the bed."] },
    { focus: "pillow", say: ["Where's the pillow? It's on the floor!", "It's a soft, white pillow.", "Put your head on the pillow."], again: ["Who threw this pillow?", "I can't sleep without my pillow.", "Let's have a pillow fight!"] },
    { focus: "blanket", say: ["And here's a blanket.", "It's a thick, blue blanket.", "The blanket keeps you warm."], again: ["Brr, I'm cold. Where's my blanket?", "This blanket is so soft.", "Share the blanket with me!"] },
    { focus: "bear", say: ["Hello, bear!", "It's a brown teddy bear.", "The bear wants a hug."], again: ["The bear slept in the bed, too.", "Is the bear hungry? No, he's a toy!", "Good morning, bear."] },
    { focus: "mirror", say: ["Look in the mirror.", "Who's in the mirror? It's you!", "Smile at yourself in the mirror!"], again: ["Check your hair in the mirror.", "The mirror is taller than me.", "Make a funny face in the mirror."] },
    { focus: "pants", say: ["Time to get dressed. Here are the pants.", "They're blue pants.", "Put on your pants. One leg, two legs!"], again: ["These pants are too short now.", "There's a hole in my pants.", "I need some clean pants."] },
    { focus: "socks", say: ["Now the socks.", "They're red socks.", "Pull up your socks."], again: ["One sock, two socks. Good!", "These socks smell bad. Yuck!", "Where are my other socks?"] },
    { focus: "jacket", say: ["It's cold outside. Get your jacket.", "It's an orange jacket.", "Zip up your jacket."], again: ["Hang up your jacket, please.", "This jacket has two pockets.", "You don't need a jacket today. It's warm."] },
    { focus: "glasses", say: ["I can't see! Where are my glasses?", "Oh, here are my glasses.", "I wear glasses when I read."], again: ["Don't sit on my glasses!", "Clean your glasses. They're dirty.", "You look smart in those glasses."] },
    { focus: "backpack", say: ["Here's your backpack.", "It's a green backpack.", "What's in the backpack? Books, and a snack!"], again: ["This backpack is so heavy!", "Don't forget your backpack.", "Did you put your lunch in your backpack?"], then: { backpack: { s: "open" } } },
    { focus: "mia", first: { mia: { s: "wave" } }, say: ["Mia is ready.", "Bye, Mia! Have a good day!"], again: ["Mia is always early.", "See you after school, Mia!"] },
  ],
  doStart: { mia: { s: "stand" } },
  acts: [
    { ask: "Put the pillow on the bed.", taps: ["pillow", "bed"], patches: [{}, { pillow: { cx: 574, base: 424, w: 128, z: 104 } }], yes: "Good. The pillow is on the bed." },
    { ask: "Now make the bed. Put the blanket on it.", taps: ["blanket", "bed"], patches: [{}, { blanket: { hide: true }, bed: { s: "made" } }], yes: "Nice and neat! You made the bed." },
    { ask: "It's cold outside. Give the jacket to Mia.", taps: ["jacket", "mia"], patches: [{}, { jacket: { hide: true }, mia: { s: "hold/jacket" } }], yes: "Thank you! Mia needs her jacket." },
    { ask: "Open the backpack.", taps: ["backpack"], patches: [{ backpack: { s: "open" } }], yes: "Okay. What goes in the backpack?" },
    { ask: "Put the glasses in the backpack.", taps: ["glasses", "backpack"], patches: [{}, { glasses: { hide: true }, backpack: { s: "" } }], yes: "Great. Now Mia can read at school." },
    { ask: "Give the bear a big hug!", taps: ["bear"], patches: [{ bear: { cx: 800, base: 428, w: 140 } }], yes: "Aww! That's a happy bear." },
  ],
  sayStart: { mia: { s: "stand" }, bear: { cx: 812, base: 634, w: 96, z: 634 } },
  says: [
    { id: "b1", prompt: "Good morning! Time to get up!", line: "Five more minutes, please!", reply: "Okay. But only five!", focus: "mia", before: { mia: { s: "sleep", cx: 706, base: 436, w: 330, z: 112 }, bed: { s: "" }, night: { hide: true } }, after: { mia: { s: "stand", cx: 240, base: 484, w: 192, z: 90 } } },
    { id: "b2", prompt: "Come on! Get dressed!", line: "I can't find my socks.", reply: "Look on the floor, silly!", focus: "socks", before: { mia: { s: "stand", cx: 240, base: 484, w: 192, z: 90 }, night: { hide: true } } },
    { id: "b3", prompt: "Do you need some help?", line: "I can do it myself.", reply: "Wow! Good for you!", focus: "mia", before: { mia: { s: "hold/pants", cx: 240, base: 484, w: 192, z: 90 }, night: { hide: true } }, after: { mia: { s: "wave" } } },
    { id: "b4", prompt: "Is that what you're wearing?", line: "Does this look okay?", reply: "You look great!", focus: "mirror", before: { mia: { s: "stand", cx: 240, base: 484, w: 192, z: 90 }, night: { hide: true } } },
    { id: "b5", prompt: "It's really cold today.", line: "I'll wear my jacket.", reply: "Good idea. It's windy, too.", focus: "jacket", before: { mia: { s: "stand", cx: 240, base: 484, w: 192, z: 90 }, night: { hide: true } } },
    { id: "b6", prompt: "The bus is coming!", line: "Wait for me!", reply: "Hurry up! Let's go!", focus: "backpack", before: { mia: { s: "wave", cx: 240, base: 484, w: 192, z: 90 }, night: { hide: true } } },
    { id: "b7", prompt: "Did you make your bed?", line: "Not yet. I'll do it now.", reply: "Thank you. It looks much better.", focus: "bed", before: { mia: { s: "stand", cx: 240, base: 484, w: 192, z: 90 }, bed: { s: "" }, blanket: { hide: false }, night: { hide: true } }, after: { bed: { s: "made" }, blanket: { hide: true } } },
    { id: "b8", prompt: "It's late. Go to sleep.", line: "Can you leave the light on?", reply: "Of course. Sweet dreams!", focus: "bed", before: { mia: { s: "stand", cx: 240, base: 484, w: 192, z: 90 }, bed: { s: "" }, blanket: { hide: false }, night: { hide: false } }, after: { mia: { s: "sleep", cx: 706, base: 436, w: 330, z: 112 } } },
  ],
  patterns: [
    {
      id: "whose",
      name: "誰的東西",
      sets: [
        [
          { pic: plain("米亞", "sand", put("mia", 200, 288, 196)), text: "This is Mia." },
          { pic: plain("米亞的外套", "sand", put("mia", 200, 288, 196, "hold/jacket")), text: "This is Mia's jacket." },
        ],
        [
          { pic: plain("小狗", "sky", put("dog", 200, 250, 230, "stand")), text: "This is Max." },
          { pic: plain("小狗的球", "sky", put("dog", 156, 250, 210, "sit"), put("ball", 312, 252, 92)), text: "This is Max's ball." },
        ],
        [
          { pic: plain("貓", "mint", put("cat", 200, 246, 180)), text: "This is the cat." },
          { pic: plain("貓的碗", "mint", put("cat", 136, 250, 170), put("bowl", 300, 252, 130)), text: "This is the cat's bowl." },
        ],
      ],
      tests: [
        { pic: plain("米亞抱著背包", "rose", put("mia", 200, 288, 196, "hold/backpack")), lead: "Whose backpack is this?", options: ["It's Mia's.", "It's Mia."] },
        { pic: plain("戴帽子的紫色小生物", "sky", put("wug", 200, 272, 168), put("hat", 200, 150, 128)), lead: "This is a wug. Look at the hat!", options: ["It's the wug's hat.", "It's the wug hat."] },
        { pic: plain("戴眼鏡的熊", "sand", put("bear", 200, 270, 184), put("glasses", 200, 122, 112)), lead: "Look! The bear has glasses.", options: ["They're the bear's glasses.", "They're the bear glasses."] },
        { pic: plain("班拿著襪子", "mint", put("ben", 200, 288, 196, "hold/socks")), lead: "Whose socks are these?", options: ["They're Ben's.", "They're Ben."] },
      ],
      rule: "名字後面加 's，就是「某人的」：Mia's jacket、the cat's bowl。大家都知道在說哪個東西時，東西可以省略：It's Mia's.",
    },
    {
      id: "every-day",
      name: "每天都做的事",
      sets: [
        [
          { pic: plain("米亞在跑步", "sky", put("mia", 200, 288, 190, "run")), text: "Mia is running." },
          { pic: plain("米亞每天跑步", "sky", put("mia", 166, 288, 190, "run"), daily), text: "She runs every day." },
        ],
        [
          { pic: plain("班在看書", "sand", put("ben", 200, 288, 190, "read")), text: "Ben is reading." },
          { pic: plain("班每天看書", "sand", put("ben", 166, 288, 190, "read"), daily), text: "He reads every day." },
        ],
        [
          { pic: plain("兩個人在跑步", "mint", put("mia", 122, 288, 178, "run"), put("ben", 286, 288, 178, "run")), text: "They're running." },
          { pic: plain("兩個人每天跑步", "mint", ...bothRun, daily), text: "They run every day." },
        ],
      ],
      tests: [
        { pic: plain("班每天轉手臂", "rose", put("ben", 166, 288, 190, "zib"), daily), lead: "Ben knows how to zib. He does it every day.", options: ["Every day, he zibs.", "Every day, he zib."] },
        { pic: plain("米亞每天吃蘋果", "mint", put("mia", 166, 288, 190, "eat/apple"), daily), lead: "Mia loves apples.", options: ["She eats an apple every day.", "She eat an apple every day."] },
        { pic: plain("兩個人每天跑步", "sky", ...bothRun, daily), lead: "And what about Mia and Ben?", options: ["They run every day.", "They runs every day."] },
        { pic: plain("小狗整天睡覺", "sand", put("dog", 170, 250, 250, "sleep"), daily), lead: "Max is a lazy dog.", options: ["He sleeps all day.", "He sleep all day."] },
      ],
      rule: "每天或常常做的事，直接用動作。he、she、it 後面的動作，字尾多一個聲音：runs、reads、eats。I、you、they 不用加。",
    },
  ],
  talk: {
    who: "mia",
    crop: [330, 90, 600],
    extras: [put("backpack", 336, 290, 76)],
    first: "a",
    turns: {
      a: {
        text: "Good morning, sleepyhead! It's already eight.",
        pose: "wave",
        replies: [
          { text: "What? I'm late!", next: "b1" },
          { text: "Can I sleep five more minutes?", next: "b2" },
          { text: "Good night.", react: "Good night? It's morning! Look, the sun is up." },
        ],
      },
      b1: {
        text: "Don't worry. You have ten minutes. What do you want to wear?",
        pose: "stand",
        replies: [
          { text: "My blue pants and my red socks.", next: "c1" },
          { text: "I don't know. Is it cold outside?", next: "c2" },
          { text: "Some bread, please.", react: "You can't wear bread! I mean your clothes." },
        ],
      },
      b2: {
        text: "No way! Breakfast is ready. What do you want to wear?",
        pose: "point",
        replies: [
          { text: "My blue pants and my red socks.", next: "c1" },
          { text: "I don't know. Is it cold outside?", next: "c2" },
          { text: "Some bread, please.", react: "You can't wear bread! I mean your clothes." },
        ],
      },
      c1: {
        text: "Good choice. But it's cold today. You need a jacket.",
        pose: "hold/pants",
        replies: [
          { text: "Okay. Where is it?", next: "d1" },
          { text: "I don't need one. I'm not cold.", next: "d2" },
          { text: "It's seven dollars.", react: "What? I'm not buying it! I said, you need a jacket." },
        ],
      },
      c2: {
        text: "Yes, it's really cold. You need a jacket.",
        pose: "hold/jacket",
        replies: [
          { text: "Okay. Can I have it, please?", next: "d1" },
          { text: "I don't need one. I'm not cold.", next: "d2" },
          { text: "It's seven dollars.", react: "What? I'm not buying it! I said, you need a jacket." },
        ],
      },
      d1: {
        text: "Here you go. Put it on.",
        pose: "hold/jacket",
        replies: [
          { text: "Thanks, Mia.", next: "e" },
          { text: "It's a little big, but I like it.", next: "e" },
          { text: "It's a bear.", react: "A bear? Where? Oh, very funny. It's a jacket!" },
        ],
      },
      d2: {
        text: "Put it in your backpack, then. You'll need it later.",
        pose: "hold/backpack",
        replies: [
          { text: "Okay, okay. You're right.", next: "e" },
          { text: "Good idea.", next: "e" },
          { text: "Yes, I have two.", react: "Two backpacks? Just put the jacket in one of them!" },
        ],
      },
      e: {
        text: "Do you have everything?",
        pose: "stand",
        replies: [
          { text: "Yes, I'm ready!", next: "f1" },
          { text: "Wait! Where are my glasses?", next: "f2" },
        ],
      },
      f1: { text: "Great. Let's go eat!", pose: "wave", replies: [] },
      f2: { text: "Ha! They're on your face!", pose: "point", replies: [] },
    },
  },
  story: {
    title: "One Red Sock",
    pages: [
      { pic: room("班拿著一隻紅襪子", put("ben", 200, 288, 188, "hold/socks/one")), text: "Ben had two red socks. But one morning, he had only one." },
      { pic: room("床底下只有貓", put("cat", 262, 283, 92, "peek"), put("bed", 284, 286, 470), put("ben", 62, 292, 172, "sad")), text: "He looked under the bed. No sock. Just the cat." },
      { pic: room("背包裡只有舊麵包", put("ben", 104, 288, 176, "wow"), put("bread", 280, 178, 84), put("backpack", 280, 288, 124, "open")), text: "He looked in the backpack. No sock. Just some old bread. Yuck!" },
      { pic: room("米亞躲在鏡子後面", put("mia", 300, 286, 150, "wave"), put("mirror", 236, 290, 104), put("ben", 100, 288, 176, "wow")), text: "He looked behind the mirror. No sock. Just Mia!" },
      { pic: room("熊戴著一頂紅帽子", put("ben", 104, 288, 176, "point"), put("bear", 280, 288, 156, "hat")), text: "Then he looked at the bear. The bear had a nice new red hat." },
      { pic: room("班和戴著襪子的熊", put("ben", 116, 288, 180, "wave"), put("bear", 286, 288, 150, "hat")), text: "It wasn't a hat. It was the sock! \"It looks good on you,\" said Ben. And he went out with only one sock on." },
    ],
    questions: [
      { text: "What did Ben lose?", pics: [plain("一隻襪子", "sand", put("socks", 200, 230, 130, "one")), plain("帽子", "sand", put("hat", 200, 214, 190)), plain("背包", "sand", put("backpack", 200, 250, 170))], yes: "Yes, he lost a sock." },
      { text: "Who had the sock?", pics: [plain("戴著襪子的熊", "sky", put("bear", 200, 270, 168, "hat")), plain("貓", "sky", put("cat", 200, 250, 190)), plain("米亞", "sky", put("mia", 200, 290, 190))], yes: "Right! It was on the bear's head." },
    ],
  },
  families: [
    { word: "bed", part: "ed", words: ["bed", "red", "sled"] },
    { word: "bear", part: "ear", words: ["bear", "pear", "wear"] },
    { word: "pants", part: "ants", words: ["pants", "ants", "plants"] },
    { word: "backpack", part: "ack", words: ["back", "pack", "snack"] },
    { word: "pillow", part: "ill", words: ["pillow", "hill", "still"] },
  ],
  spell: {
    mirror: ["minor", "error"],
    jacket: ["packet", "rocket"],
    pants: ["paints", "plants"],
    glasses: ["classes", "grass"],
    bed: ["bad", "red"],
    bear: ["beer", "pear"],
    backpack: ["backyard", "snack"],
    pillow: ["yellow", "pull"],
    blanket: ["basket", "blank"],
    socks: ["rocks", "sacks"],
  },
  checks: [
    { text: "The bear is on the bed.", pics: [onBed, plain("熊在床旁邊", "sky", put("bed", 236, 262, 300), put("bear", 56, 264, 88)), plain("貓在床上", "sky", put("bed", 200, 262, 340), put("cat", 230, 186, 96))], yes: "Yes. The bear is on the bed." },
    { text: "Mia has a green backpack.", pics: [plain("米亞抱著背包", "mint", put("mia", 200, 290, 190, "hold/backpack")), plain("班抱著背包", "mint", put("ben", 200, 290, 190, "hold/backpack")), plain("米亞拿著外套", "mint", put("mia", 200, 290, 190, "hold/jacket"))], yes: "Yes. She has a green backpack." },
    { text: "These are Ben's socks.", pics: [plain("班拿著襪子", "sand", put("ben", 200, 290, 190, "hold/socks")), plain("班拿著褲子", "sand", put("ben", 200, 290, 190, "hold/pants")), plain("米亞拿著襪子", "sand", put("mia", 200, 290, 190, "hold/socks"))], yes: "Yes. They're Ben's red socks." },
    { text: "Ben reads every day.", pics: [plain("班每天看書", "rose", put("ben", 166, 290, 190, "read"), daily), plain("班每天跑步", "rose", put("ben", 166, 290, 190, "run"), daily), plain("米亞每天看書", "rose", put("mia", 166, 290, 190, "read"), daily)], yes: "Yes. He reads every day." },
  ],
};
