const pngModules = import.meta.glob('./media/*.{png,gif}', {
  eager: true,
  import: 'default',
  query: '?url'
}) as Record<string, string>

const PNG_ASSET_PATHS = Object.keys(pngModules).sort()
export const PNG_ASSETS = PNG_ASSET_PATHS.map((path) => pngModules[path])

const DUPLICATE_STAMP_ASSETS: Record<string, string> = {
  './media/19.gif': './media/18.gif'
}

export function randomPngAsset() {
  return PNG_ASSETS[Math.floor(Math.random() * PNG_ASSETS.length)] ?? '/mascot-v1.png'
}

export function pngAssetForStamp(stampId: number) {
  const canonicalId = stampIdentityForStamp(stampId)
  return PNG_ASSETS[(canonicalId - 1) % PNG_ASSETS.length] ?? '/mascot-v1.png'
}

export function stampIdentityForStamp(stampId: number) {
  if (PNG_ASSET_PATHS.length === 0) return stampId
  const index = ((stampId - 1) % PNG_ASSET_PATHS.length + PNG_ASSET_PATHS.length) % PNG_ASSET_PATHS.length
  const path = PNG_ASSET_PATHS[index]
  const canonicalPath = DUPLICATE_STAMP_ASSETS[path] ?? path
  const canonicalIndex = PNG_ASSET_PATHS.indexOf(canonicalPath)
  return canonicalIndex >= 0 ? canonicalIndex + 1 : stampId
}
