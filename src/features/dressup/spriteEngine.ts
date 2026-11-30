/**
 * Turn a white-background accessory render into a transparent-background sprite.
 *
 * A naive "keep every non-white pixel" pass is not enough: these renders carry
 * soft vignetting and drop shadows, so the non-white bounding box spans almost
 * the whole canvas and the crop becomes a no-op.
 *
 * So the extraction isolates the accessory itself:
 *   1. binarise  — strict white cutoff
 *   2. despeckle — drop isolated pixels (kills shadow speckle)
 *   3. largest connected component — keep only the accessory blob
 *   4. crop      — tighten to that blob so anchoring is predictable
 */

export interface KeyedSprite {
  dataUrl: string
  /** width / height of the cropped sprite */
  aspect: number
}

const WHITE_CUTOFF = 214
const MIN_NEIGHBOURS = 3

export async function extractWhiteKeyedSprite(src: string): Promise<KeyedSprite | null> {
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

  // 1. binarise against a strict white cutoff
  const solid = new Uint8Array(w * h)
  for (let p = 0; p < w * h; p += 1) {
    const i = p * 4
    const isBackground =
      px[i] >= WHITE_CUTOFF && px[i + 1] >= WHITE_CUTOFF && px[i + 2] >= WHITE_CUTOFF
    if (!isBackground) solid[p] = 1
  }

  // 2. despeckle
  const cleaned = new Uint8Array(w * h)
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const p = y * w + x
      if (!solid[p]) continue
      let n = 0
      for (let dy = -1; dy <= 1; dy += 1) {
        for (let dx = -1; dx <= 1; dx += 1) {
          if (dx === 0 && dy === 0) continue
          const ny = y + dy
          const nx = x + dx
          if (ny < 0 || ny >= h || nx < 0 || nx >= w) continue
          if (solid[ny * w + nx]) n += 1
        }
      }
      if (n >= MIN_NEIGHBOURS) cleaned[p] = 1
    }
  }

  // 3. largest connected component (4-way flood fill, iterative)
  const label = new Int32Array(w * h).fill(-1)
  const stack = new Int32Array(w * h)
  let best = { id: -1, size: 0, x0: 0, y0: 0, x1: 0, y1: 0 }
  let nextId = 0

  for (let start = 0; start < w * h; start += 1) {
    if (!cleaned[start] || label[start] !== -1) continue
    const id = nextId
    nextId += 1
    let top = 0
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

    if (size > best.size) best = { id, size, x0: minX, y0: minY, x1: maxX, y1: maxY }
  }

  if (best.id < 0) return null

  // write binary alpha: only the winning blob survives
  for (let p = 0; p < w * h; p += 1) {
    px[p * 4 + 3] = label[p] === best.id ? 255 : 0
  }
  ctx.putImageData(image, 0, 0)

  // 4. crop to the blob
  const cw = best.x1 - best.x0 + 1
  const ch = best.y1 - best.y0 + 1
  const cropped = document.createElement('canvas')
  cropped.width = cw
  cropped.height = ch
  cropped.getContext('2d')!.drawImage(canvas, best.x0, best.y0, cw, ch, 0, 0, cw, ch)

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

export async function getWhiteKeyedSprite(src: string): Promise<KeyedSprite | undefined> {
  const cached = spriteCache.get(src)
  if (cached) return cached
  const sprite = await extractWhiteKeyedSprite(src)
  if (sprite) {
    spriteCache.set(src, sprite)
    return sprite
  }
  return undefined
}
