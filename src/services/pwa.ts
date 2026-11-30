import { registerSW } from 'virtual:pwa-register'

type UpdateListener = (ready: boolean) => void

let updateReady = false
let updateSW: ((reloadPage?: boolean) => Promise<void>) | undefined
const listeners = new Set<UpdateListener>()

export function initPwaUpdates() {
  if (updateSW) return
  updateSW = registerSW({
    onNeedRefresh() {
      updateReady = true
      listeners.forEach((listener) => listener(true))
    }
  })
}

export function subscribePwaUpdate(listener: UpdateListener) {
  listeners.add(listener)
  if (updateReady) listener(true)
  return () => {
    listeners.delete(listener)
  }
}

export async function applyPwaUpdate() {
  if (updateSW) {
    await updateSW(true)
    return
  }
  window.location.reload()
}
