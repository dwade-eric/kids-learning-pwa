import type { EquipmentItem, EquipmentSlot } from '../../types'

export const SLOT_LABELS: Record<EquipmentSlot, string> = {
  hair: '头发',
  hat: '帽子',
  glasses: '眼镜',
  cape: '披风',
  wings: '翅膀',
  top: '衣服',
  dress: '裙子',
  shoes: '鞋子',
  hairclip: '发夹',
  necklace: '项链',
  weapon: '手持',
  background: '背景'
}

export const CAPE_PRICE_LEVELS = [200, 240, 280, 320, 380]
export const WINGS_PRICE_LEVELS = [200, 240, 290, 340, 400, 460]
export const BACKGROUND_PRICE_LEVELS = [200, 240, 280, 320, 360]

const PRICE_LEVELS = [30, 45, 60, 80, 100, 120, 140, 160, 180, 200]
export const PREMIUM_PRICE_LEVELS = [100, 150, 200, 250, 300, 340, 380, 420, 460, 500]
export const LUXURY_PRICE_LEVELS = [200, 250, 350]
const ANIMATED_ITEM_IDS = new Set(['clip-halo', 'necklace-orbit', 'weapon-moonstaff'])

type CatalogSeed = Omit<EquipmentItem, 'price' | 'rarity' | 'animated'>

function priced(items: CatalogSeed[]): EquipmentItem[] {
  return items.map((item, index) => ({
    ...item,
    price: PRICE_LEVELS[index],
    rarity: index >= 9 ? 'legendary' : index >= 7 ? 'epic' : index >= 4 ? 'rare' : 'classic',
    animated: ANIMATED_ITEM_IDS.has(item.id)
  }))
}

function premiumPriced(items: CatalogSeed[]): EquipmentItem[] {
  return items.map((item, index) => ({
    ...item,
    price: PREMIUM_PRICE_LEVELS[index],
    rarity: index >= 9 ? 'legendary' : index >= 7 ? 'epic' : index >= 4 ? 'rare' : 'classic',
    animated: PREMIUM_PRICE_LEVELS[index] >= 300
  }))
}

function luxuryPriced(items: CatalogSeed[]): EquipmentItem[] {
  const rarities: EquipmentItem['rarity'][] = ['rare', 'epic', 'legendary']
  return items.map((item, index) => ({
    ...item,
    price: LUXURY_PRICE_LEVELS[index],
    rarity: rarities[index],
    animated: true
  }))
}

function capePriced(items: CatalogSeed[]): EquipmentItem[] {
  return items.map((item, index) => ({
    ...item,
    price: CAPE_PRICE_LEVELS[index],
    rarity: index >= 4 ? 'legendary' : index >= 2 ? 'epic' : 'rare',
    animated: false
  }))
}

function wingsPriced(items: CatalogSeed[]): EquipmentItem[] {
  return items.map((item, index) => ({
    ...item,
    price: WINGS_PRICE_LEVELS[index],
    rarity: index >= 4 ? 'legendary' : index >= 2 ? 'epic' : index >= 1 ? 'rare' : 'classic',
    animated: index >= 2
  }))
}

function backgroundPriced(items: CatalogSeed[]): EquipmentItem[] {
  return items.map((item, index) => ({
    ...item,
    price: BACKGROUND_PRICE_LEVELS[index],
    rarity: index >= 4 ? 'legendary' : index >= 2 ? 'epic' : 'rare',
    animated: false
  }))
}

export const EQUIPMENT_CATALOG: EquipmentItem[] = [
  ...priced([
    { id: 'hair-sun', name: '阳光金发', slot: 'hair', color: '#f3c44e', accent: '#d99630' },
    { id: 'hair-rose', name: '玫瑰长发', slot: 'hair', color: '#9f456f', accent: '#71304e' },
    { id: 'hair-night', name: '星夜卷发', slot: 'hair', color: '#3f416f', accent: '#262947' },
    { id: 'hair-silver', name: '银河长发', slot: 'hair', color: '#c0c8d4', accent: '#8a93a8' },
    { id: 'hair-coral', name: '珊瑚短发', slot: 'hair', color: '#e8826e', accent: '#c45a48' },
    { id: 'hair-rainbow', name: '彩虹编发', slot: 'hair', color: '#b8a8e0', accent: '#e0a8c8' },
    { id: 'hair-lilac', name: '丁香紫发', slot: 'hair', color: '#b8a0d4', accent: '#8a6fa8' },
    { id: 'hair-amber', name: '琥珀马尾', slot: 'hair', color: '#d49856', accent: '#a87030' },
    { id: 'hair-celestial', name: '星环双马尾', slot: 'hair', color: '#b8d8f0', accent: '#f5d96f' },
    { id: 'hair-dragon', name: '龙焰高辫', slot: 'hair', color: '#5c315f', accent: '#ef7957' }
  ]),
  ...premiumPriced([
    { id: 'hat-sun', name: '蓝花编织宽檐帽', slot: 'hat', color: '#b68142', accent: '#263d82' },
    { id: 'hat-berry', name: '宝蓝蝴蝶结钟形帽', slot: 'hat', color: '#d10b3d', accent: '#293a92' },
    { id: 'hat-sky', name: '水蓝双羽礼帽', slot: 'hat', color: '#74d5e2', accent: '#54c6d4' },
    { id: 'hat-mint', name: '奶油玫瑰花园帽', slot: 'hat', color: '#f1e4aa', accent: '#2c6397' },
    { id: 'hat-lavender', name: '珊瑚宝石红带平顶帽', slot: 'hat', color: '#eff1e9', accent: '#ef504d' },
    { id: 'hat-rose', name: '朱红宝石平顶帽', slot: 'hat', color: '#eceee8', accent: '#e84243' },
    { id: 'hat-navy', name: '蓝晶花簇宽檐帽', slot: 'hat', color: '#f0dfa4', accent: '#285e94' },
    { id: 'hat-ice', name: '珍珠水蓝羽饰帽', slot: 'hat', color: '#86dce5', accent: '#46b9c8' },
    { id: 'hat-rainbow', name: '蓝宝石缎带钟形帽', slot: 'hat', color: '#cf0b3b', accent: '#293a91' },
    { id: 'hat-dragon', name: '皇家蓝晶羽冠草帽', slot: 'hat', color: '#aa763b', accent: '#273c7e' }
  ]),
  ...premiumPriced([
    { id: 'glasses-round', name: '蓝花草编圆框镜', slot: 'glasses', color: '#303c8f', accent: '#c19356' },
    { id: 'glasses-blue', name: '水蓝羽饰椭圆镜', slot: 'glasses', color: '#36aeb9', accent: '#f7eecf' },
    { id: 'glasses-mint', name: '珍珠水蓝椭圆镜', slot: 'glasses', color: '#47b8c2', accent: '#fff8df' },
    { id: 'glasses-lavender', name: '奶油花簇猫眼镜', slot: 'glasses', color: '#303c8f', accent: '#ef79a9' },
    { id: 'glasses-gold', name: '蓝宝石草编眉线镜', slot: 'glasses', color: '#9a6938', accent: '#303c8f' },
    { id: 'glasses-rose', name: '红蓝宝石猫眼镜', slot: 'glasses', color: '#353a9f', accent: '#d80a38' },
    { id: 'glasses-silver', name: '珍珠珊瑚圆框镜', slot: 'glasses', color: '#ea413f', accent: '#f3f0dc' },
    { id: 'glasses-navy', name: '蓝晶羽饰眉线镜', slot: 'glasses', color: '#285e94', accent: '#f5efcb' },
    { id: 'glasses-rainbow', name: '玫瑰宝石蝶框镜', slot: 'glasses', color: '#238ca4', accent: '#b53278' },
    { id: 'glasses-dragon', name: '皇家蓝晶羽冠蝶框镜', slot: 'glasses', color: '#353a9f', accent: '#d80a38' }
  ]),
  ...capePriced([
    { id: 'cape-gradient-aurora', name: '极光星海渐变披风', slot: 'cape', color: '#5ea4ee', accent: '#7cf0e4' },
    { id: 'cape-gradient-sakura', name: '樱紫梦幻渐变披风', slot: 'cape', color: '#c98be8', accent: '#ffc1dc' },
    { id: 'cape-royal-navy', name: '鎏金深蓝宫廷披风', slot: 'cape', color: '#1b2d63', accent: '#f5cf64' },
    { id: 'cape-royal-violet', name: '紫晶蕾丝宫廷披风', slot: 'cape', color: '#52287d', accent: '#f7d678' },
    { id: 'cape-plush-crimson', name: '绯红雪绒毛领披风', slot: 'cape', color: '#dc2442', accent: '#fff9f5' }
  ]),
  ...wingsPriced([
    { id: 'wings-honey', name: '小蜜蜂薄纱翼', slot: 'wings', color: '#ffe07a', accent: '#f5b83d' },
    { id: 'wings-sakura', name: '樱花精灵蝶翼', slot: 'wings', color: '#ffb3d4', accent: '#c78ce8' },
    { id: 'wings-angel', name: '雪绒纯白天使翼', slot: 'wings', color: '#ffffff', accent: '#ffe499' },
    { id: 'wings-crystal', name: '琉璃幻彩精灵翼', slot: 'wings', color: '#7ee0ff', accent: '#c79cff' },
    { id: 'wings-galaxy', name: '星河月光仙女翼', slot: 'wings', color: '#6c49b8', accent: '#ffe182' },
    { id: 'wings-phoenix', name: '凤凰炽光皇家圣翼', slot: 'wings', color: '#ff9ec4', accent: '#ffd94a' }
  ]),
  ...priced([
    { id: 'top-sky', name: '云朵上衣', slot: 'top', color: '#7fc9ed', accent: '#ffffff' },
    { id: 'top-berry', name: '莓果短衣', slot: 'top', color: '#e86b86', accent: '#ffe2eb' },
    { id: 'top-leaf', name: '森林礼服', slot: 'top', color: '#4ba47a', accent: '#d9f4df' },
    { id: 'top-lavender', name: '薰衣草衫', slot: 'top', color: '#b8a0d4', accent: '#e8d8f0' },
    { id: 'top-mint', name: '薄荷短袖', slot: 'top', color: '#8de0c4', accent: '#d0f5e8' },
    { id: 'top-cream', name: '奶油蕾丝衫', slot: 'top', color: '#f5ead0', accent: '#e8d0a0' },
    { id: 'top-peach', name: '蜜桃吊带', slot: 'top', color: '#f5b890', accent: '#fdd8c0' },
    { id: 'top-navy', name: '深蓝水手衫', slot: 'top', color: '#4a6fa8', accent: '#ffffff' },
    { id: 'top-royal', name: '皇家星甲', slot: 'top', color: '#315d9b', accent: '#f2cf66' },
    { id: 'top-phoenix', name: '凤凰羽衣', slot: 'top', color: '#b73d4b', accent: '#ffc45f' }
  ]),
  ...luxuryPriced([
    { id: 'top-aurora-wings', name: '极光蝶翼礼衣', slot: 'top', color: '#2b9fa6', accent: '#ff9dcc' },
    { id: 'top-rose-regalia', name: '蔷薇王庭束腰', slot: 'top', color: '#b72f62', accent: '#f5c95d' },
    { id: 'top-celestial-crystal', name: '星穹水晶肩甲', slot: 'top', color: '#28356f', accent: '#6edbe8' }
  ]),
  ...priced([
    { id: 'dress-ice', name: '冰晶长裙', slot: 'dress', color: '#83cdf2', accent: '#e6f8ff' },
    { id: 'dress-rose', name: '玫瑰舞裙', slot: 'dress', color: '#e76d9c', accent: '#ffd7e5' },
    { id: 'dress-star', name: '星光礼裙', slot: 'dress', color: '#7472bd', accent: '#f6d96f' },
    { id: 'dress-rainbow', name: '彩虹蓬蓬裙', slot: 'dress', color: '#c8a8e0', accent: '#a8e0d0' },
    { id: 'dress-mint', name: '薄荷绿裙', slot: 'dress', color: '#8de0c4', accent: '#d0f5e8' },
    { id: 'dress-sunset', name: '晚霞渐变裙', slot: 'dress', color: '#e8a070', accent: '#f5d0a0' },
    { id: 'dress-lavender', name: '薰衣草长裙', slot: 'dress', color: '#b8a0d4', accent: '#e8d8f0' },
    { id: 'dress-pearl', name: '珍珠白纱裙', slot: 'dress', color: '#f0f0f5', accent: '#d8d8e8' },
    { id: 'dress-phoenix', name: '凤凰流火裙', slot: 'dress', color: '#c5444f', accent: '#ffcf66' },
    { id: 'dress-galaxy', name: '银河星瀑裙', slot: 'dress', color: '#343878', accent: '#9de7ff' }
  ]),
  ...luxuryPriced([
    { id: 'dress-lotus-tide', name: '月莲流光鱼尾裙', slot: 'dress', color: '#68cad4', accent: '#dba3e8' },
    { id: 'dress-rose-cascade', name: '蔷薇瀑布叠层裙', slot: 'dress', color: '#be315e', accent: '#edc158' },
    { id: 'dress-celestial-wings', name: '星河水晶翼裙', slot: 'dress', color: '#29376f', accent: '#69d9e6' }
  ]),
  ...priced([
    { id: 'shoes-snow', name: '雪花舞鞋', slot: 'shoes', color: '#d8effc' },
    { id: 'shoes-ruby', name: '红宝石鞋', slot: 'shoes', color: '#c94b63' },
    { id: 'shoes-gold', name: '金色短靴', slot: 'shoes', color: '#d6a936' },
    { id: 'shoes-mint', name: '薄荷绿鞋', slot: 'shoes', color: '#8de0c4' },
    { id: 'shoes-purple', name: '紫水晶鞋', slot: 'shoes', color: '#9a7ec8' },
    { id: 'shoes-silver', name: '银色水晶鞋', slot: 'shoes', color: '#c8c8d8' },
    { id: 'shoes-pink', name: '粉色蝴蝶鞋', slot: 'shoes', color: '#f5a8c0' },
    { id: 'shoes-sunset', name: '晚霞色鞋', slot: 'shoes', color: '#e8a070' },
    { id: 'shoes-wing', name: '天翼飞行靴', slot: 'shoes', color: '#e9f5ff', accent: '#79bfff' },
    { id: 'shoes-flame', name: '烈焰战靴', slot: 'shoes', color: '#9d2639', accent: '#ffc04f' }
  ]),
  ...priced([
    { id: 'clip-heart', name: '爱心发夹', slot: 'hairclip', color: '#f26d9d' },
    { id: 'clip-crown', name: '小皇冠', slot: 'hairclip', color: '#f4ca48' },
    { id: 'clip-snow', name: '冰雪发夹', slot: 'hairclip', color: '#a9e3fa' },
    { id: 'clip-bow', name: '蝴蝶结发饰', slot: 'hairclip', color: '#f5a8c0' },
    { id: 'clip-star', name: '星星发夹', slot: 'hairclip', color: '#f4ca48' },
    { id: 'clip-flower', name: '花朵发夹', slot: 'hairclip', color: '#c88ad8' },
    { id: 'clip-butterfly', name: '蝴蝶发夹', slot: 'hairclip', color: '#7fc9ed' },
    { id: 'clip-rainbow', name: '彩虹发夹', slot: 'hairclip', color: '#c8a8e0' },
    { id: 'clip-halo', name: '圣光星环', slot: 'hairclip', color: '#fff0a8', accent: '#8de8ff' },
    { id: 'clip-feather', name: '幻彩羽冠', slot: 'hairclip', color: '#6f77d9', accent: '#ff9ac8' }
  ]),
  ...priced([
    { id: 'necklace-pearl', name: '珍珠项链', slot: 'necklace', color: '#fff7dc' },
    { id: 'necklace-heart', name: '爱心项链', slot: 'necklace', color: '#e45679' },
    { id: 'necklace-star', name: '星星项链', slot: 'necklace', color: '#f1c942' },
    { id: 'necklace-rainbow', name: '彩虹宝石项链', slot: 'necklace', color: '#c8a8e0' },
    { id: 'necklace-crystal', name: '水晶项链', slot: 'necklace', color: '#a9e3fa' },
    { id: 'necklace-ribbon', name: '缎带项链', slot: 'necklace', color: '#f5a8c0' },
    { id: 'necklace-diamond', name: '钻石项链', slot: 'necklace', color: '#e0e8f5' },
    { id: 'necklace-butterfly', name: '蝴蝶项链', slot: 'necklace', color: '#7fc9ed' },
    { id: 'necklace-moon', name: '月神吊坠', slot: 'necklace', color: '#c7d9ff', accent: '#ffe98c' },
    { id: 'necklace-orbit', name: '星轨项链', slot: 'necklace', color: '#6ae0e8', accent: '#c185ff' }
  ]),
  ...priced([
    { id: 'weapon-wand', name: '星星魔杖', slot: 'weapon', color: '#f2c84c' },
    { id: 'weapon-sword', name: '守护宝剑', slot: 'weapon', color: '#75b8d8' },
    { id: 'weapon-flower', name: '魔法花束', slot: 'weapon', color: '#e76d9c' },
    { id: 'weapon-bow', name: '魔法弓', slot: 'weapon', color: '#d49856' },
    { id: 'weapon-staff', name: '水晶法杖', slot: 'weapon', color: '#a9e3fa' },
    { id: 'weapon-shield', name: '守护盾牌', slot: 'weapon', color: '#4a6fa8' },
    { id: 'weapon-fan', name: '魔法扇子', slot: 'weapon', color: '#f5a8c0' },
    { id: 'weapon-lantern', name: '星光灯笼', slot: 'weapon', color: '#f4ca48' },
    { id: 'weapon-moonstaff', name: '月蚀权杖', slot: 'weapon', color: '#6577d8', accent: '#d8f5ff' },
    { id: 'weapon-phoenix', name: '凤凰神弓', slot: 'weapon', color: '#b92f45', accent: '#ffcf58' }
  ]),
  ...backgroundPriced([
    { id: 'bg-garden', name: '玫瑰花园', slot: 'background', color: '#7cc96f', accent: '#ff9ec0' },
    { id: 'bg-palace', name: '鎏金皇宫', slot: 'background', color: '#ecc058', accent: '#cf3662' },
    { id: 'bg-amusement', name: '梦幻游乐场', slot: 'background', color: '#8cc9ff', accent: '#ffb0d8' },
    { id: 'bg-school', name: '阳光校园', slot: 'background', color: '#64c2ff', accent: '#8bd85b' },
    { id: 'bg-bedroom', name: '公主卧室', slot: 'background', color: '#ffb8d6', accent: '#fff0f6' }
  ])
]

export const equipmentResalePrice = (price: number) => Math.round(price / 2)

export function equipmentById(itemId: string) {
  return EQUIPMENT_CATALOG.find((item) => item.id === itemId)
}
