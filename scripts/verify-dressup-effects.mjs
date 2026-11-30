import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const effects = [
  'dressup-hat-rare-v2.gif',
  'dressup-hat-epic-v2.gif',
  'dressup-hat-legendary-v2.gif',
  'dressup-glasses-rare-v2.gif',
  'dressup-glasses-epic-v2.gif',
  'dressup-glasses-legendary-v2.gif'
]

for (const effect of effects) {
  const bytes = readFileSync(resolve('images', effect))
  if (bytes.subarray(0, 6).toString() !== 'GIF89a') throw new Error(`${effect} is not a GIF89a asset`)

  let frameCount = 0
  for (let index = 0; index < bytes.length - 2; index += 1) {
    if (bytes[index] === 0x21 && bytes[index + 1] === 0xf9 && bytes[index + 2] === 0x04) frameCount += 1
  }
  if (frameCount < 18) throw new Error(`${effect} has only ${frameCount} frames`)
  console.log(`${effect}: ${frameCount} frames`)
}
