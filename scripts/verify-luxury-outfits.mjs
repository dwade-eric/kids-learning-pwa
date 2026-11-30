import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const ids = [
  'top-aurora-wings',
  'top-rose-regalia',
  'top-celestial-crystal',
  'dress-lotus-tide',
  'dress-rose-cascade',
  'dress-celestial-wings'
]

function inspectPng(path, expectedColorType) {
  const buffer = readFileSync(path)
  const signature = buffer.subarray(0, 8).toString('hex')
  if (signature !== '89504e470d0a1a0a') throw new Error(`${path} is not a PNG`)
  const width = buffer.readUInt32BE(16)
  const height = buffer.readUInt32BE(20)
  const colorType = buffer[25]
  if (width !== 1024 || height !== 1536) throw new Error(`${path} must be 1024x1536`)
  if (colorType !== expectedColorType) throw new Error(`${path} has unexpected PNG color type ${colorType}`)
}

for (const id of ids) {
  inspectPng(join(root, 'images', `layer-${id}-v2.png`), 2)
  inspectPng(join(root, 'images', `effect-${id}-v2.png`), 6)
}

const retiredSvg = join(root, 'src', 'features', 'dressup', 'LuxuryOutfitGraphic.tsx')
if (existsSync(retiredSvg)) throw new Error('Retired luxury outfit SVG renderer still exists')

console.log(`verified ${ids.length} full-body outfit PNGs and ${ids.length} transparent effect PNGs`)
