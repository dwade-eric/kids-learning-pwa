import type { DollhouseTier, DollhouseWeatherMode } from '../../types'
import { SCENE_SLOTS, type MountType } from './scenes'

export type DollhouseGroup = 'furniture' | 'decor' | 'plants' | 'garden-facility'
export type SizeClass = 'S' | 'M' | 'L' | 'K'
export type GraphicTemplate =
  | 'sofa'
  | 'chair'
  | 'table'
  | 'bed'
  | 'wardrobe'
  | 'desk'
  | 'kitchen'
  | 'fireplace'
  | 'piano'
  | 'bathtub'
  | 'appliance'
  | 'shelf'
  | 'toy-corner'
  | 'aquarium'
  | 'pet-bed'
  | 'ceiling-light'
  | 'lamp'
  | 'rug'
  | 'curtain'
  | 'wall-art'
  | 'clock'
  | 'tabletop'
  | 'mirror'
  | 'porch'
  | 'skin-swatch'
  | 'flower'
  | 'tree'
  | 'bush'
  | 'veg'
  | 'potted-plant'
  | 'water'
  | 'swing'
  | 'gazebo'
  | 'path'
  | 'fence'
  | 'buddy'
  | 'garden-light'
  | 'garden-bench'

export const RELEASED_FAMILY_IDS = new Set([
  'sofa',
  'armchair',
  'coffee-table',
  'bed',
  'wardrobe',
  'tv-stand',
  'ceiling-light',
  'curtain',
  'rug',
  'wall-mirror',
  'photo-wall',
  'bathtub',
  'bath-cabinet',
  'toilet',
  'sink',
  'shower',
  'daisy',
  'tulip',
  'rose',
  'sunflower',
  'garden-path',
  'garden-fence',
  'playground',
  'water-feature',
  'swimming-pool',
  'sandbox',
  'hammock-tent',
  'christmas-tree',
  'santa-claus'
])

export interface DollhouseFamily {
  id: string
  name: string
  group: DollhouseGroup
  mountType: MountType
  sizeClass: SizeClass
  stackable: boolean
  isSkin: boolean
  released: boolean
  template: GraphicTemplate
  primaryColor: string
  accentColor: string
  variantIds: string[]
}

export interface DollhouseItem {
  id: string
  familyId: string
  familyName: string
  group: DollhouseGroup
  variantIndex: number
  variantCount: number
  name: string
  tier: DollhouseTier
  price: number
  cozyValue: number
  gachaOnly: boolean
  released: boolean
  mountType: MountType
  stackable: boolean
  isSkin: boolean
  template: GraphicTemplate
  primaryColor: string
  accentColor: string
}

export interface DollhouseLevelConfig {
  level: number
  title: string
  requiredCozy: number
  freeGachaTickets: number
  slotUnlockTickets: number
  candyGift: number
  storageBonus: number
  unlocksWeather?: DollhouseWeatherMode
  unlocksPrincessVisit?: boolean
  masterBadge?: boolean
}

export const GROUP_LABELS: Record<DollhouseGroup, string> = {
  furniture: '室内家具',
  decor: '室内外装饰',
  plants: '花园绿植',
  'garden-facility': '花园设施'
}

export const MOUNT_LABELS: Record<MountType, string> = {
  L: '大件地面',
  M: '中件地面',
  S: '小件地面',
  wall: '墙面',
  ceil: '吊顶',
  top: '桌面',
  rug: '地毯',
  win: '窗边',
  plant: '室内绿植',
  skinW: '墙纸',
  skinF: '地板',
  roof: '屋顶',
  ext: '外墙',
  door: '大门',
  window: '窗户',
  chim: '烟囱',
  porchS: '门廊',
  porch: '门前小件',
  bed: '花坛',
  tree: '树木',
  bush: '灌木小植',
  veg: '菜园',
  water: '水景',
  facL: '大型设施',
  facM: '中型设施',
  glight: '花园灯',
  path: '小径',
  fence: '围栏',
  buddy: '小伙伴'
}

export const TIER_META: Record<DollhouseTier, { label: string; stars: string; cozy: number; color: string }> = {
  1: { label: '萌芽基础', stars: '1★', cozy: 10, color: '#4d9c6c' },
  2: { label: '温馨精致', stars: '2★', cozy: 25, color: '#478bc9' },
  3: { label: '梦幻主题', stars: '3★', cozy: 55, color: '#8a5cc2' },
  4: { label: '华丽地标', stars: '4★', cozy: 110, color: '#cc8721' },
  5: { label: '传说动效', stars: '5★', cozy: 220, color: '#c43e7c' }
}

const PRICE_TABLE: Record<SizeClass, readonly [number, number, number, number, number]> = {
  S: [2, 3, 5, 7, 9],
  M: [3, 4, 6, 8, 10],
  L: [4, 6, 8, 11, 14],
  K: [3, 5, 7, 9, 12]
}

export const INITIAL_STORAGE_CAPACITY = 16
export const STORAGE_EXPANSION_STEP = 8
export const STORAGE_EXPANSION_COSTS = [25, 45, 70, 100, 140, 180, 230, 280] as const
export const MAX_STACK_COUNT = 6
export const FAMILY_COMPLETE_COZY_BONUS = 30
export const FAMILIES_PER_TICKET_BONUS = 5

export const SLOT_UNLOCK_COSTS = [
  20, 30, 40, 50, 60,
  70, 80, 90, 100, 110,
  120, 130, 140, 150, 160,
  170, 180, 190, 200, 210
] as const
export const SLOT_UNLOCK_MAX_COST = 220

export function slotUnlockPrice(paidUnlockCount: number): number {
  return SLOT_UNLOCK_COSTS[paidUnlockCount] ?? SLOT_UNLOCK_MAX_COST
}

export const DOLLHOUSE_LEVELS: DollhouseLevelConfig[] = [
  { level: 1, title: '极简小木屋', requiredCozy: 0, freeGachaTickets: 0, slotUnlockTickets: 0, candyGift: 0, storageBonus: 0 },
  { level: 2, title: '暖心新家', requiredCozy: 40, freeGachaTickets: 1, slotUnlockTickets: 1, candyGift: 0, storageBonus: 0 },
  { level: 3, title: '芽芽花园', requiredCozy: 120, freeGachaTickets: 1, slotUnlockTickets: 0, candyGift: 20, storageBonus: 0 },
  { level: 4, title: '童话小屋', requiredCozy: 260, freeGachaTickets: 0, slotUnlockTickets: 1, candyGift: 0, storageBonus: 0, unlocksWeather: 'sunset' },
  { level: 5, title: '甜梦阁楼', requiredCozy: 500, freeGachaTickets: 2, slotUnlockTickets: 0, candyGift: 0, storageBonus: 4 },
  { level: 6, title: '鲜花庭院', requiredCozy: 850, freeGachaTickets: 0, slotUnlockTickets: 1, candyGift: 40, storageBonus: 0 },
  { level: 7, title: '星光客厅', requiredCozy: 1300, freeGachaTickets: 2, slotUnlockTickets: 0, candyGift: 0, storageBonus: 0, unlocksWeather: 'starry' },
  { level: 8, title: '彩虹庄园', requiredCozy: 1900, freeGachaTickets: 0, slotUnlockTickets: 1, candyGift: 60, storageBonus: 0 },
  { level: 9, title: '奇幻城堡', requiredCozy: 2700, freeGachaTickets: 3, slotUnlockTickets: 1, candyGift: 0, storageBonus: 0 },
  { level: 10, title: '云端梦境', requiredCozy: 3800, freeGachaTickets: 0, slotUnlockTickets: 1, candyGift: 0, storageBonus: 0, unlocksPrincessVisit: true },
  { level: 11, title: '璀璨秘境', requiredCozy: 5200, freeGachaTickets: 3, slotUnlockTickets: 1, candyGift: 100, storageBonus: 0 },
  { level: 12, title: '传说玩具宫殿', requiredCozy: 7000, freeGachaTickets: 5, slotUnlockTickets: 1, candyGift: 0, storageBonus: 0, masterBadge: true }
]

export const DIAMOND_CANDY_RATE = 50

export const GACHA_CONFIG = {
  singleDiamondCost: 2,
  fiveDiamondCost: 9,
  defaultDailyPaidLimit: 10,
  tierWeights: [
    { tier: 1 as DollhouseTier, weight: 0.50 },
    { tier: 2 as DollhouseTier, weight: 0.25 },
    { tier: 3 as DollhouseTier, weight: 0.15 },
    { tier: 4 as DollhouseTier, weight: 0.08 },
    { tier: 5 as DollhouseTier, weight: 0.02 }
  ],
  pityT3: 5,
  pityT4: 15,
  pityT5: 40
} as const

type FamilySeed = [
  id: string,
  group: DollhouseGroup,
  name: string,
  mountType: MountType,
  sizeClass: SizeClass,
  flags: string,
  startTier: DollhouseTier,
  template: GraphicTemplate,
  primaryColor: string,
  accentColor: string,
  variants: string[]
]

const FAMILY_SEEDS: FamilySeed[] = [
  // ① 室内家具 (42 families, 146 variants)
  ['sofa', 'furniture', '沙发', 'L', 'L', '', 1, 'sofa', '#e8a89a', '#fff4ec', ['木长凳', '布艺沙发', '真皮沙发', '云朵懒人沙发', '天鹅绒公主沙发']],
  ['armchair', 'furniture', '扶手椅', 'M', 'M', '', 1, 'chair', '#d8a684', '#f8e6d4', ['藤编椅', '布艺单人椅', '高背绒面椅', '蛋壳转椅']],
  ['rocking-chair', 'furniture', '摇椅', 'M', 'M', '', 1, 'chair', '#c88c5d', '#f5dfd0', ['木摇椅', '藤编摇椅', '毛毯摇椅']],
  ['beanbag', 'furniture', '懒人豆袋', 'S', 'S', '', 1, 'chair', '#ef9ca8', '#ffe7ec', ['帆布豆袋', '毛绒豆袋', '草莓豆袋']],
  ['coffee-table', 'furniture', '茶几', 'M', 'M', '', 1, 'table', '#c99363', '#f5e4cf', ['原木小圆桌', '暖木双层茶几', '轻奢玻璃茶几', '大理石云朵茶几', '水晶花瓣皇家茶几']],
  ['tv-stand', 'furniture', '电视柜', 'L', 'L', '', 1, 'shelf', '#b88255', '#e9d4bc', ['木箱电视柜', '白色电视柜', '复古电视墙', '大理石壁炉影院', '星空投影影院']],
  ['fireplace', 'furniture', '壁炉', 'L', 'L', '', 2, 'fireplace', '#d99973', '#ffcf7d', ['砖砌火炉', '石砌壁炉', '雕花壁炉', '魔法蓝焰壁炉']],
  ['instrument', 'furniture', '乐器', 'L', 'L', '', 1, 'piano', '#8e5e46', '#fff6e8', ['玩具小木琴', '电子琴', '立式钢琴', '白色三角钢琴', '星光竖琴']],
  ['record-player', 'furniture', '唱片机', 'M', 'M', '', 1, 'table', '#b97852', '#f2cf78', ['小收音机', '复古唱片机', '彩灯点唱机']],
  ['display-rack', 'furniture', '置物架', 'M', 'M', '', 1, 'shelf', '#c9966a', '#f7ead9', ['木板架', '铁艺置物架', '玻璃展示柜']],
  ['shoe-rack', 'furniture', '鞋柜', 'S', 'S', '', 1, 'shelf', '#d4a373', '#faeedf', ['木鞋架', '白色鞋柜', '小房子鞋柜']],
  ['coat-rack', 'furniture', '衣帽架', 'S', 'S', '', 1, 'mirror', '#b88154', '#f2d9be', ['木衣帽架', '鹿角衣帽架', '大树衣帽架']],
  ['screen', 'furniture', '屏风', 'M', 'M', '', 1, 'mirror', '#d9b08c', '#fff3e2', ['竹帘屏风', '布艺屏风', '花鸟屏风']],
  ['aquarium', 'furniture', '鱼缸', 'M', 'M', '', 1, 'aquarium', '#74c8e8', '#d7f4ff', ['小鱼缸', '圆形鱼缸', '珊瑚水族箱', '海底城堡水族箱']],
  ['pet-nest', 'furniture', '萌宠窝', 'M', 'M', 'gacha', 1, 'pet-bed', '#e6b189', '#fff0e1', ['纸箱猫窝', '毛绒狗窝', '城堡猫爬架']],
  ['dining-table', 'furniture', '餐桌椅', 'L', 'L', '', 1, 'table', '#c98f5c', '#fff0df', ['折叠小桌椅', '原木餐桌椅', '草莓甜心餐桌', '宫廷长餐桌']],
  ['kitchen-counter', 'furniture', '厨台', 'L', 'L', '', 1, 'kitchen', '#e8b99b', '#fff8f0', ['简易灶台', '白色橱柜', '烘焙甜品厨台', '糖果工坊厨房']],
  ['fridge', 'furniture', '冰箱', 'L', 'L', '', 1, 'appliance', '#dceef7', '#ffffff', ['小冰柜', '双门冰箱', '复古奶油冰箱', '冰淇淋冰箱']],
  ['oven', 'furniture', '烤箱', 'M', 'M', '', 1, 'appliance', '#d99873', '#ffdeaa', ['小烤箱', '砖窑烤炉', '蛋糕魔法烤箱']],
  ['bar-stool', 'furniture', '吧台凳', 'S', 'S', '', 1, 'chair', '#d49a6a', '#f9e3cf', ['木圆凳', '皮面高脚凳', '甜甜圈转凳']],
  ['sideboard', 'furniture', '餐边柜', 'M', 'M', '', 1, 'shelf', '#c48d5e', '#f8ebdc', ['木碗柜', '玻璃餐柜', '茶具展示柜']],
  ['dessert-cart', 'furniture', '甜品推车', 'S', 'S', '', 1, 'table', '#f2a4b8', '#fff2f6', ['木推车', '下午茶推车', '马卡龙甜品车']],
  ['bed', 'furniture', '床', 'L', 'L', '', 1, 'bed', '#e99eb1', '#fff4f7', ['木板床', '布艺软床', '皮质大床', '公主床', '星河梦幻床']],
  ['wardrobe', 'furniture', '衣柜', 'L', 'L', '', 1, 'wardrobe', '#d29c70', '#faeee1', ['布艺简易衣柜', '原木双门衣柜', '法式奶油衣帽柜', '镜面宫廷衣帽间', '梦幻水晶城堡衣橱']],
  ['vanity', 'furniture', '梳妆台', 'M', 'M', '', 1, 'desk', '#f0b6c2', '#fff4f7', ['小木镜台', '白色梳妆台', '公主梳妆台', '贝壳魔镜台']],
  ['nightstand', 'furniture', '床头柜', 'S', 'S', '', 1, 'shelf', '#d4a178', '#fbf0e4', ['木箱床头柜', '抽屉床头柜', '云朵床头柜']],
  ['standing-mirror', 'furniture', '穿衣镜', 'S', 'S', '', 1, 'mirror', '#d9a87c', '#e3f4ff', ['木框镜', '椭圆穿衣镜', '魔法全身镜']],
  ['hanging-chair', 'furniture', '室内吊椅', 'M', 'M', '', 1, 'chair', '#e5b899', '#fff6ee', ['藤编吊椅', '云朵吊椅', '星月吊椅']],
  ['mini-dollhouse', 'furniture', '玩偶屋', 'M', 'M', '', 1, 'toy-corner', '#f2a8b8', '#fff5dc', ['纸盒玩偶屋', '木质玩偶屋', '迷你城堡玩偶屋']],
  ['desk', 'furniture', '书桌', 'M', 'M', '', 1, 'desk', '#d49a6e', '#fff2e6', ['小木书桌', '草莓书桌', '白色升降书桌', '魔法学院书桌']],
  ['study-chair', 'furniture', '学习椅', 'S', 'S', '', 1, 'chair', '#8ab8df', '#e9f4ff', ['小木椅', '小转椅', '小熊靠背椅']],
  ['bookshelf', 'furniture', '书架', 'M', 'M', '', 1, 'shelf', '#c78f60', '#f7e6d2', ['木板书架', '云朵书架', '大树书架', '旋转图书塔']],
  ['play-corner', 'furniture', '游乐角', 'L', 'L', '', 1, 'toy-corner', '#f0a6bb', '#ffdf8e', ['软垫积木', '摇摇木马', '童话帐篷', '滑梯城堡', '旋转木马音乐盒']],
  ['toy-box', 'furniture', '玩具箱', 'S', 'S', '', 1, 'shelf', '#e29e6f', '#ffebbf', ['纸箱玩具箱', '木质玩具箱', '海盗宝箱']],
  ['easel', 'furniture', '画架', 'S', 'S', '', 1, 'mirror', '#c99364', '#fff7e8', ['小画板', '木画架', '彩虹画室']],
  ['trampoline', 'furniture', '小蹦床', 'M', 'M', '', 1, 'rug', '#8bc7e8', '#fff1b8', ['小蹦床', '弹力蹦床', '云朵蹦床']],
  ['telescope', 'furniture', '天文望远镜', 'M', 'M', '', 2, 'mirror', '#5d7ab8', '#f5d67b', ['玩具望远镜', '天文望远镜', '星座观测台']],
  ['window-seat', 'furniture', '窗边座', 'win', 'M', '', 1, 'sofa', '#e5b2be', '#fff4f6', ['窗台坐垫', '飘窗阅读榻']],
  ['bathtub', 'furniture', '浴缸', 'L', 'L', '', 1, 'bathtub', '#d8eef8', '#ffffff', ['木桶浴盆', '白瓷浴缸', '猫脚浴缸', '贝壳泡泡浴缸', '星河水晶浴缸']],
  ['toilet', 'furniture', '马桶', 'S', 'M', '', 1, 'bathtub', '#f5f9fc', '#ffffff', ['简约白瓷马桶', '奶油萌熊马桶', '复古花边马桶', '智能恒温马桶', '皇冠水晶马桶']],
  ['sink', 'furniture', '洗手台', 'M', 'M', '', 1, 'kitchen', '#dceef7', '#ffffff', ['原木台盆', '奶油瓷砖洗手台', '复古雕花洗手台', '贝壳大理石洗手台', '水晶星梦洗手台']],
  ['shower', 'furniture', '花洒', 'wall', 'M', '', 1, 'bathtub', '#d8eef8', '#ffffff', ['简约手持花洒', '奶油雨淋花洒', '复古黄铜花洒', '恒温瀑布花洒', '星辉云朵花洒']],
  ['bath-cabinet', 'furniture', '浴室柜', 'S', 'S', '', 1, 'shelf', '#b6d8eb', '#f5fbff', ['原木毛巾架', '奶油浴室吊柜', '法式雕花立柜', '贝壳珍珠收纳柜', '星月水晶宝阁']],
  ['washer', 'furniture', '洗衣机', 'M', 'M', '', 1, 'appliance', '#cfe6f5', '#ffffff', ['洗衣桶', '滚筒洗衣机', '泡泡洗衣机']],

  // ② 装饰（室内 + 室外）(40 families, 136 variants)
  ['ceiling-light', 'decor', '吊灯', 'ceil', 'S', 'stack', 1, 'ceiling-light', '#f7cf6a', '#fff6d1', ['电灯泡', '简单吊灯', '花瓣吊灯', '精美水晶吊灯', '星空魔法吊灯']],
  ['wall-mirror', 'decor', '镜子', 'wall', 'S', 'stack', 1, 'mirror', '#d9b08c', '#e6f7ff', ['原木圆镜', '奶油贝壳镜', '雕花蕾丝镜', '巴洛克金箔镜', '星月水晶魔镜']],
  ['table-lamp', 'decor', '台灯', 'top', 'S', '', 1, 'lamp', '#f4c76b', '#fff5d6', ['小夜灯', '暖黄台灯', '月亮台灯', '星空投影灯']],
  ['floor-lamp', 'decor', '落地灯', 'S', 'S', 'stack', 1, 'lamp', '#e9b96a', '#fff4d4', ['简约落地灯', '花朵落地灯', '鸟笼落地灯']],
  ['wall-sconce', 'decor', '壁灯', 'wall', 'S', 'stack', 1, 'lamp', '#f0c46c', '#fff6db', ['小壁灯', '贝壳壁灯', '星星壁灯']],
  ['rug', 'decor', '地毯', 'rug', 'M', 'stack', 1, 'rug', '#e89eb0', '#fff2f5', ['草编地垫', '圆点毛绒地毯', '波斯花纹地毯', '彩虹云朵地毯', '星辉魔法地毯']],
  ['curtain', 'decor', '窗帘', 'win', 'S', 'stack', 1, 'curtain', '#f0b8c5', '#fff5f8', ['白棉布窗帘', '碎花窗帘', '蕾丝流苏窗帘', '丝绒宫廷窗帘', '星河轻纱窗帘']],
  ['wallpaper', 'decor', '墙纸', 'skinW', 'K', 'skin', 1, 'skin-swatch', '#f6d5dc', '#fff6f8', ['原木墙板', '碎花壁纸', '奶油条纹壁纸', '城堡浮雕墙', '星河流光墙']],
  ['flooring', 'decor', '地板', 'skinF', 'K', 'skin', 1, 'skin-swatch', '#dbb082', '#f7e5cf', ['浅色木地板', '格纹瓷砖', '大理石地板', '星光水晶地板']],
  ['painting', 'decor', '挂画', 'wall', 'S', '', 1, 'wall-art', '#e59fb2', '#fff4dd', ['蜡笔画', '风景油画', '公主肖像画', '魔法流动画']],
  ['photo-wall', 'decor', '相框', 'wall', 'S', 'stack', 1, 'wall-art', '#d6a47c', '#fff6eb', ['原木小相框', '奶油花边相框', '拍立得暖灯照片墙', '巴洛克金框画廊', '星空水晶魔法相框']],
  ['wall-clock', 'decor', '挂钟', 'wall', 'S', '', 1, 'clock', '#d8a173', '#fff6e4', ['圆挂钟', '小鸟布谷钟', '星月钟']],
  ['tapestry', 'decor', '挂毯', 'wall', 'S', '', 1, 'wall-art', '#b89ad9', '#f7ecff', ['编织挂毯', '星星挂毯', '星座挂毯']],
  ['wall-sticker', 'decor', '墙贴', 'wall', 'S', '', 1, 'wall-art', '#f2c85b', '#fff5cf', ['星星墙贴', '彩虹墙贴', '夜光星空墙贴']],
  ['trophy-shelf', 'decor', '奖杯柜', 'wall', 'S', '', 1, 'shelf', '#e2b24e', '#fff3c4', ['小奖状', '奖牌墙', '星芽荣誉奖杯柜']],
  ['hanging-mobile', 'decor', '吊饰', 'ceil', 'S', 'gacha', 1, 'ceiling-light', '#8dc4eb', '#ffe89c', ['纸星星串', '纸飞机吊饰', '星球悬挂模型']],
  ['wind-chime', 'decor', '风铃', 'ceil', 'S', '', 1, 'ceiling-light', '#92d4e8', '#fff5dc', ['竹风铃', '贝壳风铃', '水晶风铃']],
  ['garland', 'decor', '串灯彩旗', 'ceil', 'S', '', 1, 'ceiling-light', '#f29eb6', '#ffe48a', ['三角彩旗', '暖光灯串', '星星帘灯']],
  ['vase', 'decor', '花瓶', 'top', 'S', 'stack', 1, 'tabletop', '#95cce6', '#f7a5bd', ['玻璃瓶插花', '陶瓷花瓶', '水晶花瓶']],
  ['pillow', 'decor', '抱枕', 'top', 'S', 'stack', 1, 'tabletop', '#f0a3b8', '#fff0f4', ['方抱枕', '爱心抱枕', '独角兽抱枕']],
  ['plushie', 'decor', '毛绒玩偶', 'top', 'S', 'stack,gacha', 1, 'buddy', '#d89f74', '#ffe9d6', ['小熊', '兔子玩偶', '大号泰迪熊', '独角兽玩偶']],
  ['candle', 'decor', '香薰烛台', 'top', 'S', '', 1, 'tabletop', '#f3c677', '#fff2c2', ['小蜡烛', '香薰灯', '星光烛台']],
  ['globe', 'decor', '地球仪', 'top', 'S', '', 1, 'tabletop', '#73b8df', '#f0cf78', ['小地球仪', '复古地球仪', '发光星球仪']],
  ['ornament', 'decor', '桌面摆件', 'top', 'S', 'gacha', 1, 'tabletop', '#c89de0', '#fff0c2', ['小木马摆件', '八音盒', '魔法水晶球']],
  ['stationery', 'decor', '文具套装', 'top', 'S', '', 1, 'tabletop', '#f29db0', '#ffe999', ['铅笔筒', '彩色文具盒', '魔法羽毛笔']],
  ['cake-stand', 'decor', '蛋糕架', 'top', 'S', '', 1, 'tabletop', '#f4a8bd', '#fff6e8', ['饼干罐', '三层蛋糕架', '糖果塔']],
  ['kitchen-rack', 'decor', '厨房挂架', 'wall', 'S', '', 1, 'wall-art', '#c98d62', '#f7e4cd', ['木勺挂架', '铜锅挂架', '香草挂架']],
  ['bath-toy', 'decor', '浴室小物', 'top', 'S', '', 1, 'tabletop', '#f7d154', '#b6e6fa', ['小黄鸭', '泡泡机', '彩虹泡泡灯']],
  ['door-curtain', 'decor', '门帘', 'win', 'S', '', 1, 'curtain', '#e9a9bc', '#fff4f7', ['布门帘', '珠帘', '花朵门帘']],
  ['door-sign', 'decor', '门饰', 'porch', 'S', '', 1, 'porch', '#cf9363', '#f9d889', ['木门牌', '花环', '星光门灯']],
  ['mailbox', 'decor', '邮箱', 'porch', 'S', '', 1, 'porch', '#7db6dc', '#f7e5c6', ['铁皮邮箱', '小房子邮箱', '小鸟邮筒']],
  ['doormat', 'decor', '门垫', 'porch', 'S', '', 1, 'rug', '#d6a478', '#f5e2c9', ['草编门垫', '爱心门垫', '欢迎回家门垫']],
  ['weathervane', 'decor', '风向标', 'porch', 'S', '', 1, 'porch', '#d9985b', '#f8d77a', ['铁皮风向标', '公鸡风向标', '彩虹风车']],
  ['window-box', 'decor', '窗台花架', 'porch', 'S', '', 1, 'flower', '#e88ba5', '#87c96d', ['木花箱', '铁艺花架', '花瀑窗台']],
  ['roof-skin', 'decor', '屋顶', 'roof', 'K', 'skin', 1, 'skin-swatch', '#d98452', '#ffe0c4', ['红瓦屋顶', '蓝瓦屋顶', '糖果屋顶', '城堡尖塔屋顶', '星空穹顶屋顶']],
  ['exterior-skin', 'decor', '外墙', 'ext', 'K', 'skin', 1, 'skin-swatch', '#f6ccb3', '#fff5eb', ['红砖墙', '奶油木板墙', '马卡龙外墙', '城堡石墙']],
  ['door-skin', 'decor', '大门', 'door', 'K', 'skin', 1, 'skin-swatch', '#b97b4c', '#f5d282', ['绿漆木门', '拱形花窗门', '爱心彩玻门', '城堡铜门']],
  ['window-skin', 'decor', '窗户', 'window', 'K', 'skin', 1, 'skin-swatch', '#a8ddf5', '#fff8ee', ['木框窗', '百叶窗', '彩色玻璃窗', '圆形花窗']],
  ['chimney-skin', 'decor', '烟囱', 'chim', 'K', 'skin', 1, 'skin-swatch', '#d4a382', '#f7e4d4', ['砖烟囱', '彩色烟囱', '爱心泡泡烟囱']],
  ['porch-skin', 'decor', '门廊', 'porchS', 'K', 'skin', 1, 'skin-swatch', '#d9ba98', '#fff2e2', ['木台阶', '小门廊', '花园拱廊']],

  // ③ 花园绿植 (37 families, 118 variants)
  ['daisy', 'plants', '雏菊', 'bed', 'S', 'stack', 1, 'flower', '#ffffff', '#f7cd4d', ['小白雏菊', '彩色雏菊', '雏菊花圃']],
  ['tulip', 'plants', '郁金香', 'bed', 'S', 'stack', 1, 'flower', '#ef6e87', '#ffd6e0', ['红郁金香', '彩色郁金香', '郁金香花海', '发光郁金香']],
  ['rose', 'plants', '玫瑰', 'bed', 'M', 'stack', 1, 'flower', '#d9486b', '#ffc4d4', ['单株玫瑰', '玫瑰花丛', '玫瑰花篱', '彩虹玫瑰', '水晶玫瑰']],
  ['sunflower', 'plants', '向日葵', 'bed', 'M', 'stack', 1, 'flower', '#f7be38', '#8a5828', ['小向日葵', '向日葵花丛', '巨型向日葵', '金色太阳葵']],
  ['lavender', 'plants', '薰衣草', 'bed', 'S', 'stack', 1, 'flower', '#9e7fd4', '#e3d6fa', ['薰衣草盆', '薰衣草花带', '紫色薰衣草田']],
  ['hydrangea', 'plants', '绣球花', 'bed', 'M', 'stack', 1, 'flower', '#8cb8f0', '#f5b8d4', ['粉绣球', '蓝绣球', '彩虹绣球']],
  ['lily', 'plants', '百合', 'bed', 'S', 'stack', 1, 'flower', '#fff6e8', '#f5b8c8', ['白百合', '香水百合', '月光百合']],
  ['morning-glory', 'plants', '牵牛花', 'bed', 'S', 'stack', 1, 'flower', '#7d92e8', '#d7e0ff', ['牵牛花藤', '彩色牵牛花墙', '星光喇叭花']],
  ['dandelion', 'plants', '蒲公英', 'bed', 'S', 'stack', 1, 'flower', '#f9e378', '#ffffff', ['蒲公英', '蒲公英草地', '发光蒲公英']],
  ['carnation', 'plants', '康乃馨', 'bed', 'S', 'stack', 1, 'flower', '#f07c98', '#ffdce5', ['粉康乃馨', '康乃馨花束', '彩虹康乃馨']],
  ['cosmos', 'plants', '波斯菊', 'bed', 'S', 'stack', 1, 'flower', '#f29bc0', '#ffe38c', ['波斯菊', '波斯菊花海']],
  ['hyacinth', 'plants', '风信子', 'bed', 'S', 'stack', 1, 'flower', '#8f79d9', '#c9e0ff', ['紫风信子', '彩色风信子', '水晶风信子']],
  ['pansy', 'plants', '三色堇', 'bed', 'S', 'stack', 1, 'flower', '#a676d4', '#f7d459', ['三色堇盆', '三色堇花环']],
  ['lily-valley', 'plants', '铃兰', 'bed', 'S', 'stack', 1, 'flower', '#f5fff8', '#a8e2b0', ['铃兰', '铃兰花丛', '会唱歌的铃兰']],
  ['magic-flower', 'plants', '魔法花', 'bed', 'M', 'stack,gacha', 3, 'flower', '#a6e5ff', '#f7b2e6', ['发光月光花', '彩虹魔法花', '星星许愿花']],
  ['apple-tree', 'plants', '苹果树', 'tree', 'L', 'stack', 1, 'tree', '#67b552', '#e85a5a', ['苹果树苗', '苹果树', '挂满苹果的大树', '金苹果树']],
  ['sakura-tree', 'plants', '樱花树', 'tree', 'L', 'stack', 1, 'tree', '#f7b8cc', '#ffe6ef', ['樱花树苗', '樱花树', '垂枝樱花', '夜光樱花树']],
  ['orange-tree', 'plants', '橘子树', 'tree', 'L', 'stack', 1, 'tree', '#62b04e', '#f79c34', ['橘子树苗', '橘子树', '丰收橘子树']],
  ['pine-tree', 'plants', '松树', 'tree', 'L', 'stack', 1, 'tree', '#448a57', '#ffe27a', ['小松树', '圣诞松树', '雪顶松树', '彩灯圣诞树']],
  ['maple-tree', 'plants', '枫树', 'tree', 'L', 'stack', 1, 'tree', '#e36a46', '#f7b84b', ['小枫树', '红枫树', '火焰枫树']],
  ['ginkgo-tree', 'plants', '银杏', 'tree', 'L', 'stack', 1, 'tree', '#f0c446', '#fff0a6', ['银杏树苗', '银杏树', '金色银杏']],
  ['willow-tree', 'plants', '柳树', 'tree', 'L', 'stack', 1, 'tree', '#78c468', '#c6f0b0', ['小柳树', '垂柳', '许愿柳']],
  ['coconut-tree', 'plants', '椰子树', 'tree', 'L', 'stack', 1, 'tree', '#64b856', '#9e6b40', ['小椰树', '椰子树', '吊床椰子树']],
  ['cotton-tree', 'plants', '棉花糖树', 'tree', 'L', 'stack', 3, 'tree', '#f5b8dc', '#b8e8ff', ['棉花糖树', '彩虹棉花糖树', '彩虹树屋']],
  ['bamboo', 'plants', '竹子', 'bush', 'M', 'stack', 1, 'bush', '#5ea856', '#b7e39d', ['小竹丛', '竹林', '熊猫竹园']],
  ['cactus', 'plants', '仙人掌', 'bush', 'S', 'stack', 1, 'bush', '#62ab68', '#f59ab2', ['小仙人掌', '仙人掌组合', '开花仙人掌']],
  ['succulent', 'plants', '多肉', 'bush', 'S', 'stack', 1, 'bush', '#7ec4a0', '#f0b6c8', ['多肉小盆', '多肉拼盘', '多肉花园']],
  ['mushroom', 'plants', '蘑菇', 'bush', 'S', 'stack,gacha', 1, 'bush', '#e66c6c', '#fff4df', ['小蘑菇', '蘑菇圈', '发光蘑菇屋']],
  ['topiary', 'plants', '造型灌木', 'bush', 'M', 'stack', 1, 'bush', '#5ca854', '#a2de8a', ['圆灌木球', '动物造型灌木', '城堡迷宫灌木']],
  ['fern', 'plants', '草丛蕨类', 'bush', 'S', 'stack', 1, 'bush', '#6bb85c', '#b4e398', ['小草丛', '蕨类', '芦苇丛']],
  ['lotus', 'plants', '荷花', 'water', 'M', 'stack', 1, 'water', '#f59eb8', '#7ac774', ['睡莲', '荷花丛', '发光莲花']],
  ['strawberry-patch', 'plants', '草莓田', 'veg', 'M', '', 1, 'veg', '#6db85a', '#e84c64', ['草莓苗', '草莓田', '巨型草莓园']],
  ['pumpkin-vine', 'plants', '南瓜藤', 'veg', 'M', 'gacha', 1, 'veg', '#f08b36', '#72b858', ['小南瓜', '南瓜藤', '巨型南瓜', '南瓜马车']],
  ['grape-trellis', 'plants', '葡萄架', 'veg', 'L', '', 1, 'veg', '#8c5cc4', '#6fb358', ['葡萄藤', '葡萄架', '葡萄长廊']],
  ['veggie-garden', 'plants', '蔬菜园', 'veg', 'M', '', 1, 'veg', '#73ba5e', '#f28738', ['胡萝卜地', '番茄架', '彩虹蔬菜园']],
  ['indoor-potted', 'plants', '室内盆栽', 'plant', 'S', 'stack', 1, 'potted-plant', '#5da858', '#d99666', ['小草芽花盆', '龟背竹', '琴叶榕', '室内柠檬树']],
  ['hanging-ivy', 'plants', '吊兰', 'plant', 'S', 'stack', 1, 'potted-plant', '#6cc062', '#e8b68c', ['吊兰', '绿萝吊篮', '花瀑吊篮']],

  // ④ 花园设施 (15 families, 50 variants)
  ['garden-path', 'garden-facility', '小径', 'path', 'M', '', 1, 'path', '#d9c5a9', '#f2e6d5', ['碎石小路', '鹅卵石小径', '彩色石板路']],
  ['garden-fence', 'garden-facility', '围栏', 'fence', 'M', '', 1, 'fence', '#d6a476', '#fff5eb', ['木栅栏', '白色尖栅栏', '玫瑰花墙']],
  ['playground', 'garden-facility', '游乐设施', 'facL', 'L', '', 1, 'swing', '#d69766', '#f2a4bc', ['秋千', '滑梯', '大型滑梯+秋千', '大型游乐场']],
  ['water-feature', 'garden-facility', '水景', 'water', 'L', '', 1, 'water', '#82d2f2', '#e8f8ff', ['小鸟浴盆', '小石水池', '花园小喷泉', '莲花池塘', '魔法音乐喷泉']],
  ['swimming-pool', 'garden-facility', '游泳池', 'facL', 'L', '', 1, 'water', '#5ec8f2', '#fff7d6', ['椭圆游泳池', '双泳圈游泳池', '椰林泳圈泳池', '海岛度假泳池', '超级豪华泳池']],
  ['christmas-tree', 'garden-facility', '圣诞树', 'facM', 'M', 'stack', 1, 'tree', '#4ea82a', '#ffd517', ['迷你萌芽圣诞树', '暖心绒毛圣诞树', '彩虹手工圣诞树', '星光彩灯圣诞树', '梦幻旋转音乐圣诞树']],
  ['santa-claus', 'garden-facility', '圣诞老人', 'facM', 'M', 'stack', 1, 'buddy', '#e32434', '#ffd447', ['微笑迷你圣诞老人', '礼物袋圣诞老人', '派礼欢呼圣诞老人', '驯鹿雪橇圣诞老人', '梦幻星空飞天圣诞老人']],
  ['garden-buddy', 'garden-facility', '花园小伙伴', 'buddy', 'S', 'stack,gacha', 1, 'buddy', '#f0c4a0', '#fff4ea', ['小蜗牛', '小白兔', '小梅花鹿', '独角兽']],
  ['garden-light', 'garden-facility', '花园灯', 'glight', 'S', 'stack,gacha', 1, 'garden-light', '#f7cf64', '#fff5cc', ['蘑菇地灯', '彩色串灯', '萤火虫许愿灯']],
  ['garden-house', 'garden-facility', '花园小屋', 'facL', 'L', 'gacha', 2, 'gazebo', '#e6b894', '#fff6eb', ['工具小木棚', '白色凉亭', '星光玻璃花房']],
  ['garden-table', 'garden-facility', '花园桌椅', 'facM', 'M', '', 1, 'garden-bench', '#cf9666', '#f9ebd9', ['木长椅', '野餐桌', '花园下午茶桌']],
  ['birdhouse', 'garden-facility', '鸟屋', 'facM', 'S', '', 1, 'porch', '#d8a070', '#8ec7e8', ['木鸟屋', '鸟食台', '小鸟城堡']],
  ['scarecrow', 'garden-facility', '稻草人', 'facM', 'S', '', 1, 'buddy', '#e0b05e', '#d97852', ['稻草人', '南瓜稻草人', '魔法稻草人']],
  ['sandbox', 'garden-facility', '沙池', 'facL', 'M', '', 1, 'garden-bench', '#f0d295', '#d99d66', ['小沙堆', '木框沙池', '遮阳城堡沙池', '海盗船沙池', '人鱼水晶沙池']],
  ['hammock-tent', 'garden-facility', '吊床帐篷', 'facL', 'M', '', 1, 'gazebo', '#f0a8bc', '#fff4dc', ['树间吊床', '蕾丝秋千吊床', '露营帐篷', '童话花环帐篷', '星空观景帐篷']],
  ['garden-arch', 'garden-facility', '拱门', 'facM', 'M', '', 1, 'fence', '#cfa074', '#f29eb6', ['木拱门', '藤蔓拱门', '玫瑰花拱门']],
  ['sculpture', 'garden-facility', '雕塑', 'facM', 'M', 'gacha', 1, 'porch', '#d9d2c7', '#f7f3ec', ['石头堆', '小兔雕像', '小天使雕像', '水晶独角兽雕塑']],
  ['pet-house', 'garden-facility', '宠物小屋', 'facM', 'S', '', 1, 'gazebo', '#d69766', '#f7e5cf', ['小狗屋', '兔子窝', '小马棚']]
]

function buildCatalog() {
  const families: DollhouseFamily[] = []
  const items: DollhouseItem[] = []

  for (const seed of FAMILY_SEEDS) {
    const [
      id,
      group,
      name,
      mountType,
      sizeClass,
      flags,
      rawStartTier,
      template,
      primaryColor,
      accentColor,
      variants
    ] = seed
    const flagSet = new Set(flags ? flags.split(',') : [])
    const stackable = flagSet.has('stack')
    const isSkin = flagSet.has('skin')
    const hasGachaTop = flagSet.has('gacha')
    const startTier = Math.min(rawStartTier, 6 - variants.length) as DollhouseTier
    const released = RELEASED_FAMILY_IDS.has(id)
    const variantIds: string[] = []

    variants.forEach((variantName, index) => {
      const tier = (startTier + index) as DollhouseTier
      const isTop = index === variants.length - 1
      const gachaOnly = hasGachaTop && isTop
      const itemId = `${id}-v${index + 1}`
      variantIds.push(itemId)
      items.push({
        id: itemId,
        familyId: id,
        familyName: name,
        group,
        variantIndex: index + 1,
        variantCount: variants.length,
        name: variantName,
        tier,
        price: PRICE_TABLE[sizeClass][tier - 1],
        cozyValue: TIER_META[tier].cozy,
        gachaOnly,
        released,
        mountType,
        stackable,
        isSkin,
        template,
        primaryColor,
        accentColor
      })
    })

    families.push({
      id,
      name,
      group,
      mountType,
      sizeClass,
      stackable,
      isSkin,
      released,
      template,
      primaryColor,
      accentColor,
      variantIds
    })
  }

  return { families, items }
}

const built = buildCatalog()
export const DOLLHOUSE_FAMILIES: DollhouseFamily[] = built.families
export const DOLLHOUSE_ITEMS: DollhouseItem[] = built.items

/**
 * 8 exclusive Christmas decorations awarded by opening Santa's gift during 【过节】.
 * Stored directly in the storage box and freely placeable indoors or outdoors.
 */
export const CHRISTMAS_FESTIVAL_REWARDS: DollhouseItem[] = [
  ['xmas-gift-wreath', '冬青圣诞花环', 3, '#3a9136', '#e32434'],
  ['xmas-gift-bells', '红金蝴蝶结铃铛', 3, '#ffd542', '#e32434'],
  ['xmas-gift-stocking', '毛绒圣诞长筒袜', 3, '#e32434', '#ffffff'],
  ['xmas-gift-snowflake', '水晶雪花挂饰', 4, '#85d2ff', '#ffffff'],
  ['xmas-gift-gingerbread', '姜饼人小夜灯', 3, '#c97d3c', '#ffe89e'],
  ['xmas-gift-lights', '拐杖糖彩灯串', 4, '#4ea82a', '#ff6ea8'],
  ['xmas-gift-snowman', '迷你雪人摆件', 3, '#ffffff', '#e32434'],
  ['xmas-gift-snowglobe', '星光雪球礼盒', 4, '#6bc4f5', '#ffd866']
].map(([id, name, tier, primaryColor, accentColor], idx) => ({
  id: id as string,
  familyId: 'christmas-festival-decor',
  familyName: '圣诞节日装饰',
  group: 'decor' as DollhouseGroup,
  variantIndex: idx + 1,
  variantCount: 8,
  name: name as string,
  tier: tier as DollhouseTier,
  price: tier === 4 ? 6 : 4,
  cozyValue: TIER_META[tier as DollhouseTier].cozy,
  gachaOnly: false,
  released: true,
  mountType: 'wall' as MountType,
  stackable: true,
  isSkin: false,
  template: 'wall-art' as GraphicTemplate,
  primaryColor: primaryColor as string,
  accentColor: accentColor as string
}))

const ITEM_MAP = new Map([...DOLLHOUSE_ITEMS, ...CHRISTMAS_FESTIVAL_REWARDS].map((item) => [item.id, item]))
const FAMILY_MAP = new Map(DOLLHOUSE_FAMILIES.map((family) => [family.id, family]))
const SLOT_MAP = new Map(SCENE_SLOTS.map((slot) => [slot.id, slot]))

export function dollhouseItemById(itemId: string): DollhouseItem | undefined {
  return ITEM_MAP.get(itemId)
}

export function dollhouseFamilyById(familyId: string): DollhouseFamily | undefined {
  return FAMILY_MAP.get(familyId)
}

export function dollhouseSlotById(slotId: string) {
  return SLOT_MAP.get(slotId)
}

export function dollhouseResalePrice(price: number): number {
  return Math.max(1, Math.floor(price / 3))
}

export function getPreviousVariant(item: DollhouseItem): DollhouseItem | undefined {
  if (item.variantIndex <= 1) return undefined
  const family = FAMILY_MAP.get(item.familyId)
  if (!family) return undefined
  const prevId = family.variantIds[item.variantIndex - 2]
  return prevId ? ITEM_MAP.get(prevId) : undefined
}

export function levelForCozyScore(cozyScore: number): DollhouseLevelConfig {
  let matched = DOLLHOUSE_LEVELS[0]
  for (const config of DOLLHOUSE_LEVELS) {
    if (cozyScore >= config.requiredCozy) matched = config
  }
  return matched
}

export function nextLevelFor(level: number): DollhouseLevelConfig | undefined {
  return DOLLHOUSE_LEVELS.find((config) => config.level === level + 1)
}
