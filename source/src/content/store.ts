import { kitchen as home, plain, put, store as shop } from "@/content/pic";
import type { SceneData } from "@/content/types";

const bubble = (x: number, y: number) => ({
  d: `M${x - 46} ${y} a46 36 0 1 1 92 0 a46 36 0 0 1 -50 36 l-20 22 l2 -24 a46 36 0 0 1 -24 -34 Z`,
  fill: "#FFFFFF",
});
const cookies = (n: number) =>
  plain(`${n} 塊餅乾`, "sand", ...Array.from({ length: n }, (_, i) => put("cookie", 200 + (i - (n - 1) / 2) * 112, 204, 104)));

export const store: SceneData = {
  id: "store",
  name: "商店",
  things: [
    { id: "orange", art: "orange", word: "orange", clue: "It's a round fruit, and you peel it.", cx: 132, base: 226, w: 88, z: 40 },
    { id: "carrot", art: "carrot", word: "carrot", clue: "It's a long vegetable. Rabbits love it.", cx: 312, base: 226, w: 150, z: 40 },
    { id: "fish", art: "fish", word: "fish", clue: "It lives in the water, and you can eat it.", cx: 512, base: 226, w: 156, z: 40 },
    { id: "cake", art: "cake", word: "cake", clue: "You eat it on your birthday.", cx: 150, base: 376, w: 130, z: 40 },
    { id: "cookie", art: "cookie", word: "cookie", clue: "It's small and sweet, and it's great with milk.", cx: 318, base: 376, w: 88, z: 40 },
    { id: "shoes", art: "shoes", word: "shoes", clue: "You wear them on your feet.", cx: 510, base: 376, w: 158, z: 40 },
    { id: "shirt", art: "shirt", word: "shirt", clue: "It has short sleeves, and you wear it with pants.", cx: 732, base: 256, w: 140, z: 40, s: "blue" },
    { id: "rosa", art: "rosa", cx: 900, base: 474, w: 214, z: 60, hollow: true },
    { id: "counter", art: "counter", cx: 820, base: 606, w: 360, z: 100, decor: true },
    { id: "bag", art: "bag", word: "bag", clue: "It's made of paper, and you carry things home in it.", cx: 712, base: 402, w: 100, z: 110 },
    { id: "money", art: "money", word: "money", clue: "You use it to buy things.", cx: 836, base: 404, w: 116, z: 110 },
    { id: "basket", art: "basket", word: "basket", clue: "You carry it around the store and put food in it.", cx: 420, base: 628, w: 204, z: 628 },
  ],
  beats: [
    { say: ["Let's go shopping!", "Here's the store."], again: ["We're out of everything!", "Do you have the shopping list?"] },
    { focus: "rosa", first: { rosa: { s: "wave" } }, say: ["Look, it's Rosa.", "Hi, Rosa!"], again: ["Good morning, Rosa! How's it going?", "Rosa knows where everything is."], then: { rosa: { s: "stand" } } },
    { focus: "basket", say: ["First, we need a basket.", "Here's a red basket.", "The basket is empty."], again: ["Grab a basket, please.", "Can you carry the basket for me?", "Is this basket big enough?"] },
    { focus: "orange", say: ["Look, an orange.", "It's a big, round orange.", "This orange smells sweet."], again: ["How much is this orange?", "Peel the orange first.", "This orange is so juicy!"] },
    { focus: "carrot", say: ["And here's a carrot.", "It's a long, crunchy carrot.", "Rabbits love carrots."], again: ["Let's get a carrot for the soup.", "This carrot is bigger than my hand!", "Eat your carrots. They're good for you."] },
    { focus: "fish", say: ["Here's a fish.", "The fish is fresh.", "We're having fish for dinner."], again: ["Is the fish fresh today?", "This fish smells like the sea.", "My cat would love this fish."] },
    { focus: "cake", say: ["Ooh, a cake!", "It's a pink cake.", "There's a cherry on the cake."], again: ["Whose birthday is it? We need a cake!", "This cake looks too good to eat.", "Who wants a piece of cake?"] },
    { focus: "cookie", say: ["And a cookie!", "It's a chocolate chip cookie.", "Can I have a cookie?"], again: ["Just one cookie, okay?", "This cookie is still warm.", "Who ate my cookie?"] },
    { focus: "shoes", say: ["Look at these shoes.", "They're blue shoes.", "I like these shoes."], again: ["Do these shoes fit?", "These shoes are on sale.", "My old shoes have holes in them."] },
    { focus: "shirt", say: ["Here's a shirt.", "It's a nice blue shirt.", "This shirt looks good on you."], again: ["Does this shirt come in red?", "This shirt is too small for me.", "You're wearing your shirt inside out!"] },
    { focus: "money", say: ["Do we have any money?", "Yes, here's the money.", "We pay with money."], again: ["I don't have enough money.", "Save your money.", "That's a lot of money!"] },
    { focus: "bag", say: ["Now we need a bag.", "It's a paper bag.", "Everything goes in the bag."], again: ["Do you want a bag for that?", "Don't put the eggs at the bottom of the bag!", "This bag is really heavy."] },
    { focus: "rosa", first: { rosa: { s: "wave" } }, say: ["Thank you, Rosa!", "Bye-bye!"], again: ["See you next time, Rosa!", "Have a good one!"] },
  ],
  doStart: { rosa: { s: "stand" } },
  acts: [
    { ask: "Put the orange in the basket.", taps: ["orange", "basket"], patches: [{}, { orange: { cx: 372, base: 536, w: 92, z: 626 } }], yes: "Good. The orange is in the basket." },
    { ask: "Put the fish in the basket, too.", taps: ["fish", "basket"], patches: [{}, { fish: { cx: 470, base: 540, w: 140, z: 627, rot: -24 } }], yes: "Great. We have an orange and a fish." },
    { ask: "Put the cookie in the bag.", taps: ["cookie", "bag"], patches: [{}, { cookie: { cx: 712, base: 324, w: 74, z: 109 } }], yes: "Yum. That's for later." },
    { ask: "Give the money to Rosa.", taps: ["money", "rosa"], patches: [{}, { money: { hide: true }, rosa: { s: "hold/money" } }], yes: "Rosa says, thank you!" },
    { ask: "Get the shoes and put them on the floor.", taps: ["shoes"], patches: [{ shoes: { cx: 170, base: 622, w: 176, z: 622 } }], yes: "Nice shoes! Try them on." },
    { ask: "Take the cake and give it to Rosa.", taps: ["cake", "rosa"], patches: [{}, { cake: { hide: true }, rosa: { s: "hold/cake" } }], yes: "Happy birthday, Rosa!" },
  ],
  sayStart: { rosa: { s: "stand" } },
  says: [
    { id: "s1", prompt: "Hi! How can I help you?", line: "I'm looking for some shoes.", reply: "Sure. They're right over there.", focus: "shoes", before: { rosa: { s: "wave" } }, after: { rosa: { s: "stand" } } },
    { id: "s2", prompt: "Can I help you find anything?", line: "No, thanks. I'm just looking.", reply: "Okay. Take your time!", focus: "rosa" },
    { id: "s3", prompt: "That shirt looks great on you.", line: "How much is it?", reply: "It's on sale. Twenty dollars.", focus: "shirt", before: { shirt: { s: "blue" } } },
    { id: "s4", prompt: "Do you like the blue one?", line: "Do you have it in red?", reply: "Let me check. Yes, here you go!", focus: "shirt", before: { shirt: { s: "blue" } }, after: { shirt: { s: "red" } } },
    { id: "s5", prompt: "These cookies are fresh.", line: "I'll take two, please.", reply: "Good choice. They're really good.", focus: "cookie" },
    { id: "s6", prompt: "Anything else?", line: "That's everything, thanks.", reply: "Okay. That's twelve dollars.", focus: "basket" },
    { id: "s7", prompt: "Do you need a bag?", line: "Yes, please. Just one.", reply: "Here you are.", focus: "bag" },
    { id: "s8", prompt: "Thank you! Have a nice day!", line: "Thanks. You, too!", reply: "Bye! See you next time.", focus: "rosa", before: { rosa: { s: "wave" } } },
  ],
  patterns: [
    {
      id: "a-an-some",
      name: "數得出來和數不出來",
      sets: [
        [
          { pic: cookies(1), text: "A cookie." },
          { pic: plain("一顆柳橙", "sand", put("orange", 200, 218, 140)), text: "An orange." },
          { pic: plain("牛奶", "sand", put("milk", 200, 240, 118)), text: "Some milk." },
        ],
        [
          { pic: plain("一根紅蘿蔔", "mint", put("carrot", 200, 190, 250)), text: "A carrot." },
          { pic: plain("一顆蛋", "mint", put("egg", 200, 218, 112)), text: "An egg." },
          { pic: plain("麵包", "mint", put("bread", 200, 216, 210)), text: "Some bread." },
        ],
      ],
      tests: [
        { pic: plain("一顆蘋果", "sky", put("apple", 200, 224, 144)), lead: "What's this?", options: ["It's an apple.", "It's a apple."] },
        { pic: plain("米亞拿著麵包", "sand", put("mia", 200, 288, 196, "hold/bread")), lead: "What do we need?", options: ["We need some bread.", "We need a bread."] },
        { pic: plain("一隻橘色獨眼小生物", "rose", put("oggle", 200, 252, 180)), lead: "Look! What's this?", options: ["It's an oggle.", "It's a oggle."] },
        { pic: plain("錢", "mint", put("money", 200, 214, 220)), lead: "What do you need?", options: ["I need some money.", "I need a money."] },
      ],
      rule: "一個一個數的，用 a；後面的字以母音的聲音開頭，改用 an；不一個一個數的，像牛奶、麵包和錢，用 some。",
    },
    {
      id: "a-the",
      name: "第一次提到和大家都知道",
      sets: [
        [
          { pic: plain("有一隻狗", "sky", put("dog", 200, 246, 220, "stand")), text: "There's a dog." },
          { pic: plain("那隻狗在吃東西", "sky", put("dog", 160, 246, 220, "sniff"), put("bowl", 334, 252, 96)), text: "The dog is hungry." },
        ],
        [
          { pic: plain("米亞有一個風箏", "mint", put("mia", 200, 288, 190, "hold/kite")), text: "Mia has a kite." },
          { pic: plain("風箏飛得很高", "mint", { d: "M148 170 Q214 180 264 130", c: "#6B5A4A", sw: 3 }, put("kite", 276, 132, 66, "", { rot: 14 }), put("mia", 92, 290, 130, "point")), text: "The kite is very high." },
        ],
        [
          { pic: plain("我看到一隻鳥", "sand", put("bird", 200, 220, 170)), text: "I see a bird." },
          { pic: birdSinging(), text: "The bird is singing." },
        ],
      ],
      tests: [
        { pic: plain("一隻貓在睡覺", "rose", put("cat", 200, 228, 290, "sleep")), lead: "Look, there's a cat!", options: ["The cat is sleeping.", "A cat is sleeping."] },
        { pic: plain("一件紅色上衣", "sky", put("shirt", 200, 244, 190, "red")), lead: "Ben bought a shirt.", options: ["The shirt is red.", "A shirt is red."] },
        { pic: plain("一扇門", "sand", put("door", 200, 288, 126)), lead: "Knock, knock! Somebody's here.", options: ["Open the door, please.", "Open a door, please."] },
        { pic: plain("球在箱子裡", "mint", put("ball", 200, 170, 104), put("box", 200, 256, 200, "open")), lead: "I have a box and a ball.", options: ["The ball is in the box.", "A ball is in a box."] },
      ],
      rule: "第一次提到，用 a；兩個人都知道是哪一個了，就用 the。",
    },
  ],
  talk: {
    who: "rosa",
    crop: [52, 80, 560],
    extras: [put("counter", 200, 520, 500), put("bag", 66, 226, 74), put("money", 338, 226, 84)],
    first: "a",
    turns: {
      a: {
        text: "Hi there! Can I help you find anything?",
        pose: "wave",
        replies: [
          { text: "Yes, I'm looking for some shoes.", next: "b1" },
          { text: "No, thanks. I'm just looking.", next: "b2" },
          { text: "Yes, I can.", react: "Oh, great! But what can I get for you?" },
        ],
      },
      b1: {
        text: "Sure. What size are you?",
        pose: "hold/shoes",
        replies: [
          { text: "I'm a seven, I think.", next: "c1" },
          { text: "I'm not sure. Can I try these on?", next: "c1" },
          { text: "I'm twenty-five years old.", react: "Nice! But I mean your shoe size." },
        ],
      },
      b2: {
        text: "Take your time. Oh, the cookies are fresh today!",
        pose: "point",
        replies: [
          { text: "Ooh, can I try one?", next: "c2" },
          { text: "They smell amazing.", next: "c2" },
          { text: "My shoes are fresh, too.", react: "Fresh shoes? Ha! You're funny. Try a cookie." },
        ],
      },
      c1: {
        text: "Here you go. How do they feel?",
        pose: "give/shoes",
        replies: [
          { text: "They're a little tight.", next: "d1" },
          { text: "They're perfect!", next: "d" },
          { text: "They feel sad.", react: "Sad? Ha! I mean, are they too big or too small?" },
        ],
      },
      c2: {
        text: "Here you go. What do you think?",
        pose: "give/cookie",
        replies: [
          { text: "It's delicious! I'll take five.", next: "d" },
          { text: "It's a little too sweet for me.", next: "d2" },
          { text: "I think it's Monday.", react: "Monday? I mean the cookie! Do you like it?" },
        ],
      },
      d: {
        text: "Great! Anything else?",
        pose: "stand",
        replies: [
          { text: "That's everything, thanks.", next: "e" },
          { text: "Oh, and a bag, please.", next: "e" },
          { text: "Me too.", react: "You too? I mean, do you need anything else?" },
        ],
      },
      d1: {
        text: "Let me get you a bigger size. There, that's better. Anything else?",
        pose: "hold/shoes",
        replies: [
          { text: "That's everything, thanks.", next: "e" },
          { text: "Oh, and a bag, please.", next: "e" },
          { text: "Me too.", react: "You too? I mean, do you need anything else?" },
        ],
      },
      d2: {
        text: "That's okay! Try this bread. It's not sweet at all. Anything else?",
        pose: "hold/bread",
        replies: [
          { text: "That's everything, thanks.", next: "e" },
          { text: "Oh, and a bag, please.", next: "e" },
          { text: "Me too.", react: "You too? I mean, do you need anything else?" },
        ],
      },
      e: {
        text: "Okay. That's twelve dollars, please.",
        pose: "stand",
        replies: [
          { text: "Here you go.", next: "f1" },
          { text: "Can I pay by card?", next: "f2" },
        ],
      },
      f1: {
        text: "Thank you! Have a great day!",
        pose: "wave",
        replies: [
          { text: "You, too!", next: "g" },
          { text: "Thanks! See you!", next: "g" },
          { text: "No, I don't.", react: "Aww! I hope your day gets better." },
        ],
      },
      f2: {
        text: "Sure! There, all done. Have a great day!",
        pose: "wave",
        replies: [
          { text: "You, too!", next: "g" },
          { text: "Thanks! See you!", next: "g" },
          { text: "No, I don't.", react: "Aww! I hope your day gets better." },
        ],
      },
      g: { text: "Bye! Come back soon!", pose: "wave", replies: [] },
    },
  },
  story: {
    title: "Just Milk",
    pages: [
      { pic: shop("班和米亞在商店，想著牛奶", put("ben", 122, 290, 176, "point"), put("mia", 300, 290, 172), bubble(214, 70), put("milk", 214, 98, 36)), text: "Ben and Mia went to the store. \"We need milk,\" said Ben. \"Just milk.\"" },
      { pic: shop("米亞指著柳橙", put("orange", 238, 90, 52), put("orange", 296, 90, 52), put("orange", 354, 90, 52), put("mia", 124, 290, 180, "point")), text: "\"Look! Oranges!\" said Mia. So they got some oranges." },
      { pic: shop("班抱著蛋糕", put("ben", 136, 290, 182, "hold/cake"), put("orange", 270, 226, 50), put("orange", 320, 224, 50), put("basket", 296, 290, 130)), text: "\"Look! A cake!\" said Ben. So they got a cake." },
      { pic: shop("裝得滿滿的籃子", put("cake", 142, 172, 104), put("fish", 256, 130, 136, "", { rot: -58 }), put("orange", 212, 168, 66), put("cookie", 284, 170, 56), put("basket", 206, 288, 240)), text: "\"Look! Cookies!\" said Mia. \"Look! Fish!\" said Ben. The basket got very, very heavy." },
      { pic: home("桌上放著柳橙、蛋糕、餅乾和魚", put("table", 200, 296, 370), put("orange", 84, 168, 56), put("cake", 168, 172, 92), put("cookie", 246, 168, 54), put("fish", 326, 170, 96)), text: "At home, they opened the bags. Oranges. Cake. Cookies. Fish." },
      { pic: home("米亞看著班，想著牛奶", put("mia", 104, 290, 176, "wow"), put("ben", 300, 290, 176, "sad"), bubble(206, 66), put("milk", 206, 94, 36)), text: "Mia looked at Ben. \"Ben?\" she said. \"Where's the milk?\"" },
    ],
    questions: [
      { text: "What did they need?", pics: [plain("牛奶", "sky", put("milk", 200, 250, 126)), plain("蛋糕", "sky", put("cake", 200, 240, 190)), plain("柳橙", "sky", put("orange", 200, 228, 150))], yes: "Yes. They just needed milk!" },
      { text: "Who wanted the cake?", pics: [plain("班", "sand", put("ben", 200, 290, 190)), plain("米亞", "sand", put("mia", 200, 290, 190)), plain("小狗", "sand", put("dog", 200, 244, 210, "sit"))], yes: "Right, it was Ben." },
    ],
  },
  families: [
    { word: "cake", part: "ake", words: ["cake", "make", "lake"] },
    { word: "fish", part: "ish", words: ["fish", "dish", "wish"] },
    { word: "bag", part: "ag", words: ["bag", "tag", "flag"] },
    { word: "cookie", part: "ook", words: ["cookie", "book", "look"] },
    { word: "shirt", part: "sh", words: ["shirt", "shoes", "shop"] },
  ],
  spell: {
    orange: ["arrange", "strange"],
    carrot: ["parrot", "carry"],
    fish: ["dish", "fist"],
    cake: ["lake", "cook"],
    cookie: ["cooking", "rookie"],
    shoes: ["shows", "choose"],
    shirt: ["short", "skirt"],
    bag: ["big", "back"],
    money: ["monkey", "many"],
    basket: ["blanket", "biscuit"],
  },
  checks: [
    { text: "The fish is in the basket.", pics: [plain("魚在籃子裡", "sky", put("fish", 204, 172, 170, "", { rot: -18 }), put("basket", 200, 274, 210)), plain("魚在盤子上", "sky", put("plate", 200, 226, 260), put("fish", 200, 196, 180)), plain("魚在紙袋裡", "sky", put("fish", 204, 122, 140, "", { rot: -60 }), put("bag", 200, 284, 150))], yes: "Yes. The fish is in the basket." },
    { text: "The shirt is blue.", pics: [plain("藍色上衣", "sand", put("shirt", 200, 244, 190, "blue")), plain("紅色上衣", "sand", put("shirt", 200, 244, 190, "red")), plain("藍色鞋子", "sand", put("shoes", 200, 226, 230))], yes: "Yes. It's a blue shirt." },
    { text: "Ben has some money.", pics: [plain("班拿著錢", "mint", put("ben", 200, 290, 190, "hold/money")), plain("米亞拿著錢", "mint", put("mia", 200, 290, 190, "hold/money")), plain("班拿著蛋糕", "mint", put("ben", 200, 290, 190, "hold/cake"))], yes: "Yes. He has some money." },
    { text: "There's only one cookie.", pics: [cookies(1), cookies(3), cookies(2)], yes: "Yes. Just one cookie." },
  ],
};

function birdSinging() {
  return plain(
    "鳥在唱歌",
    "sand",
    put("bird", 180, 220, 170),
    { d: "M300 96 v44 M300 96 l22 -6 v42 M348 128 v36 M348 128 l18 -5", c: "#D9483B", sw: 5 },
    { d: "M282 142 a10 8 0 1 0 20 0 a10 8 0 1 0 -20 0 M304 134 a10 8 0 1 0 20 0 a10 8 0 1 0 -20 0 M330 166 a10 8 0 1 0 20 0 a10 8 0 1 0 -20 0", fill: "#D9483B" },
  );
}
