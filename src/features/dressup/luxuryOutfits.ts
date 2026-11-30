export type LuxuryOutfitDesign =
  | 'aurora-wings'
  | 'rose-regalia'
  | 'celestial-crystal'
  | 'lotus-tide'
  | 'rose-cascade'
  | 'celestial-wings'

export type LuxuryOutfitConfig = {
  slot: 'top' | 'dress'
  design: LuxuryOutfitDesign
  layerSrc: string
  effectSrc: string
}

export const LUXURY_OUTFIT_CONFIGS: Record<string, LuxuryOutfitConfig> = {
  'top-aurora-wings': {
    slot: 'top',
    design: 'aurora-wings',
    layerSrc: '/layer-top-aurora-wings-v2.png',
    effectSrc: '/effect-top-aurora-wings-v2.png'
  },
  'top-rose-regalia': {
    slot: 'top',
    design: 'rose-regalia',
    layerSrc: '/layer-top-rose-regalia-v2.png',
    effectSrc: '/effect-top-rose-regalia-v2.png'
  },
  'top-celestial-crystal': {
    slot: 'top',
    design: 'celestial-crystal',
    layerSrc: '/layer-top-celestial-crystal-v2.png',
    effectSrc: '/effect-top-celestial-crystal-v2.png'
  },
  'dress-lotus-tide': {
    slot: 'dress',
    design: 'lotus-tide',
    layerSrc: '/layer-dress-lotus-tide-v2.png',
    effectSrc: '/effect-dress-lotus-tide-v2.png'
  },
  'dress-rose-cascade': {
    slot: 'dress',
    design: 'rose-cascade',
    layerSrc: '/layer-dress-rose-cascade-v2.png',
    effectSrc: '/effect-dress-rose-cascade-v2.png'
  },
  'dress-celestial-wings': {
    slot: 'dress',
    design: 'celestial-wings',
    layerSrc: '/layer-dress-celestial-wings-v2.png',
    effectSrc: '/effect-dress-celestial-wings-v2.png'
  }
}

export const LUXURY_OUTFIT_IDS = Object.keys(LUXURY_OUTFIT_CONFIGS)

export function getLuxuryOutfit(itemId: string): LuxuryOutfitConfig | undefined {
  return LUXURY_OUTFIT_CONFIGS[itemId]
}
