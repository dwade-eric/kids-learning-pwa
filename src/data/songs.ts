export interface SongLine {
  text: string
  translation: string
}

export interface SongEntry {
  id: string
  title: string
  chineseTitle: string
  emoji: string
  lines: SongLine[]
}

export const SONGS: SongEntry[] = [
  {
    id: 'song-01',
    title: 'Twinkle, Twinkle, Little Star',
    chineseTitle: '一闪一闪小星星',
    emoji: '⭐',
    lines: [
      { text: 'Twinkle, twinkle, little star.', translation: '一闪一闪小星星。' },
      { text: 'How I wonder what you are.', translation: '我真想知道你是什么。' },
      { text: 'Up above the world so high.', translation: '高高挂在世界之上。' },
      { text: 'Like a diamond in the sky.', translation: '像天空中一颗钻石。' }
    ]
  },
  {
    id: 'song-02',
    title: 'The ABC Song',
    chineseTitle: '字母歌',
    emoji: '🔤',
    lines: [
      { text: 'A B C D E F G.', translation: 'A B C D E F G。' },
      { text: 'H I J K L M N O P.', translation: 'H I J K L M N O P。' },
      { text: 'Q R S T U V W X Y Z.', translation: 'Q R S T U V W X Y Z。' },
      { text: 'Now I know my A B C.', translation: '现在我认识字母啦。' },
      { text: 'Next time will you sing with me?', translation: '下次愿意和我一起唱吗？' }
    ]
  },
  {
    id: 'song-03',
    title: 'Happy Birthday to You',
    chineseTitle: '生日快乐歌',
    emoji: '🎂',
    lines: [
      { text: 'Happy birthday to you.', translation: '祝你生日快乐。' },
      { text: 'Happy birthday to you.', translation: '祝你生日快乐。' },
      { text: 'Happy birthday, dear friend.', translation: '祝亲爱的朋友生日快乐。' },
      { text: 'Happy birthday to you.', translation: '祝你生日快乐。' }
    ]
  },
  {
    id: 'song-04',
    title: 'Row, Row, Row Your Boat',
    chineseTitle: '划小船',
    emoji: '🚣',
    lines: [
      { text: 'Row, row, row your boat.', translation: '划呀划呀划小船。' },
      { text: 'Gently down the stream.', translation: '轻轻顺着小溪漂。' },
      { text: 'Merrily, merrily, merrily, merrily.', translation: '快快乐乐真开心。' },
      { text: 'Life is but a dream.', translation: '生活就像美梦一样。' }
    ]
  },
  {
    id: 'song-05',
    title: 'Mary Had a Little Lamb',
    chineseTitle: '玛丽有只小羊羔',
    emoji: '🐑',
    lines: [
      { text: 'Mary had a little lamb.', translation: '玛丽有只小羊羔。' },
      { text: 'Its fleece was white as snow.', translation: '它的羊毛像雪一样白。' },
      { text: 'Everywhere that Mary went.', translation: '无论玛丽走到哪里。' },
      { text: 'The lamb was sure to go.', translation: '小羊一定会跟着去。' }
    ]
  },
  {
    id: 'song-06',
    title: 'Baa, Baa, Black Sheep',
    chineseTitle: '咩咩黑绵羊',
    emoji: '🐏',
    lines: [
      { text: 'Baa, baa, black sheep.', translation: '咩咩黑绵羊。' },
      { text: 'Have you any wool?', translation: '你有没有羊毛呀？' },
      { text: 'Yes sir, yes sir.', translation: '有的先生，有的先生。' },
      { text: 'Three bags full.', translation: '满满三大袋。' }
    ]
  },
  {
    id: 'song-07',
    title: 'Head, Shoulders, Knees and Toes',
    chineseTitle: '头、肩膀、膝盖和脚趾',
    emoji: '🙋',
    lines: [
      { text: 'Head, shoulders, knees and toes.', translation: '头、肩膀、膝盖和脚趾。' },
      { text: 'Knees and toes.', translation: '膝盖和脚趾。' },
      { text: 'Eyes and ears and mouth and nose.', translation: '眼睛、耳朵、嘴巴和鼻子。' },
      { text: 'Head, shoulders, knees and toes.', translation: '头、肩膀、膝盖和脚趾。' }
    ]
  },
  {
    id: 'song-08',
    title: 'If You Are Happy',
    chineseTitle: '幸福拍手歌',
    emoji: '👏',
    lines: [
      { text: 'If you are happy and you know it.', translation: '如果你感到幸福并且你知道。' },
      { text: 'Clap your hands.', translation: '就拍拍你的手。' },
      { text: 'If you are happy and you know it.', translation: '如果你感到幸福并且你知道。' },
      { text: 'Stomp your feet.', translation: '就跺跺你的脚。' }
    ]
  },
  {
    id: 'song-09',
    title: 'Old MacDonald Had a Farm',
    chineseTitle: '老麦克唐纳的农场',
    emoji: '🚜',
    lines: [
      { text: 'Old MacDonald had a farm.', translation: '老麦克唐纳有个农场。' },
      { text: 'And on his farm he had a cow.', translation: '他的农场里有一头奶牛。' },
      { text: 'With a moo moo here.', translation: '这里哞哞叫。' },
      { text: 'And a moo moo there.', translation: '那里哞哞叫。' }
    ]
  },
  {
    id: 'song-10',
    title: 'The Wheels on the Bus',
    chineseTitle: '公交车上的轮子',
    emoji: '🚌',
    lines: [
      { text: 'The wheels on the bus go round and round.', translation: '公交车的轮子转呀转。' },
      { text: 'Round and round, round and round.', translation: '转呀转，转呀转。' },
      { text: 'The wheels on the bus go round and round.', translation: '公交车的轮子转呀转。' },
      { text: 'All through the town.', translation: '开遍整个小镇。' }
    ]
  },
  {
    id: 'song-11',
    title: 'Rain, Rain, Go Away',
    chineseTitle: '雨呀雨呀快走开',
    emoji: '🌧️',
    lines: [
      { text: 'Rain, rain, go away.', translation: '雨呀雨呀快走开。' },
      { text: 'Come again another day.', translation: '改天再来下吧。' },
      { text: 'Little children want to play.', translation: '小朋友们想出去玩。' },
      { text: 'Rain, rain, go away.', translation: '雨呀雨呀快走开。' }
    ]
  },
  {
    id: 'song-12',
    title: 'Five Little Ducks',
    chineseTitle: '五只小鸭子',
    emoji: '🦆',
    lines: [
      { text: 'Five little ducks went out one day.', translation: '一天五只小鸭子出去玩。' },
      { text: 'Over the hill and far away.', translation: '翻过小山走到很远。' },
      { text: 'Mother duck said quack quack quack.', translation: '鸭妈妈喊嘎嘎嘎。' },
      { text: 'And four little ducks came back.', translation: '四只小鸭子游了回来。' }
    ]
  },
  {
    id: 'song-13',
    title: 'Itsy Bitsy Spider',
    chineseTitle: '小蜘蛛',
    emoji: '🕷️',
    lines: [
      { text: 'The itsy bitsy spider went up the water spout.', translation: '小小的蜘蛛爬上了水管。' },
      { text: 'Down came the rain and washed the spider out.', translation: '下雨了把小蜘蛛冲了下来。' },
      { text: 'Out came the sun and dried up all the rain.', translation: '太阳出来晒干了所有的雨水。' },
      { text: 'The itsy bitsy spider went up the spout again.', translation: '小蜘蛛又重新爬上了水管。' }
    ]
  },
  {
    id: 'song-14',
    title: 'London Bridge Is Falling Down',
    chineseTitle: '伦敦桥要倒了',
    emoji: '🌉',
    lines: [
      { text: 'London Bridge is falling down.', translation: '伦敦桥要倒下来啦。' },
      { text: 'Falling down, falling down.', translation: '倒下来，倒下来。' },
      { text: 'London Bridge is falling down.', translation: '伦敦桥要倒下来啦。' },
      { text: 'My fair lady.', translation: '我美丽的女士。' }
    ]
  },
  {
    id: 'song-15',
    title: 'Humpty Dumpty',
    chineseTitle: '胖墩儿蛋',
    emoji: '🥚',
    lines: [
      { text: 'Humpty Dumpty sat on a wall.', translation: '胖墩儿蛋坐在墙头上。' },
      { text: 'Humpty Dumpty had a great fall.', translation: '胖墩儿蛋重重摔了一跤。' },
      { text: 'All the king horses and all the king men.', translation: '国王所有的马和士兵。' },
      { text: 'Could not put Humpty together again.', translation: '都没办法把他拼回原样。' }
    ]
  },
  {
    id: 'song-16',
    title: 'Are You Sleeping',
    chineseTitle: '你在睡觉吗（两只老虎调）',
    emoji: '🔔',
    lines: [
      { text: 'Are you sleeping, are you sleeping?', translation: '你在睡觉吗，你在睡觉吗？' },
      { text: 'Brother John, Brother John.', translation: '约翰兄弟，约翰兄弟。' },
      { text: 'Morning bells are ringing.', translation: '清晨的钟声敲响啦。' },
      { text: 'Ding dang dong, ding dang dong.', translation: '叮当咚，叮当咚。' }
    ]
  },
  {
    id: 'song-17',
    title: 'You Are My Sunshine',
    chineseTitle: '你是我的阳光',
    emoji: '☀️',
    lines: [
      { text: 'You are my sunshine, my only sunshine.', translation: '你是我的阳光，我唯一的阳光。' },
      { text: 'You make me happy when skies are gray.', translation: '天空阴沉时你让我开心。' },
      { text: 'You will never know how much I love you.', translation: '你永远不知道我有多爱你。' },
      { text: 'Please do not take my sunshine away.', translation: '请不要带走我的阳光。' }
    ]
  },
  {
    id: 'song-18',
    title: 'Five Little Monkeys',
    chineseTitle: '五只小猴子',
    emoji: '🐒',
    lines: [
      { text: 'Five little monkeys jumping on the bed.', translation: '五只小猴子在床上跳。' },
      { text: 'One fell off and bumped his head.', translation: '一只掉下来撞到了头。' },
      { text: 'Mama called the doctor and the doctor said.', translation: '妈妈叫来医生，医生说。' },
      { text: 'No more monkeys jumping on the bed.', translation: '不许小猴子再在床上跳啦。' }
    ]
  },
  {
    id: 'song-19',
    title: 'Hickory Dickory Dock',
    chineseTitle: '滴答滴答钟',
    emoji: '🕰️',
    lines: [
      { text: 'Hickory dickory dock.', translation: '滴答滴答钟声响。' },
      { text: 'The mouse ran up the clock.', translation: '小老鼠爬上了大座钟。' },
      { text: 'The clock struck one.', translation: '大座钟敲了一点钟。' },
      { text: 'The mouse ran down.', translation: '小老鼠赶紧跑下来。' }
    ]
  },
  {
    id: 'song-20',
    title: 'Good Morning to You',
    chineseTitle: '早安歌',
    emoji: '🌅',
    lines: [
      { text: 'Good morning to you.', translation: '祝你早安。' },
      { text: 'Good morning to you.', translation: '祝你早安。' },
      { text: 'We are all in our places.', translation: '我们都坐好啦。' },
      { text: 'With bright shiny faces.', translation: '带着灿烂的小笑脸。' }
    ]
  }
]
