export interface SentenceEntry {
  id: string
  text: string
  translation: string
  emoji: string
}

export interface SentenceHistoryEntry {
  id: string
  timestamp: number
}

export interface PickSentenceRoundOptions {
  now?: number
  history?: SentenceHistoryEntry[]
  persist?: boolean
}

export const SENTENCES_PER_ROUND = 7
export const SENTENCE_HISTORY_STORAGE_KEY = 'kids_sentence_reading_history_v1'
export const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000
export const POST_WEEK_REPEAT_RATIO = 0.2
const HISTORY_RETENTION_MS = 60 * 24 * 60 * 60 * 1000

export const SENTENCES: SentenceEntry[] = [
  // Original 35 sentences (IDs preserved)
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
  { id: 's-35', text: 'You did a great job!', translation: '你做得太棒了！', emoji: '🎉' },

  // Daily routines & family (s-36 .. s-60)
  { id: 's-36', text: 'I brush my teeth.', translation: '我刷牙。', emoji: '🪥' },
  { id: 's-37', text: 'Dad makes yummy soup.', translation: '爸爸做了美味的汤。', emoji: '🍲' },
  { id: 's-38', text: 'Put on your coat.', translation: '穿上你的外套。', emoji: '🧥' },
  { id: 's-39', text: 'I wake up early.', translation: '我起得很早。', emoji: '⏰' },
  { id: 's-40', text: 'Please close the window.', translation: '请关上窗户。', emoji: '🪟' },
  { id: 's-41', text: 'My room is tidy.', translation: '我的房间很整洁。', emoji: '🧹' },
  { id: 's-42', text: 'Mom reads a story.', translation: '妈妈讲了一个故事。', emoji: '📖' },
  { id: 's-43', text: 'I help set the table.', translation: '我帮忙摆餐具。', emoji: '🍽️' },
  { id: 's-44', text: 'Turn off the light.', translation: '把灯关掉。', emoji: '💡' },
  { id: 's-45', text: 'I comb my hair.', translation: '我梳头发。', emoji: '🪮' },
  { id: 's-46', text: 'Grandma bakes fresh bread.', translation: '奶奶烤了新鲜面包。', emoji: '🍞' },
  { id: 's-47', text: 'Grandpa waters the plants.', translation: '爷爷给植物浇水。', emoji: '🪴' },
  { id: 's-48', text: 'I pack my backpack.', translation: '我整理我的书包。', emoji: '🎒' },
  { id: 's-49', text: 'Dinner is ready now.', translation: '晚饭准备好了。', emoji: '🍛' },
  { id: 's-50', text: 'I take a warm bath.', translation: '我洗了个热水澡。', emoji: '🛁' },
  { id: 's-51', text: 'My sister likes music.', translation: '我姐姐喜欢音乐。', emoji: '🎵' },
  { id: 's-52', text: 'My brother rides a bike.', translation: '我哥哥骑自行车。', emoji: '🚲' },
  { id: 's-53', text: 'We eat breakfast together.', translation: '我们一起吃早饭。', emoji: '🥞' },
  { id: 's-54', text: 'I fold my clothes.', translation: '我叠我的衣服。', emoji: '👕' },
  { id: 's-55', text: 'Look at the clock.', translation: '看看时钟。', emoji: '🕰️' },
  { id: 's-56', text: 'I drink clean water.', translation: '我喝干净的水。', emoji: '💧' },
  { id: 's-57', text: 'Put away your toys.', translation: '把你的玩具收好。', emoji: '🧸' },
  { id: 's-58', text: 'I hug my teddy bear.', translation: '我抱着我的泰迪熊。', emoji: '🧸' },
  { id: 's-59', text: 'See you tomorrow morning!', translation: '明天早上见！', emoji: '👋' },
  { id: 's-60', text: 'Have a nice day!', translation: '祝你今天愉快！', emoji: '🌈' },

  // Animals & nature (s-61 .. s-90)
  { id: 's-61', text: 'The panda eats bamboo.', translation: '熊猫吃竹子。', emoji: '🐼' },
  { id: 's-62', text: 'A frog can jump high.', translation: '青蛙能跳得很高。', emoji: '🐸' },
  { id: 's-63', text: 'The elephant is very big.', translation: '大象非常大。', emoji: '🐘' },
  { id: 's-64', text: 'Look at that little bee.', translation: '看那只小蜜蜂。', emoji: '🐝' },
  { id: 's-65', text: 'The monkey climbs the tree.', translation: '猴子爬上了树。', emoji: '🐒' },
  { id: 's-66', text: 'A butterfly has pretty wings.', translation: '蝴蝶有漂亮的翅膀。', emoji: '🦋' },
  { id: 's-67', text: 'The penguin walks on ice.', translation: '企鹅在冰上走。', emoji: '🐧' },
  { id: 's-68', text: 'The lion has a loud roar.', translation: '狮子的吼声很大。', emoji: '🦁' },
  { id: 's-69', text: 'A turtle moves very slowly.', translation: '乌龟走得很慢。', emoji: '🐢' },
  { id: 's-70', text: 'The giraffe has a long neck.', translation: '长颈鹿有长长的脖子。', emoji: '🦒' },
  { id: 's-71', text: 'Two dolphins jump in waves.', translation: '两只海豚在海浪里跳跃。', emoji: '🐬' },
  { id: 's-72', text: 'The owl wakes up at night.', translation: '猫头鹰在晚上醒来。', emoji: '🦉' },
  { id: 's-73', text: 'A red fox lives in woods.', translation: '一只红狐狸住在树林里。', emoji: '🦊' },
  { id: 's-74', text: 'The puppy wags its tail.', translation: '小狗摇着它的尾巴。', emoji: '🐕' },
  { id: 's-75', text: 'White sheep eat green grass.', translation: '白绵羊吃青草。', emoji: '🐑' },
  { id: 's-76', text: 'The sky is bright blue.', translation: '天空是湛蓝的。', emoji: '🌤️' },
  { id: 's-77', text: 'White clouds float above us.', translation: '白云在我们头顶飘浮。', emoji: '☁️' },
  { id: 's-78', text: 'I see a bright rainbow.', translation: '我看见一道明亮的彩虹。', emoji: '🌈' },
  { id: 's-79', text: 'Soft snow falls in winter.', translation: '冬天飘落着轻柔的雪花。', emoji: '❄️' },
  { id: 's-80', text: 'The wind blows the leaves.', translation: '风吹动着树叶。', emoji: '🍃' },
  { id: 's-81', text: 'Spring brings many pretty flowers.', translation: '春天带来许多漂亮的花。', emoji: '🌸' },
  { id: 's-82', text: 'Summer days are warm and sunny.', translation: '夏天的日子温暖又晴朗。', emoji: '🏖️' },
  { id: 's-83', text: 'Autumn leaves turn bright gold.', translation: '秋天的树叶变成亮金色。', emoji: '🍁' },
  { id: 's-84', text: 'The river flows to the sea.', translation: '河流流向大海。', emoji: '🌊' },
  { id: 's-85', text: 'Stars shine in the dark sky.', translation: '星星在夜空中闪烁。', emoji: '✨' },
  { id: 's-86', text: 'We plant a small seed.', translation: '我们种下一颗小种子。', emoji: '🌱' },
  { id: 's-87', text: 'The tall mountain has snow.', translation: '高山上有雪。', emoji: '🏔️' },
  { id: 's-88', text: 'Little ants work very hard.', translation: '小蚂蚁工作非常努力。', emoji: '🐜' },
  { id: 's-89', text: 'The snail carries its house.', translation: '蜗牛背着它的房子。', emoji: '🐌' },
  { id: 's-90', text: 'A whale swims in the ocean.', translation: '鲸鱼在海洋里游泳。', emoji: '🐳' },

  // Food & fruit (s-91 .. s-110)
  { id: 's-91', text: 'Bananas are yellow and soft.', translation: '香蕉又黄又软。', emoji: '🍌' },
  { id: 's-92', text: 'I want some orange juice.', translation: '我想要一些橙汁。', emoji: '🍊' },
  { id: 's-93', text: 'The watermelon is very juicy.', translation: '西瓜非常多汁。', emoji: '🍉' },
  { id: 's-94', text: 'I like hot noodle soup.', translation: '我喜欢热腾腾的面条汤。', emoji: '🍜' },
  { id: 's-95', text: 'Strawberries smell so sweet.', translation: '草莓闻起来真香甜。', emoji: '🍓' },
  { id: 's-96', text: 'We share a big pizza.', translation: '我们分享一个大披萨。', emoji: '🍕' },
  { id: 's-97', text: 'Carrots are good for eyes.', translation: '胡萝卜对眼睛有好处。', emoji: '🥕' },
  { id: 's-98', text: 'This peach is fresh and ripe.', translation: '这个桃子又新鲜又熟。', emoji: '🍑' },
  { id: 's-99', text: 'I eat rice with chopsticks.', translation: '我用筷子吃米饭。', emoji: '🍚' },
  { id: 's-100', text: 'The ice cream is cold.', translation: '冰淇淋很冰凉。', emoji: '🍦' },
  { id: 's-101', text: 'Let us make a fruit salad.', translation: '我们来做水果沙拉吧。', emoji: '🥗' },
  { id: 's-102', text: 'I like boiled eggs for breakfast.', translation: '我早饭喜欢吃水煮蛋。', emoji: '🥚' },
  { id: 's-103', text: 'The corn is sweet and yellow.', translation: '玉米又甜又黄。', emoji: '🌽' },
  { id: 's-104', text: 'Pass me the spoon, please.', translation: '请把勺子递给我。', emoji: '🥄' },
  { id: 's-105', text: 'This mango tastes really good.', translation: '这个芒果真好吃。', emoji: '🥭' },
  { id: 's-106', text: 'I eat a crunchy cookie.', translation: '我吃了一块脆脆的饼干。', emoji: '🍪' },
  { id: 's-107', text: 'Tomatoes are round and red.', translation: '西红柿又圆又红。', emoji: '🍅' },
  { id: 's-108', text: 'We drink tea after lunch.', translation: '我们午饭后喝茶。', emoji: '🍵' },
  { id: 's-109', text: 'The sandwich has fresh lettuce.', translation: '三明治里有新鲜的生菜。', emoji: '🥪' },
  { id: 's-110', text: 'Cherries are small and bright.', translation: '樱桃小小亮亮的。', emoji: '🍒' },

  // School, play & hobbies (s-111 .. s-135)
  { id: 's-111', text: 'I write with a pencil.', translation: '我用铅笔写字。', emoji: '✏️' },
  { id: 's-112', text: 'Our classroom is very bright.', translation: '我们的教室非常明亮。', emoji: '🏫' },
  { id: 's-113', text: 'I like painting with colors.', translation: '我喜欢用颜料画画。', emoji: '🎨' },
  { id: 's-114', text: 'She plays the piano well.', translation: '她钢琴弹得很好。', emoji: '🎹' },
  { id: 's-115', text: 'We sing a happy song.', translation: '我们唱一首欢快的歌。', emoji: '🎤' },
  { id: 's-116', text: 'Count from one to ten.', translation: '从一数到十。', emoji: '🔢' },
  { id: 's-117', text: 'I borrow a picture book.', translation: '我借了一本图画书。', emoji: '📚' },
  { id: 's-118', text: 'Let us fly a kite.', translation: '我们去放风筝吧。', emoji: '🪁' },
  { id: 's-119', text: 'I build a tall tower.', translation: '我搭了一座高塔。', emoji: '🧱' },
  { id: 's-120', text: 'We jump rope in the park.', translation: '我们在公园里跳绳。', emoji: '🤸' },
  { id: 's-121', text: 'He draws a smiling face.', translation: '他画了一张笑脸。', emoji: '😄' },
  { id: 's-122', text: 'My teacher is very kind.', translation: '我的老师非常亲切。', emoji: '👩‍🏫' },
  { id: 's-123', text: 'I solve a fun puzzle.', translation: '我拼好了一个有趣的拼图。', emoji: '🧩' },
  { id: 's-124', text: 'Listen carefully in class.', translation: '上课认真听讲。', emoji: '👂' },
  { id: 's-125', text: 'Raise your hand to speak.', translation: '举手发言。', emoji: '🙋' },
  { id: 's-126', text: 'I run on the playground.', translation: '我在操场上跑步。', emoji: '🏃' },
  { id: 's-127', text: 'We dance to the music.', translation: '我们跟着音乐跳舞。', emoji: '💃' },
  { id: 's-128', text: 'The balloon flies up high.', translation: '气球飞得高高的。', emoji: '🎈' },
  { id: 's-129', text: 'I make a paper plane.', translation: '我折了一架纸飞机。', emoji: '✈️' },
  { id: 's-130', text: 'She loves reading fairy tales.', translation: '她喜欢读童话故事。', emoji: '🧚' },
  { id: 's-131', text: 'We play hide and seek.', translation: '我们玩捉迷藏。', emoji: '🙈' },
  { id: 's-132', text: 'My friend shares her crayons.', translation: '我的朋友分享她的蜡笔。', emoji: '🖍️' },
  { id: 's-133', text: 'I can spell my name.', translation: '我会拼写我的名字。', emoji: '🔤' },
  { id: 's-134', text: 'The bell rings for recess.', translation: '下课铃响了。', emoji: '🔔' },
  { id: 's-135', text: 'We learn something new today.', translation: '我们今天学到了新知识。', emoji: '🌟' },

  // Travel, manners & feelings (s-136 .. s-150)
  { id: 's-136', text: 'The red train goes fast.', translation: '红色火车开得很快。', emoji: '🚆' },
  { id: 's-137', text: 'A big ship sails away.', translation: '一艘大船起航了。', emoji: '🚢' },
  { id: 's-138', text: 'We take the yellow bus.', translation: '我们乘坐黄色巴士。', emoji: '🚌' },
  { id: 's-139', text: 'Stop at the red light.', translation: '红灯停。', emoji: '🚦' },
  { id: 's-140', text: 'Hold my hand when crossing.', translation: '过马路时牵着我的手。', emoji: '🚸' },
  { id: 's-141', text: 'Excuse me, where is it?', translation: '打扰一下，它在哪里？', emoji: '🗺️' },
  { id: 's-142', text: 'I am sorry about that.', translation: '对此我很抱歉。', emoji: '💛' },
  { id: 's-143', text: 'You are my best friend.', translation: '你是我最好的朋友。', emoji: '🤗' },
  { id: 's-144', text: 'I feel proud of myself.', translation: '我为自己感到骄傲。', emoji: '🏆' },
  { id: 's-145', text: 'Do not give up easily.', translation: '不要轻易放弃。', emoji: '💪' },
  { id: 's-146', text: 'Let us take a photo.', translation: '我们来拍张照片吧。', emoji: '📸' },
  { id: 's-147', text: 'The park is full of joy.', translation: '公园里充满欢笑。', emoji: '🎡' },
  { id: 's-148', text: 'I like watching the stars.', translation: '我喜欢看星星。', emoji: '🔭' },
  { id: 's-149', text: 'Kind words make people smile.', translation: '友善的话语让人微笑。', emoji: '😊' },
  { id: 's-150', text: 'Every day is a new adventure.', translation: '每一天都是新的冒险。', emoji: '🚀' }
]

function shuffle<T>(items: T[], random: () => number): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function loadSentenceHistory(): SentenceHistoryEntry[] {
  if (typeof window === 'undefined' || !window.localStorage) return []
  try {
    const raw = window.localStorage.getItem(SENTENCE_HISTORY_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item): item is SentenceHistoryEntry =>
        Boolean(item) && typeof item.id === 'string' && typeof item.timestamp === 'number'
    )
  } catch {
    return []
  }
}

export function saveSentenceHistory(entries: SentenceHistoryEntry[], now = Date.now()) {
  if (typeof window === 'undefined' || !window.localStorage) return
  try {
    const cutoff = now - HISTORY_RETENTION_MS
    const latestById = new Map<string, number>()
    for (const entry of entries) {
      if (entry.timestamp < cutoff) continue
      const prev = latestById.get(entry.id) ?? 0
      if (entry.timestamp > prev) latestById.set(entry.id, entry.timestamp)
    }
    const serialized = Array.from(latestById.entries()).map(([id, timestamp]) => ({ id, timestamp }))
    window.localStorage.setItem(SENTENCE_HISTORY_STORAGE_KEY, JSON.stringify(serialized))
  } catch {
    // ignore storage quota errors
  }
}

/**
 * Picks a 7-sentence reading round:
 * - Strictly 0% repeats within the past 7 days (unless all 150 sentences were exhausted within 7 days)
 * - After 7 days, includes ~20% review sentences (1 of 7, never exceeding 20% budget when fresh sentences exist)
 */
export function pickSentenceRound(
  random: () => number = Math.random,
  options: PickSentenceRoundOptions = {}
): SentenceEntry[] {
  const now = options.now ?? Date.now()
  const history = options.history ?? loadSentenceHistory()
  const shouldPersist = options.persist ?? options.history === undefined

  const latestSeen = new Map<string, number>()
  for (const entry of history) {
    const prev = latestSeen.get(entry.id) ?? 0
    if (entry.timestamp > prev) latestSeen.set(entry.id, entry.timestamp)
  }

  const freshPool: SentenceEntry[] = []
  const expiredPool: SentenceEntry[] = []
  const recentPool: Array<{ entry: SentenceEntry; timestamp: number }> = []

  for (const sentence of SENTENCES) {
    const lastTs = latestSeen.get(sentence.id)
    if (lastTs === undefined) {
      freshPool.push(sentence)
    } else if (now - lastTs < SEVEN_DAYS_MS) {
      recentPool.push({ entry: sentence, timestamp: lastTs })
    } else {
      expiredPool.push(sentence)
    }
  }

  const shuffledFresh = shuffle(freshPool, random)
  const shuffledExpired = shuffle(expiredPool, random)

  // Target 20% review from >7-day-old sentences (e.g., 1 of 7) when available
  const reviewQuota = Math.max(1, Math.round(SENTENCES_PER_ROUND * POST_WEEK_REPEAT_RATIO))
  const expiredTake = Math.min(shuffledExpired.length, reviewQuota)
  const picked: SentenceEntry[] = []

  picked.push(...shuffledExpired.slice(0, expiredTake))

  const remainingForFresh = SENTENCES_PER_ROUND - picked.length
  picked.push(...shuffledFresh.slice(0, remainingForFresh))

  // If fresh pool didn't fill the round, top up with remaining >7-day-old sentences
  if (picked.length < SENTENCES_PER_ROUND && shuffledExpired.length > expiredTake) {
    picked.push(...shuffledExpired.slice(expiredTake, expiredTake + (SENTENCES_PER_ROUND - picked.length)))
  }

  // Last-resort fallback if every single sentence was seen within 7 days: take oldest-seen first
  if (picked.length < SENTENCES_PER_ROUND && recentPool.length > 0) {
    const oldestRecent = [...recentPool]
      .sort((a, b) => a.timestamp - b.timestamp)
      .map((item) => item.entry)
    picked.push(...oldestRecent.slice(0, SENTENCES_PER_ROUND - picked.length))
  }

  const round = shuffle(picked, random)

  if (shouldPersist) {
    saveSentenceHistory(
      [...history, ...round.map((s) => ({ id: s.id, timestamp: now }))],
      now
    )
  }

  return round
}
