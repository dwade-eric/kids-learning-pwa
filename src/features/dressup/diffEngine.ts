/**
 * Extract clean, anti-aliased paper-doll equipment layers by comparing a
 * full-body equipment render against the base character render.
 *
 * Key anti-clipping guarantees (inspired by Barbee & Friends Graduation Party):
 *   1. Border flood-fill background detection — exterior white background is
 *      removed cleanly without punching holes in white blouses, pearls, or eyes.
 *   2. Never copy exterior white pixels from equipImg — prevents white blobs
 *      over illustrated backgrounds or adjacent garments when switching to
 *      shorter hairstyles or slimmer silhouettes.
 *   3. Base hair erasure — when a custom hairstyle is equipped, any old base
 *      hair pixels that became exterior background in the new hair render are
 *      erased from the transparent base body so no default hair pokes out.
 *   4. Back/Front hair split — long hair & ponytails behind shoulders flow
 *      behind tops/dresses while bangs and crown stay cleanly in front.
 *   5. Arm/hand skin protection — wide dresses never clip over the princess's
 *      forearm/hand.
 *   6. Soft edge anti-aliasing — eliminates jagged binary seams.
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
  /** split hair into back (behind shoulders/clothes) or front (head/bangs) */
  hairPass?: 'back' | 'front'
  /** protect lowered right arm/hand skin pixels from skirt bleed */
  protectArmSkin?: boolean
}

const BG_WHITE_CUTOFF = 236
const BG_MAX_CHROMA = 22

function isNearWhiteBackground(data: Uint8ClampedArray, idx: number): boolean {
  const r = data[idx]
  const g = data[idx + 1]
  const b = data[idx + 2]
  if (r < BG_WHITE_CUTOFF || g < BG_WHITE_CUTOFF || b < BG_WHITE_CUTOFF) return false
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  return max - min <= BG_MAX_CHROMA
}

function isWarmSkinPixel(data: Uint8ClampedArray, idx: number): boolean {
  const r = data[idx]
  const g = data[idx + 1]
  const b = data[idx + 2]
  return r > 205 && g > 160 && g < 235 && b > 135 && b < 220 && r - b >= 14 && r >= g && g >= b
}

/**
 * 4-way flood-fill from image borders to identify exterior white background
 * without touching interior whites (blouse, eyes, lace, pearls).
 */
export function computeOuterBackgroundMask(
  data: Uint8ClampedArray,
  w: number,
  h: number
): Uint8Array {
  const bg = new Uint8Array(w * h)
  const stack = new Int32Array(w * h)
  let top = 0

  const seed = (x: number, y: number) => {
    const p = y * w + x
    if (bg[p]) return
    if (!isNearWhiteBackground(data, p * 4)) return
    bg[p] = 1
    stack[top] = p
    top += 1
  }

  for (let x = 0; x < w; x += 1) {
    seed(x, 0)
    seed(x, h - 1)
  }
  for (let y = 1; y < h - 1; y += 1) {
    seed(0, y)
    seed(w - 1, y)
  }

  while (top > 0) {
    top -= 1
    const p = stack[top]
    const y = (p / w) | 0
    const x = p - y * w

    if (x > 0) {
      const q = p - 1
      if (!bg[q] && isNearWhiteBackground(data, q * 4)) { bg[q] = 1; stack[top] = q; top += 1 }
    }
    if (x < w - 1) {
      const q = p + 1
      if (!bg[q] && isNearWhiteBackground(data, q * 4)) { bg[q] = 1; stack[top] = q; top += 1 }
    }
    if (y > 0) {
      const q = p - w
      if (!bg[q] && isNearWhiteBackground(data, q * 4)) { bg[q] = 1; stack[top] = q; top += 1 }
    }
    if (y < h - 1) {
      const q = p + w
      if (!bg[q] && isNearWhiteBackground(data, q * 4)) { bg[q] = 1; stack[top] = q; top += 1 }
    }
  }

  return bg
}

function isBackHairPixel(x: number, y: number, w: number, h: number): boolean {
  const fx = x / w
  const fy = y / h
  // Below the collarbone/shoulder line, hair flows behind clothes & sleeves
  if (fy >= 0.228) return true
  // Lower side hair & ponytails outside the face/neck corridor flow behind shoulders
  if (fy >= 0.185 && (fx < 0.365 || fx > 0.635)) return true
  return false
}

function isRightArmCorridor(x: number, y: number, w: number, h: number): boolean {
  const fx = x / w
  const fy = y / h
  // Diagonal lowered viewer-right arm/hand corridor on anime-princess-default-v1.png.
  // Stays strictly to the right of the default beige skirt edge (which widens from
  // fx=0.573 at fy=0.38 to fx=0.643 at fy=0.54) so skirt pixels are never exposed.
  if (fy < 0.34 || fy > 0.56) return false
  const minArmX = 0.582 + (fy - 0.34) * 0.56
  return fx >= minArmX && fx <= 0.79
}

function getImageDataCached(src: string): Promise<{ imageData: ImageData; w: number; h: number }> {
  const existing = imageDataCache.get(src)
  if (existing) return existing
  const promise = loadImage(src).then((img) => {
    const w = img.width
    const h = img.height
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')!
    ctx.drawImage(img, 0, 0)
    return { imageData: ctx.getImageData(0, 0, w, h), w, h }
  })
  imageDataCache.set(src, promise)
  return promise
}

const imageDataCache = new Map<string, Promise<{ imageData: ImageData; w: number; h: number }>>()
const bgMaskCache = new Map<string, Promise<Uint8Array>>()

async function getOuterBgMaskCached(src: string): Promise<Uint8Array> {
  const existing = bgMaskCache.get(src)
  if (existing) return existing
  const promise = getImageDataCached(src).then(({ imageData, w, h }) =>
    computeOuterBackgroundMask(imageData.data, w, h)
  )
  bgMaskCache.set(src, promise)
  return promise
}

/**
 * Produce a clean transparent cutout of the base character so illustrated
 * backgrounds show seamlessly behind the princess. When a custom hair layer is
 * equipped, any base-hair pixels that became exterior background in the custom
 * hair render are cleanly removed so shorter hairstyles never clip.
 */
export async function extractTransparentBase(
  baseSrc: string,
  activeHairSrc?: string
): Promise<string | null> {
  const { imageData: baseOrig, w, h } = await getImageDataCached(baseSrc)
  const baseBg = await getOuterBgMaskCached(baseSrc)
  const hairBg = activeHairSrc ? await getOuterBgMaskCached(activeHairSrc) : null

  const out = new Uint8ClampedArray(baseOrig.data)
  const removed = new Uint8Array(w * h)

  for (let y = 0; y < h; y += 1) {
    const fy = y / h
    for (let x = 0; x < w; x += 1) {
      const p = y * w + x
      if (baseBg[p]) {
        removed[p] = 1
        continue
      }
      // If a custom hairstyle is worn and this upper-region pixel became
      // exterior background in the custom hair image, erase the old base hair.
      if (hairBg && fy < 0.34 && hairBg[p]) {
        removed[p] = 1
      }
    }
  }

  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const p = y * w + x
      const i = p * 4
      if (removed[p]) {
        out[i + 3] = 0
        continue
      }
      // Soft anti-aliased edge feathering along removed background boundary
      let bgNeighbours = 0
      if (x > 0 && removed[p - 1]) bgNeighbours += 1
      if (x < w - 1 && removed[p + 1]) bgNeighbours += 1
      if (y > 0 && removed[p - w]) bgNeighbours += 1
      if (y < h - 1 && removed[p + w]) bgNeighbours += 1

      if (bgNeighbours > 0) {
        const lum = (out[i] + out[i + 1] + out[i + 2]) / 3
        if (lum > 220) {
          out[i + 3] = Math.max(0, Math.round(255 * (245 - lum) / 25))
        } else {
          out[i + 3] = bgNeighbours >= 3 ? 175 : 225
        }
      } else {
        out[i + 3] = 255
      }
    }
  }

  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  ctx.putImageData(new ImageData(out, w, h), 0, 0)
  return canvas.toDataURL('image/png')
}

export async function extractDiffLayer(
  baseSrc: string,
  equipSrc: string,
  options: ExtractOptions = {}
): Promise<string | null> {
  const {
    threshold = 25,
    region,
    minNeighbours = 4,
    crop = false,
    hairPass,
    protectArmSkin = false
  } = options

  const [baseLoaded, equipLoaded, equipBg] = await Promise.all([
    getImageDataCached(baseSrc),
    getImageDataCached(equipSrc),
    getOuterBgMaskCached(equipSrc)
  ])

  if (baseLoaded.w !== equipLoaded.w || baseLoaded.h !== equipLoaded.h) {
    return null
  }

  const w = baseLoaded.w
  const h = baseLoaded.h
  const base = baseLoaded.imageData
  const equipData = new Uint8ClampedArray(equipLoaded.imageData.data)

  const x0 = region ? Math.floor(region.x0 * w) : 0
  const y0 = region ? Math.floor(region.y0 * h) : 0
  const x1 = region ? Math.ceil(region.x1 * w) : w
  const y1 = region ? Math.ceil(region.y1 * h) : h

  // stage 1 + 2: build binary keep-mask, excluding exterior white background
  const keep = new Uint8Array(w * h)
  for (let y = y0; y < y1; y += 1) {
    for (let x = x0; x < x1; x += 1) {
      const p = y * w + x
      if (equipBg[p]) continue
      if (hairPass) {
        const isBack = isBackHairPixel(x, y, w, h)
        if (hairPass === 'back' && !isBack) continue
        if (hairPass === 'front' && isBack) continue
      }
      const i = p * 4
      if (protectArmSkin && isRightArmCorridor(x, y, w, h) && isWarmSkinPixel(base.data, i)) {
        continue
      }
      const dr = Math.abs(equipData[i] - base.data[i])
      const dg = Math.abs(equipData[i + 1] - base.data[i + 1])
      const db = Math.abs(equipData[i + 2] - base.data[i + 2])
      if (dr >= threshold || dg >= threshold || db >= threshold) {
        keep[p] = 1
      }
    }
  }

  // stage 3: despeckle — drop isolated noise pixels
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

  // stage 4: soft anti-aliased alpha along layer boundaries
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const p = y * w + x
      const i = p * 4
      if (!cleaned[p]) {
        equipData[i + 3] = 0
        continue
      }
      let keptNeighbours = 0
      for (let dy = -1; dy <= 1; dy += 1) {
        for (let dx = -1; dx <= 1; dx += 1) {
          if (dx === 0 && dy === 0) continue
          const ny = y + dy
          const nx = x + dx
          if (ny >= 0 && ny < h && nx >= 0 && nx < w && cleaned[ny * w + nx]) {
            keptNeighbours += 1
          }
        }
      }
      equipData[i + 3] = keptNeighbours >= 7 ? 255 : keptNeighbours >= 5 ? 225 : 175
    }
  }

  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  ctx.putImageData(new ImageData(equipData, w, h), 0, 0)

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
const baseCache = new Map<string, string>()

export async function getTransparentBase(
  baseSrc: string,
  activeHairSrc?: string
): Promise<string | undefined> {
  const key = `base-v1:${baseSrc}::${activeHairSrc ?? 'default'}`
  if (baseCache.has(key)) return baseCache.get(key)
  const dataUrl = await extractTransparentBase(baseSrc, activeHairSrc)
  if (dataUrl) {
    baseCache.set(key, dataUrl)
    return dataUrl
  }
  return undefined
}

export async function getDiffLayer(
  baseSrc: string,
  equipSrc: string,
  options: ExtractOptions = {}
): Promise<string | undefined> {
  const {
    threshold = 25,
    region,
    minNeighbours = 4,
    crop = false,
    hairPass,
    protectArmSkin = false
  } = options
  const regionKey = region ? `${region.x0},${region.y0},${region.x1},${region.y1}` : 'full'
  const key = `v7:${threshold}:${minNeighbours}:${crop ? 'crop' : 'full'}:${hairPass ?? 'all'}:${protectArmSkin ? 'arm' : 'raw'}:${regionKey}:${baseSrc}::${equipSrc}`
  if (diffCache.has(key)) return diffCache.get(key)
  const dataUrl = await extractDiffLayer(baseSrc, equipSrc, {
    threshold,
    region,
    minNeighbours,
    crop,
    hairPass,
    protectArmSkin
  })
  if (dataUrl) {
    diffCache.set(key, dataUrl)
    return dataUrl
  }
  return undefined
}
