/**
 * Turn a white-background accessory render into a clean transparent sprite.
 *
 * Uses border flood-fill instead of a global white cutoff so interior white
 * details (pearls, diamonds, ribbon highlights, sparkles) stay 100% opaque,
 * while exterior white backdrop and soft vignetting are cleanly keyed out
 * with anti-aliased edge feathering.
 */

export interface KeyedSprite {
  dataUrl: string
  /** width / height of the cropped sprite */
  aspect: number
}

export interface SpriteKeyOptions {
  /** Also key out large enclosed white cavities (e.g. inside closed-loop necklaces) */
  removeInteriorHoles?: boolean
}

const WHITE_CUTOFF = 220
const MAX_CHROMA = 26
const MIN_NEIGHBOURS = 3

function isOuterBackdropPixel(px: Uint8ClampedArray, i: number): boolean {
  const r = px[i]
  const g = px[i + 1]
  const b = px[i + 2]
  if (r < WHITE_CUTOFF || g < WHITE_CUTOFF || b < WHITE_CUTOFF) return false
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  return max - min <= MAX_CHROMA
}

export async function extractWhiteKeyedSprite(
  src: string,
  options: SpriteKeyOptions = {}
): Promise<KeyedSprite | null> {
  const { removeInteriorHoles = false } = options
  const img = await loadImage(src)
  const w = img.width
  const h = img.height
  if (!w || !h) return null

  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(img, 0, 0)
  const image = ctx.getImageData(0, 0, w, h)
  const px = image.data

  // 1. flood-fill exterior white/vignette background from all 4 borders
  const bg = new Uint8Array(w * h)
  const stack = new Int32Array(w * h)
  let top = 0

  const seed = (x: number, y: number) => {
    const p = y * w + x
    if (bg[p]) return
    if (!isOuterBackdropPixel(px, p * 4)) return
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
      if (!bg[q] && isOuterBackdropPixel(px, q * 4)) { bg[q] = 1; stack[top] = q; top += 1 }
    }
    if (x < w - 1) {
      const q = p + 1
      if (!bg[q] && isOuterBackdropPixel(px, q * 4)) { bg[q] = 1; stack[top] = q; top += 1 }
    }
    if (y > 0) {
      const q = p - w
      if (!bg[q] && isOuterBackdropPixel(px, q * 4)) { bg[q] = 1; stack[top] = q; top += 1 }
    }
    if (y < h - 1) {
      const q = p + w
      if (!bg[q] && isOuterBackdropPixel(px, q * 4)) { bg[q] = 1; stack[top] = q; top += 1 }
    }
  }

  // 1b. For closed-loop accessories (necklaces), also key out large enclosed white cavities
  //     (>= 1.2% of image area) while preserving small white pearls, diamonds & highlights.
  if (removeInteriorHoles) {
    const holeVisited = new Uint8Array(w * h)
    const minHolePixels = Math.max(80, Math.floor(w * h * 0.012))
    const regionPixels: number[] = []
    for (let start = 0; start < w * h; start += 1) {
      if (bg[start] || holeVisited[start] || !isOuterBackdropPixel(px, start * 4)) continue
      regionPixels.length = 0
      top = 0
      stack[top] = start
      top += 1
      holeVisited[start] = 1

      while (top > 0) {
        top -= 1
        const p = stack[top]
        regionPixels.push(p)
        const y = (p / w) | 0
        const x = p - y * w

        if (x > 0) {
          const q = p - 1
          if (!bg[q] && !holeVisited[q] && isOuterBackdropPixel(px, q * 4)) {
            holeVisited[q] = 1; stack[top] = q; top += 1
          }
        }
        if (x < w - 1) {
          const q = p + 1
          if (!bg[q] && !holeVisited[q] && isOuterBackdropPixel(px, q * 4)) {
            holeVisited[q] = 1; stack[top] = q; top += 1
          }
        }
        if (y > 0) {
          const q = p - w
          if (!bg[q] && !holeVisited[q] && isOuterBackdropPixel(px, q * 4)) {
            holeVisited[q] = 1; stack[top] = q; top += 1
          }
        }
        if (y < h - 1) {
          const q = p + w
          if (!bg[q] && !holeVisited[q] && isOuterBackdropPixel(px, q * 4)) {
            holeVisited[q] = 1; stack[top] = q; top += 1
          }
        }
      }

      if (regionPixels.length >= minHolePixels) {
        for (let k = 0; k < regionPixels.length; k += 1) {
          bg[regionPixels[k]] = 1
        }
      }
    }
  }

  // 2. despeckle foreground
  const cleaned = new Uint8Array(w * h)
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const p = y * w + x
      if (bg[p]) continue
      let n = 0
      for (let dy = -1; dy <= 1; dy += 1) {
        for (let dx = -1; dx <= 1; dx += 1) {
          if (dx === 0 && dy === 0) continue
          const ny = y + dy
          const nx = x + dx
          if (ny < 0 || ny >= h || nx < 0 || nx >= w) continue
          if (!bg[ny * w + nx]) n += 1
        }
      }
      if (n >= MIN_NEIGHBOURS) cleaned[p] = 1
    }
  }

  // 3. connected components — keep main blob plus substantial companion parts (>= 4% of main)
  const label = new Int32Array(w * h).fill(-1)
  const components: { id: number; size: number; x0: number; y0: number; x1: number; y1: number }[] = []
  let nextId = 0

  for (let start = 0; start < w * h; start += 1) {
    if (!cleaned[start] || label[start] !== -1) continue
    const id = nextId
    nextId += 1
    top = 0
    stack[top] = start
    top += 1
    label[start] = id
    let size = 0
    let minX = w
    let minY = h
    let maxX = 0
    let maxY = 0

    while (top > 0) {
      top -= 1
      const p = stack[top]
      const y = (p / w) | 0
      const x = p - y * w
      size += 1
      if (x < minX) minX = x
      if (x > maxX) maxX = x
      if (y < minY) minY = y
      if (y > maxY) maxY = y

      if (x > 0) {
        const q = p - 1
        if (cleaned[q] && label[q] === -1) { label[q] = id; stack[top] = q; top += 1 }
      }
      if (x < w - 1) {
        const q = p + 1
        if (cleaned[q] && label[q] === -1) { label[q] = id; stack[top] = q; top += 1 }
      }
      if (y > 0) {
        const q = p - w
        if (cleaned[q] && label[q] === -1) { label[q] = id; stack[top] = q; top += 1 }
      }
      if (y < h - 1) {
        const q = p + w
        if (cleaned[q] && label[q] === -1) { label[q] = id; stack[top] = q; top += 1 }
      }
    }

    components.push({ id, size, x0: minX, y0: minY, x1: maxX, y1: maxY })
  }

  if (components.length === 0) return null
  components.sort((a, b) => b.size - a.size)
  const mainSize = components[0].size
  const keptIds = new Set<number>()
  let cropX0 = w
  let cropY0 = h
  let cropX1 = 0
  let cropY1 = 0

  for (const comp of components) {
    if (comp.size >= Math.max(40, mainSize * 0.04)) {
      keptIds.add(comp.id)
      cropX0 = Math.min(cropX0, comp.x0)
      cropY0 = Math.min(cropY0, comp.y0)
      cropX1 = Math.max(cropX1, comp.x1)
      cropY1 = Math.max(cropY1, comp.y1)
    }
  }

  // 4. write soft anti-aliased alpha along foreground boundary
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const p = y * w + x
      const i = p * 4
      if (!keptIds.has(label[p])) {
        px[i + 3] = 0
        continue
      }
      let bgNeighbours = 0
      if (x > 0 && !keptIds.has(label[p - 1])) bgNeighbours += 1
      if (x < w - 1 && !keptIds.has(label[p + 1])) bgNeighbours += 1
      if (y > 0 && !keptIds.has(label[p - w])) bgNeighbours += 1
      if (y < h - 1 && !keptIds.has(label[p + w])) bgNeighbours += 1
      if (bgNeighbours > 0) {
        const lum = (px[i] + px[i + 1] + px[i + 2]) / 3
        px[i + 3] = lum > 210 ? 150 : 220
      } else {
        px[i + 3] = 255
      }
    }
  }
  ctx.putImageData(image, 0, 0)

  const cw = cropX1 - cropX0 + 1
  const ch = cropY1 - cropY0 + 1
  const cropped = document.createElement('canvas')
  cropped.width = cw
  cropped.height = ch
  cropped.getContext('2d')!.drawImage(canvas, cropX0, cropY0, cw, ch, 0, 0, cw, ch)

  return { dataUrl: cropped.toDataURL('image/png'), aspect: cw / ch }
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

const spriteCache = new Map<string, KeyedSprite>()

export async function getWhiteKeyedSprite(
  src: string,
  options: SpriteKeyOptions = {}
): Promise<KeyedSprite | undefined> {
  const key = options.removeInteriorHoles ? `holes:${src}` : src
  const cached = spriteCache.get(key)
  if (cached) return cached
  const sprite = await extractWhiteKeyedSprite(src, options)
  if (sprite) {
    spriteCache.set(key, sprite)
    return sprite
  }
  return undefined
}
