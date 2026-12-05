import { describe, expect, it } from 'vitest'
import { DOLLHOUSE_SCENES, SCENE_SLOTS, getSceneMeta, getSceneSlots } from '../src/features/dollhouse/scenes'

describe('dollhouse scene prototype definitions', () => {
  it('defines all six interactive scenes including bathroom and balcony', () => {
    expect(DOLLHOUSE_SCENES.map((scene) => scene.id)).toEqual([
      'exterior',
      'indoor-1f',
      'indoor-2f',
      'bathroom',
      'balcony',
      'garden'
    ])
    expect(getSceneMeta('bathroom').title).toBe('温馨洗手间')
    expect(getSceneMeta('balcony').title).toBe('阳光阳台')
    expect(getSceneMeta('garden').title).toBe('花园庭院')
  })

  it('has unique slot ids within the 1000x667 viewBox and matches the planned counts', () => {
    const ids = new Set(SCENE_SLOTS.map((slot) => slot.id))
    expect(ids.size).toBe(SCENE_SLOTS.length)
    expect(SCENE_SLOTS).toHaveLength(99)
    expect(SCENE_SLOTS.filter((slot) => slot.initialUnlocked)).toHaveLength(35)
    expect(SCENE_SLOTS.filter((slot) => !slot.initialUnlocked)).toHaveLength(64)

    expect(getSceneSlots('exterior')).toHaveLength(11)
    expect(getSceneSlots('indoor-1f')).toHaveLength(22)
    expect(getSceneSlots('indoor-2f')).toHaveLength(20)
    expect(getSceneSlots('bathroom')).toHaveLength(10)
    expect(getSceneSlots('balcony')).toHaveLength(10)
    expect(getSceneSlots('garden')).toHaveLength(26)

    SCENE_SLOTS.forEach((slot) => {
      expect(slot.x - slot.w / 2).toBeGreaterThanOrEqual(0)
      expect(slot.x + slot.w / 2).toBeLessThanOrEqual(1000)
      expect(slot.y - slot.h / 2).toBeGreaterThanOrEqual(0)
      expect(slot.y + slot.h / 2).toBeLessThanOrEqual(667)
    })
  })
})
