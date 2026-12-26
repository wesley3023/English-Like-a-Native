import { plain, put, restaurant as diner } from "@/content/pic";
import type { SceneData } from "@/content/types";

const table = put("roundtable", 200, 372, 330);
const pizzaOn = (s = "") => [table, put("pizza", 200, 238, 150, s)];
const sad = (who: "mia" | "ben") => put(who, 124, 288, 188, "sad");
const cutlery = (forks: number, knives: number) =>
  plain(
    `${forks} 支叉子和 ${knives} 把刀子`,
    "sand",
    ...Array.from({ length: forks + knives }, (_, i) =>
      put(i < forks ? "fork" : "knife", 200, 172 + (i - (forks + knives - 1) / 2) * 60, 210),
    ),
  );

export const restaurant: SceneData = {
  id: "restaurant",
  name: "餐廳",
  things: [
    { id: "pizza", art: "pizza", word: "pizza", clue: "It's round and cheesy, and you share it with friends.", cx: 108, base: 306, w: 152, z: 40 },
    { id: "soup", art: "bowl", word: "soup", clue: "It's hot, and you eat it with a spoon.", cx: 240, base: 306, w: 98, z: 40, s: "soup" },
    { id: "salad", art: "salad", word: "salad", clue: "It's cold and green, and it's full of vegetables.", cx: 350, base: 306, w: 104, z: 40 },
    { id: "rosa", art: "rosa", cx: 896, base: 486, w: 214, z: 60, hollow: true },
    { id: "table", art: "roundtable", cx: 610, base: 632, w: 520, z: 300, hollow: true },
    { id: "menu", art: "menu", word: "menu", clue: "It shows you all the food in a restaurant.", cx: 432, base: 446, w: 82, z: 330 },
    { id: "water", art: "water", word: "water", clue: "It comes from the sky, and you drink it every day.", cx: 520, base: 422, w: 58, z: 310 },
    { id: "coffee", art: "coffee", word: "coffee", clue: "It's a hot, brown drink. It wakes people up.", cx: 742, base: 424, w: 92, z: 310 },
    { id: "plate", art: "dish", word: "plate", clue: "It's flat, and you put your food on it.", cx: 630, base: 470, w: 134, z: 335 },
    { id: "fork", art: "fork", word: "fork", clue: "It has four points, and you pick up food with it.", cx: 508, base: 478, w: 112, z: 340 },
    { id: "knife", art: "knife", word: "knife", clue: "You cut things with it. Be careful!", cx: 762, base: 474, w: 118, z: 340 },
    { id: "chair", art: "chair", word: "chair", clue: "One person sits on it.", cx: 164, base: 626, w: 152, z: 626 },
  ],
  beats: [
    { say: ["I'm hungry. Let's eat out!", "This is my favorite restaurant.", "It smells so good in here."], again: ["A table for two, please.", "It's busy tonight.", "What smells so good?"] },
    { focus: "rosa", first: { rosa: { s: "wave" } }, say: ["Look, Rosa works here, too!", "Hi, Rosa!"], again: ["Rosa is our server tonight.", "Rosa knows everybody here."], then: { rosa: { s: "stand" } } },
    { focus: "chair", say: ["Here's a chair.", "It's a wooden chair.", "Pull out the chair and sit down."], again: ["Is this chair taken?", "We need one more chair.", "Push in your chair, please."] },
    { focus: "menu", say: ["Can we see the menu, please?", "There's so much on the menu!", "What looks good on the menu?"], again: ["Is there a menu for kids?", "I know this menu by heart.", "Give the menu back to Rosa."] },
    { focus: "water", say: ["First, a glass of water.", "The water is ice-cold.", "I drink a lot of water."], again: ["Can we get some more water, please?", "Oops! I spilled my water.", "The water here is free."] },
    { focus: "plate", say: ["Here's a plate.", "It's a clean white plate.", "Careful, the plate is hot!"], again: ["Can we have an extra plate?", "My plate is empty already!", "Don't lick your plate!"] },
    { focus: "fork", say: ["Here's your fork.", "It's a nice, shiny fork.", "Eat your salad with a fork."], again: ["Oops, I dropped my fork.", "Can I have another fork, please?", "Use your fork, not your fingers!"] },
    { focus: "knife", say: ["And here's a knife.", "Careful! The knife is sharp.", "Cut it with the knife."], again: ["This knife doesn't cut very well.", "The knife goes on the right.", "Put down that knife, please."] },
    { focus: "salad", say: ["Here comes the salad!", "It's a big green salad.", "There are tomatoes in the salad."], again: ["I'll start with a salad.", "This salad is so fresh.", "You should eat some salad, too."] },
    { focus: "soup", say: ["Next, the soup.", "It's hot tomato soup.", "Blow on your soup first."], again: ["The soup is still too hot.", "What's in the soup?", "My grandma makes the best soup."] },
    { focus: "pizza", say: ["And now, the pizza!", "It's a big, cheesy pizza.", "Who wants some pizza?"], again: ["Let's share a pizza.", "I could eat pizza every day.", "Save me some pizza!"] },
    { focus: "coffee", say: ["And a cup of coffee, please.", "The coffee is hot and strong.", "Coffee is for grown-ups."], again: ["I can't wake up without coffee.", "Do you want milk in your coffee?", "No coffee for me. It's too late."] },
    { say: ["That was delicious.", "I'm so full!"], again: ["Can we get the check, please?", "Let's come back next week."] },
  ],
  doStart: { rosa: { s: "stand" } },
  acts: [
    { ask: "Put the chair next to the table.", taps: ["chair", "table"], patches: [{}, { chair: { cx: 330, base: 622, w: 152, z: 290 } }], yes: "Good. Have a seat!" },
    { ask: "Give the menu to Rosa.", taps: ["menu", "rosa"], patches: [{}, { menu: { hide: true }, rosa: { s: "hold/menu" } }], yes: "Rosa says, great choice!" },
    { ask: "Put the pizza on the table.", taps: ["pizza", "table"], patches: [{}, { pizza: { cx: 632, base: 462, w: 176, z: 336 }, plate: { hide: true } }], yes: "Mmm! That smells so good." },
    { ask: "Now cut the pizza with the knife.", taps: ["knife", "pizza"], patches: [{}, { pizza: { s: "cut" } }], yes: "Perfect. There's enough for everybody." },
    { ask: "Put the salad next to the pizza.", taps: ["salad", "pizza"], patches: [{}, { salad: { cx: 450, base: 448, w: 116, z: 330 } }], yes: "Good. We need something green." },
    { ask: "You look thirsty. Drink the water.", taps: ["water"], patches: [{ water: { s: "empty" } }], yes: "Wow, it's all gone! You were really thirsty." },
  ],
  sayStart: { rosa: { s: "stand" } },
  says: [
    { id: "r1", prompt: "Hi! How many?", line: "A table for two, please.", reply: "Sure. Right this way.", focus: "rosa", before: { rosa: { s: "wave" } }, after: { rosa: { s: "point" } } },
    { id: "r2", prompt: "Here's the menu.", line: "What's good here?", reply: "Everybody loves the pizza.", focus: "menu", before: { rosa: { s: "stand" } } },
    { id: "r3", prompt: "Are you ready to order?", line: "Can we have a few more minutes?", reply: "Of course. Take your time.", focus: "menu" },
    { id: "r4", prompt: "What can I get you?", line: "I'll have the soup, please.", reply: "Good choice. Anything to drink?", focus: "soup" },
    { id: "r5", prompt: "Something to drink?", line: "Just some water, please.", reply: "Okay. I'll be right back.", focus: "water" },
    { id: "r6", prompt: "How is everything?", line: "It's delicious. Thank you!", reply: "I'm so glad you like it.", focus: "pizza", before: { pizza: { cx: 632, base: 462, w: 176, z: 336, s: "cut" }, plate: { hide: true }, rosa: { s: "wave" } } },
    { id: "r7", prompt: "Can I take your plate?", line: "I'm still working on it.", reply: "Oh, no problem. Enjoy!", focus: "plate", before: { pizza: { cx: 108, base: 306, w: 152, z: 40, s: "" }, plate: { hide: false }, rosa: { s: "point" } }, after: { rosa: { s: "stand" } } },
    { id: "r8", prompt: "Can I get you anything else?", line: "Just the check, please.", reply: "Sure. I'll bring it right over.", focus: "rosa", after: { rosa: { s: "wave" } } },
  ],
  patterns: [
    {
      id: "not",
      name: "不做和不喜歡",
      sets: [
        [
          { pic: plain("米亞喜歡披薩", "sand", put("mia", 124, 288, 188, "wave"), put("pizza", 302, 262, 150)), text: "Mia likes pizza." },
          { pic: plain("米亞不喜歡沙拉", "sand", sad("mia"), put("salad", 302, 262, 124)), text: "She doesn't like salad." },
        ],
        [
          { pic: plain("貓喝牛奶", "mint", put("cat", 130, 252, 172), put("milk", 300, 254, 82)), text: "The cat drinks milk." },
          { pic: plain("貓不喝咖啡", "mint", put("cat", 130, 252, 172), put("coffee", 302, 254, 128)), text: "The cat doesn't drink coffee." },
        ],
        [
          { pic: plain("米亞和班喜歡餅乾", "sky", put("mia", 88, 288, 168, "wave"), put("ben", 222, 288, 168, "wave"), put("cookie", 344, 262, 78)), text: "Mia and Ben like cookies." },
          { pic: plain("米亞和班不喜歡魚", "sky", put("mia", 82, 288, 168, "sad"), put("ben", 206, 288, 168, "sad"), put("fish", 336, 262, 116)), text: "They don't like fish." },
        ],
      ],
      tests: [
        { pic: plain("班看著紅蘿蔔，不開心", "rose", sad("ben"), put("carrot", 306, 250, 150)), lead: "Look at Ben's face!", options: ["He doesn't like carrots.", "He doesn't likes carrots."] },
        { pic: plain("米亞在旁邊看班轉手臂", "sky", put("mia", 98, 288, 178), put("ben", 284, 288, 178, "zib")), lead: "Ben zibs every day. What about Mia?", options: ["She doesn't zib.", "She doesn't zibs."] },
        { pic: plain("小狗和一碗沙拉", "mint", put("dog", 138, 254, 204, "sit"), put("salad", 310, 256, 112)), lead: "Is Max hungry?", options: ["Yes, but he doesn't want salad.", "Yes, but he don't want salad."] },
        { pic: plain("米亞和班看著咖啡，不開心", "sand", put("mia", 82, 288, 168, "sad"), put("ben", 206, 288, 168, "sad"), put("coffee", 338, 262, 104)), lead: "Do Mia and Ben want some coffee?", options: ["No, they don't like coffee.", "No, they doesn't like coffee."] },
      ],
      rule: "「不」用 don't 或 doesn't，後面接動作本身。he、she、it 用 doesn't，s 已經在 doesn't 裡了，後面不再加：She likes pizza. 變成 She doesn't like salad.",
    },
    {
      id: "big-red",
      name: "大小和顏色誰先說",
      sets: [
        [
          { pic: plain("一顆大蘋果", "sand", put("apple", 200, 254, 176)), text: "A big apple." },
          { pic: plain("一顆紅蘋果", "sand", put("apple", 200, 224, 108)), text: "A red apple." },
          { pic: plain("一顆又大又紅的蘋果", "sand", put("apple", 200, 254, 176)), text: "A big red apple." },
        ],
        [
          { pic: plain("一隻小鳥", "sky", put("bird", 200, 210, 92)), text: "A little bird." },
          { pic: plain("一隻藍色的鳥", "sky", put("bird", 200, 238, 176)), text: "A blue bird." },
          { pic: plain("一隻藍色的小鳥", "sky", put("bird", 200, 210, 92)), text: "A little blue bird." },
        ],
      ],
      tests: [
        { pic: plain("一隻紫色的小生物", "mint", put("wug", 200, 218, 96)), lead: "What do you see?", options: ["A little purple wug.", "A purple little wug."] },
        { pic: plain("一輛白色大卡車", "sky", put("truck", 200, 252, 330)), lead: "Look over there!", options: ["It's a big white truck.", "It's a white big truck."] },
        { pic: plain("一隻灰色的小老鼠", "sand", put("mouse", 200, 214, 110)), lead: "Eek! What's that?", options: ["It's a little gray mouse.", "It's a gray little mouse."] },
        { pic: plain("一輛黃色大公車", "rose", put("bus", 200, 248, 344)), lead: "What are we riding today?", options: ["A big yellow bus.", "A yellow big bus."] },
      ],
      rule: "先說大小，再說顏色：a big red apple、a little blue bird。倒過來說，母語者一聽就覺得怪，但多半說不出為什麼。",
    },
  ],
  talk: {
    who: "rosa",
    crop: [350, 70, 590],
    extras: [put("roundtable", 200, 404, 372), put("water", 92, 256, 34), put("coffee", 306, 258, 58)],
    first: "a",
    turns: {
      a: {
        text: "Hi there! Do you have a reservation?",
        pose: "wave",
        replies: [
          { text: "No, we don't. Is that okay?", next: "b1" },
          { text: "Yes, for two, at seven o'clock.", next: "b2" },
          { text: "No, I have a cat.", react: "Aww, a cat! But I mean, did you call us before you came?" },
        ],
      },
      b1: {
        text: "That's okay! How about this table?",
        pose: "point",
        replies: [
          { text: "This is great, thanks.", next: "c" },
          { text: "Can we sit by the window?", next: "c1" },
          { text: "It's a table.", react: "Ha! Yes, it is. But do you want to sit here?" },
        ],
      },
      b2: {
        text: "I see it here. Right this way! Is this table okay?",
        pose: "point",
        replies: [
          { text: "This is great, thanks.", next: "c" },
          { text: "Can we sit by the window?", next: "c1" },
          { text: "It's a table.", react: "Ha! Yes, it is. But do you want to sit here?" },
        ],
      },
      c: {
        text: "Here's the menu. Something to drink?",
        pose: "hold/menu",
        replies: [
          { text: "Just some water, please.", next: "d" },
          { text: "Can I have a coffee?", next: "d" },
          { text: "On Tuesday.", react: "On Tuesday? That's a long time! I mean right now." },
        ],
      },
      c1: {
        text: "Sure, no problem. Here's the menu. Something to drink?",
        pose: "hold/menu",
        replies: [
          { text: "Just some water, please.", next: "d" },
          { text: "Can I have a coffee?", next: "d" },
          { text: "On Tuesday.", react: "On Tuesday? That's a long time! I mean right now." },
        ],
      },
      d: {
        text: "You got it. And what would you like to eat?",
        pose: "stand",
        replies: [
          { text: "I'll have the pizza.", next: "e1" },
          { text: "I can't decide. What's good here?", next: "e2" },
          { text: "Yes, I would.", react: "Great! But what would you like? Pizza? Soup?" },
        ],
      },
      e1: {
        text: "Good choice! It's my favorite. Anything else?",
        pose: "wave",
        replies: [
          { text: "A salad to share, please.", next: "f" },
          { text: "No, that's all for now.", next: "f" },
          { text: "My favorite is blue.", react: "Blue pizza? Ha! No, thank you. Anything else to eat?" },
        ],
      },
      e2: {
        text: "Everybody loves the pizza. And the soup is really good today.",
        pose: "point",
        replies: [
          { text: "I'll try the pizza, then.", next: "f" },
          { text: "The soup sounds good.", next: "f" },
          { text: "I'm good at soccer.", react: "Good for you! But are you hungry? What can I get you?" },
        ],
      },
      f: {
        text: "Here you go! Careful, the plate is hot.",
        pose: "hold/dish",
        replies: [
          { text: "Wow, that looks delicious!", next: "g" },
          { text: "Can I have another fork, please?", next: "g1" },
          { text: "It's not raining.", react: "No, it isn't. But the plate is hot! Don't touch it." },
        ],
      },
      g: {
        text: "I'm back! How was everything?",
        pose: "stand",
        replies: [
          { text: "Really good. Can we get the check, please?", next: "h1" },
          { text: "I'm so full. Can I get a box for this?", next: "h2" },
          { text: "It was yesterday.", react: "Yesterday? Ha! I mean the food. Did you like it?" },
        ],
      },
      g1: {
        text: "Oh, sorry! Here's a clean one. Do you need anything else?",
        pose: "hold/fork",
        replies: [
          { text: "No, we're all set. Thanks!", next: "g" },
          { text: "Some more water, please.", next: "g" },
          { text: "Yes, this is my fork.", react: "Yes, it is! But do you need something else? More water?" },
        ],
      },
      h1: { text: "Sure. I'll bring it right over. Thanks for coming in!", pose: "wave", replies: [] },
      h2: { text: "Of course. It's even better the next day! Good night!", pose: "wave", replies: [] },
    },
  },
  story: {
    title: "The Last Slice",
    pages: [
      { pic: diner("米亞和班坐在桌邊，桌上有一個大披薩", put("mia", 78, 276, 164, "wave"), put("ben", 322, 276, 164, "wave"), ...pizzaOn()), text: "Mia and Ben ordered a big pizza." },
      { pic: diner("米亞和班在吃披薩", put("mia", 104, 290, 186, "eat/slice"), put("ben", 284, 290, 186, "eat/slice")), text: "They ate, and they ate, and they ate." },
      { pic: diner("盤子裡只剩一片披薩", put("mia", 74, 276, 164, "wow"), put("ben", 326, 276, 164, "wow"), ...pizzaOn("last")), text: "Soon, there was only one slice left." },
      { pic: diner("米亞和班互相讓最後一片", put("mia", 74, 276, 164, "point"), { ...put("ben", 326, 276, 164, "point"), flip: true }, ...pizzaOn("last")), text: "\"You have it,\" said Mia. \"No, no, you have it,\" said Ben. \"No, you!\" \"No, you!\"" },
      { pic: diner("小狗湊近桌上的披薩", put("roundtable", 262, 392, 300), put("pizza", 262, 256, 126, "last"), put("dog", 122, 290, 214, "sniff")), text: "They looked at each other. They didn't look at the table. But somebody did." },
      { pic: diner("空盤子和開心的小狗", put("mia", 62, 286, 160, "wow"), put("ben", 338, 286, 160, "wow"), put("dog", 206, 292, 152, "sit"), put("plate", 206, 299, 96, "crumbs")), text: "When they looked down, the plate was empty. And Max was very, very happy." },
    ],
    questions: [
      { text: "What did Mia and Ben order?", pics: [plain("披薩", "sand", put("pizza", 200, 226, 250)), plain("湯", "sand", put("bowl", 200, 238, 190, "soup")), plain("沙拉", "sand", put("salad", 200, 240, 190))], yes: "Yes, they ordered a pizza." },
      { text: "Who ate the last slice?", pics: [plain("小狗", "sky", put("dog", 200, 246, 210, "sit")), plain("米亞", "sky", put("mia", 200, 290, 190)), plain("班", "sky", put("ben", 200, 290, 190))], yes: "Ha! Yes, it was Max." },
    ],
  },
  families: [
    { word: "fork", part: "ork", words: ["fork", "cork", "pork"] },
    { word: "plate", part: "ate", words: ["plate", "late", "skate"] },
    { word: "chair", part: "air", words: ["chair", "hair", "fair"] },
    { word: "knife", part: "ife", words: ["knife", "wife", "life"] },
    { word: "menu", part: "en", words: ["menu", "ten", "pen"] },
  ],
  spell: {
    menu: ["venue", "mean"],
    water: ["waiter", "later"],
    coffee: ["office", "copy"],
    plate: ["place", "plane"],
    fork: ["work", "form"],
    knife: ["knit", "wife"],
    pizza: ["plaza", "puzzle"],
    soup: ["soap", "soul"],
    salad: ["solid", "ballad"],
    chair: ["chain", "hair"],
  },
  checks: [
    { text: "The glass is empty.", pics: [plain("空的玻璃杯", "sky", put("water", 200, 262, 124, "empty")), plain("裝了水的玻璃杯", "sky", put("water", 200, 262, 124)), plain("一杯咖啡", "sky", put("coffee", 200, 250, 200))], yes: "Yes. There's no water in it." },
    { text: "The pizza is on the chair.", pics: [plain("披薩在椅子上", "mint", put("chair", 200, 290, 140), put("pizza", 200, 192, 130)), plain("披薩在桌子上", "mint", ...pizzaOn()), plain("湯在椅子上", "mint", put("chair", 200, 290, 140), put("bowl", 200, 190, 104, "soup"))], yes: "Yes. Who put it there?" },
    { text: "She doesn't like salad.", pics: [plain("米亞不喜歡沙拉", "sand", sad("mia"), put("salad", 302, 262, 124)), plain("班不喜歡沙拉", "sand", sad("ben"), put("salad", 302, 262, 124)), plain("米亞不喜歡湯", "sand", sad("mia"), put("bowl", 302, 262, 124, "soup"))], yes: "Yes. Look at her face! No salad for Mia." },
    { text: "There are two forks and one knife.", pics: [cutlery(2, 1), cutlery(1, 2), cutlery(1, 1)], yes: "Yes. Two forks, one knife." },
  ],
};
