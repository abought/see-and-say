import { reactive, watch } from 'vue'

const STORAGE_KEY = 'see-and-say:settings'

export interface UserSettings {
  language: string
  voiceURI: string
  rate: number
  volume: number
  pitch: number
}

const DEFAULTS: UserSettings = {
  language: 'en-US',
  voiceURI: '',
  rate: 0.9,
  volume: 1,
  pitch: 1,
}

function load(): UserSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return { ...DEFAULTS, ...JSON.parse(raw) }
  } catch {
    // Ignore parse errors and fall back to defaults
  }
  return { ...DEFAULTS }
}

export const settings = reactive<UserSettings>(load())

// Persist any change automatically
watch(
  () => ({ ...settings }),
  (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)),
)
