export type MainBgmTrack = 'main' | 'main-starlight' | 'main-sunny'

export type BgmTrack =
  | MainBgmTrack
  | 'dollhouse'
  | 'dressup'
  | 'sleep'
  | 'swim'
  | 'bath'
  | 'playground'

interface StepNote {
  /** Lead melody note name, or null for rest */
  lead?: string | null
  /** Harmony / arpeggio note name, or null */
  arp?: string | null
  /** Bass note name, or null */
  bass?: string | null
}

interface TrackDefinition {
  id: BgmTrack
  label: string
  bpm: number
  /** Subdivisions per beat (2 = eighth notes, 3 = triplets) */
  stepsPerBeat: number
  leadWave: OscillatorType
  arpWave: OscillatorType
  bassWave: OscillatorType
  leadGain: number
  arpGain: number
  bassGain: number
  /** Warm lowpass cutoff in Hz */
  filterHz: number
  /** Note length ratio relative to step duration */
  leadGate: number
  steps: StepNote[]
}

export const MAIN_BGM_OPTIONS: readonly { id: MainBgmTrack; label: string }[] = [
  { id: 'main', label: '乐园冒险' },
  { id: 'main-starlight', label: '星光童话' },
  { id: 'main-sunny', label: '阳光派对' }
]

const EXERCISE_ROUTES = new Set([
  '/math',
  '/words',
  '/sudoku',
  '/poetry',
  '/counting',
  '/pattern',
  '/memory'
])

const NOTE_HZ: Record<string, number> = {
  C3: 130.81, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61, Fs3: 185.0, G3: 196.0, Ab3: 207.65, A3: 220.0, Bb3: 233.08, B3: 246.94,
  C4: 261.63, Cs4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, Ab4: 415.3, A4: 440.0, Bb4: 466.16, B4: 493.88,
  C5: 523.25, Cs5: 554.37, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, Ab5: 830.61, A5: 880.0, Bb5: 932.33, B5: 987.77,
  C6: 1046.5
}

// 1a. Main Track 1: 乐园冒险 — cheerful C-major Nintendo/Kirby-style upbeat tune
const MAIN_STEPS: StepNote[] = [
  { lead: 'E5', arp: 'C4', bass: 'C3' }, { lead: 'G5', arp: 'E4' }, { lead: 'A5', arp: 'G4', bass: 'G3' }, { lead: 'G5', arp: 'E4' },
  { lead: 'E5', arp: 'C4', bass: 'C3' }, { lead: 'C5', arp: 'E4' }, { lead: 'D5', arp: 'G4', bass: 'G3' }, { arp: 'E4' },
  { lead: 'F5', arp: 'F4', bass: 'F3' }, { lead: 'A5', arp: 'A4' }, { lead: 'G5', arp: 'C5', bass: 'C3' }, { lead: 'E5', arp: 'A4' },
  { lead: 'D5', arp: 'G4', bass: 'G3' }, { lead: 'E5', arp: 'B4' }, { lead: 'D5', arp: 'G4', bass: 'D3' }, { arp: 'B3' },
  { lead: 'E5', arp: 'C4', bass: 'C3' }, { lead: 'G5', arp: 'E4' }, { lead: 'C6', arp: 'G4', bass: 'E3' }, { lead: 'A5', arp: 'E4' },
  { lead: 'G5', arp: 'C4', bass: 'F3' }, { lead: 'F5', arp: 'F4' }, { lead: 'E5', arp: 'A4', bass: 'C3' }, { lead: 'D5', arp: 'G4' },
  { lead: 'C5', arp: 'E4', bass: 'F3' }, { lead: 'D5', arp: 'A4' }, { lead: 'E5', arp: 'G4', bass: 'G3' }, { lead: 'G5', arp: 'B4' },
  { lead: 'C5', arp: 'C4', bass: 'C3' }, { arp: 'E4' }, { lead: 'C5', arp: 'G4', bass: 'G3' }, { arp: 'E4' }
]

// 1b. Main Track 2: 星光童话 — dreamy F-major fantasy RPG starlight melody
const MAIN_STARLIGHT_STEPS: StepNote[] = [
  { lead: 'C5', arp: 'F4', bass: 'F3' }, { arp: 'A4' }, { lead: 'F5', arp: 'C5', bass: 'C3' }, { lead: 'E5', arp: 'A4' },
  { lead: 'D5', arp: 'Bb4', bass: 'Bb3' }, { lead: 'C5', arp: 'F4' }, { lead: 'A4', arp: 'D4', bass: 'F3' }, { arp: 'C5' },
  { lead: 'Bb4', arp: 'G4', bass: 'G3' }, { lead: 'D5', arp: 'Bb4' }, { lead: 'C5', arp: 'E4', bass: 'C3' }, { lead: 'A4', arp: 'G4' },
  { lead: 'G4', arp: 'C4', bass: 'C3' }, { lead: 'A4', arp: 'E4' }, { lead: 'C5', arp: 'G4', bass: 'G3' }, { arp: 'Bb4' },
  { lead: 'A4', arp: 'F4', bass: 'F3' }, { lead: 'C5', arp: 'A4' }, { lead: 'G5', arp: 'C5', bass: 'A3' }, { lead: 'F5', arp: 'A4' },
  { lead: 'E5', arp: 'G4', bass: 'Bb3' }, { lead: 'D5', arp: 'Bb4' }, { lead: 'C5', arp: 'F4', bass: 'F3' }, { lead: 'A4', arp: 'C5' },
  { lead: 'G4', arp: 'Bb4', bass: 'G3' }, { lead: 'A4', arp: 'D5' }, { lead: 'Bb4', arp: 'G4', bass: 'C3' }, { lead: 'G4', arp: 'E4' },
  { lead: 'F4', arp: 'F4', bass: 'F3' }, { arp: 'A4' }, { lead: 'C5', arp: 'C5', bass: 'C3' }, { arp: 'A4' }
]

// 1c. Main Track 3: 阳光派对 — bouncy G-major sunny island game party theme
const MAIN_SUNNY_STEPS: StepNote[] = [
  { lead: 'G5', arp: 'G4', bass: 'G3' }, { lead: 'E5', arp: 'B4' }, { lead: 'D5', arp: 'D5', bass: 'D3' }, { lead: 'B4', arp: 'G4' },
  { lead: 'C5', arp: 'C4', bass: 'C3' }, { lead: 'E5', arp: 'G4' }, { lead: 'G5', arp: 'C5', bass: 'G3' }, { lead: 'E5', arp: 'G4' },
  { lead: 'Fs5', arp: 'D4', bass: 'D3' }, { lead: 'D5', arp: 'A4' }, { lead: 'E5', arp: 'Fs4', bass: 'A3' }, { lead: 'C5', arp: 'A4' },
  { lead: 'B4', arp: 'G4', bass: 'G3' }, { lead: 'D5', arp: 'B4' }, { lead: 'G5', arp: 'D5', bass: 'D3' }, { arp: 'B4' },
  { lead: 'A5', arp: 'E4', bass: 'C3' }, { lead: 'G5', arp: 'G4' }, { lead: 'E5', arp: 'C5', bass: 'G3' }, { lead: 'G5', arp: 'E4' },
  { lead: 'Fs5', arp: 'D4', bass: 'D3' }, { lead: 'E5', arp: 'A4' }, { lead: 'D5', arp: 'Fs4', bass: 'G3' }, { lead: 'B4', arp: 'G4' },
  { lead: 'C5', arp: 'E4', bass: 'A3' }, { lead: 'D5', arp: 'G4' }, { lead: 'E5', arp: 'A4', bass: 'D3' }, { lead: 'Fs5', arp: 'D5' },
  { lead: 'G5', arp: 'G4', bass: 'G3' }, { arp: 'B4' }, { lead: 'G5', arp: 'D5', bass: 'D3' }, { arp: 'B4' }
]

// 2. Dollhouse Cozy Home BGM — warm F-major music-box / marimba home theme
const DOLLHOUSE_STEPS: StepNote[] = [
  { lead: 'A4', arp: 'F4', bass: 'F3' }, { arp: 'A4' }, { lead: 'C5', arp: 'C5', bass: 'C3' }, { lead: 'D5', arp: 'A4' },
  { lead: 'C5', arp: 'F4', bass: 'F3' }, { lead: 'A4', arp: 'A4' }, { lead: 'G4', arp: 'C5', bass: 'C3' }, { arp: 'Bb4' },
  { lead: 'Bb4', arp: 'D4', bass: 'Bb3' }, { arp: 'F4' }, { lead: 'A4', arp: 'Bb4', bass: 'F3' }, { lead: 'G4', arp: 'F4' },
  { lead: 'F4', arp: 'C4', bass: 'C3' }, { lead: 'G4', arp: 'E4' }, { lead: 'A4', arp: 'G4', bass: 'C3' }, { arp: 'E4' },
  { lead: 'C5', arp: 'F4', bass: 'F3' }, { lead: 'D5', arp: 'A4' }, { lead: 'F5', arp: 'C5', bass: 'A3' }, { lead: 'D5', arp: 'A4' },
  { lead: 'C5', arp: 'D4', bass: 'Bb3' }, { lead: 'Bb4', arp: 'F4' }, { lead: 'A4', arp: 'A4', bass: 'F3' }, { lead: 'G4', arp: 'F4' },
  { lead: 'A4', arp: 'C4', bass: 'G3' }, { lead: 'Bb4', arp: 'G4' }, { lead: 'G4', arp: 'E4', bass: 'C3' }, { lead: 'E4', arp: 'Bb4' },
  { lead: 'F4', arp: 'F4', bass: 'F3' }, { arp: 'A4' }, { lead: 'F4', arp: 'C5', bass: 'C3' }, { arp: 'A4' }
]

// 3. Dress-Up Boutique BGM — sparkly G-major 3/4 princess waltz
const DRESSUP_STEPS: StepNote[] = [
  { lead: 'B4', arp: 'G4', bass: 'G3' }, { arp: 'B4' }, { lead: 'D5', arp: 'D5' },
  { lead: 'G5', arp: 'G4', bass: 'G3' }, { lead: 'Fs5', arp: 'B4' }, { lead: 'E5', arp: 'D5' },
  { lead: 'D5', arp: 'C4', bass: 'C3' }, { arp: 'E4' }, { lead: 'C5', arp: 'G4' },
  { lead: 'B4', arp: 'G4', bass: 'G3' }, { arp: 'B4' }, { lead: 'A4', arp: 'D5' },
  { lead: 'G4', arp: 'E4', bass: 'E3' }, { lead: 'B4', arp: 'G4' }, { lead: 'E5', arp: 'B4' },
  { lead: 'D5', arp: 'A4', bass: 'A3' }, { lead: 'C5', arp: 'C5' }, { lead: 'B4', arp: 'E5' },
  { lead: 'A4', arp: 'Fs4', bass: 'D3' }, { lead: 'B4', arp: 'A4' }, { lead: 'C5', arp: 'D5' },
  { lead: 'D5', arp: 'G4', bass: 'G3' }, { arp: 'B4' }, { arp: 'D5' }
]

// 4. Sleep Lullaby BGM — soothing Eb-major slow music-box lullaby
const SLEEP_STEPS: StepNote[] = [
  { lead: 'G4', arp: 'Eb4', bass: 'Eb3' }, { arp: 'Bb4' }, { lead: 'Bb4', arp: 'G4' }, { arp: 'Eb4' },
  { lead: 'C5', arp: 'Ab4', bass: 'Ab3' }, { arp: 'Eb4' }, { lead: 'Bb4', arp: 'G4', bass: 'Eb3' }, { arp: null },
  { lead: 'Ab4', arp: 'F4', bass: 'F3' }, { arp: 'C5' }, { lead: 'G4', arp: 'Eb4', bass: 'Eb3' }, { arp: 'Bb4' },
  { lead: 'F4', arp: 'D4', bass: 'Bb3' }, { arp: 'Bb4' }, { lead: 'Eb4', arp: 'G4', bass: 'Eb3' }, { arp: null },
  { lead: 'Bb4', arp: 'Eb4', bass: 'Eb3' }, { arp: 'G4' }, { lead: 'Eb5', arp: 'Bb4', bass: 'C3' }, { arp: 'G4' },
  { lead: 'C5', arp: 'Ab4', bass: 'Ab3' }, { arp: 'Eb4' }, { lead: 'Bb4', arp: 'G4', bass: 'Eb3' }, { arp: null },
  { lead: 'Ab4', arp: 'F4', bass: 'F3' }, { lead: 'G4', arp: 'Bb4' }, { lead: 'F4', arp: 'D4', bass: 'Bb3' }, { arp: 'Ab4' },
  { lead: 'Eb4', arp: 'Eb4', bass: 'Eb3' }, { arp: 'G4' }, { arp: 'Bb4' }, { arp: null }
]

// 5. Swim Ocean Adventure BGM — bubbly tropical G-major underwater marimba tune
const SWIM_STEPS: StepNote[] = [
  { lead: 'D5', arp: 'G4', bass: 'G3' }, { lead: 'E5', arp: 'B4' }, { lead: 'G5', arp: 'D5' }, { lead: 'E5', arp: 'B4', bass: 'D3' },
  { lead: 'D5', arp: 'G4', bass: 'G3' }, { lead: 'B4', arp: 'D5' }, { lead: 'A4', arp: 'B4', bass: 'D3' }, { lead: 'G4', arp: 'G4' },
  { lead: 'C5', arp: 'C4', bass: 'C3' }, { lead: 'E5', arp: 'G4' }, { lead: 'G5', arp: 'C5', bass: 'G3' }, { lead: 'E5', arp: 'G4' },
  { lead: 'D5', arp: 'A4', bass: 'D3' }, { lead: 'B4', arp: 'D5' }, { lead: 'A4', arp: 'Fs4', bass: 'A3' }, { arp: 'D4' },
  { lead: 'B4', arp: 'G4', bass: 'G3' }, { lead: 'D5', arp: 'B4' }, { lead: 'G5', arp: 'D5', bass: 'E3' }, { lead: 'A5', arp: 'E5' },
  { lead: 'G5', arp: 'C5', bass: 'C3' }, { lead: 'E5', arp: 'G4' }, { lead: 'D5', arp: 'B4', bass: 'G3' }, { lead: 'B4', arp: 'G4' },
  { lead: 'C5', arp: 'E4', bass: 'A3' }, { lead: 'D5', arp: 'A4' }, { lead: 'E5', arp: 'Fs4', bass: 'D3' }, { lead: 'Fs5', arp: 'A4' },
  { lead: 'G5', arp: 'G4', bass: 'G3' }, { arp: 'B4' }, { lead: 'D5', arp: 'D5', bass: 'D3' }, { arp: 'G4' }
]

// 6. Bath Bubbly Spa BGM — cute playful C-major rubber-ducky tune
const BATH_STEPS: StepNote[] = [
  { lead: 'G5', arp: 'C4', bass: 'C3' }, { lead: 'E5', arp: 'G4' }, { lead: 'C5', arp: 'E4', bass: 'G3' }, { lead: 'E5', arp: 'G4' },
  { lead: 'F5', arp: 'F4', bass: 'F3' }, { lead: 'D5', arp: 'A4' }, { lead: 'B4', arp: 'G4', bass: 'G3' }, { lead: 'D5', arp: 'B4' },
  { lead: 'E5', arp: 'C4', bass: 'C3' }, { lead: 'G5', arp: 'E4' }, { lead: 'A5', arp: 'F4', bass: 'F3' }, { lead: 'G5', arp: 'C5' },
  { lead: 'E5', arp: 'G4', bass: 'G3' }, { lead: 'D5', arp: 'B4' }, { lead: 'C5', arp: 'C4', bass: 'C3' }, { arp: 'G4' }
]

// 7. Playground Carnival BGM — energetic D-major amusement park melody
const PLAYGROUND_STEPS: StepNote[] = [
  { lead: 'Fs5', arp: 'D4', bass: 'D3' }, { lead: 'A5', arp: 'Fs4' }, { lead: 'B5', arp: 'A4', bass: 'A3' }, { lead: 'A5', arp: 'Fs4' },
  { lead: 'Fs5', arp: 'D4', bass: 'D3' }, { lead: 'D5', arp: 'Fs4' }, { lead: 'E5', arp: 'A4', bass: 'A3' }, { lead: 'Fs5', arp: 'E4' },
  { lead: 'G5', arp: 'G4', bass: 'G3' }, { lead: 'B5', arp: 'B4' }, { lead: 'A5', arp: 'D5', bass: 'D3' }, { lead: 'Fs5', arp: 'A4' },
  { lead: 'E5', arp: 'A4', bass: 'A3' }, { lead: 'Fs5', arp: 'Cs5' }, { lead: 'E5', arp: 'A4', bass: 'E3' }, { lead: 'Cs5', arp: 'A4' },
  { lead: 'D5', arp: 'D4', bass: 'D3' }, { lead: 'Fs5', arp: 'A4' }, { lead: 'A5', arp: 'D5', bass: 'Fs3' }, { lead: 'G5', arp: 'B4' },
  { lead: 'Fs5', arp: 'G4', bass: 'G3' }, { lead: 'E5', arp: 'B4' }, { lead: 'D5', arp: 'Fs4', bass: 'A3' }, { lead: 'E5', arp: 'A4' },
  { lead: 'Fs5', arp: 'D4', bass: 'G3' }, { lead: 'G5', arp: 'B4' }, { lead: 'A5', arp: 'A4', bass: 'A3' }, { lead: 'E5', arp: 'Cs5' },
  { lead: 'D5', arp: 'D4', bass: 'D3' }, { arp: 'Fs4' }, { lead: 'D5', arp: 'A4', bass: 'A3' }, { arp: 'Fs4' }
]

export const BGM_TRACKS: Record<BgmTrack, TrackDefinition> = {
  main: {
    id: 'main',
    label: '乐园冒险',
    bpm: 126,
    stepsPerBeat: 2,
    leadWave: 'triangle',
    arpWave: 'sine',
    bassWave: 'triangle',
    leadGain: 0.42,
    arpGain: 0.16,
    bassGain: 0.28,
    filterHz: 2400,
    leadGate: 0.78,
    steps: MAIN_STEPS
  },
  'main-starlight': {
    id: 'main-starlight',
    label: '星光童话',
    bpm: 108,
    stepsPerBeat: 2,
    leadWave: 'sine',
    arpWave: 'triangle',
    bassWave: 'sine',
    leadGain: 0.4,
    arpGain: 0.17,
    bassGain: 0.25,
    filterHz: 2200,
    leadGate: 0.88,
    steps: MAIN_STARLIGHT_STEPS
  },
  'main-sunny': {
    id: 'main-sunny',
    label: '阳光派对',
    bpm: 134,
    stepsPerBeat: 2,
    leadWave: 'triangle',
    arpWave: 'square',
    bassWave: 'triangle',
    leadGain: 0.42,
    arpGain: 0.08,
    bassGain: 0.28,
    filterHz: 2600,
    leadGate: 0.72,
    steps: MAIN_SUNNY_STEPS
  },
  dollhouse: {
    id: 'dollhouse',
    label: '温馨玩具屋',
    bpm: 106,
    stepsPerBeat: 2,
    leadWave: 'sine',
    arpWave: 'triangle',
    bassWave: 'sine',
    leadGain: 0.4,
    arpGain: 0.15,
    bassGain: 0.26,
    filterHz: 1900,
    leadGate: 0.85,
    steps: DOLLHOUSE_STEPS
  },
  dressup: {
    id: 'dressup',
    label: '公主换装舞曲',
    bpm: 112,
    stepsPerBeat: 2,
    leadWave: 'sine',
    arpWave: 'triangle',
    bassWave: 'sine',
    leadGain: 0.4,
    arpGain: 0.18,
    bassGain: 0.24,
    filterHz: 2600,
    leadGate: 0.88,
    steps: DRESSUP_STEPS
  },
  sleep: {
    id: 'sleep',
    label: '晚安摇篮曲',
    bpm: 72,
    stepsPerBeat: 2,
    leadWave: 'sine',
    arpWave: 'sine',
    bassWave: 'sine',
    leadGain: 0.34,
    arpGain: 0.12,
    bassGain: 0.18,
    filterHz: 1350,
    leadGate: 0.95,
    steps: SLEEP_STEPS
  },
  swim: {
    id: 'swim',
    label: '海洋畅游',
    bpm: 120,
    stepsPerBeat: 2,
    leadWave: 'triangle',
    arpWave: 'sine',
    bassWave: 'triangle',
    leadGain: 0.42,
    arpGain: 0.18,
    bassGain: 0.28,
    filterHz: 2300,
    leadGate: 0.72,
    steps: SWIM_STEPS
  },
  bath: {
    id: 'bath',
    label: '泡泡浴时光',
    bpm: 114,
    stepsPerBeat: 2,
    leadWave: 'sine',
    arpWave: 'triangle',
    bassWave: 'sine',
    leadGain: 0.38,
    arpGain: 0.16,
    bassGain: 0.24,
    filterHz: 2100,
    leadGate: 0.7,
    steps: BATH_STEPS
  },
  playground: {
    id: 'playground',
    label: '游乐场狂欢',
    bpm: 136,
    stepsPerBeat: 2,
    leadWave: 'triangle',
    arpWave: 'square',
    bassWave: 'triangle',
    leadGain: 0.42,
    arpGain: 0.08,
    bassGain: 0.28,
    filterHz: 2500,
    leadGate: 0.74,
    steps: PLAYGROUND_STEPS
  }
}

const BGM_MUTE_STORAGE_KEY = 'kids-learning-bgm-muted'
const BGM_MAIN_TRACK_STORAGE_KEY = 'kids-learning-bgm-main-track'
const MASTER_VOLUME = 0.14
const LOOKAHEAD_MS = 80
const SCHEDULE_AHEAD_SEC = 0.22

function isValidMainTrack(value: string | null): value is MainBgmTrack {
  return value === 'main' || value === 'main-starlight' || value === 'main-sunny'
}

function loadMutedPreference(): boolean {
  try {
    return typeof localStorage !== 'undefined' && localStorage.getItem(BGM_MUTE_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

function saveMutedPreference(muted: boolean) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(BGM_MUTE_STORAGE_KEY, muted ? '1' : '0')
    }
  } catch {
    // ignore storage errors
  }
}

function loadMainTrackPreference(): MainBgmTrack {
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(BGM_MAIN_TRACK_STORAGE_KEY)
      if (isValidMainTrack(saved)) return saved
    }
  } catch {
    // ignore storage errors
  }
  return 'main'
}

function saveMainTrackPreference(track: MainBgmTrack) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(BGM_MAIN_TRACK_STORAGE_KEY, track)
    }
  } catch {
    // ignore storage errors
  }
}

let selectedMainTrack: MainBgmTrack = loadMainTrackPreference()
let currentRoutePath = '/'
let routeTrack: BgmTrack | null = selectedMainTrack
let activityTrack: BgmTrack | null = null
let soundEnabled = true
let userMuted = loadMutedPreference()
let suspendedCount = 0
let pageHidden = typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false
let listenersSetup = false

export function bgmTrackForRoute(path: string, mainTrack: MainBgmTrack = selectedMainTrack): BgmTrack | null {
  const normalized = path.replace(/\/+$/, '') || '/'
  if (EXERCISE_ROUTES.has(normalized)) return null
  if (normalized === '/dollhouse') return 'dollhouse'
  if (normalized === '/dress-up') return 'dressup'
  return mainTrack
}

export function bgmTrackForDollhouseItem(familyId: string): BgmTrack {
  if (familyId === 'bed' || familyId === 'hammock-tent') return 'sleep'
  if (familyId === 'swimming-pool') return 'swim'
  if (familyId === 'bathtub') return 'bath'
  return 'playground'
}

export interface BgmState {
  track: BgmTrack | null
  mainTrack: MainBgmTrack
  enabled: boolean
  muted: boolean
  playing: boolean
}

type BgmListener = (state: BgmState) => void

let ctx: AudioContext | null = null
let masterGain: GainNode | null = null
let filterNode: BiquadFilterNode | null = null
let schedulerId: number | undefined
let nextNoteTime = 0
let currentStep = 0
let playingTrack: BgmTrack | null = null
const subscribers = new Set<BgmListener>()

export function getActiveBgmTrack(): BgmTrack | null {
  return activityTrack ?? routeTrack
}

export function getSelectedMainBgm(): MainBgmTrack {
  return selectedMainTrack
}

export function isBgmMuted(): boolean {
  return userMuted
}

export function getBgmState(): BgmState {
  const active = getActiveBgmTrack()
  return {
    track: active,
    mainTrack: selectedMainTrack,
    enabled: soundEnabled,
    muted: userMuted,
    playing: Boolean(active && schedulerId) && !pageHidden && soundEnabled && !userMuted && suspendedCount === 0
  }
}

function notifySubscribers() {
  const snapshot = getBgmState()
  subscribers.forEach((fn) => fn(snapshot))
}

export function subscribeBgm(listener: BgmListener): () => void {
  subscribers.add(listener)
  listener(getBgmState())
  return () => {
    subscribers.delete(listener)
  }
}

function ensureAudioGraph(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctor = window.AudioContext
    || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return null

  if (!ctx || ctx.state === 'closed') {
    ctx = new Ctor()
    filterNode = ctx.createBiquadFilter()
    filterNode.type = 'lowpass'
    filterNode.frequency.value = 2200
    filterNode.Q.value = 0.7

    masterGain = ctx.createGain()
    masterGain.gain.value = MASTER_VOLUME

    filterNode.connect(masterGain)
    masterGain.connect(ctx.destination)
  }
  return ctx
}

function scheduleVoice(
  audioCtx: AudioContext,
  dest: AudioNode,
  freq: number,
  startTime: number,
  duration: number,
  wave: OscillatorType,
  peakGain: number
) {
  const osc = audioCtx.createOscillator()
  const env = audioCtx.createGain()
  osc.type = wave
  osc.frequency.setValueAtTime(freq, startTime)

  const attack = Math.min(0.02, duration * 0.15)
  const release = Math.min(0.14, duration * 0.45)
  const sustainEnd = Math.max(startTime + attack, startTime + duration - release)

  env.gain.setValueAtTime(0.0001, startTime)
  env.gain.linearRampToValueAtTime(peakGain, startTime + attack)
  env.gain.exponentialRampToValueAtTime(Math.max(0.0001, peakGain * 0.65), sustainEnd)
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.03)

  osc.connect(env)
  env.connect(dest)
  osc.start(startTime)
  osc.stop(startTime + duration + 0.05)
}

function schedulerTick() {
  if (!ctx || !filterNode || ctx.state !== 'running') return
  const active = getActiveBgmTrack()
  if (!active) return
  const track = BGM_TRACKS[active]
  const stepSec = 60 / track.bpm / track.stepsPerBeat

  while (nextNoteTime < ctx.currentTime + SCHEDULE_AHEAD_SEC) {
    const step = track.steps[currentStep % track.steps.length]
    if (step) {
      if (step.lead && NOTE_HZ[step.lead]) {
        scheduleVoice(
          ctx,
          filterNode,
          NOTE_HZ[step.lead],
          nextNoteTime,
          stepSec * track.leadGate,
          track.leadWave,
          track.leadGain
        )
      }
      if (step.arp && NOTE_HZ[step.arp]) {
        scheduleVoice(
          ctx,
          filterNode,
          NOTE_HZ[step.arp],
          nextNoteTime,
          stepSec * 0.65,
          track.arpWave,
          track.arpGain
        )
      }
      if (step.bass && NOTE_HZ[step.bass]) {
        scheduleVoice(
          ctx,
          filterNode,
          NOTE_HZ[step.bass],
          nextNoteTime,
          stepSec * 1.4,
          track.bassWave,
          track.bassGain
        )
      }
    }
    nextNoteTime += stepSec
    currentStep = (currentStep + 1) % track.steps.length
  }
}

function stopScheduler() {
  if (schedulerId !== undefined && typeof window !== 'undefined') {
    window.clearInterval(schedulerId)
  }
  schedulerId = undefined
}

function shouldPlay(): boolean {
  return Boolean(getActiveBgmTrack()) && soundEnabled && !userMuted && suspendedCount === 0 && !pageHidden
}

function syncPlayback() {
  const desiredTrack = getActiveBgmTrack()
  if (!shouldPlay() || !desiredTrack) {
    stopScheduler()
    if (ctx && masterGain && ctx.state === 'running') {
      const now = ctx.currentTime
      masterGain.gain.cancelScheduledValues(now)
      masterGain.gain.setTargetAtTime(0.0001, now, 0.06)
    }
    notifySubscribers()
    return
  }

  const audioCtx = ensureAudioGraph()
  if (!audioCtx || !masterGain || !filterNode) {
    notifySubscribers()
    return
  }

  const trackChanged = playingTrack !== desiredTrack
  if (trackChanged) {
    playingTrack = desiredTrack
    currentStep = 0
  }

  const trackDef = BGM_TRACKS[desiredTrack]
  const now = audioCtx.currentTime
  filterNode.frequency.setTargetAtTime(trackDef.filterHz, now, 0.08)

  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().then(() => {
      if (shouldPlay()) {
        startSchedulerIfNeeded()
        notifySubscribers()
      }
    }).catch(() => {
      // Browser still awaiting user gesture
    })
  }

  if (audioCtx.state === 'running') {
    if (trackChanged) {
      masterGain.gain.cancelScheduledValues(now)
      masterGain.gain.setValueAtTime(Math.max(0.001, masterGain.gain.value), now)
      masterGain.gain.linearRampToValueAtTime(0.01, now + 0.06)
      masterGain.gain.linearRampToValueAtTime(MASTER_VOLUME, now + 0.24)
      nextNoteTime = now + 0.08
    } else {
      masterGain.gain.cancelScheduledValues(now)
      masterGain.gain.setTargetAtTime(MASTER_VOLUME, now, 0.08)
    }
    startSchedulerIfNeeded()
  }

  notifySubscribers()
}

function startSchedulerIfNeeded() {
  if (!ctx || ctx.state !== 'running') return
  if (schedulerId !== undefined) return
  nextNoteTime = Math.max(nextNoteTime, ctx.currentTime + 0.05)
  schedulerId = window.setInterval(schedulerTick, LOOKAHEAD_MS)
  schedulerTick()
}

function handleUserGesture() {
  if (!shouldPlay()) return
  const audioCtx = ensureAudioGraph()
  if (!audioCtx) return
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().then(() => {
      syncPlayback()
    }).catch(() => {})
  } else {
    syncPlayback()
  }
}

function handleVisibilityChange() {
  pageHidden = document.visibilityState === 'hidden'
  syncPlayback()
}

export function initBgm() {
  if (typeof window === 'undefined' || listenersSetup) return
  listenersSetup = true
  window.addEventListener('pointerdown', handleUserGesture, { passive: true })
  window.addEventListener('touchstart', handleUserGesture, { passive: true })
  window.addEventListener('keydown', handleUserGesture, { passive: true })
  document.addEventListener('visibilitychange', handleVisibilityChange)
  syncPlayback()
}

export function setRouteBgm(path: string) {
  currentRoutePath = path
  const next = bgmTrackForRoute(path, selectedMainTrack)
  if (routeTrack === next) return
  routeTrack = next
  syncPlayback()
}

export function selectMainBgm(track: MainBgmTrack) {
  selectedMainTrack = track
  saveMainTrackPreference(track)
  if (userMuted) {
    userMuted = false
    saveMutedPreference(false)
  }
  routeTrack = bgmTrackForRoute(currentRoutePath, selectedMainTrack)
  syncPlayback()
}

export function setActivityBgm(track: BgmTrack | null) {
  if (activityTrack === track) return
  activityTrack = track
  syncPlayback()
}

export function setBgmEnabled(enabled: boolean) {
  if (soundEnabled === enabled) return
  soundEnabled = enabled
  syncPlayback()
}

export function toggleBgmMuted(): boolean {
  userMuted = !userMuted
  saveMutedPreference(userMuted)
  syncPlayback()
  return userMuted
}

export function pushBgmSuspend(): () => void {
  suspendedCount += 1
  syncPlayback()
  let released = false
  return () => {
    if (released) return
    released = true
    suspendedCount = Math.max(0, suspendedCount - 1)
    syncPlayback()
  }
}

export function reloadBgmPreferencesForTest() {
  selectedMainTrack = loadMainTrackPreference()
  userMuted = loadMutedPreference()
  routeTrack = bgmTrackForRoute(currentRoutePath, selectedMainTrack)
}

export function resetBgmForTest() {
  stopScheduler()
  selectedMainTrack = 'main'
  currentRoutePath = '/'
  routeTrack = 'main'
  activityTrack = null
  soundEnabled = true
  userMuted = false
  suspendedCount = 0
  pageHidden = false
  playingTrack = null
  currentStep = 0
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(BGM_MAIN_TRACK_STORAGE_KEY)
      localStorage.removeItem(BGM_MUTE_STORAGE_KEY)
    }
  } catch {
    // ignore
  }
}
