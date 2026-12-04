export interface DressUpBackgroundConfig {
  id: string
  src: string
  theme: 'garden' | 'palace' | 'amusement' | 'school' | 'bedroom'
  glowColor: string
  floorShadowOpacity: number
}

export const DRESSUP_BACKGROUNDS: Record<string, DressUpBackgroundConfig> = {
  'bg-garden': {
    id: 'bg-garden',
    src: '/bg-garden-v1.png',
    theme: 'garden',
    glowColor: 'rgba(255, 232, 185, 0.36)',
    floorShadowOpacity: 0.28
  },
  'bg-palace': {
    id: 'bg-palace',
    src: '/bg-palace-v1.png',
    theme: 'palace',
    glowColor: 'rgba(255, 224, 152, 0.34)',
    floorShadowOpacity: 0.32
  },
  'bg-amusement': {
    id: 'bg-amusement',
    src: '/bg-amusement-v1.png',
    theme: 'amusement',
    glowColor: 'rgba(255, 214, 240, 0.32)',
    floorShadowOpacity: 0.26
  },
  'bg-school': {
    id: 'bg-school',
    src: '/bg-school-v1.png',
    theme: 'school',
    glowColor: 'rgba(255, 244, 200, 0.3)',
    floorShadowOpacity: 0.28
  },
  'bg-bedroom': {
    id: 'bg-bedroom',
    src: '/bg-bedroom-v1.png',
    theme: 'bedroom',
    glowColor: 'rgba(255, 220, 234, 0.34)',
    floorShadowOpacity: 0.25
  }
}

export const DRESSUP_BACKGROUND_IDS = Object.freeze(Object.keys(DRESSUP_BACKGROUNDS))

export function getDressUpBackground(itemId?: string): DressUpBackgroundConfig | undefined {
  return itemId ? DRESSUP_BACKGROUNDS[itemId] : undefined
}
