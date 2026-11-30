/**
 * Extract an equipment layer by comparing a full-body equipment render against
 * the base character render.
 *
 * A pure pixel-diff is not enough: AI re-renders introduce subtle noise across
 * the WHOLE canvas (hair strands, skin shading, line weight), so a small item
 * like a hair clip produces ~2% scattered "changed" pixels instead of ~0.3%.
 * That noise shows up as blurry edges and half-covered hands.
 *
 * So the extraction runs three stages:
 *   1. threshold  — per-pixel colour distance vs the base
 *   2. region gate — drop anything outside the slot's body region
 *   3. despeckle  — drop isolated pixels that have too few kept neighbours
 */

export interface RegionBox {
  /** all values are fractions of the canvas, 0..1 */
  x0: number
  y0: number
  x1: number
  y1: number
}

export interface ExtractOptions {
  threshold?: number
  region?: RegionBox
  /** minimum kept neighbours (of 8) required to keep a pixel */
  minNeighbours?: number
  /** crop the output to the surviving pixels, useful for thumbnails */
  crop?: boolean
}

export async function extractDiffLayer(
  baseSrc: string,
  equipSrc: string,
  options: ExtractOptions = {}
): Promise<string | null> {
  const { threshold = 25, region, minNeighbours = 4, crop = false } = options

  const [baseImg, equipImg] = await Promise.all([
    loadImage(baseSrc),
    loadImage(equipSrc)
  ])

  if (baseImg.width !== equipImg.width || baseImg.height !== equipImg.height) {
    return null
  }

  const w = baseImg.width
  const h = baseImg.height

  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(equipImg, 0, 0)
  const equip = ctx.getImageData(0, 0, w, h)

  const baseCanvas = document.createElement('canvas')
  baseCanvas.width = w
  baseCanvas.height = h
  const baseCtx = baseCanvas.getContext('2d')!
  baseCtx.drawImage(baseImg, 0, 0)
  const base = baseCtx.getImageData(0, 0, w, h)

  const x0 = region ? Math.floor(region.x0 * w) : 0
  const y0 = region ? Math.floor(region.y0 * h) : 0
  const x1 = region ? Math.ceil(region.x1 * w) : w
  const y1 = region ? Math.ceil(region.y1 * h) : h

  // stage 1 + 2: build a binary keep-mask
  const keep = new Uint8Array(w * h)
  for (let y = y0; y < y1; y += 1) {
    for (let x = x0; x < x1; x += 1) {
      const p = y * w + x
      const i = p * 4
      const dr = Math.abs(equip.data[i] - base.data[i])
      const dg = Math.abs(equip.data[i + 1] - base.data[i + 1])
      const db = Math.abs(equip.data[i + 2] - base.data[i + 2])
      if (dr >= threshold || dg >= threshold || db >= threshold) {
        keep[p] = 1
      }
    }
  }

  // stage 3: despeckle — a pixel survives only with enough kept neighbours
  const cleaned = new Uint8Array(w * h)
  for (let y = y0; y < y1; y += 1) {
    for (let x = x0; x < x1; x += 1) {
      const p = y * w + x
      if (!keep[p]) continue
      let n = 0
      for (let dy = -1; dy <= 1; dy += 1) {
        for (let dx = -1; dx <= 1; dx += 1) {
          if (dx === 0 && dy === 0) continue
          const ny = y + dy
          const nx = x + dx
          if (ny < 0 || ny >= h || nx < 0 || nx >= w) continue
          if (keep[ny * w + nx]) n += 1
        }
      }
      if (n >= minNeighbours) cleaned[p] = 1
    }
  }

  // write binary alpha: fully opaque or fully transparent, no ghost edges
  for (let p = 0; p < w * h; p += 1) {
    equip.data[p * 4 + 3] = cleaned[p] ? 255 : 0
  }

  ctx.putImageData(equip, 0, 0)
  if (crop) {
    let minX = w
    let minY = h
    let maxX = -1
    let maxY = -1
    for (let y = y0; y < y1; y += 1) {
      for (let x = x0; x < x1; x += 1) {
        if (!cleaned[y * w + x]) continue
        minX = Math.min(minX, x)
        minY = Math.min(minY, y)
        maxX = Math.max(maxX, x)
        maxY = Math.max(maxY, y)
      }
    }
    if (maxX < minX || maxY < minY) return null

    const padding = 12
    minX = Math.max(0, minX - padding)
    minY = Math.max(0, minY - padding)
    maxX = Math.min(w - 1, maxX + padding)
    maxY = Math.min(h - 1, maxY + padding)
    const cropped = document.createElement('canvas')
    cropped.width = maxX - minX + 1
    cropped.height = maxY - minY + 1
    cropped.getContext('2d')!.drawImage(
      canvas,
      minX,
      minY,
      cropped.width,
      cropped.height,
      0,
      0,
      cropped.width,
      cropped.height
    )
    return cropped.toDataURL('image/png')
  }
  return canvas.toDataURL('image/png')
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`Failed to load ${src}`))
    img.src = src
  })
}

const diffCache = new Map<string, string>()

export async function getDiffLayer(
  baseSrc: string,
  equipSrc: string,
  options: ExtractOptions = {}
): Promise<string | undefined> {
  const { threshold = 25, region, minNeighbours = 4, crop = false } = options
  const regionKey = region ? `${region.x0},${region.y0},${region.x1},${region.y1}` : 'full'
  const key = `v5:${threshold}:${minNeighbours}:${crop ? 'crop' : 'full'}:${regionKey}:${baseSrc}::${equipSrc}`
  if (diffCache.has(key)) return diffCache.get(key)
  const dataUrl = await extractDiffLayer(baseSrc, equipSrc, { threshold, region, minNeighbours, crop })
  if (dataUrl) {
    diffCache.set(key, dataUrl)
    return dataUrl
  }
  return undefined
}
