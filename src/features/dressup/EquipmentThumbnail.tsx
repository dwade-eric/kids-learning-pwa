import { useEffect, useState } from 'react'
import type { EquipmentItem } from '../../types'
import { ANIMATED_EQUIPMENT_ASSETS } from './animatedAssets'
import {
  ACCESSORY_ASSETS,
  BASE_IMG,
  BODY_LAYER_ASSETS,
  SLOT_EXTRACT,
  SLOT_REGIONS
} from './PrincessScene'
import { getDiffLayer } from './diffEngine'
import { getWhiteKeyedSprite } from './spriteEngine'
import EquipmentGraphic from './EquipmentGraphic'
import { getLuxuryOutfit } from './luxuryOutfits'

export default function EquipmentThumbnail({ item }: { item: EquipmentItem }) {
  const animatedSrc = ANIMATED_EQUIPMENT_ASSETS[item.id]
  const bodySrc = BODY_LAYER_ASSETS[item.id]
  const accessorySrc = ACCESSORY_ASSETS[item.id]
  const [bodyThumbnail, setBodyThumbnail] = useState<string>()
  const [accessoryThumbnail, setAccessoryThumbnail] = useState<string>()

  useEffect(() => {
    let active = true
    setBodyThumbnail(undefined)
    setAccessoryThumbnail(undefined)
    if (bodySrc) {
      void getDiffLayer(BASE_IMG, bodySrc, {
        ...SLOT_EXTRACT[item.slot],
        region: SLOT_REGIONS[item.slot],
        crop: true
      }).then((src) => {
        if (active) setBodyThumbnail(src)
      })
    }
    if (accessorySrc) {
      void getWhiteKeyedSprite(accessorySrc).then((sprite) => {
        if (active) setAccessoryThumbnail(sprite?.dataUrl)
      })
    }
    return () => { active = false }
  }, [accessorySrc, bodySrc, item.slot])

  if (
    item.slot === 'hat' ||
    item.slot === 'glasses' ||
    item.slot === 'cape' ||
    item.slot === 'wings' ||
    item.slot === 'background'
  ) {
    return (
      <span className={`equipment-thumbnail-composite thumbnail-slot-${item.slot}`}>
        <EquipmentGraphic item={item} className="equipment-thumbnail-graphic" />
        {animatedSrc && (
          <img
            className="equipment-thumbnail-effect equipment-item-gif"
            src={animatedSrc}
            alt=""
            aria-hidden="true"
          />
        )}
      </span>
    )
  }

  const src = animatedSrc ?? bodyThumbnail ?? accessoryThumbnail

  if (!src) {
    return <span className="equipment-thumbnail-loading" />
  }

  const luxuryOutfit = getLuxuryOutfit(item.id)
  if (luxuryOutfit) {
    return (
      <span className={`luxury-thumbnail luxury-thumbnail-${luxuryOutfit.design}`}>
        <img
          className="equipment-thumbnail-image luxury-thumbnail-image"
          src={src}
          alt=""
          aria-hidden="true"
        />
      </span>
    )
  }

  return (
    <img
      className="equipment-thumbnail-image"
      src={src}
      alt=""
      aria-hidden="true"
    />
  )
}
