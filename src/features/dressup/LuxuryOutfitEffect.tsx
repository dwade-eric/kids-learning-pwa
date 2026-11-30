import type { CSSProperties } from 'react'
import { getLuxuryOutfit } from './luxuryOutfits'

export default function LuxuryOutfitEffect({
  itemId,
  className = '',
  style
}: {
  itemId: string
  className?: string
  style?: CSSProperties
}) {
  const config = getLuxuryOutfit(itemId)
  if (!config) return null

  return (
    <img
      className={`luxury-outfit-effect luxury-effect-${config.design} ${className}`}
      style={style}
      src={config.effectSrc}
      alt=""
      aria-hidden="true"
    />
  )
}
