import type { CSSProperties } from 'react'
import type { EquipmentItem } from '../../types'
import GlassesGraphic from './GlassesGraphic'
import HatGraphic from './HatGraphic'

/** CSS-rendered fallback art for accessories without bitmap assets. */
export default function EquipmentGraphic({
  item,
  className = '',
  style: extraStyle
}: {
  item: EquipmentItem
  className?: string
  style?: CSSProperties
}) {
  if (item.slot === 'hat') {
    return <HatGraphic itemId={item.id} className={className} style={extraStyle} />
  }

  return <GlassesGraphic itemId={item.id} className={className} style={extraStyle} />
}
