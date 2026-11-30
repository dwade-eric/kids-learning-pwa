import { useCallback, useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import type { AvatarAppearance } from '../../types'
import { getDiffLayer, type ExtractOptions, type RegionBox } from './diffEngine'
import { getWhiteKeyedSprite } from './spriteEngine'
import { ANIMATED_EQUIPMENT_ASSETS } from './animatedAssets'
import { equipmentById } from './catalog'
import EquipmentGraphic from './EquipmentGraphic'
import { GLASSES_SCENE_PLACEMENTS } from './GlassesGraphic'
import { HAT_SCENE_PLACEMENTS } from './HatGraphic'
import LuxuryOutfitEffect from './LuxuryOutfitEffect'
import { getLuxuryOutfit } from './luxuryOutfits'

/** Full-body equipment renders — extracted by pixel-diff against the base */
export const BODY_LAYER_ASSETS: Record<string, string> = {
  'hair-sun': '/layer-hair-sun-v1.png',
  'hair-rose': '/layer-hair-rose-v1.png',
  'hair-night': '/layer-hair-night-v1.png',
  'hair-silver': '/layer-hair-silver-v1.png',
  'hair-coral': '/layer-hair-coral-v1.png',
  'hair-rainbow': '/layer-hair-rainbow-v1.png',
  'hair-lilac': '/layer-hair-lilac-v1.png',
  'hair-amber': '/layer-hair-amber-v1.png',
  'hair-celestial': '/layer-hair-silver-v1.png',
  'hair-dragon': '/layer-hair-night-v1.png',
  'top-sky': '/layer-top-sky-v1.png',
  'top-berry': '/layer-top-berry-v1.png',
  'top-leaf': '/layer-top-leaf-v1.png',
  'top-lavender': '/layer-top-lavender-v1.png',
  'top-mint': '/layer-top-mint-v1.png',
  'top-cream': '/layer-top-cream-v1.png',
  'top-peach': '/layer-top-peach-v1.png',
  'top-navy': '/layer-top-navy-v1.png',
  'top-royal': '/layer-top-navy-v1.png',
  'top-phoenix': '/layer-top-leaf-v1.png',
  'top-aurora-wings': '/layer-top-aurora-wings-v2.png',
  'top-rose-regalia': '/layer-top-rose-regalia-v2.png',
  'top-celestial-crystal': '/layer-top-celestial-crystal-v2.png',
  'dress-ice': '/layer-dress-ice-v1.png',
  'dress-rose': '/layer-dress-rose-v1.png',
  'dress-star': '/layer-dress-star-v1.png',
  'dress-rainbow': '/layer-dress-rainbow-v1.png',
  'dress-mint': '/layer-dress-mint-v1.png',
  'dress-sunset': '/layer-dress-sunset-v1.png',
  'dress-lavender': '/layer-dress-lavender-v1.png',
  'dress-pearl': '/layer-dress-pearl-v1.png',
  'dress-phoenix': '/layer-dress-sunset-v1.png',
  'dress-galaxy': '/layer-dress-ice-v2.png',
  'dress-lotus-tide': '/layer-dress-lotus-tide-v2.png',
  'dress-rose-cascade': '/layer-dress-rose-cascade-v2.png',
  'dress-celestial-wings': '/layer-dress-celestial-wings-v2.png',
  'shoes-snow': '/layer-shoes-snow-v1.png',
  'shoes-ruby': '/layer-shoes-ruby-v1.png',
  'shoes-gold': '/layer-shoes-gold-v1.png',
  'shoes-mint': '/layer-shoes-mint-v1.png',
  'shoes-purple': '/layer-shoes-purple-v1.png',
  'shoes-silver': '/layer-shoes-silver-v1.png',
  'shoes-pink': '/layer-shoes-pink-v1.png',
  'shoes-sunset': '/layer-shoes-sunset-v1.png',
  'shoes-wing': '/layer-shoes-silver-v1.png',
  'shoes-flame': '/layer-shoes-ruby-v1.png'
}

export const ACCESSORY_ASSETS: Record<string, string> = {
  'clip-heart': '/acc-clip-heart-v1.png',
  'clip-crown': '/acc-clip-crown-v1.png',
  'clip-snow': '/acc-clip-snow-v1.png',
  'clip-bow': '/acc-clip-bow-v1.png',
  'clip-star': '/acc-clip-star-v1.png',
  'clip-flower': '/acc-clip-flower-v1.png',
  'clip-butterfly': '/acc-clip-butterfly-v1.png',
  'clip-rainbow': '/acc-clip-rainbow-v1.png',
  'clip-halo': '/acc-clip-crown-v1.png',
  'clip-feather': '/acc-clip-butterfly-v1.png',
  'necklace-pearl': '/acc-necklace-pearl-v1.png',
  'necklace-heart': '/acc-necklace-heart-v1.png',
  'necklace-star': '/acc-necklace-star-v1.png',
  'necklace-rainbow': '/acc-necklace-rainbow-v1.png',
  'necklace-crystal': '/acc-necklace-crystal-v1.png',
  'necklace-ribbon': '/acc-necklace-ribbon-v1.png',
  'necklace-diamond': '/acc-necklace-diamond-v1.png',
  'necklace-butterfly': '/acc-necklace-butterfly-v1.png',
  'necklace-moon': '/acc-necklace-diamond-v1.png',
  'necklace-orbit': '/acc-necklace-rainbow-v1.png',
  'weapon-wand': '/acc-weapon-wand-v1.png',
  'weapon-sword': '/acc-weapon-sword-v1.png',
  'weapon-flower': '/acc-weapon-flower-v1.png',
  'weapon-bow': '/acc-weapon-bow-v1.png',
  'weapon-staff': '/acc-weapon-staff-v1.png',
  'weapon-shield': '/acc-weapon-shield-v1.png',
  'weapon-fan': '/acc-weapon-fan-v1.png',
  'weapon-lantern': '/acc-weapon-lantern-v1.png',
  'weapon-moonstaff': '/acc-weapon-staff-v1.png',
  'weapon-phoenix': '/acc-weapon-bow-v1.png'
}

export const BASE_IMG = '/anime-princess-default-v1.png'

export const SLOT_REGIONS: Record<string, RegionBox> = {
  hair:  { x0: 0,    y0: 0,    x1: 1,    y1: 0.62 },
  top:   { x0: 0.08, y0: 0.19, x1: 0.92, y1: 0.38 },
  dress: { x0: 0,    y0: 0.35, x1: 1,    y1: 0.94 },
  shoes: { x0: 0.12, y0: 0.76, x1: 0.88, y1: 1 }
}

export const SLOT_EXTRACT: Record<string, ExtractOptions> = {
  hair:  { threshold: 22, minNeighbours: 5 },
  top:   { threshold: 22, minNeighbours: 6 },
  dress: { threshold: 22, minNeighbours: 6 },
  shoes: { threshold: 22, minNeighbours: 5 }
}

/**
 * Anchor each accessory to a body landmark measured from the base render
 * (skin-tone scan of the 1024×1536 canvas):
 *   face centre  y 11%, x 48%
 *   neck         y 17%, x 50%
 *   raised hand  y 21%, x 27%
 * Each sprite is centred on its anchor via translate(-50%,-50%).
 */
const ACCESSORY_ANCHORS: Record<string, { top: string; left: string; width: string; height?: string; rotate?: string }> = {
  hairclip: { top: '9%',  left: '48%', width: '16%', rotate: '-16deg' },
  hat:      { top: '5%',  left: '49%', width: '48%' },
  necklace: { top: '27%', left: '50%', width: '11%' },
  weapon:   { top: '50%', left: '75%', width: '11%', rotate: '8deg' }
}

const BODY_SLOTS: (keyof AvatarAppearance['equipped'])[] = ['shoes', 'dress', 'top', 'hair']
const ACCESSORY_SLOTS: (keyof AvatarAppearance['equipped'])[] = ['hat', 'glasses', 'hairclip', 'necklace', 'weapon']

export default function PrincessScene({
  appearance,
  waveKey
}: {
  appearance: AvatarAppearance
  waveKey: number
}) {
  const bodyItems = BODY_SLOTS
    .map((slot) => ({ slot, itemId: appearance.equipped[slot] }))
    .filter((e): e is { slot: keyof AvatarAppearance['equipped']; itemId: string } => Boolean(e.itemId))

  const accessoryItems = ACCESSORY_SLOTS
    .map((slot) => ({ slot, itemId: appearance.equipped[slot] }))
    .filter((e): e is { slot: keyof AvatarAppearance['equipped']; itemId: string } => Boolean(e.itemId))

  const gridCell = { gridArea: '1/1' } as const

  const [bodyLayers, setBodyLayers] = useState<Record<string, string | null>>({})
  const [accessorySprites, setAccessorySprites] = useState<Record<string, string | null>>({})

  const loadAssets = useCallback(async () => {
    const bodyEntries: Record<string, string | null> = {}
    for (const { slot, itemId } of bodyItems) {
      const src = BODY_LAYER_ASSETS[itemId]
      if (!src) continue
      try {
        const dataUrl = await getDiffLayer(BASE_IMG, src, {
          ...SLOT_EXTRACT[slot],
          region: SLOT_REGIONS[slot]
        })
        bodyEntries[`${slot}:${itemId}`] = dataUrl ?? null
      } catch {
        bodyEntries[`${slot}:${itemId}`] = null
      }
    }

    const accEntries: Record<string, string | null> = {}
    for (const { slot, itemId } of accessoryItems) {
      const src = ACCESSORY_ASSETS[itemId]
      if (!src) continue
      try {
        const sprite = await getWhiteKeyedSprite(src)
        accEntries[`${slot}:${itemId}`] = sprite?.dataUrl ?? null
      } catch {
        accEntries[`${slot}:${itemId}`] = null
      }
    }

    setBodyLayers((prev) => ({ ...prev, ...bodyEntries }))
    setAccessorySprites((prev) => ({ ...prev, ...accEntries }))
  }, [appearance.equipped])

  useEffect(() => {
    void loadAssets()
  }, [loadAssets])

  return (
    <div className="princess-3d-scene anime-princess-scene" aria-label="可挥手的立体公主">
      <div className={`anime-princess-stage ${waveKey > 0 ? 'is-waving' : ''}`} key={waveKey}>
        <div className="anime-princess-canvas">
          <img className="anime-princess-art" style={gridCell} src={BASE_IMG} alt="公主立绘" />

          {bodyItems.map(({ slot, itemId }) => {
            const src = bodyLayers[`${slot}:${itemId}`]
            if (!src) return null
            return (
              <img
                key={`${slot}:${itemId}`}
                className="anime-princess-art diff-overlay"
                style={gridCell}
                src={src}
                alt=""
                aria-hidden="true"
              />
            )
          })}

          {bodyItems.map(({ slot, itemId }) => getLuxuryOutfit(itemId) && (
            <LuxuryOutfitEffect
              key={`effect:${slot}:${itemId}`}
              itemId={itemId}
              className="anime-princess-art"
              style={gridCell}
            />
          ))}

          {accessoryItems.map(({ slot, itemId }) => {
            const src = accessorySprites[`${slot}:${itemId}`]
            const anchor = slot === 'hat'
              ? HAT_SCENE_PLACEMENTS[itemId]
              : slot === 'glasses' ? GLASSES_SCENE_PLACEMENTS[itemId] : ACCESSORY_ANCHORS[slot]
            const animated = Boolean(ANIMATED_EQUIPMENT_ASSETS[itemId])
            const item = equipmentById(itemId)
            if (!anchor || !item) return null
            if (!src && (slot === 'hat' || slot === 'glasses')) {
              return (
                <EquipmentGraphic
                  key={`${slot}:${itemId}`}
                  item={item}
                  className="scene-equipment-graphic"
                  style={{
                    position: 'absolute',
                    top: anchor.top,
                    left: anchor.left,
                    width: anchor.width,
                    height: 'auto',
                    transform: `translate(-50%, -50%)${anchor.rotate ? ` rotate(${anchor.rotate})` : ''}`,
                    zIndex: 20,
                    pointerEvents: 'none'
                  }}
                />
              )
            }
            if (!src) return null
            return (
              <img
                key={`${slot}:${itemId}`}
                className={`accessory-sprite ${animated ? 'animated-static-fallback' : ''}`}
                style={{
                  position: 'absolute',
                  top: anchor.top,
                  left: anchor.left,
                  width: anchor.width,
                  height: 'auto',
                  transform: `translate(-50%, -50%)${anchor.rotate ? ` rotate(${anchor.rotate})` : ''}`,
                  zIndex: 20,
                  pointerEvents: 'none'
                } as CSSProperties}
                src={src}
                alt=""
                aria-hidden="true"
              />
            )
          })}

          {accessoryItems.map(({ slot, itemId }) => {
            const src = ANIMATED_EQUIPMENT_ASSETS[itemId]
            const anchor = slot === 'hat'
              ? HAT_SCENE_PLACEMENTS[itemId]
              : slot === 'glasses' ? GLASSES_SCENE_PLACEMENTS[itemId] : ACCESSORY_ANCHORS[slot]
            if (!src || !anchor) return null
            return (
              <img
                key={`animated:${slot}:${itemId}`}
                className="accessory-sprite animated-equipment-sprite"
                style={{
                  position: 'absolute',
                  top: anchor.top,
                  left: anchor.left,
                  width: anchor.width,
                  height: 'auto',
                  transform: `translate(-50%, -50%)${anchor.rotate ? ` rotate(${anchor.rotate})` : ''}`,
                  zIndex: 20,
                  pointerEvents: 'none'
                } as CSSProperties}
                src={src}
                alt=""
                aria-hidden="true"
              />
            )
          })}
        </div>
      </div>
      <span className="anime-princess-sparkle sparkle-one" aria-hidden="true">✦</span>
      <span className="anime-princess-sparkle sparkle-two" aria-hidden="true">·</span>
    </div>
  )
}
