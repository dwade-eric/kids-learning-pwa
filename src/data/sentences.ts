export interface SentenceEntry {
  id: string
  text: string
  translation: string
  emoji: string
}

export const SENTENCES_PER_ROUND = 7

export const SENTENCES: SentenceEntry[] = [
  { id: 's-01', text: 'I like red apples.', translation: '我喜欢红苹果。', emoji: '🍎' },
  { id: 's-02', text: 'Good morning, Mom!', translation: '早上好，妈妈！', emoji: '🌅' },
  { id: 's-03', text: 'This is my book.', translation: '这是我的书。', emoji: '📕' },
  { id: 's-04', text: 'The cat is cute.', translation: '这只小猫很可爱。', emoji: '🐱' },
  { id: 's-05', text: 'I can swim fast.', translation: '我能游得很快。', emoji: '🏊' },
  { id: 's-06', text: 'Look at the sun.', translation: '看那个太阳。', emoji: '☀️' },
  { id: 's-07', text: 'What is your name?', translation: '你叫什么名字？', emoji: '👋' },
  { id: 's-08', text: 'I am happy today.', translation: '我今天很开心。', emoji: '😊' },
  { id: 's-09', text: 'She has a dog.', translation: '她有一只小狗。', emoji: '🐶' },
  { id: 's-10', text: 'We go to school.', translation: '我们去上学。', emoji: '🏫' },
  { id: 's-11', text: 'I drink warm milk.', translation: '我喝温牛奶。', emoji: '🥛' },
  { id: 's-12', text: 'The bird can fly.', translation: '小鸟会飞。', emoji: '🐦' },
  { id: 's-13', text: 'My bag is blue.', translation: '我的书包是蓝色的。', emoji: '🎒' },
  { id: 's-14', text: 'Please open the door.', translation: '请打开门。', emoji: '🚪' },
  { id: 's-15', text: 'I love my family.', translation: '我爱我的家人。', emoji: '👨‍👩‍👧' },
  { id: 's-16', text: 'The fish is swimming.', translation: '小鱼正在游泳。', emoji: '🐟' },
  { id: 's-17', text: 'He plays with a ball.', translation: '他在玩球。', emoji: '⚽' },
  { id: 's-18', text: 'The cake is sweet.', translation: '这个蛋糕很甜。', emoji: '🎂' },
  { id: 's-19', text: 'Look at the moon.', translation: '看那个月亮。', emoji: '🌙' },
  { id: 's-20', text: 'I have two hands.', translation: '我有两只手。', emoji: '✋' },
  { id: 's-21', text: 'The flower is yellow.', translation: '这朵花是黄色的。', emoji: '🌻' },
  { id: 's-22', text: 'Let us read together.', translation: '我们一起读书吧。', emoji: '📚' },
  { id: 's-23', text: 'It is raining outside.', translation: '外面正在下雨。', emoji: '🌧️' },
  { id: 's-24', text: 'I eat green grapes.', translation: '我吃青葡萄。', emoji: '🍇' },
  { id: 's-25', text: 'Thank you very much.', translation: '非常感谢你。', emoji: '🙏' },
  { id: 's-26', text: 'The duck is white.', translation: '这只鸭子是白色的。', emoji: '🦆' },
  { id: 's-27', text: 'Wash your hands first.', translation: '先洗手。', emoji: '🧼' },
  { id: 's-28', text: 'I see a star.', translation: '我看见一颗星星。', emoji: '⭐' },
  { id: 's-29', text: 'Good night, sweet dreams.', translation: '晚安，好梦。', emoji: '🛌' },
  { id: 's-30', text: 'The rabbit runs fast.', translation: '兔子跑得很快。', emoji: '🐰' },
  { id: 's-31', text: 'I draw a big tree.', translation: '我画了一棵大树。', emoji: '🌳' },
  { id: 's-32', text: 'My shoes are clean.', translation: '我的鞋子很干净。', emoji: '👟' },
  { id: 's-33', text: 'Time to go home.', translation: '该回家了。', emoji: '🏠' },
  { id: 's-34', text: 'Can I help you?', translation: '我能帮你吗？', emoji: '🤝' },
  { id: 's-35', text: 'You did a great job!', translation: '你做得太棒了！', emoji: '🎉' }
]

export function pickSentenceRound(random: () => number = Math.random): SentenceEntry[] {
  const pool = [...SENTENCES]
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, SENTENCES_PER_ROUND)
}
