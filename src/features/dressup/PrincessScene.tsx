import { useCallback, useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import type { AvatarAppearance, EquipmentSlot } from '../../types'
import { getDiffLayer, getTransparentBase, type ExtractOptions, type RegionBox } from './diffEngine'
import { getWhiteKeyedSprite } from './spriteEngine'
import { ANIMATED_EQUIPMENT_ASSETS } from './animatedAssets'
import { equipmentById } from './catalog'
import BackgroundGraphic from './BackgroundGraphic'
import { getDressUpBackground } from './backgrounds'
import CapeGraphic from './CapeGraphic'
import EquipmentGraphic from './EquipmentGraphic'
import { GLASSES_SCENE_PLACEMENTS } from './GlassesGraphic'
import { HAT_SCENE_PLACEMENTS } from './HatGraphic'
import LuxuryOutfitEffect from './LuxuryOutfitEffect'
import { getLuxuryOutfit } from './luxuryOutfits'
import WingsGraphic from './WingsGraphic'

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
  hair:  { x0: 0,    y0: 0,     x1: 1,    y1: 0.62 },
  top:   { x0: 0.14, y0: 0.185, x1: 0.86, y1: 0.376 },
  dress: { x0: 0.04, y0: 0.352, x1: 0.96, y1: 0.94 },
  shoes: { x0: 0.18, y0: 0.77,  x1: 0.82, y1: 1 }
}

export const SLOT_EXTRACT: Record<string, ExtractOptions> = {
  hair:  { threshold: 22, minNeighbours: 5 },
  top:   { threshold: 22, minNeighbours: 5 },
  dress: { threshold: 22, minNeighbours: 5, protectArmSkin: true },
  shoes: { threshold: 22, minNeighbours: 5 }
}

/**
 * Paper-doll Z-index order (back to front) modeled after Barbee & Friends:
 *   background (1) -> capeBack (3) -> baseBody (5) -> hairBack (6) ->
 *   shoes (7) -> top (8) -> dress (9) -> capeFront (10) -> luxuryEffect (11) ->
 *   hairFront (13) -> necklace (15) -> glasses (17) -> hairclip (19) ->
 *   hat (21) -> weapon (23)
 */
export const SCENE_LAYER_Z_INDEX = {
  background: 1,
  capeBack: 3,
  wings: 4,
  base: 5,
  hairBack: 6,
  shoes: 7,
  top: 8,
  dress: 9,
  capeFront: 10,
  luxuryEffect: 11,
  hairFront: 13,
  necklace: 15,
  glasses: 17,
  hairclip: 19,
  hat: 21,
  weapon: 23
} as const

type AnchorConfig = { top: string; left: string; width: string; height?: string; rotate?: string }

const CROWN_CLIP_IDS = new Set(['clip-crown', 'clip-halo'])

/**
 * Calibrated accessory anchors measured against anime-princess-default-v1.png:
 *   crown of head  y 4.5%,  x 50%
 *   side hairclip  y 9.8%,  x 40.5% (avoids forehead & hat brim collision)
 *   eyes           y 13.1%, x 50%
 *   collarbone     y 22.2%, x 50%
 *   lowered hand   y 48.5%, x 74.5%
 */
export const ACCESSORY_ANCHORS: Record<string, AnchorConfig> = {
  hairclip: { top: '9.8%',  left: '40.5%', width: '11%', rotate: '-14deg' },
  hat:      { top: '5.5%',  left: '50%',   width: '35%' },
  necklace: { top: '23.6%', left: '50%',   width: '12.5%' },
  weapon:   { top: '50.2%', left: '72.0%', width: '11.9%', rotate: '14deg' }
}

function getAccessoryAnchor(slot: EquipmentSlot, itemId: string): AnchorConfig | undefined {
  if (slot === 'hat') return HAT_SCENE_PLACEMENTS[itemId]
  if (slot === 'glasses') return GLASSES_SCENE_PLACEMENTS[itemId]
  if (slot === 'hairclip' && CROWN_CLIP_IDS.has(itemId)) {
    return { top: '4.5%', left: '50%', width: '17%' }
  }
  return ACCESSORY_ANCHORS[slot]
}

const BODY_SLOTS: (keyof AvatarAppearance['equipped'])[] = ['shoes', 'top', 'dress']
const ACCESSORY_SLOTS: (keyof AvatarAppearance['equipped'])[] = ['necklace', 'glasses', 'hairclip', 'hat', 'weapon']

export default function PrincessScene({
  appearance,
  waveKey,
  embedMode = false,
  legBend = 'none',
  sleeping = false
}: {
  appearance: AvatarAppearance
  waveKey: number
  embedMode?: boolean
  legBend?: 'none' | 'right' | 'left' | 'sit'
  sleeping?: boolean
}) {
  const hairItemId = appearance.equipped.hair
  const capeItemId = appearance.equipped.cape
  const wingsItemId = appearance.equipped.wings
  const backgroundItemId = appearance.equipped.background
  const activeBackground = getDressUpBackground(backgroundItemId)

  const bodyItems = BODY_SLOTS
    .map((slot) => ({ slot, itemId: appearance.equipped[slot] }))
    .filter((e): e is { slot: keyof AvatarAppearance['equipped']; itemId: string } => Boolean(e.itemId))

  const accessoryItems = ACCESSORY_SLOTS
    .map((slot) => ({ slot, itemId: appearance.equipped[slot] }))
    .filter((e): e is { slot: keyof AvatarAppearance['equipped']; itemId: string } => Boolean(e.itemId))

  const gridCell = { gridArea: '1/1' } as const

  const [baseCutout, setBaseCutout] = useState<string>(BASE_IMG)
  const [hairLayers, setHairLayers] = useState<{ back?: string; front?: string }>({})
  const [bodyLayers, setBodyLayers] = useState<Record<string, string | null>>({})
  const [accessorySprites, setAccessorySprites] = useState<Record<string, string | null>>({})

  const loadAssets = useCallback(async () => {
    const activeHairSrc = hairItemId ? BODY_LAYER_ASSETS[hairItemId] : undefined

    try {
      const cutout = await getTransparentBase(BASE_IMG, activeHairSrc)
      if (cutout) setBaseCutout(cutout)
    } catch {
      setBaseCutout(BASE_IMG)
    }

    if (hairItemId && activeHairSrc) {
      try {
        const [back, front] = await Promise.all([
          getDiffLayer(BASE_IMG, activeHairSrc, {
            ...SLOT_EXTRACT.hair,
            region: SLOT_REGIONS.hair,
            hairPass: 'back'
          }),
          getDiffLayer(BASE_IMG, activeHairSrc, {
            ...SLOT_EXTRACT.hair,
            region: SLOT_REGIONS.hair,
            hairPass: 'front'
          })
        ])
        setHairLayers({ back, front })
      } catch {
        setHairLayers({})
      }
    } else {
      setHairLayers({})
    }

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
        const sprite = await getWhiteKeyedSprite(src, { removeInteriorHoles: slot === 'necklace' })
        accEntries[`${slot}:${itemId}`] = sprite?.dataUrl ?? null
      } catch {
        accEntries[`${slot}:${itemId}`] = null
      }
    }

    setBodyLayers((prev) => ({ ...prev, ...bodyEntries }))
    setAccessorySprites((prev) => ({ ...prev, ...accEntries }))
  }, [appearance.equipped, hairItemId])

  useEffect(() => {
    void loadAssets()
  }, [loadAssets])

  if (embedMode) {
    const renderLayers = () => (
      <div className="anime-princess-canvas princess-embed-canvas">
        {capeItemId && (
          <CapeGraphic
            itemId={capeItemId}
            layer="back"
            className="anime-princess-art cape-scene-layer"
            style={{ ...gridCell, zIndex: SCENE_LAYER_Z_INDEX.capeBack, pointerEvents: 'none' }}
          />
        )}
        {wingsItemId && (
          <WingsGraphic
            itemId={wingsItemId}
            mode="scene"
            className="anime-princess-art wings-scene-layer"
            style={{ ...gridCell, zIndex: SCENE_LAYER_Z_INDEX.wings, pointerEvents: 'none' }}
          />
        )}
        <img
          className="anime-princess-art"
          style={{ ...gridCell, zIndex: SCENE_LAYER_Z_INDEX.base }}
          src={baseCutout}
          alt="公主立绘"
        />
        {hairItemId && hairLayers.back && (
          <img
            key={`hair-back:${hairItemId}`}
            className="anime-princess-art diff-overlay"
            style={{ ...gridCell, zIndex: SCENE_LAYER_Z_INDEX.hairBack }}
            src={hairLayers.back}
            alt=""
            aria-hidden="true"
          />
        )}
        {bodyItems.map(({ slot, itemId }) => {
          const src = bodyLayers[`${slot}:${itemId}`]
          if (!src) return null
          const zIndex = slot === 'shoes'
            ? SCENE_LAYER_Z_INDEX.shoes
            : slot === 'top' ? SCENE_LAYER_Z_INDEX.top : SCENE_LAYER_Z_INDEX.dress
          return (
            <img
              key={`${slot}:${itemId}`}
              className="anime-princess-art diff-overlay"
              style={{ ...gridCell, zIndex }}
              src={src}
              alt=""
              aria-hidden="true"
            />
          )
        })}
        {capeItemId && (
          <CapeGraphic
            itemId={capeItemId}
            layer="front"
            className="anime-princess-art cape-scene-layer"
            style={{ ...gridCell, zIndex: SCENE_LAYER_Z_INDEX.capeFront, pointerEvents: 'none' }}
          />
        )}
        {bodyItems.map(({ slot, itemId }) => getLuxuryOutfit(itemId) && (
          <LuxuryOutfitEffect
            key={`effect:${slot}:${itemId}`}
            itemId={itemId}
            className="anime-princess-art"
            style={{ ...gridCell, zIndex: SCENE_LAYER_Z_INDEX.luxuryEffect }}
          />
        ))}
        {hairItemId && hairLayers.front && (
          <img
            key={`hair-front:${hairItemId}`}
            className="anime-princess-art diff-overlay"
            style={{ ...gridCell, zIndex: SCENE_LAYER_Z_INDEX.hairFront }}
            src={hairLayers.front}
            alt=""
            aria-hidden="true"
          />
        )}
        {sleeping && (
          <>
            <svg
              className="princess-sleep-eyes"
              viewBox="0 0 100 36"
              style={{
                position: 'absolute',
                top: '13.3%',
                left: '50%',
                width: '18.5%',
                height: 'auto',
                transform: 'translate(-50%, -50%)',
                zIndex: 16,
                pointerEvents: 'none'
              }}
              aria-hidden="true"
            >
              {/* Soft skin-toned closed eyelids covering open eyes */}
              <ellipse cx="26" cy="18" rx="16.5" ry="13.5" fill="#fde3d3" />
              <ellipse cx="74" cy="18" rx="16.5" ry="13.5" fill="#fde3d3" />
              {/* Gentle rosy cheeks */}
              <ellipse cx="18" cy="29" rx="7" ry="3.5" fill="#ff9eb8" opacity="0.45" />
              <ellipse cx="82" cy="29" rx="7" ry="3.5" fill="#ff9eb8" opacity="0.45" />
              {/* Curved sleeping eyelashes */}
              <path d="M13 18 Q26 27 39 18" fill="none" stroke="#533730" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M61 18 Q74 27 87 18" fill="none" stroke="#533730" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M14 20 L10 22 M38 20 L42 22 M62 20 L58 22 M86 20 L90 22" stroke="#533730" strokeWidth="2.1" strokeLinecap="round" />
            </svg>
            <span
              className="princess-nose-bubble"
              style={{
                position: 'absolute',
                top: '15.2%',
                left: '51.8%',
                zIndex: 25,
                pointerEvents: 'none'
              }}
              aria-hidden="true"
            />
          </>
        )}
        {accessoryItems.map(({ slot, itemId }) => {
          const src = accessorySprites[`${slot}:${itemId}`]
          const anchor = getAccessoryAnchor(slot, itemId)
          const animated = Boolean(ANIMATED_EQUIPMENT_ASSETS[itemId])
          const item = equipmentById(itemId)
          const zIndex = SCENE_LAYER_Z_INDEX[slot as keyof typeof SCENE_LAYER_Z_INDEX] ?? 20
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
                  zIndex,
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
                clipPath: slot === 'necklace' ? 'inset(24% 0 0 0)' : undefined,
                zIndex,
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
          const anchor = getAccessoryAnchor(slot, itemId)
          const zIndex = (SCENE_LAYER_Z_INDEX[slot as keyof typeof SCENE_LAYER_Z_INDEX] ?? 20) + 1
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
                clipPath: slot === 'necklace' ? 'inset(24% 0 0 0)' : undefined,
                zIndex,
                pointerEvents: 'none'
              } as CSSProperties}
              src={src}
              alt=""
              aria-hidden="true"
            />
          )
        })}
      </div>
    )

    if (legBend !== 'none') {
      return (
        <div className={`princess-embed-root princess-pose-${legBend}`} aria-label="正在玩耍的变装公主">
          <div className="princess-embed-lower">{renderLayers()}</div>
          <div className="princess-embed-upper">{renderLayers()}</div>
        </div>
      )
    }

    return (
      <div className="princess-embed-root" aria-label="正在玩耍的变装公主">
        {renderLayers()}
      </div>
    )
  }

  return (
    <div
      className={`princess-3d-scene anime-princess-scene ${activeBackground ? `has-scene-bg scene-bg-${activeBackground.theme}` : ''}`}
      aria-label="可挥手的立体公主"
    >
      {backgroundItemId && activeBackground && (
        <div className="dressup-scene-backdrop" style={{ zIndex: SCENE_LAYER_Z_INDEX.background }} aria-hidden="true">
          <BackgroundGraphic itemId={backgroundItemId} className="dressup-scene-bg-art" />
          <div
            className="dressup-scene-atmosphere"
            style={{ background: `radial-gradient(circle at 50% 24%, ${activeBackground.glowColor} 0%, transparent 64%)` }}
          />
        </div>
      )}

      <div className={`anime-princess-stage ${waveKey > 0 ? 'is-waving' : ''}`} key={waveKey}>
        <div
          className="princess-floor-shadow"
          style={{ opacity: activeBackground?.floorShadowOpacity ?? 0.16 }}
          aria-hidden="true"
        />
        <div className="anime-princess-canvas">
          {/* z=3: Cape back drape behind body, arms, hair and dress */}
          {capeItemId && (
            <CapeGraphic
              itemId={capeItemId}
              layer="back"
              className="anime-princess-art cape-scene-layer"
              style={{ ...gridCell, zIndex: SCENE_LAYER_Z_INDEX.capeBack, pointerEvents: 'none' }}
            />
          )}

          {/* z=4: Wings sprouting cleanly behind princess's shoulders */}
          {wingsItemId && (
            <WingsGraphic
              itemId={wingsItemId}
              mode="scene"
              className="anime-princess-art wings-scene-layer"
              style={{ ...gridCell, zIndex: SCENE_LAYER_Z_INDEX.wings, pointerEvents: 'none' }}
            />
          )}

          {/* z=5: Transparent base character (with old base hair cleanly erased when custom hair worn) */}
          <img
            className="anime-princess-art"
            style={{ ...gridCell, zIndex: SCENE_LAYER_Z_INDEX.base }}
            src={baseCutout}
            alt="公主立绘"
          />

          {/* z=6: Back hair strands / ponytails behind shoulders & clothes */}
          {hairItemId && hairLayers.back && (
            <img
              key={`hair-back:${hairItemId}`}
              className="anime-princess-art diff-overlay"
              style={{ ...gridCell, zIndex: SCENE_LAYER_Z_INDEX.hairBack }}
              src={hairLayers.back}
              alt=""
              aria-hidden="true"
            />
          )}

          {/* z=7..9: Shoes -> Top (tucked in) -> Dress (waistband cleanly over top) */}
          {bodyItems.map(({ slot, itemId }) => {
            const src = bodyLayers[`${slot}:${itemId}`]
            if (!src) return null
            const zIndex = slot === 'shoes'
              ? SCENE_LAYER_Z_INDEX.shoes
              : slot === 'top' ? SCENE_LAYER_Z_INDEX.top : SCENE_LAYER_Z_INDEX.dress
            return (
              <img
                key={`${slot}:${itemId}`}
                className="anime-princess-art diff-overlay"
                style={{ ...gridCell, zIndex }}
                src={src}
                alt=""
                aria-hidden="true"
              />
            )
          })}

          {/* z=10: Cape front shoulder mantle & clasp over neckline */}
          {capeItemId && (
            <CapeGraphic
              itemId={capeItemId}
              layer="front"
              className="anime-princess-art cape-scene-layer"
              style={{ ...gridCell, zIndex: SCENE_LAYER_Z_INDEX.capeFront, pointerEvents: 'none' }}
            />
          )}

          {/* z=11: Luxury outfit shimmer & animated aura */}
          {bodyItems.map(({ slot, itemId }) => getLuxuryOutfit(itemId) && (
            <LuxuryOutfitEffect
              key={`effect:${slot}:${itemId}`}
              itemId={itemId}
              className="anime-princess-art"
              style={{ ...gridCell, zIndex: SCENE_LAYER_Z_INDEX.luxuryEffect }}
            />
          ))}

          {/* z=13: Front hair crown, bangs and face-framing locks */}
          {hairItemId && hairLayers.front && (
            <img
              key={`hair-front:${hairItemId}`}
              className="anime-princess-art diff-overlay"
              style={{ ...gridCell, zIndex: SCENE_LAYER_Z_INDEX.hairFront }}
              src={hairLayers.front}
              alt=""
              aria-hidden="true"
            />
          )}

          {/* z=15..23: Calibrated accessories in strict front-to-back order */}
          {accessoryItems.map(({ slot, itemId }) => {
            const src = accessorySprites[`${slot}:${itemId}`]
            const anchor = getAccessoryAnchor(slot, itemId)
            const animated = Boolean(ANIMATED_EQUIPMENT_ASSETS[itemId])
            const item = equipmentById(itemId)
            const zIndex = SCENE_LAYER_Z_INDEX[slot as keyof typeof SCENE_LAYER_Z_INDEX] ?? 20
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
                    zIndex,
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
                  clipPath: slot === 'necklace' ? 'inset(24% 0 0 0)' : undefined,
                  zIndex,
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
            const anchor = getAccessoryAnchor(slot, itemId)
            const zIndex = (SCENE_LAYER_Z_INDEX[slot as keyof typeof SCENE_LAYER_Z_INDEX] ?? 20) + 1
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
                  clipPath: slot === 'necklace' ? 'inset(24% 0 0 0)' : undefined,
                  zIndex,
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
