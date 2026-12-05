export type DollhouseSceneId = 'exterior' | 'indoor-1f' | 'indoor-2f' | 'bathroom' | 'balcony' | 'garden'

export type MountType =
  | 'L'
  | 'M'
  | 'S'
  | 'wall'
  | 'ceil'
  | 'top'
  | 'rug'
  | 'win'
  | 'plant'
  | 'skinW'
  | 'skinF'
  | 'roof'
  | 'ext'
  | 'door'
  | 'window'
  | 'chim'
  | 'porchS'
  | 'porch'
  | 'bed'
  | 'tree'
  | 'bush'
  | 'veg'
  | 'water'
  | 'facL'
  | 'facM'
  | 'glight'
  | 'path'
  | 'fence'
  | 'buddy'

export interface SceneMeta {
  id: DollhouseSceneId
  title: string
  shortLabel: string
  subtitle: string
  emptyHint: string
}

export interface SceneSlot {
  id: string
  sceneId: DollhouseSceneId
  mountType: MountType
  label: string
  /** Center X in 1000x667 scene viewBox */
  x: number
  /** Center Y in 1000x667 scene viewBox */
  y: number
  w: number
  h: number
  initialUnlocked: boolean
}

export const DOLLHOUSE_SCENES: SceneMeta[] = [
  {
    id: 'exterior',
    title: '室外全景',
    shortLabel: '室外',
    subtitle: '点击大门进一层、点二层阳台进二层、点左侧拱门去花园',
    emptyHint: '当前为极简原木小屋，之后可以升级屋顶、外墙、大门和门前装饰'
  },
  {
    id: 'indoor-1f',
    title: '屋内一层',
    shortLabel: '一层',
    subtitle: '点击右侧木楼梯上二层、点左侧大门出室外、点侧门去洗手间或花园',
    emptyHint: '一层还是空荡荡的极简客厅，之后可以摆放沙发、吊灯、地毯和餐厨家具'
  },
  {
    id: 'indoor-2f',
    title: '屋内二层',
    shortLabel: '二层',
    subtitle: '点击右侧楼梯口回一层、点左侧玻璃门去阳光阳台',
    emptyHint: '二层还是安静的极简阁楼，之后可以布置床铺、书桌、衣柜和游乐角'
  },
  {
    id: 'bathroom',
    title: '温馨洗手间',
    shortLabel: '洗手间',
    subtitle: '点击左侧木门回一层客厅，或使用顶部标签切换其他房间',
    emptyHint: '明亮洁净的奶油瓷砖洗手间，可以摆放浴缸、洗漱台、绿植和香薰摆件'
  },
  {
    id: 'balcony',
    title: '阳光阳台',
    shortLabel: '阳台',
    subtitle: '点击右侧玻璃门回二层房间，或点击栏杆俯瞰室外全景',
    emptyHint: '微风拂面的二层阳光阳台，可以摆放花盆、藤椅、小茶几和串灯'
  },
  {
    id: 'garden',
    title: '花园庭院',
    shortLabel: '花园',
    subtitle: '点击右上小屋指示牌回室外，或直接进屋内一层',
    emptyHint: '花园现在空无一物，之后可以种满鲜花、果树、小径、喷泉和可爱小伙伴'
  }
]

export const SCENE_SLOTS: SceneSlot[] = [
  // --- Exterior (7 initial + 4 expandable) ---
  { id: 'ext-roof', sceneId: 'exterior', mountType: 'roof', label: '屋顶外观', x: 690, y: 105, w: 120, h: 40, initialUnlocked: true },
  { id: 'ext-chim', sceneId: 'exterior', mountType: 'chim', label: '烟囱外观', x: 468, y: 58, w: 86, h: 36, initialUnlocked: true },
  { id: 'ext-wall', sceneId: 'exterior', mountType: 'ext', label: '外墙外观', x: 465, y: 315, w: 110, h: 40, initialUnlocked: true },
  { id: 'ext-window', sceneId: 'exterior', mountType: 'window', label: '窗户外观', x: 912, y: 415, w: 100, h: 40, initialUnlocked: true },
  { id: 'ext-door', sceneId: 'exterior', mountType: 'door', label: '大门外观', x: 690, y: 445, w: 100, h: 40, initialUnlocked: true },
  { id: 'ext-porch-skin', sceneId: 'exterior', mountType: 'porchS', label: '门廊外观', x: 690, y: 538, w: 112, h: 38, initialUnlocked: true },
  { id: 'ext-porch-1', sceneId: 'exterior', mountType: 'porch', label: '门前小件', x: 585, y: 520, w: 86, h: 48, initialUnlocked: true },
  { id: 'ext-porch-2', sceneId: 'exterior', mountType: 'porch', label: '门前小件', x: 795, y: 520, w: 86, h: 48, initialUnlocked: false },
  { id: 'ext-porch-3', sceneId: 'exterior', mountType: 'porch', label: '门前小件', x: 465, y: 520, w: 86, h: 48, initialUnlocked: false },
  { id: 'ext-porch-4', sceneId: 'exterior', mountType: 'porch', label: '门前小件', x: 910, y: 520, w: 86, h: 48, initialUnlocked: false },
  { id: 'ext-porch-5', sceneId: 'exterior', mountType: 'porch', label: '门前小件', x: 345, y: 515, w: 86, h: 48, initialUnlocked: false },

  // --- Indoor 1F (9 initial + 13 expandable) ---
  { id: 'f1-skin-wall', sceneId: 'indoor-1f', mountType: 'skinW', label: '墙纸', x: 255, y: 195, w: 80, h: 36, initialUnlocked: true },
  { id: 'f1-skin-floor', sceneId: 'indoor-1f', mountType: 'skinF', label: '地板', x: 185, y: 555, w: 80, h: 36, initialUnlocked: true },
  { id: 'f1-ceil-1', sceneId: 'indoor-1f', mountType: 'ceil', label: '吊顶灯饰', x: 485, y: 125, w: 96, h: 56, initialUnlocked: true },
  { id: 'f1-wall-1', sceneId: 'indoor-1f', mountType: 'wall', label: '墙面装饰', x: 350, y: 245, w: 88, h: 64, initialUnlocked: true },
  { id: 'f1-large-1', sceneId: 'indoor-1f', mountType: 'L', label: '大件家具', x: 350, y: 420, w: 144, h: 88, initialUnlocked: true },
  { id: 'f1-large-2', sceneId: 'indoor-1f', mountType: 'L', label: '大件家具', x: 645, y: 420, w: 140, h: 88, initialUnlocked: true },
  { id: 'f1-mid-1', sceneId: 'indoor-1f', mountType: 'M', label: '中件家具', x: 500, y: 485, w: 112, h: 68, initialUnlocked: true },
  { id: 'f1-small-1', sceneId: 'indoor-1f', mountType: 'S', label: '小件家具', x: 220, y: 465, w: 78, h: 64, initialUnlocked: true },
  { id: 'f1-rug-1', sceneId: 'indoor-1f', mountType: 'rug', label: '地毯', x: 485, y: 555, w: 165, h: 48, initialUnlocked: true },
  { id: 'f1-large-3', sceneId: 'indoor-1f', mountType: 'L', label: '大件家具', x: 500, y: 395, w: 128, h: 76, initialUnlocked: false },
  { id: 'f1-large-4', sceneId: 'indoor-1f', mountType: 'L', label: '大件家具', x: 755, y: 520, w: 132, h: 76, initialUnlocked: false },
  { id: 'f1-mid-2', sceneId: 'indoor-1f', mountType: 'M', label: '中件家具', x: 335, y: 530, w: 104, h: 62, initialUnlocked: false },
  { id: 'f1-mid-3', sceneId: 'indoor-1f', mountType: 'M', label: '中件家具', x: 640, y: 525, w: 104, h: 62, initialUnlocked: false },
  { id: 'f1-small-2', sceneId: 'indoor-1f', mountType: 'S', label: '小件家具', x: 255, y: 530, w: 74, h: 56, initialUnlocked: false },
  { id: 'f1-small-3', sceneId: 'indoor-1f', mountType: 'S', label: '小件家具', x: 775, y: 430, w: 74, h: 56, initialUnlocked: false },
  { id: 'f1-wall-2', sceneId: 'indoor-1f', mountType: 'wall', label: '墙面装饰', x: 645, y: 245, w: 88, h: 64, initialUnlocked: false },
  { id: 'f1-wall-3', sceneId: 'indoor-1f', mountType: 'wall', label: '墙面装饰', x: 245, y: 295, w: 76, h: 58, initialUnlocked: false },
  { id: 'f1-top-1', sceneId: 'indoor-1f', mountType: 'top', label: '桌面小物', x: 500, y: 440, w: 68, h: 42, initialUnlocked: false },
  { id: 'f1-top-2', sceneId: 'indoor-1f', mountType: 'top', label: '桌面小物', x: 645, y: 365, w: 68, h: 42, initialUnlocked: false },
  { id: 'f1-win-1', sceneId: 'indoor-1f', mountType: 'win', label: '窗边装饰', x: 495, y: 265, w: 120, h: 52, initialUnlocked: false },
  { id: 'f1-plant-1', sceneId: 'indoor-1f', mountType: 'plant', label: '室内绿植', x: 185, y: 435, w: 66, h: 64, initialUnlocked: false },
  { id: 'f1-plant-2', sceneId: 'indoor-1f', mountType: 'plant', label: '室内绿植', x: 740, y: 390, w: 66, h: 64, initialUnlocked: false },

  // --- Indoor 2F (7 initial + 13 expandable) ---
  { id: 'f2-skin-wall', sceneId: 'indoor-2f', mountType: 'skinW', label: '墙纸', x: 265, y: 210, w: 80, h: 36, initialUnlocked: true },
  { id: 'f2-skin-floor', sceneId: 'indoor-2f', mountType: 'skinF', label: '地板', x: 205, y: 555, w: 80, h: 36, initialUnlocked: true },
  { id: 'f2-ceil-1', sceneId: 'indoor-2f', mountType: 'ceil', label: '吊顶灯饰', x: 500, y: 145, w: 96, h: 56, initialUnlocked: true },
  { id: 'f2-wall-1', sceneId: 'indoor-2f', mountType: 'wall', label: '墙面装饰', x: 350, y: 270, w: 88, h: 64, initialUnlocked: true },
  { id: 'f2-large-1', sceneId: 'indoor-2f', mountType: 'L', label: '大件家具', x: 355, y: 425, w: 152, h: 88, initialUnlocked: true },
  { id: 'f2-mid-1', sceneId: 'indoor-2f', mountType: 'M', label: '中件家具', x: 615, y: 430, w: 116, h: 72, initialUnlocked: true },
  { id: 'f2-small-1', sceneId: 'indoor-2f', mountType: 'S', label: '小件家具', x: 235, y: 455, w: 78, h: 62, initialUnlocked: true },
  { id: 'f2-large-2', sceneId: 'indoor-2f', mountType: 'L', label: '大件家具', x: 505, y: 400, w: 132, h: 80, initialUnlocked: false },
  { id: 'f2-large-3', sceneId: 'indoor-2f', mountType: 'L', label: '大件家具', x: 645, y: 525, w: 136, h: 74, initialUnlocked: false },
  { id: 'f2-mid-2', sceneId: 'indoor-2f', mountType: 'M', label: '中件家具', x: 335, y: 530, w: 108, h: 62, initialUnlocked: false },
  { id: 'f2-mid-3', sceneId: 'indoor-2f', mountType: 'M', label: '中件家具', x: 740, y: 430, w: 96, h: 64, initialUnlocked: false },
  { id: 'f2-small-2', sceneId: 'indoor-2f', mountType: 'S', label: '小件家具', x: 475, y: 495, w: 76, h: 56, initialUnlocked: false },
  { id: 'f2-small-3', sceneId: 'indoor-2f', mountType: 'S', label: '小件家具', x: 250, y: 525, w: 74, h: 56, initialUnlocked: false },
  { id: 'f2-rug-1', sceneId: 'indoor-2f', mountType: 'rug', label: '地毯', x: 495, y: 560, w: 168, h: 48, initialUnlocked: false },
  { id: 'f2-wall-2', sceneId: 'indoor-2f', mountType: 'wall', label: '墙面装饰', x: 645, y: 270, w: 88, h: 64, initialUnlocked: false },
  { id: 'f2-wall-3', sceneId: 'indoor-2f', mountType: 'wall', label: '墙面装饰', x: 745, y: 315, w: 76, h: 56, initialUnlocked: false },
  { id: 'f2-top-1', sceneId: 'indoor-2f', mountType: 'top', label: '桌面小物', x: 615, y: 380, w: 68, h: 42, initialUnlocked: false },
  { id: 'f2-top-2', sceneId: 'indoor-2f', mountType: 'top', label: '桌面小物', x: 235, y: 405, w: 68, h: 42, initialUnlocked: false },
  { id: 'f2-win-1', sceneId: 'indoor-2f', mountType: 'win', label: '窗边装饰', x: 500, y: 275, w: 118, h: 54, initialUnlocked: false },
  { id: 'f2-plant-1', sceneId: 'indoor-2f', mountType: 'plant', label: '室内绿植', x: 185, y: 445, w: 66, h: 64, initialUnlocked: false },

  // --- Bathroom (4 initial + 6 expandable) ---
  { id: 'bath-skin-wall', sceneId: 'bathroom', mountType: 'skinW', label: '瓷砖墙面', x: 250, y: 195, w: 84, h: 36, initialUnlocked: true },
  { id: 'bath-skin-floor', sceneId: 'bathroom', mountType: 'skinF', label: '防滑地砖', x: 220, y: 565, w: 84, h: 36, initialUnlocked: true },
  { id: 'bath-ceil-1', sceneId: 'bathroom', mountType: 'ceil', label: '浴室吸顶灯', x: 520, y: 120, w: 96, h: 52, initialUnlocked: true },
  { id: 'bath-large-1', sceneId: 'bathroom', mountType: 'L', label: '大件卫浴', x: 665, y: 445, w: 156, h: 90, initialUnlocked: true },
  { id: 'bath-mid-1', sceneId: 'bathroom', mountType: 'M', label: '洗漱中件', x: 375, y: 440, w: 120, h: 72, initialUnlocked: false },
  { id: 'bath-small-1', sceneId: 'bathroom', mountType: 'S', label: '浴室小件', x: 245, y: 485, w: 78, h: 60, initialUnlocked: false },
  { id: 'bath-rug-1', sceneId: 'bathroom', mountType: 'rug', label: '防滑地垫', x: 520, y: 565, w: 160, h: 48, initialUnlocked: false },
  { id: 'bath-wall-1', sceneId: 'bathroom', mountType: 'wall', label: '墙面挂饰', x: 375, y: 255, w: 88, h: 64, initialUnlocked: false },
  { id: 'bath-top-1', sceneId: 'bathroom', mountType: 'top', label: '台面小物', x: 375, y: 385, w: 68, h: 42, initialUnlocked: false },
  { id: 'bath-plant-1', sceneId: 'bathroom', mountType: 'plant', label: '浴室绿植', x: 835, y: 475, w: 68, h: 64, initialUnlocked: false },

  // --- Balcony (4 initial + 6 expandable) ---
  { id: 'bal-large-1', sceneId: 'balcony', mountType: 'L', label: '阳台休闲大件', x: 345, y: 470, w: 152, h: 88, initialUnlocked: true },
  { id: 'bal-mid-1', sceneId: 'balcony', mountType: 'M', label: '阳台茶几椅', x: 565, y: 485, w: 118, h: 70, initialUnlocked: true },
  { id: 'bal-plant-1', sceneId: 'balcony', mountType: 'plant', label: '阳台盆栽', x: 175, y: 455, w: 72, h: 68, initialUnlocked: true },
  { id: 'bal-rug-1', sceneId: 'balcony', mountType: 'rug', label: '阳台地垫', x: 465, y: 565, w: 170, h: 48, initialUnlocked: true },
  { id: 'bal-small-1', sceneId: 'balcony', mountType: 'S', label: '阳台小件', x: 245, y: 535, w: 78, h: 58, initialUnlocked: false },
  { id: 'bal-small-2', sceneId: 'balcony', mountType: 'S', label: '阳台小件', x: 700, y: 530, w: 78, h: 58, initialUnlocked: false },
  { id: 'bal-plant-2', sceneId: 'balcony', mountType: 'plant', label: '阳台盆栽', x: 695, y: 420, w: 72, h: 68, initialUnlocked: false },
  { id: 'bal-ceil-1', sceneId: 'balcony', mountType: 'ceil', label: '阳台吊灯', x: 465, y: 140, w: 96, h: 54, initialUnlocked: false },
  { id: 'bal-wall-1', sceneId: 'balcony', mountType: 'wall', label: '墙面挂饰', x: 855, y: 270, w: 84, h: 62, initialUnlocked: false },
  { id: 'bal-top-1', sceneId: 'balcony', mountType: 'top', label: '桌面小物', x: 565, y: 425, w: 68, h: 42, initialUnlocked: false },

  // --- Garden (4 initial + 22 expandable) ---
  { id: 'gdn-bed-1', sceneId: 'garden', mountType: 'bed', label: '花坛地块', x: 245, y: 455, w: 114, h: 64, initialUnlocked: true },
  { id: 'gdn-bed-2', sceneId: 'garden', mountType: 'bed', label: '花坛地块', x: 685, y: 465, w: 114, h: 64, initialUnlocked: true },
  { id: 'gdn-tree-1', sceneId: 'garden', mountType: 'tree', label: '树木地块', x: 175, y: 325, w: 110, h: 88, initialUnlocked: true },
  { id: 'gdn-path-1', sceneId: 'garden', mountType: 'path', label: '花园小径', x: 500, y: 525, w: 165, h: 58, initialUnlocked: true },
  { id: 'gdn-bed-3', sceneId: 'garden', mountType: 'bed', label: '花坛地块', x: 375, y: 545, w: 108, h: 56, initialUnlocked: false },
  { id: 'gdn-bed-4', sceneId: 'garden', mountType: 'bed', label: '花坛地块', x: 635, y: 550, w: 108, h: 56, initialUnlocked: false },
  { id: 'gdn-bed-5', sceneId: 'garden', mountType: 'bed', label: '花坛地块', x: 830, y: 515, w: 108, h: 56, initialUnlocked: false },
  { id: 'gdn-bed-6', sceneId: 'garden', mountType: 'bed', label: '花坛地块', x: 140, y: 535, w: 108, h: 56, initialUnlocked: false },
  { id: 'gdn-tree-2', sceneId: 'garden', mountType: 'tree', label: '树木地块', x: 365, y: 315, w: 104, h: 84, initialUnlocked: false },
  { id: 'gdn-tree-3', sceneId: 'garden', mountType: 'tree', label: '树木地块', x: 595, y: 315, w: 104, h: 84, initialUnlocked: false },
  { id: 'gdn-tree-4', sceneId: 'garden', mountType: 'tree', label: '树木地块', x: 845, y: 365, w: 104, h: 84, initialUnlocked: false },
  { id: 'gdn-bush-1', sceneId: 'garden', mountType: 'bush', label: '灌木小植', x: 280, y: 380, w: 84, h: 52, initialUnlocked: false },
  { id: 'gdn-bush-2', sceneId: 'garden', mountType: 'bush', label: '灌木小植', x: 515, y: 365, w: 84, h: 52, initialUnlocked: false },
  { id: 'gdn-bush-3', sceneId: 'garden', mountType: 'bush', label: '灌木小植', x: 750, y: 400, w: 84, h: 52, initialUnlocked: false },
  { id: 'gdn-veg-1', sceneId: 'garden', mountType: 'veg', label: '菜园地块', x: 145, y: 445, w: 96, h: 58, initialUnlocked: false },
  { id: 'gdn-veg-2', sceneId: 'garden', mountType: 'veg', label: '菜园地块', x: 265, y: 550, w: 96, h: 58, initialUnlocked: false },
  { id: 'gdn-water-1', sceneId: 'garden', mountType: 'water', label: '花园水景', x: 505, y: 435, w: 136, h: 72, initialUnlocked: false },
  { id: 'gdn-facl-1', sceneId: 'garden', mountType: 'facL', label: '大型设施', x: 375, y: 425, w: 122, h: 76, initialUnlocked: false },
  { id: 'gdn-facl-2', sceneId: 'garden', mountType: 'facL', label: '大型设施', x: 715, y: 335, w: 122, h: 76, initialUnlocked: false },
  { id: 'gdn-facm-1', sceneId: 'garden', mountType: 'facM', label: '中型设施', x: 615, y: 410, w: 98, h: 60, initialUnlocked: false },
  { id: 'gdn-facm-2', sceneId: 'garden', mountType: 'facM', label: '中型设施', x: 855, y: 445, w: 98, h: 60, initialUnlocked: false },
  { id: 'gdn-light-1', sceneId: 'garden', mountType: 'glight', label: '花园灯', x: 435, y: 485, w: 72, h: 48, initialUnlocked: false },
  { id: 'gdn-light-2', sceneId: 'garden', mountType: 'glight', label: '花园灯', x: 580, y: 490, w: 72, h: 48, initialUnlocked: false },
  { id: 'gdn-fence-1', sceneId: 'garden', mountType: 'fence', label: '花园围栏', x: 465, y: 280, w: 138, h: 42, initialUnlocked: false },
  { id: 'gdn-buddy-1', sceneId: 'garden', mountType: 'buddy', label: '花园小伙伴', x: 330, y: 485, w: 78, h: 50, initialUnlocked: false },
  { id: 'gdn-buddy-2', sceneId: 'garden', mountType: 'buddy', label: '花园小伙伴', x: 755, y: 545, w: 78, h: 50, initialUnlocked: false }
]

export function getSceneMeta(sceneId: DollhouseSceneId): SceneMeta {
  return DOLLHOUSE_SCENES.find((scene) => scene.id === sceneId) ?? DOLLHOUSE_SCENES[0]
}

export function getSceneSlots(sceneId: DollhouseSceneId): SceneSlot[] {
  return SCENE_SLOTS.filter((slot) => slot.sceneId === sceneId)
}
