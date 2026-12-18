import type { CSSProperties } from 'react'
import type { EquipmentItem } from '../../types'
import BackgroundGraphic from './BackgroundGraphic'
import CapeGraphic from './CapeGraphic'
import GlassesGraphic from './GlassesGraphic'
import HatGraphic from './HatGraphic'
import WingsGraphic from './WingsGraphic'

/** Vector / illustrated artwork renderer for hats, glasses, capes, and backgrounds. */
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
  if (item.slot === 'cape') {
    return <CapeGraphic itemId={item.id} layer="thumbnail" className={className} style={extraStyle} />
  }
  if (item.slot === 'wings') {
    return <WingsGraphic itemId={item.id} mode="thumbnail" className={className} style={extraStyle} />
  }
  if (item.slot === 'background') {
    return <BackgroundGraphic itemId={item.id} className={className} style={extraStyle} />
  }

  return <GlassesGraphic itemId={item.id} className={className} style={extraStyle} />
}
