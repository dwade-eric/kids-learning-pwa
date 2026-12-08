import type { WordEntry } from '../types'

type WordSeed = [word: string, emoji: string, imageAlt: string]

const LEVEL_WORDS: WordSeed[][] = [
  [
    ['apple', '🍎', '一个红苹果'], ['cat', '🐱', '一只小猫'],
    ['dog', '🐶', '一只小狗'], ['sun', '☀️', '太阳'],
    ['book', '📕', '一本书'], ['fish', '🐟', '一条鱼'],
    ['moon', '🌙', '月亮'], ['tree', '🌳', '一棵树'],
    ['pen', '🖊️', '一支笔'], ['cup', '🥤', '一个杯子'],
    ['box', '📦', '一个盒子'], ['toy', '🧸', '一个玩具']
  ],
  [
    ['bird', '🐦', '一只小鸟'], ['star', '⭐', '一颗星星'],
    ['milk', '🥛', '一杯牛奶'], ['ball', '⚽', '一个球'],
    ['car', '🚗', '一辆汽车'], ['flower', '🌻', '一朵花'],
    ['cake', '🎂', '一个蛋糕'], ['duck', '🦆', '一只鸭子'],
    ['mouse', '🐭', '一只老鼠'], ['frog', '🐸', '一只青蛙'],
    ['kite', '🪁', '一只风筝'], ['boat', '⛵', '一艘小船']
  ],
  [
    ['rabbit', '🐰', '一只兔子'], ['banana', '🍌', '一根香蕉'],
    ['water', '💧', '一滴水'], ['house', '🏠', '一座房子'],
    ['train', '🚂', '一列火车'], ['cloud', '☁️', '一朵云'],
    ['shoe', '👟', '一只鞋'], ['green', '🟢', '绿色圆形'],
    ['pear', '🍐', '一个梨'], ['turtle', '🐢', '一只乌龟'],
    ['clock', '⏰', '一个时钟'], ['robot', '🤖', '一个机器人']
  ],
  [
    ['mother', '👩', '妈妈'], ['father', '👨', '爸爸'],
    ['sister', '👧', '姐姐或妹妹'], ['brother', '👦', '哥哥或弟弟'],
    ['baby', '👶', '小宝宝'], ['family', '👨‍👩‍👧', '一家人'],
    ['grandma', '👵', '奶奶或外婆'], ['grandpa', '👴', '爷爷或外公'],
    ['aunt', '👩‍🦰', '阿姨或姑姑'], ['uncle', '👨‍🦰', '叔叔或舅舅'],
    ['cousin', '🧒', '堂兄弟姐妹'], ['parents', '👪', '父母']
  ],
  [
    ['school', '🏫', '学校'], ['teacher', '🧑‍🏫', '老师'],
    ['student', '🧑‍🎓', '学生'], ['pencil', '✏️', '铅笔'],
    ['ruler', '📏', '尺子'], ['desk', '🪑', '课桌'],
    ['chair', '🪑', '椅子'], ['bag', '🎒', '书包'],
    ['eraser', '🧽', '橡皮擦'], ['crayon', '🖍️', '蜡笔'],
    ['notebook', '📓', '笔记本'], ['classroom', '🏫', '教室']
  ],
  [
    ['head', '🙂', '头部'], ['face', '😀', '脸'],
    ['eye', '👁️', '眼睛'], ['ear', '👂', '耳朵'],
    ['nose', '👃', '鼻子'], ['mouth', '👄', '嘴巴'],
    ['hand', '✋', '手'], ['foot', '🦶', '脚'],
    ['arm', '💪', '手臂'], ['leg', '🦵', '腿'],
    ['hair', '💇', '头发'], ['teeth', '🦷', '牙齿']
  ],
  [
    ['red', '🔴', '红色'], ['blue', '🔵', '蓝色'],
    ['yellow', '🟡', '黄色'], ['orange', '🟠', '橙色'],
    ['purple', '🟣', '紫色'], ['black', '⚫', '黑色'],
    ['white', '⚪', '白色'], ['circle', '⭕', '圆形'],
    ['pink', '🩷', '粉色'], ['brown', '🟤', '棕色'],
    ['square', '🔲', '正方形'], ['triangle', '🔺', '三角形']
  ],
  [
    ['one', '1️⃣', '数字一'], ['ten', '🔟', '数字十'],
    ['hundred', '💯', '一百'], ['morning', '🌅', '早晨'],
    ['afternoon', '🌤️', '下午'], ['evening', '🌆', '傍晚'],
    ['today', '📅', '今天'], ['tomorrow', '➡️', '明天'],
    ['two', '2️⃣', '数字二'], ['five', '5️⃣', '数字五'],
    ['week', '🗓️', '一周'], ['yesterday', '⬅️', '昨天']
  ],
  [
    ['rice', '🍚', '米饭'], ['bread', '🍞', '面包'],
    ['egg', '🥚', '鸡蛋'], ['chicken', '🍗', '鸡肉'],
    ['beef', '🥩', '牛肉'], ['soup', '🥣', '汤'],
    ['fruit', '🍇', '水果'], ['vegetable', '🥦', '蔬菜'],
    ['noodles', '🍜', '面条'], ['cheese', '🧀', '奶酪'],
    ['potato', '🥔', '土豆'], ['tomato', '🍅', '西红柿']
  ],
  [
    ['room', '🚪', '房间'], ['kitchen', '🍳', '厨房'],
    ['bedroom', '🛏️', '卧室'], ['bathroom', '🛁', '浴室'],
    ['door', '🚪', '门'], ['window', '🪟', '窗户'],
    ['table', '🪑', '桌子'], ['bed', '🛏️', '床'],
    ['sofa', '🛋️', '沙发'], ['lamp', '🪔', '台灯'],
    ['mirror', '🪞', '镜子'], ['garden', '🪴', '花园']
  ],
  [
    ['shirt', '👕', '衬衫'], ['coat', '🧥', '外套'],
    ['dress', '👗', '连衣裙'], ['skirt', '🥻', '裙子'],
    ['socks', '🧦', '袜子'], ['boots', '🥾', '靴子'],
    ['hat', '👒', '帽子'], ['trousers', '👖', '长裤'],
    ['jacket', '🧥', '夹克'], ['scarf', '🧣', '围巾'],
    ['gloves', '🧤', '手套'], ['shorts', '🩳', '短裤']
  ],
  [
    ['river', '🏞️', '河流'], ['mountain', '⛰️', '山'],
    ['sea', '🌊', '大海'], ['lake', '🏞️', '湖'],
    ['rain', '🌧️', '雨'], ['snow', '❄️', '雪'],
    ['wind', '🌬️', '风'], ['grass', '🌱', '草地'],
    ['forest', '🌲', '森林'], ['beach', '🏖️', '海滩'],
    ['rock', '🪨', '岩石'], ['leaf', '🍃', '叶子']
  ],
  [
    ['lion', '🦁', '狮子'], ['tiger', '🐯', '老虎'],
    ['elephant', '🐘', '大象'], ['monkey', '🐒', '猴子'],
    ['panda', '🐼', '熊猫'], ['horse', '🐴', '马'],
    ['sheep', '🐑', '绵羊'], ['cow', '🐄', '奶牛'],
    ['bear', '🐻', '熊'], ['giraffe', '🦒', '长颈鹿'],
    ['zebra', '🦓', '斑马'], ['fox', '🦊', '狐狸']
  ],
  [
    ['bus', '🚌', '公交车'], ['bike', '🚲', '自行车'],
    ['plane', '✈️', '飞机'], ['ship', '🚢', '轮船'],
    ['taxi', '🚕', '出租车'], ['subway', '🚇', '地铁'],
    ['road', '🛣️', '道路'], ['station', '🚉', '车站'],
    ['truck', '🚚', '卡车'], ['helicopter', '🚁', '直升机'],
    ['scooter', '🛴', '滑板车'], ['airport', '🛫', '机场']
  ],
  [
    ['run', '🏃', '跑步'], ['jump', '🤸', '跳跃'],
    ['swim', '🏊', '游泳'], ['sing', '🎤', '唱歌'],
    ['dance', '💃', '跳舞'], ['read', '📖', '阅读'],
    ['write', '✍️', '写字'], ['draw', '🎨', '画画'],
    ['walk', '🚶', '走路'], ['eat', '🍽️', '吃'],
    ['drink', '🥤', '喝'], ['sleep', '🛌', '睡觉']
  ],
  [
    ['happy', '😄', '开心'], ['sad', '😢', '难过'],
    ['angry', '😠', '生气'], ['tired', '😴', '疲倦'],
    ['hungry', '😋', '饥饿'], ['thirsty', '🥤', '口渴'],
    ['afraid', '😨', '害怕'], ['excited', '🤩', '兴奋'],
    ['calm', '😌', '平静'], ['proud', '😊', '自豪'],
    ['worried', '😟', '担心'], ['surprised', '😮', '惊讶']
  ],
  [
    ['big', '🐘', '大的'], ['small', '🐜', '小的'],
    ['tall', '🦒', '高的'], ['short', '🐧', '矮的或短的'],
    ['fast', '🚀', '快的'], ['slow', '🐌', '慢的'],
    ['hot', '🔥', '热的'], ['cold', '🧊', '冷的'],
    ['young', '🧒', '年轻的'], ['old', '👵', '年老的'],
    ['clean', '✨', '干净的'], ['dirty', '🧹', '脏的']
  ],
  [
    ['park', '🏞️', '公园'], ['zoo', '🦒', '动物园'],
    ['library', '📚', '图书馆'], ['hospital', '🏥', '医院'],
    ['store', '🏪', '商店'], ['farm', '🚜', '农场'],
    ['city', '🏙️', '城市'], ['country', '🌄', '乡村或国家'],
    ['market', '🛒', '市场'], ['museum', '🏛️', '博物馆'],
    ['cinema', '🎬', '电影院'], ['playground', '🛝', '游乐场']
  ],
  [
    ['music', '🎵', '音乐'], ['game', '🎮', '游戏'],
    ['sport', '🏅', '运动'], ['football', '⚽', '足球'],
    ['painting', '🖼️', '绘画'], ['cooking', '🍳', '烹饪'],
    ['camping', '⛺', '露营'], ['travel', '🧳', '旅行'],
    ['skating', '⛸️', '滑冰'], ['fishing', '🎣', '钓鱼'],
    ['hiking', '🥾', '徒步'], ['photography', '📷', '摄影']
  ],
  [
    ['hello', '👋', '你好'], ['goodbye', '🙋', '再见'],
    ['please', '🙏', '请'], ['thanks', '🤝', '谢谢'],
    ['sorry', '🙇', '对不起'], ['yes', '✅', '是'],
    ['no', '❌', '不是'], ['maybe', '🤔', '也许'],
    ['welcome', '🎉', '欢迎'], ['friend', '🫶', '朋友'],
    ['help', '🆘', '帮助'], ['okay', '👌', '好的']
  ],
  [
    ['spring', '🌸', '春天'], ['summer', '☀️', '夏天'],
    ['autumn', '🍂', '秋天'], ['winter', '⛄', '冬天'],
    ['weather', '🌦️', '天气'], ['season', '🗓️', '季节'],
    ['storm', '⛈️', '暴风雨'], ['thunder', '🌩️', '雷声'],
    ['lightning', '⚡', '闪电'], ['rainbow', '🌈', '彩虹'],
    ['temperature', '🌡️', '温度'], ['umbrella', '☂️', '雨伞']
  ],
  [
    ['question', '❓', '问题'], ['answer', '💬', '答案'],
    ['lesson', '📖', '课程'], ['homework', '📝', '家庭作业'],
    ['story', '📗', '故事'], ['sentence', '📄', '句子'],
    ['letter', '🔤', '字母或信件'], ['number', '🔢', '数字'],
    ['computer', '💻', '电脑'], ['science', '🔬', '科学'],
    ['history', '🏺', '历史'], ['language', '🗣️', '语言']
  ],
  [
    ['listen', '👂', '听'], ['speak', '🗣️', '说'],
    ['learn', '📚', '学习'], ['remember', '🧠', '记住'],
    ['understand', '💡', '理解'], ['choose', '☝️', '选择'],
    ['build', '🧱', '建造'], ['carry', '📦', '搬运'],
    ['open', '📂', '打开'], ['close', '📕', '关闭'],
    ['begin', '▶️', '开始'], ['finish', '🏁', '完成']
  ],
  [
    ['beautiful', '🌺', '美丽的'], ['clever', '🧠', '聪明的'],
    ['kind', '🤗', '友善的'], ['brave', '🦸', '勇敢的'],
    ['quiet', '🤫', '安静的'], ['noisy', '📢', '吵闹的'],
    ['easy', '🙂', '容易的'], ['difficult', '🧩', '困难的'],
    ['strong', '💪', '强壮的'], ['weak', '🪫', '虚弱的'],
    ['early', '🌅', '早的'], ['late', '🌙', '迟的']
  ],
  [
    ['earth', '🌍', '地球'], ['world', '🌎', '世界'],
    ['ocean', '🌊', '海洋'], ['island', '🏝️', '岛屿'],
    ['desert', '🏜️', '沙漠'], ['valley', '🏞️', '山谷'],
    ['waterfall', '💦', '瀑布'], ['cave', '🪨', '洞穴'],
    ['plant', '🌿', '植物'], ['insect', '🐞', '昆虫'],
    ['energy', '🔋', '能量'], ['recycle', '♻️', '回收利用']
  ],
  // Grade 3-4 expansion (groups 25-49 -> levels 51-100)
  [
    ['monday', '📅', '星期一'], ['tuesday', '📅', '星期二'],
    ['wednesday', '📅', '星期三'], ['thursday', '📅', '星期四'],
    ['friday', '📅', '星期五'], ['saturday', '🎉', '星期六'],
    ['sunday', '☀️', '星期日'], ['january', '❄️', '一月'],
    ['february', '🧧', '二月'], ['march', '🌱', '三月'],
    ['april', '🌷', '四月'], ['may', '🌸', '五月']
  ],
  [
    ['june', '🍒', '六月'], ['july', '🏖️', '七月'],
    ['august', '🌻', '八月'], ['september', '🎒', '九月'],
    ['october', '🍁', '十月'], ['november', '🍂', '十一月'],
    ['december', '🎄', '十二月'], ['minute', '⏱️', '分钟'],
    ['hour', '🕐', '小时'], ['second', '⏲️', '秒钟'],
    ['month', '🗓️', '月份'], ['year', '📆', '年']
  ],
  [
    ['three', '3️⃣', '数字三'], ['four', '4️⃣', '数字四'],
    ['six', '6️⃣', '数字六'], ['seven', '7️⃣', '数字七'],
    ['eight', '8️⃣', '数字八'], ['nine', '9️⃣', '数字九'],
    ['eleven', '🔢', '十一'], ['twelve', '🕛', '十二'],
    ['twenty', '🔢', '二十'], ['thirty', '🔢', '三十'],
    ['fifty', '🔢', '五十'], ['thousand', '💯', '一千']
  ],
  [
    ['math', '➕', '数学'], ['english', '🔤', '英语'],
    ['chinese', '🀄', '语文'], ['art', '🎨', '美术'],
    ['schedule', '📋', '课程表'], ['geography', '🌍', '地理'],
    ['blackboard', '🧑‍🏫', '黑板'], ['chalk', '🖍️', '粉笔'],
    ['gym', '🏟️', '体育馆'], ['canteen', '🍱', '食堂'],
    ['office', '🗂️', '办公室'], ['dictionary', '📖', '词典']
  ],
  [
    ['doctor', '👨‍⚕️', '医生'], ['nurse', '👩‍⚕️', '护士'],
    ['driver', '🚌', '司机'], ['farmer', '👨‍🌾', '农民'],
    ['cook', '👨‍🍳', '厨师'], ['singer', '🎤', '歌手'],
    ['dancer', '💃', '舞者'], ['artist', '👨‍🎨', '艺术家'],
    ['pilot', '👨‍✈️', '飞行员'], ['worker', '👷', '工人'],
    ['policeman', '👮', '警察'], ['firefighter', '👨‍🚒', '消防员']
  ],
  [
    ['scientist', '👩‍🔬', '科学家'], ['writer', '✍️', '作家'],
    ['actor', '🎭', '演员'], ['waiter', '🍽️', '服务员'],
    ['dentist', '🦷', '牙医'], ['postman', '📮', '邮递员'],
    ['engineer', '🛠️', '工程师'], ['coach', '🏟️', '教练'],
    ['baker', '🥐', '面包师'], ['guard', '🛡️', '保安'],
    ['king', '👑', '国王'], ['queen', '👸', '王后']
  ],
  [
    ['grape', '🍇', '葡萄'], ['peach', '🍑', '桃子'],
    ['strawberry', '🍓', '草莓'], ['watermelon', '🍉', '西瓜'],
    ['mango', '🥭', '芒果'], ['cherry', '🍒', '樱桃'],
    ['lemon', '🍋', '柠檬'], ['pineapple', '🍍', '菠萝'],
    ['biscuit', '🍪', '饼干'], ['candy', '🍬', '糖果'],
    ['chocolate', '🍫', '巧克力'], ['honey', '🍯', '蜂蜜']
  ],
  [
    ['breakfast', '🥞', '早餐'], ['lunch', '🍱', '午餐'],
    ['dinner', '🍲', '晚餐'], ['salad', '🥗', '沙拉'],
    ['sandwich', '🥪', '三明治'], ['dumpling', '🥟', '饺子'],
    ['porridge', '🥣', '粥'], ['juice', '🧃', '果汁'],
    ['tea', '🍵', '茶'], ['coffee', '☕', '咖啡'],
    ['yogurt', '🥛', '酸奶'], ['butter', '🧈', '黄油']
  ],
  [
    ['spoon', '🥄', '勺子'], ['fork', '🍴', '叉子'],
    ['knife', '🔪', '餐刀'], ['chopsticks', '🥢', '筷子'],
    ['bowl', '🥣', '碗'], ['plate', '🍽️', '盘子'],
    ['glass', '🥛', '玻璃杯'], ['bottle', '🍼', '瓶子'],
    ['kettle', '🫖', '水壶'], ['fridge', '🧊', '冰箱'],
    ['oven', '🔥', '烤箱'], ['napkin', '🧻', '餐巾纸']
  ],
  [
    ['balcony', '🏡', '阳台'], ['hall', '🏛️', '大厅'],
    ['stairs', '🪜', '楼梯'], ['roof', '🏠', '屋顶'],
    ['wall', '🧱', '墙壁'], ['floor', '🪵', '地板'],
    ['curtain', '🪟', '窗帘'], ['carpet', '🧶', '地毯'],
    ['pillow', '🛏️', '枕头'], ['blanket', '🛌', '毯子'],
    ['towel', '🧺', '毛巾'], ['shelf', '📚', '书架']
  ],
  [
    ['sweater', '🧶', '毛衣'], ['jeans', '👖', '牛仔裤'],
    ['cap', '🧢', '鸭舌帽'], ['glasses', '👓', '眼镜'],
    ['watch', '⌚', '手表'], ['belt', '🥋', '腰带'],
    ['ribbon', '🎀', '丝带'], ['pocket', '🧥', '口袋'],
    ['button', '🔘', '纽扣'], ['zipper', '🤐', '拉链'],
    ['slippers', '🩴', '拖鞋'], ['raincoat', '🧥', '雨衣']
  ],
  [
    ['shoulder', '💪', '肩膀'], ['knee', '🦵', '膝盖'],
    ['finger', '☝️', '手指'], ['toe', '🦶', '脚趾'],
    ['neck', '🦒', '脖子'], ['stomach', '🤰', '肚子'],
    ['back', '🧍', '背部'], ['heart', '❤️', '心脏'],
    ['fever', '🤒', '发烧'], ['cough', '😷', '咳嗽'],
    ['medicine', '💊', '药'], ['healthy', '🥗', '健康的']
  ],
  [
    ['wolf', '🐺', '狼'], ['deer', '🦌', '鹿'],
    ['camel', '🐪', '骆驼'], ['kangaroo', '🦘', '袋鼠'],
    ['penguin', '🐧', '企鹅'], ['dolphin', '🐬', '海豚'],
    ['whale', '🐳', '鲸鱼'], ['shark', '🦈', '鲨鱼'],
    ['butterfly', '🦋', '蝴蝶'], ['bee', '🐝', '蜜蜂'],
    ['ant', '🐜', '蚂蚁'], ['spider', '🕷️', '蜘蛛']
  ],
  [
    ['eagle', '🦅', '老鹰'], ['owl', '🦉', '猫头鹰'],
    ['parrot', '🦜', '鹦鹉'], ['swan', '🦢', '天鹅'],
    ['pigeon', '🕊️', '鸽子'], ['rooster', '🐓', '公鸡'],
    ['hen', '🐔', '母鸡'], ['goat', '🐐', '山羊'],
    ['donkey', '🫏', '驴'], ['pig', '🐷', '猪'],
    ['snail', '🐌', '蜗牛'], ['squirrel', '🐿️', '松鼠']
  ],
  [
    ['basketball', '🏀', '篮球'], ['volleyball', '🏐', '排球'],
    ['tennis', '🎾', '网球'], ['badminton', '🏸', '羽毛球'],
    ['baseball', '⚾', '棒球'], ['pingpong', '🏓', '乒乓球'],
    ['swimming', '🏊', '游泳运动'], ['running', '🏃', '跑步运动'],
    ['cycling', '🚴', '骑行'], ['jumping', '🤸', '跳跃运动'],
    ['chess', '♟️', '国际象棋'], ['puzzle', '🧩', '拼图']
  ],
  [
    ['piano', '🎹', '钢琴'], ['guitar', '🎸', '吉他'],
    ['violin', '🎻', '小提琴'], ['drum', '🥁', '鼓'],
    ['flute', '🪈', '长笛'], ['trumpet', '🎺', '小号'],
    ['concert', '🎶', '音乐会'], ['stage', '🎭', '舞台'],
    ['movie', '🎬', '电影'], ['cartoon', '📺', '卡通片'],
    ['comic', '📚', '漫画'], ['poem', '📜', '诗歌']
  ],
  [
    ['supermarket', '🛒', '超市'], ['bookstore', '📚', '书店'],
    ['bakery', '🥖', '面包房'], ['bank', '🏦', '银行'],
    ['hotel', '🏨', '酒店'], ['restaurant', '🍽️', '餐厅'],
    ['bridge', '🌉', '桥梁'], ['street', '🛣️', '街道'],
    ['corner', '↪️', '街角'], ['plaza', '⛲', '广场'],
    ['factory', '🏭', '工厂'], ['theater', '🎭', '剧院']
  ],
  [
    ['north', '⬆️', '北方'], ['south', '⬇️', '南方'],
    ['east', '➡️', '东方'], ['west', '⬅️', '西方'],
    ['left', '👈', '左边'], ['right', '👉', '右边'],
    ['front', '⏫', '前面'], ['behind', '⏬', '后面'],
    ['between', '↔️', '在……之间'], ['ticket', '🎫', '车票'],
    ['map', '🗺️', '地图'], ['luggage', '🧳', '行李']
  ],
  [
    ['wash', '🧼', '洗'], ['brush', '🪥', '刷'],
    ['comb', '🪮', '梳头'], ['wear', '👕', '穿戴'],
    ['pack', '🎒', '打包'], ['sweep', '🧹', '扫地'],
    ['bake', '🧁', '烘焙'], ['share', '🤝', '分享'],
    ['give', '🎁', '给予'], ['take', '✋', '拿取'],
    ['bring', '📦', '带来'], ['send', '✉️', '发送']
  ],
  [
    ['buy', '🛍️', '买'], ['sell', '🏷️', '卖'],
    ['pay', '💳', '支付'], ['save', '🐷', '节省'],
    ['find', '🔍', '找到'], ['lose', '❓', '丢失'],
    ['wait', '⏳', '等待'], ['visit', '🏡', '拜访'],
    ['invite', '💌', '邀请'], ['celebrate', '🎊', '庆祝'],
    ['cheer', '📣', '欢呼'], ['smile', '😊', '微笑']
  ],
  [
    ['think', '💭', '思考'], ['know', '💡', '知道'],
    ['guess', '🤔', '猜测'], ['decide', '⚖️', '决定'],
    ['practice', '📝', '练习'], ['explain', '🗣️', '解释'],
    ['describe', '🖼️', '描述'], ['compare', '📊', '比较'],
    ['measure', '📏', '测量'], ['collect', '🧺', '收集'],
    ['protect', '🛡️', '保护'], ['explore', '🧭', '探索']
  ],
  [
    ['heavy', '🏋️', '重的'], ['light', '🪶', '轻的'],
    ['thick', '📕', '厚的'], ['thin', '📄', '薄的'],
    ['wide', '↔️', '宽的'], ['narrow', '🤏', '窄的'],
    ['deep', '🌊', '深的'], ['shallow', '💧', '浅的'],
    ['bright', '🌟', '明亮的'], ['dark', '🌑', '黑暗的'],
    ['soft', '☁️', '柔软的'], ['hard', '🪨', '坚硬的']
  ],
  [
    ['sweet', '🍯', '甜的'], ['sour', '🍋', '酸的'],
    ['salty', '🧂', '咸的'], ['bitter', '🍵', '苦的'],
    ['fresh', '🥬', '新鲜的'], ['delicious', '😋', '美味的'],
    ['warm', '☀️', '温暖的'], ['cool', '🌬️', '凉爽的'],
    ['dry', '🏜️', '干燥的'], ['wet', '💧', '潮湿的'],
    ['busy', '🏃', '忙碌的'], ['free', '🕊️', '空闲的']
  ],
  [
    ['polite', '🙇', '有礼貌的'], ['honest', '🤝', '诚实的'],
    ['helpful', '🫶', '乐于助人的'], ['careful', '🔎', '细心的'],
    ['patient', '⏳', '有耐心的'], ['active', '⚡', '积极的'],
    ['friendly', '😊', '友好的'], ['funny', '🤡', '有趣的'],
    ['famous', '🌟', '著名的'], ['popular', '🔥', '受欢迎的'],
    ['special', '✨', '特别的'], ['important', '❗', '重要的']
  ],
  [
    ['festival', '🏮', '节日'], ['birthday', '🎂', '生日'],
    ['holiday', '🏖️', '假期'], ['present', '🎁', '礼物'],
    ['lantern', '🏮', '灯笼'], ['dragon', '🐉', '龙'],
    ['planet', '🪐', '行星'], ['rocket', '🚀', '火箭'],
    ['astronaut', '👩‍🚀', '宇航员'], ['telescope', '🔭', '望远镜'],
    ['magnet', '🧲', '磁铁'], ['experiment', '🧪', '实验']
  ]
]

const LEVEL_COUNT = 100
const WORDS_PER_LEVEL = 10
const REVIEW_WORDS_PER_CYCLE = 8

// Source groups keep the legacy IDs stable; this order controls first-time difficulty.
const DIFFICULTY_GROUP_ORDER = [
  0, 1, 2, 19, 6, 7, 3, 5, 4, 8, 9, 10, 12, 13, 14,
  16, 11, 15, 17, 18, 20, 21, 22, 23, 24,
  25, 26, 27, 28, 29, 30, 31, 32, 33, 34,
  35, 36, 37, 38, 39, 40, 41, 42, 43, 44,
  45, 46, 47, 48, 49
]

function introductionLevel(wordIndex: number) {
  let remaining = wordIndex
  for (let level = 1; level <= LEVEL_COUNT; level += 1) {
    const newWordCount = level % 2 === 1 ? WORDS_PER_LEVEL : 2
    if (remaining < newWordCount) return level
    remaining -= newWordCount
  }
  throw new Error(`No introduction level for word index ${wordIndex}`)
}

const ORDERED_WORDS = DIFFICULTY_GROUP_ORDER.flatMap((sourceIndex) => (
  LEVEL_WORDS[sourceIndex].map(([word, emoji, imageAlt]) => ({
    id: `l${sourceIndex + 1}-${word}`,
    word,
    aliases: [],
    emoji,
    imageAlt
  }))
))

export const WORDS: WordEntry[] = ORDERED_WORDS.map((word, index) => ({
  ...word,
  levelId: introductionLevel(index)
}))

export const LEVELS = Array.from({ length: LEVEL_COUNT }, (_, index) => index + 1)

export const newWordsForLevel = (levelId: number) => (
  WORDS.filter((word) => word.levelId === levelId)
)

export const reviewWordsForLevel = (levelId: number) => {
  if (levelId < 2 || levelId > LEVEL_COUNT || levelId % 2 === 1) return []
  const previousWords = WORDS.filter((word) => word.levelId < levelId)
  const cycleIndex = levelId / 2 - 1
  const start = cycleIndex * REVIEW_WORDS_PER_CYCLE
  return Array.from(
    { length: REVIEW_WORDS_PER_CYCLE },
    (_, index) => previousWords[(start + index) % previousWords.length]
  )
}

export const scheduledWordsForLevel = (levelId: number) => (
  [...newWordsForLevel(levelId), ...reviewWordsForLevel(levelId)]
)

function cycleSeed(timestamp: number) {
  const date = new Date(timestamp)
  const localDay = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000)
  return Math.floor(localDay / 2)
}

function hash(value: string) {
  let result = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index)
    result = Math.imul(result, 16777619)
  }
  return result >>> 0
}

function seededShuffle(words: WordEntry[], seed: number, levelId: number) {
  const result = [...words]
  let state = hash(`${seed}:${levelId}`)
  for (let index = result.length - 1; index > 0; index -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    const target = state % (index + 1)
    ;[result[index], result[target]] = [result[target], result[index]]
  }
  return result
}

export const wordsForLevel = (levelId: number, timestamp = Date.now()) => (
  seededShuffle(scheduledWordsForLevel(levelId), cycleSeed(timestamp), levelId)
)
