import { ref, computed } from 'vue'

// Apple ships a set of novelty/sound-effect voices on macOS that are exposed
// via getVoices() but are inappropriate for an assistive communication device.
// iOS and Android do not expose novelty voices, so this blocklist is safe
// cross-platform — it simply has no effect there.
const NOVELTY_VOICE_NAMES = new Set([
  'Bahh',
  'Bad News',
  'Bells',
  'Boing',
  'Bubbles',
  'Cellos',
  'Deranged',
  'Good News',
  'Hysterical',
  'Jester',
  'Junior',
  'Kathy',
  'Organ',
  'Pipe Organ',
  'Princess',
  'Ralph',
  'Superstar',
  'Trinoids',
  'Whisper',
  'Wobble',
  'Zarvox',
])

function isHumanVoice(voice: SpeechSynthesisVoice): boolean {
  return !NOVELTY_VOICE_NAMES.has(voice.name)
}

// Module-level singleton so voices are shared and only loaded once
const voices = ref<SpeechSynthesisVoice[]>([])

function loadVoices() {
  voices.value = window.speechSynthesis.getVoices().filter(isHumanVoice)
}

loadVoices()
window.speechSynthesis.addEventListener('voiceschanged', loadVoices)

export const languages = computed<string[]>(() => {
  const langs = new Set(voices.value.map((v) => v.lang))
  return [...langs].sort()
})

export function voicesForLanguage(lang: string): SpeechSynthesisVoice[] {
  return voices.value.filter((v) => v.lang === lang)
}

export { voices }
