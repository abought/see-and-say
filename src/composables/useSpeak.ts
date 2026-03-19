import { settings } from '@/stores/settings'
import { voices } from '@/composables/useSpeechVoices'

export function speak(text: string) {
  const trimmed = text.trim()
  if (!trimmed) return

  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(trimmed)

  utterance.lang = settings.language
  utterance.rate = settings.rate
  utterance.volume = settings.volume
  utterance.pitch = settings.pitch

  const voice =
    voices.value.find((v) => v.voiceURI === settings.voiceURI) ??
    voices.value.find((v) => v.lang === settings.language) ??
    null
  if (voice) utterance.voice = voice

  window.speechSynthesis.speak(utterance)
}
