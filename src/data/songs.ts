export type MelodyNote = [note: string, beats: number]

export interface SongLine {
  text: string
  translation: string
  notes: MelodyNote[]
}

export interface SongEntry {
  id: string
  title: string
  chineseTitle: string
  emoji: string
  bpm: number
  lines: SongLine[]
}

export const SONGS: SongEntry[] = [
  {
    id: 'song-01',
    title: 'Twinkle, Twinkle, Little Star',
    chineseTitle: '一闪一闪小星星',
    emoji: '⭐',
    bpm: 86,
    lines: [
      {
        text: 'Twinkle, twinkle, little star.',
        translation: '一闪一闪小星星。',
        notes: [['C4', 1], ['C4', 1], ['G4', 1], ['G4', 1], ['A4', 1], ['A4', 1], ['G4', 2]]
      },
      {
        text: 'How I wonder what you are.',
        translation: '我真想知道你是什么。',
        notes: [['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 1], ['D4', 1], ['C4', 2]]
      },
      {
        text: 'Up above the world so high.',
        translation: '高高挂在世界之上。',
        notes: [['G4', 1], ['G4', 1], ['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 2]]
      },
      {
        text: 'Like a diamond in the sky.',
        translation: '像天空中一颗钻石。',
        notes: [['G4', 1], ['G4', 1], ['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 2]]
      }
    ]
  },
  {
    id: 'song-02',
    title: 'The ABC Song',
    chineseTitle: '字母歌',
    emoji: '🔤',
    bpm: 88,
    lines: [
      {
        text: 'A B C D E F G.',
        translation: 'A B C D E F G。',
        notes: [['C4', 1], ['C4', 1], ['G4', 1], ['G4', 1], ['A4', 1], ['A4', 1], ['G4', 2]]
      },
      {
        text: 'H I J K L M N O P.',
        translation: 'H I J K L M N O P。',
        notes: [['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 0.5], ['D4', 0.5], ['D4', 0.5], ['D4', 0.5], ['C4', 2]]
      },
      {
        text: 'Q R S T U V W X Y Z.',
        translation: 'Q R S T U V W X Y Z。',
        notes: [['G4', 1], ['G4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 2]]
      },
      {
        text: 'Now I know my A B C.',
        translation: '现在我认识字母啦。',
        notes: [['C4', 1], ['C4', 1], ['G4', 1], ['G4', 1], ['A4', 1], ['A4', 1], ['G4', 2]]
      },
      {
        text: 'Next time will you sing with me?',
        translation: '下次愿意和我一起唱吗？',
        notes: [['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 1], ['D4', 1], ['C4', 2]]
      }
    ]
  },
  {
    id: 'song-03',
    title: 'Happy Birthday to You',
    chineseTitle: '生日快乐歌',
    emoji: '🎂',
    bpm: 88,
    lines: [
      {
        text: 'Happy birthday to you.',
        translation: '祝你生日快乐。',
        notes: [['C4', 0.75], ['C4', 0.25], ['D4', 1], ['C4', 1], ['F4', 1], ['E4', 2]]
      },
      {
        text: 'Happy birthday to you.',
        translation: '祝你生日快乐。',
        notes: [['C4', 0.75], ['C4', 0.25], ['D4', 1], ['C4', 1], ['G4', 1], ['F4', 2]]
      },
      {
        text: 'Happy birthday, dear friend.',
        translation: '祝亲爱的朋友生日快乐。',
        notes: [['C4', 0.75], ['C4', 0.25], ['C5', 1], ['A4', 1], ['F4', 1], ['E4', 1], ['D4', 2]]
      },
      {
        text: 'Happy birthday to you.',
        translation: '祝你生日快乐。',
        notes: [['Bb4', 0.75], ['Bb4', 0.25], ['A4', 1], ['F4', 1], ['G4', 1], ['F4', 2]]
      }
    ]
  },
  {
    id: 'song-04',
    title: 'Row, Row, Row Your Boat',
    chineseTitle: '划小船',
    emoji: '🚣',
    bpm: 96,
    lines: [
      {
        text: 'Row, row, row your boat.',
        translation: '划呀划呀划小船。',
        notes: [['C4', 1.5], ['C4', 1.5], ['C4', 1], ['D4', 0.5], ['E4', 1.5]]
      },
      {
        text: 'Gently down the stream.',
        translation: '轻轻顺着小溪漂。',
        notes: [['E4', 1], ['D4', 0.5], ['E4', 1], ['F4', 0.5], ['G4', 3]]
      },
      {
        text: 'Merrily, merrily, merrily, merrily.',
        translation: '快快乐乐真开心。',
        notes: [['C5', 0.5], ['C5', 0.5], ['C5', 0.5], ['G4', 0.5], ['G4', 0.5], ['G4', 0.5], ['E4', 0.5], ['E4', 0.5], ['E4', 0.5], ['C4', 0.5], ['C4', 0.5], ['C4', 0.5]]
      },
      {
        text: 'Life is but a dream.',
        translation: '生活就像美梦一样。',
        notes: [['G4', 1], ['F4', 0.5], ['E4', 1], ['D4', 0.5], ['C4', 3]]
      }
    ]
  },
  {
    id: 'song-05',
    title: 'Mary Had a Little Lamb',
    chineseTitle: '玛丽有只小羊羔',
    emoji: '🐑',
    bpm: 90,
    lines: [
      {
        text: 'Mary had a little lamb.',
        translation: '玛丽有只小羊羔。',
        notes: [['E4', 1], ['D4', 1], ['C4', 1], ['D4', 1], ['E4', 1], ['E4', 1], ['E4', 2]]
      },
      {
        text: 'Its fleece was white as snow.',
        translation: '它的羊毛像雪一样白。',
        notes: [['D4', 1], ['D4', 1], ['D4', 2], ['E4', 1], ['G4', 1], ['G4', 2]]
      },
      {
        text: 'Everywhere that Mary went.',
        translation: '无论玛丽走到哪里。',
        notes: [['E4', 1], ['D4', 1], ['C4', 1], ['D4', 1], ['E4', 1], ['E4', 1], ['E4', 1], ['E4', 1]]
      },
      {
        text: 'The lamb was sure to go.',
        translation: '小羊一定会跟着去。',
        notes: [['D4', 1], ['D4', 1], ['E4', 1], ['D4', 1], ['C4', 3]]
      }
    ]
  },
  {
    id: 'song-06',
    title: 'Baa, Baa, Black Sheep',
    chineseTitle: '咩咩黑绵羊',
    emoji: '🐏',
    bpm: 88,
    lines: [
      {
        text: 'Baa, baa, black sheep.',
        translation: '咩咩黑绵羊。',
        notes: [['C4', 1], ['C4', 1], ['G4', 1], ['G4', 1], ['A4', 0.5], ['B4', 0.5], ['C5', 0.5], ['A4', 0.5], ['G4', 2]]
      },
      {
        text: 'Have you any wool?',
        translation: '你有没有羊毛呀？',
        notes: [['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 1], ['D4', 1], ['C4', 2]]
      },
      {
        text: 'Yes sir, yes sir.',
        translation: '有的先生，有的先生。',
        notes: [['G4', 1], ['G4', 0.5], ['G4', 0.5], ['F4', 1], ['F4', 1]]
      },
      {
        text: 'Three bags full.',
        translation: '满满三大袋。',
        notes: [['E4', 1], ['E4', 0.5], ['E4', 0.5], ['D4', 2]]
      }
    ]
  },
  {
    id: 'song-07',
    title: 'Head, Shoulders, Knees and Toes',
    chineseTitle: '头、肩膀、膝盖和脚趾',
    emoji: '🙋',
    bpm: 92,
    lines: [
      {
        text: 'Head, shoulders, knees and toes.',
        translation: '头、肩膀、膝盖和脚趾。',
        notes: [['C4', 1], ['C4', 0.5], ['D4', 0.5], ['E4', 1], ['C4', 1], ['D4', 1], ['E4', 1], ['C4', 2]]
      },
      {
        text: 'Knees and toes.',
        translation: '膝盖和脚趾。',
        notes: [['D4', 1], ['E4', 1], ['C4', 2]]
      },
      {
        text: 'Eyes and ears and mouth and nose.',
        translation: '眼睛、耳朵、嘴巴和鼻子。',
        notes: [['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 1], ['D4', 1], ['C4', 2]]
      },
      {
        text: 'Head, shoulders, knees and toes.',
        translation: '头、肩膀、膝盖和脚趾。',
        notes: [['C4', 1], ['C4', 0.5], ['D4', 0.5], ['E4', 1], ['C4', 1], ['D4', 1], ['E4', 1], ['C4', 2]]
      }
    ]
  },
  {
    id: 'song-08',
    title: 'If You Are Happy',
    chineseTitle: '幸福拍手歌',
    emoji: '👏',
    bpm: 96,
    lines: [
      {
        text: 'If you are happy and you know it.',
        translation: '如果你感到幸福并且你知道。',
        notes: [['G4', 0.5], ['G4', 0.5], ['C5', 1], ['C5', 1], ['C5', 1], ['C5', 1], ['B4', 0.5], ['C5', 0.5], ['D5', 2]]
      },
      {
        text: 'Clap your hands.',
        translation: '就拍拍你的手。',
        notes: [['B4', 1], ['G4', 1], ['G4', 2]]
      },
      {
        text: 'If you are happy and you know it.',
        translation: '如果你感到幸福并且你知道。',
        notes: [['G4', 0.5], ['G4', 0.5], ['D5', 1], ['D5', 1], ['D5', 1], ['D5', 1], ['C5', 0.5], ['D5', 0.5], ['E5', 2]]
      },
      {
        text: 'Stomp your feet.',
        translation: '就跺跺你的脚。',
        notes: [['C5', 1], ['A4', 1], ['G4', 2]]
      }
    ]
  },
  {
    id: 'song-09',
    title: 'Old MacDonald Had a Farm',
    chineseTitle: '老麦克唐纳的农场',
    emoji: '🚜',
    bpm: 94,
    lines: [
      {
        text: 'Old MacDonald had a farm.',
        translation: '老麦克唐纳有个农场。',
        notes: [['G4', 1], ['G4', 1], ['G4', 1], ['D4', 1], ['E4', 1], ['E4', 1], ['D4', 2]]
      },
      {
        text: 'And on his farm he had a cow.',
        translation: '他的农场里有一头奶牛。',
        notes: [['B4', 1], ['B4', 1], ['A4', 1], ['A4', 1], ['G4', 2], ['D4', 1]]
      },
      {
        text: 'With a moo moo here.',
        translation: '这里哞哞叫。',
        notes: [['G4', 0.5], ['G4', 0.5], ['G4', 1], ['D4', 0.5], ['D4', 0.5], ['G4', 1]]
      },
      {
        text: 'And a moo moo there.',
        translation: '那里哞哞叫。',
        notes: [['G4', 0.5], ['G4', 0.5], ['G4', 1], ['E4', 1], ['D4', 2]]
      }
    ]
  },
  {
    id: 'song-10',
    title: 'The Wheels on the Bus',
    chineseTitle: '公交车上的轮子',
    emoji: '🚌',
    bpm: 94,
    lines: [
      {
        text: 'The wheels on the bus go round and round.',
        translation: '公交车的轮子转呀转。',
        notes: [['C4', 1], ['F4', 1], ['F4', 0.5], ['F4', 0.5], ['F4', 1], ['A4', 1], ['C5', 1], ['A4', 1], ['F4', 2]]
      },
      {
        text: 'Round and round, round and round.',
        translation: '转呀转，转呀转。',
        notes: [['G4', 1], ['E4', 1], ['C4', 2], ['C5', 1], ['A4', 1], ['F4', 2]]
      },
      {
        text: 'The wheels on the bus go round and round.',
        translation: '公交车的轮子转呀转。',
        notes: [['C4', 1], ['F4', 1], ['F4', 0.5], ['F4', 0.5], ['F4', 1], ['A4', 1], ['C5', 1], ['A4', 1], ['F4', 2]]
      },
      {
        text: 'All through the town.',
        translation: '开遍整个小镇。',
        notes: [['G4', 1], ['C4', 1], ['C4', 1], ['F4', 2]]
      }
    ]
  },
  {
    id: 'song-11',
    title: 'Rain, Rain, Go Away',
    chineseTitle: '雨呀雨呀快走开',
    emoji: '🌧️',
    bpm: 88,
    lines: [
      {
        text: 'Rain, rain, go away.',
        translation: '雨呀雨呀快走开。',
        notes: [['G4', 1], ['E4', 1], ['G4', 0.5], ['G4', 0.5], ['E4', 1]]
      },
      {
        text: 'Come again another day.',
        translation: '改天再来下吧。',
        notes: [['G4', 0.5], ['G4', 0.5], ['E4', 0.5], ['A4', 0.5], ['G4', 1], ['E4', 1]]
      },
      {
        text: 'Little children want to play.',
        translation: '小朋友们想出去玩。',
        notes: [['F4', 0.5], ['F4', 0.5], ['D4', 0.5], ['D4', 0.5], ['F4', 1], ['D4', 1]]
      },
      {
        text: 'Rain, rain, go away.',
        translation: '雨呀雨呀快走开。',
        notes: [['G4', 1], ['E4', 1], ['D4', 1], ['C4', 2]]
      }
    ]
  },
  {
    id: 'song-12',
    title: 'Five Little Ducks',
    chineseTitle: '五只小鸭子',
    emoji: '🦆',
    bpm: 90,
    lines: [
      {
        text: 'Five little ducks went out one day.',
        translation: '一天五只小鸭子出去玩。',
        notes: [['G4', 1], ['G4', 0.5], ['G4', 0.5], ['A4', 1], ['G4', 1], ['E4', 1], ['C4', 1], ['D4', 2]]
      },
      {
        text: 'Over the hill and far away.',
        translation: '翻过小山走到很远。',
        notes: [['D4', 1], ['D4', 0.5], ['D4', 0.5], ['E4', 1], ['D4', 1], ['B3', 1], ['G3', 1], ['C4', 2]]
      },
      {
        text: 'Mother duck said quack quack quack.',
        translation: '鸭妈妈喊嘎嘎嘎。',
        notes: [['G4', 1], ['G4', 1], ['A4', 1], ['G4', 1], ['E4', 1], ['E4', 1], ['C4', 2]]
      },
      {
        text: 'And four little ducks came back.',
        translation: '四只小鸭子游了回来。',
        notes: [['D4', 1], ['E4', 1], ['F4', 1], ['D4', 1], ['C4', 2]]
      }
    ]
  },
  {
    id: 'song-13',
    title: 'Itsy Bitsy Spider',
    chineseTitle: '小蜘蛛',
    emoji: '🕷️',
    bpm: 92,
    lines: [
      {
        text: 'The itsy bitsy spider went up the water spout.',
        translation: '小小的蜘蛛爬上了水管。',
        notes: [['G3', 0.5], ['C4', 1], ['C4', 0.5], ['C4', 1], ['D4', 0.5], ['E4', 1.5], ['E4', 1], ['D4', 0.5], ['C4', 1], ['D4', 0.5], ['E4', 1], ['C4', 2]]
      },
      {
        text: 'Down came the rain and washed the spider out.',
        translation: '下雨了把小蜘蛛冲了下来。',
        notes: [['E4', 1], ['E4', 0.5], ['F4', 1], ['G4', 1.5], ['G4', 1], ['F4', 0.5], ['E4', 1], ['F4', 0.5], ['G4', 1], ['E4', 2]]
      },
      {
        text: 'Out came the sun and dried up all the rain.',
        translation: '太阳出来晒干了所有的雨水。',
        notes: [['C4', 1], ['C4', 0.5], ['D4', 1], ['E4', 1.5], ['E4', 1], ['D4', 0.5], ['C4', 1], ['D4', 0.5], ['E4', 1], ['C4', 2]]
      },
      {
        text: 'The itsy bitsy spider went up the spout again.',
        translation: '小蜘蛛又重新爬上了水管。',
        notes: [['G3', 0.5], ['C4', 1], ['C4', 0.5], ['C4', 1], ['D4', 0.5], ['E4', 1], ['D4', 0.5], ['C4', 2]]
      }
    ]
  },
  {
    id: 'song-14',
    title: 'London Bridge Is Falling Down',
    chineseTitle: '伦敦桥要倒了',
    emoji: '🌉',
    bpm: 92,
    lines: [
      {
        text: 'London Bridge is falling down.',
        translation: '伦敦桥要倒下来啦。',
        notes: [['G4', 1.5], ['A4', 0.5], ['G4', 1], ['F4', 1], ['E4', 1], ['F4', 1], ['G4', 2]]
      },
      {
        text: 'Falling down, falling down.',
        translation: '倒下来，倒下来。',
        notes: [['D4', 1], ['E4', 1], ['F4', 2], ['E4', 1], ['F4', 1], ['G4', 2]]
      },
      {
        text: 'London Bridge is falling down.',
        translation: '伦敦桥要倒下来啦。',
        notes: [['G4', 1.5], ['A4', 0.5], ['G4', 1], ['F4', 1], ['E4', 1], ['F4', 1], ['G4', 2]]
      },
      {
        text: 'My fair lady.',
        translation: '我美丽的女士。',
        notes: [['D4', 1.5], ['G4', 1.5], ['E4', 1], ['C4', 2]]
      }
    ]
  },
  {
    id: 'song-15',
    title: 'Humpty Dumpty',
    chineseTitle: '胖墩儿蛋',
    emoji: '🥚',
    bpm: 92,
    lines: [
      {
        text: 'Humpty Dumpty sat on a wall.',
        translation: '胖墩儿蛋坐在墙头上。',
        notes: [['C4', 1], ['E4', 0.5], ['D4', 1], ['F4', 0.5], ['E4', 1], ['F4', 0.5], ['G4', 1.5]]
      },
      {
        text: 'Humpty Dumpty had a great fall.',
        translation: '胖墩儿蛋重重摔了一跤。',
        notes: [['A4', 1], ['F4', 0.5], ['G4', 1], ['E4', 0.5], ['D4', 1.5], ['C4', 1.5]]
      },
      {
        text: 'All the king horses and all the king men.',
        translation: '国王所有的马和士兵。',
        notes: [['C4', 0.5], ['E4', 1], ['E4', 0.5], ['D4', 1], ['F4', 0.5], ['E4', 1], ['G4', 0.5], ['G4', 1.5]]
      },
      {
        text: 'Could not put Humpty together again.',
        translation: '都没办法把他拼回原样。',
        notes: [['A4', 1], ['G4', 0.5], ['F4', 1], ['E4', 0.5], ['D4', 1.5], ['C4', 1.5]]
      }
    ]
  },
  {
    id: 'song-16',
    title: 'Are You Sleeping',
    chineseTitle: '你在睡觉吗（两只老虎调）',
    emoji: '🔔',
    bpm: 90,
    lines: [
      {
        text: 'Are you sleeping, are you sleeping?',
        translation: '你在睡觉吗，你在睡觉吗？',
        notes: [['C4', 1], ['D4', 1], ['E4', 1], ['C4', 1], ['C4', 1], ['D4', 1], ['E4', 1], ['C4', 1]]
      },
      {
        text: 'Brother John, Brother John.',
        translation: '约翰兄弟，约翰兄弟。',
        notes: [['E4', 1], ['F4', 1], ['G4', 2], ['E4', 1], ['F4', 1], ['G4', 2]]
      },
      {
        text: 'Morning bells are ringing.',
        translation: '清晨的钟声敲响啦。',
        notes: [['G4', 0.5], ['A4', 0.5], ['G4', 0.5], ['F4', 0.5], ['E4', 1], ['C4', 1]]
      },
      {
        text: 'Ding dang dong, ding dang dong.',
        translation: '叮当咚，叮当咚。',
        notes: [['C4', 1], ['G3', 1], ['C4', 2], ['C4', 1], ['G3', 1], ['C4', 2]]
      }
    ]
  },
  {
    id: 'song-17',
    title: 'You Are My Sunshine',
    chineseTitle: '你是我的阳光',
    emoji: '☀️',
    bpm: 88,
    lines: [
      {
        text: 'You are my sunshine, my only sunshine.',
        translation: '你是我的阳光，我唯一的阳光。',
        notes: [['G3', 1], ['C4', 1], ['D4', 1], ['E4', 2], ['E4', 2], ['E4', 1], ['D4', 1], ['E4', 1], ['C4', 2]]
      },
      {
        text: 'You make me happy when skies are gray.',
        translation: '天空阴沉时你让我开心。',
        notes: [['C4', 1], ['D4', 1], ['E4', 1], ['F4', 2], ['A4', 2], ['A4', 1], ['G4', 1], ['F4', 1], ['E4', 2]]
      },
      {
        text: 'You will never know how much I love you.',
        translation: '你永远不知道我有多爱你。',
        notes: [['C4', 1], ['D4', 1], ['E4', 1], ['F4', 2], ['A4', 2], ['A4', 1], ['G4', 1], ['F4', 1], ['E4', 2]]
      },
      {
        text: 'Please do not take my sunshine away.',
        translation: '请不要带走我的阳光。',
        notes: [['C4', 1], ['D4', 1], ['E4', 2], ['F4', 1], ['D4', 2], ['D4', 1], ['E4', 1], ['C4', 3]]
      }
    ]
  },
  {
    id: 'song-18',
    title: 'Five Little Monkeys',
    chineseTitle: '五只小猴子',
    emoji: '🐒',
    bpm: 94,
    lines: [
      {
        text: 'Five little monkeys jumping on the bed.',
        translation: '五只小猴子在床上跳。',
        notes: [['G4', 1], ['G4', 0.5], ['G4', 0.5], ['A4', 1], ['G4', 1], ['E4', 1], ['C4', 1], ['G4', 1], ['E4', 1]]
      },
      {
        text: 'One fell off and bumped his head.',
        translation: '一只掉下来撞到了头。',
        notes: [['D4', 1], ['D4', 1], ['E4', 1], ['D4', 1], ['C4', 1], ['D4', 1], ['E4', 2]]
      },
      {
        text: 'Mama called the doctor and the doctor said.',
        translation: '妈妈叫来医生，医生说。',
        notes: [['G4', 1], ['G4', 1], ['A4', 1], ['G4', 1], ['E4', 1], ['C4', 1], ['G4', 1], ['E4', 1]]
      },
      {
        text: 'No more monkeys jumping on the bed.',
        translation: '不许小猴子再在床上跳啦。',
        notes: [['D4', 1], ['E4', 1], ['F4', 1], ['D4', 1], ['C4', 3]]
      }
    ]
  },
  {
    id: 'song-19',
    title: 'Hickory Dickory Dock',
    chineseTitle: '滴答滴答钟',
    emoji: '🕰️',
    bpm: 94,
    lines: [
      {
        text: 'Hickory dickory dock.',
        translation: '滴答滴答钟声响。',
        notes: [['E4', 1], ['F4', 0.5], ['G4', 1], ['F4', 0.5], ['E4', 1], ['D4', 0.5], ['E4', 1.5]]
      },
      {
        text: 'The mouse ran up the clock.',
        translation: '小老鼠爬上了大座钟。',
        notes: [['E4', 0.5], ['E4', 1], ['G4', 0.5], ['G4', 1], ['A4', 0.5], ['G4', 2]]
      },
      {
        text: 'The clock struck one.',
        translation: '大座钟敲了一点钟。',
        notes: [['A4', 1], ['G4', 0.5], ['F4', 1], ['E4', 0.5], ['D4', 2]]
      },
      {
        text: 'The mouse ran down.',
        translation: '小老鼠赶紧跑下来。',
        notes: [['E4', 1], ['F4', 0.5], ['D4', 1], ['C4', 2]]
      }
    ]
  },
  {
    id: 'song-20',
    title: 'Good Morning to You',
    chineseTitle: '早安歌',
    emoji: '🌅',
    bpm: 88,
    lines: [
      {
        text: 'Good morning to you.',
        translation: '祝你早安。',
        notes: [['C4', 0.75], ['C4', 0.25], ['D4', 1], ['C4', 1], ['F4', 1], ['E4', 2]]
      },
      {
        text: 'Good morning to you.',
        translation: '祝你早安。',
        notes: [['C4', 0.75], ['C4', 0.25], ['D4', 1], ['C4', 1], ['G4', 1], ['F4', 2]]
      },
      {
        text: 'We are all in our places.',
        translation: '我们都坐好啦。',
        notes: [['C4', 0.75], ['C4', 0.25], ['C5', 1], ['A4', 1], ['F4', 1], ['E4', 1], ['D4', 2]]
      },
      {
        text: 'With bright shiny faces.',
        translation: '带着灿烂的小笑脸。',
        notes: [['Bb4', 0.75], ['Bb4', 0.25], ['A4', 1], ['F4', 1], ['G4', 1], ['F4', 2]]
      }
    ]
  }
]
