export interface ListeningSceneOption {
  id: string
  visual: string
  caption: string
}

export interface ListeningQuestion {
  id: string
  audioText: string
  translation: string
  answerId: string
  options: [ListeningSceneOption, ListeningSceneOption, ListeningSceneOption]
}

export const LISTENING_ROUND_SIZE = 8

export const LISTENING_BANK: ListeningQuestion[] = [
  {
    id: 'ls-01',
    audioText: 'I see two cute cats and one red apple.',
    translation: '我看见两只可爱的小猫和一个红苹果。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '🐱🐱 🍎', caption: '两只猫 + 红苹果' },
      { id: 'b', visual: '🐶🐶 🍎', caption: '两只狗 + 红苹果' },
      { id: 'c', visual: '🐱 🍌🍌', caption: '一只猫 + 两根香蕉' }
    ]
  },
  {
    id: 'ls-02',
    audioText: 'The yellow duck is swimming in the rain.',
    translation: '黄色的小鸭子在雨中游泳。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '🦆 🌧️', caption: '小鸭子 + 下雨' },
      { id: 'b', visual: '🦆 ☀️', caption: '小鸭子 + 太阳' },
      { id: 'c', visual: '🐸 🌧️', caption: '小青蛙 + 下雨' }
    ]
  },
  {
    id: 'ls-03',
    audioText: 'I want three strawberries and a glass of milk.',
    translation: '我想要三颗草莓和一杯牛奶。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '🍓🍓🍓 🥛', caption: '三颗草莓 + 牛奶' },
      { id: 'b', visual: '🍓🍓 🥛', caption: '两颗草莓 + 牛奶' },
      { id: 'c', visual: '🍎🍎🍎 🎂', caption: '三个苹果 + 蛋糕' }
    ]
  },
  {
    id: 'ls-04',
    audioText: 'Look at the big sun and the green tree.',
    translation: '看那个大太阳和绿色的树。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '☀️ 🌳', caption: '太阳 + 绿树' },
      { id: 'b', visual: '🌙 🌳', caption: '月亮 + 绿树' },
      { id: 'c', visual: '☀️ 🌻', caption: '太阳 + 向日葵' }
    ]
  },
  {
    id: 'ls-05',
    audioText: 'A happy rabbit is eating a sweet cake.',
    translation: '一只开心的兔子正在吃甜甜的蛋糕。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '🐰 🎂', caption: '小兔子 + 蛋糕' },
      { id: 'b', visual: '🐰 🥕', caption: '小兔子 + 胡萝卜' },
      { id: 'c', visual: '🐼 🎂', caption: '熊猫 + 蛋糕' }
    ]
  },
  {
    id: 'ls-06',
    audioText: 'She goes to school with a blue bag and a red book.',
    translation: '她带着书包和红书本去上学。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '🎒 📕 🏫', caption: '书包 + 红书 + 学校' },
      { id: 'b', visual: '🎒 ✏️ 🏠', caption: '书包 + 铅笔 + 家' },
      { id: 'c', visual: '⚽ 📕 🏫', caption: '足球 + 红书 + 学校' }
    ]
  },
  {
    id: 'ls-07',
    audioText: 'There are two bright stars next to the moon.',
    translation: '月亮旁边有两颗明亮的星星。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '🌙 ⭐⭐', caption: '月亮 + 两颗星' },
      { id: 'b', visual: '🌙 ⭐', caption: '月亮 + 一颗星' },
      { id: 'c', visual: '☀️ ⭐⭐', caption: '太阳 + 两颗星' }
    ]
  },
  {
    id: 'ls-08',
    audioText: 'The little bird flies over the tall house.',
    translation: '小鸟飞过高高的房子。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '🐦 🏠', caption: '小鸟 + 房子' },
      { id: 'b', visual: '✈️ 🏠', caption: '飞机 + 房子' },
      { id: 'c', visual: '🐦 ⛵', caption: '小鸟 + 小船' }
    ]
  },
  {
    id: 'ls-09',
    audioText: 'He plays with a soccer ball and a toy robot.',
    translation: '他在玩足球和玩具机器人。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '⚽ 🤖', caption: '足球 + 机器人' },
      { id: 'b', visual: '⚽ 🧸', caption: '足球 + 小熊' },
      { id: 'c', visual: '🪁 🤖', caption: '风筝 + 机器人' }
    ]
  },
  {
    id: 'ls-10',
    audioText: 'My father drives a red car to the park.',
    translation: '我爸爸开着红色小汽车去公园。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '👨 🚗', caption: '爸爸 + 红汽车' },
      { id: 'b', visual: '👩 🚗', caption: '妈妈 + 红汽车' },
      { id: 'c', visual: '👨 🚂', caption: '爸爸 + 火车' }
    ]
  },
  {
    id: 'ls-11',
    audioText: 'Three green frogs are sitting near a flower.',
    translation: '三只绿色青蛙坐在一朵花旁边。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '🐸🐸🐸 🌻', caption: '三只青蛙 + 花' },
      { id: 'b', visual: '🐸🐸 🌻', caption: '两只青蛙 + 花' },
      { id: 'c', visual: '🐢🐢🐢 🌻', caption: '三只乌龟 + 花' }
    ]
  },
  {
    id: 'ls-12',
    audioText: 'For breakfast, I have an egg and warm bread.',
    translation: '早餐我吃一个鸡蛋和温热的面包。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '🥚 🍞', caption: '鸡蛋 + 面包' },
      { id: 'b', visual: '🥚 🍜', caption: '鸡蛋 + 面条' },
      { id: 'c', visual: '🧀 🍞', caption: '奶酪 + 面包' }
    ]
  },
  {
    id: 'ls-13',
    audioText: 'The white boat is sailing with two blue fish.',
    translation: '白色小船和两条蓝色小鱼一起航行。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '⛵ 🐟🐟', caption: '小船 + 两条鱼' },
      { id: 'b', visual: '⛵ 🐟', caption: '小船 + 一条鱼' },
      { id: 'c', visual: '🚂 🐟🐟', caption: '火车 + 两条鱼' }
    ]
  },
  {
    id: 'ls-14',
    audioText: 'Please put the yellow banana inside the box.',
    translation: '请把黄色香蕉放进盒子里。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '🍌 📦', caption: '香蕉 + 盒子' },
      { id: 'b', visual: '🍐 📦', caption: '梨 + 盒子' },
      { id: 'c', visual: '🍌 🥤', caption: '香蕉 + 杯子' }
    ]
  },
  {
    id: 'ls-15',
    audioText: 'A little girl has a pink flower and a kite.',
    translation: '一个小女孩拿着粉色花朵和风筝。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '👧 🌷 🪁', caption: '女孩 + 花 + 风筝' },
      { id: 'b', visual: '👦 🌷 🪁', caption: '男孩 + 花 + 风筝' },
      { id: 'c', visual: '👧 🎈 🪁', caption: '女孩 + 气球 + 风筝' }
    ]
  },
  {
    id: 'ls-16',
    audioText: 'Look at the clock! It is time for soup and rice.',
    translation: '看时钟！该吃汤和米饭了。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '⏰ 🥣 🍚', caption: '时钟 + 汤 + 米饭' },
      { id: 'b', visual: '⏰ 🍕 🍚', caption: '时钟 + 披萨 + 米饭' },
      { id: 'c', visual: '⏰ 🥣 🍜', caption: '时钟 + 汤 + 面条' }
    ]
  },
  {
    id: 'ls-17',
    audioText: 'I love purple grapes and sweet watermelon.',
    translation: '我喜欢紫葡萄和甜甜的西瓜。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '🍇 🍉', caption: '葡萄 + 西瓜' },
      { id: 'b', visual: '🍇 🍎', caption: '葡萄 + 苹果' },
      { id: 'c', visual: '🍓 🍉', caption: '草莓 + 西瓜' }
    ]
  },
  {
    id: 'ls-18',
    audioText: 'The slow turtle is looking at a butterfly.',
    translation: '慢慢的乌龟正在看一只蝴蝶。',
    answerId: 'a',
    options: [
      { id: 'a', visual: '🐢 🦋', caption: '乌龟 + 蝴蝶' },
      { id: 'b', visual: '🐢 🐝', caption: '乌龟 + 蜜蜂' },
      { id: 'c', visual: '🐰 🦋', caption: '兔子 + 蝴蝶' }
    ]
  }
]

function shuffle<T>(items: T[], random: () => number): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function pickListeningRound(random: () => number = Math.random): ListeningQuestion[] {
  return shuffle(LISTENING_BANK, random)
    .slice(0, LISTENING_ROUND_SIZE)
    .map((q) => ({
      ...q,
      options: shuffle([...q.options], random) as [ListeningSceneOption, ListeningSceneOption, ListeningSceneOption]
    }))
}
