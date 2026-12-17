import type { DollhouseItem } from './catalog'
import { renderBathroomGraphic } from './graphics/bathroom'
import { renderChristmasDecorGraphic } from './graphics/christmasDecor'
import { renderChristmasTreeGraphic } from './graphics/christmasTree'
import { renderSantaClausGraphic } from './graphics/santaClaus'
import { renderDecorOrGardenGraphic } from './graphics/decorAndGarden'
import { renderFlowerGraphic } from './graphics/flowers'
import { renderFurnitureOrFacilityGraphic } from './graphics/furniture'
import { renderGardenFacilityGraphic } from './graphics/gardenFacilities'
import { renderIndoorFurnitureExtraGraphic } from './graphics/indoorFurnitureExtra'
import { renderLivingDecorGraphic } from './graphics/livingDecor'
import { renderTreeOrPlantGraphic } from './graphics/trees'

interface DollhouseItemGraphicProps {
  item: DollhouseItem
  isNight?: boolean
  inScene?: boolean
}

/**
 * Renders a richly shaded 2D-illustrated item in a normalized 0..160 x 0..160 artboard.
 * Botanical flowers/trees have species-specific silhouettes (faceted roses, cupped tulips,
 * radial sunflowers, cascading willows, tiered pines, etc.) and furniture/lighting scales
 * distinctly across T1..T5 tiers.
 */
export function DollhouseItemSvgContent({
  item,
  isNight = false,
  inScene = false
}: DollhouseItemGraphicProps) {
  const { template, primaryColor: c1, accentColor: c2, tier } = item
  const uid = `dhf-${item.id}`
  const isRoyal = tier >= 4
  const isLegendary = tier >= 5

  const renderArtwork = () => {
    const xmasDecor = renderChristmasDecorGraphic(item, isNight)
    if (xmasDecor) return xmasDecor
    const xmas = renderChristmasTreeGraphic(item, isNight)
    if (xmas) return xmas
    const santa = renderSantaClausGraphic(item, isNight)
    if (santa) return santa
    const bath = renderBathroomGraphic(item, isNight)
    if (bath) return bath
    const indoorExtra = renderIndoorFurnitureExtraGraphic(item, isNight)
    if (indoorExtra) return indoorExtra
    const living = renderLivingDecorGraphic(item, isNight)
    if (living) return living
    const gardenFac = renderGardenFacilityGraphic(item, isNight)
    if (gardenFac) return gardenFac
    const custom = renderDecorOrGardenGraphic(item, isNight)
    if (custom) return custom
    if (template === 'flower') return renderFlowerGraphic(item)
    if (
      template === 'tree' ||
      template === 'bush' ||
      template === 'veg' ||
      template === 'potted-plant'
    ) {
      return renderTreeOrPlantGraphic(item)
    }
    return renderFurnitureOrFacilityGraphic(item, isNight)
  }

  return (
    <g className={isLegendary && item.familyId !== 'christmas-tree' && item.familyId !== 'santa-claus' ? 'dollhouse-item-legendary' : undefined}>
      <defs>
        <linearGradient id={`${uid}-main`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c2} />
          <stop offset="38%" stopColor={c1} />
          <stop offset="100%" stopColor={c1} />
        </linearGradient>
      </defs>
      {renderArtwork()}
      {isRoyal && (
        <g className={isLegendary ? 'dollhouse-sparkle' : undefined} fill="#fff7be" stroke="#d99a1e" strokeWidth="1.4">
          <path d="M134,20 L137,29 L146,32 L137,35 L134,44 L131,35 L122,32 L131,29 Z" />
          {!inScene && <circle cx="24" cy="30" r="4" />}
        </g>
      )}
    </g>
  )
}

export default function DollhouseItemGraphic({
  item,
  isNight = false
}: {
  item: DollhouseItem
  isNight?: boolean
}) {
  return (
    <svg className="dollhouse-item-thumb" viewBox="0 0 160 160" aria-hidden="true">
      <DollhouseItemSvgContent item={item} isNight={isNight} />
    </svg>
  )
}
