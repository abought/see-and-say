import { reactive } from 'vue'
import { defaultPhrases, type Phrase } from '@/data/phrases'

// Reactive cache keyed by category ID — populated lazily on first access
const cache = reactive<Record<string, Phrase[]>>({})

function storageKey(categoryId: string): string {
  return `see-and-say:phrases:${categoryId}`
}

function ensureLoaded(categoryId: string): void {
  if (categoryId in cache) return

  try {
    const raw = localStorage.getItem(storageKey(categoryId))
    if (raw) {
      cache[categoryId] = JSON.parse(raw)
      return
    }
  } catch {
    // Ignore parse errors and fall back to defaults
  }

  cache[categoryId] = (defaultPhrases[categoryId] ?? []).map((p) => ({ ...p }))
}

function persist(categoryId: string): void {
  localStorage.setItem(storageKey(categoryId), JSON.stringify(cache[categoryId]))
}

export function getPhrases(categoryId: string): Phrase[] {
  ensureLoaded(categoryId)
  // ensureLoaded always populates cache[categoryId]; the assertion is safe
  // TODO: refactor ensureLoaded to return Phrase[] to avoid this
  return cache[categoryId]!
}

export function addPhrase(categoryId: string, text: string): void {
  const phrases = getPhrases(categoryId)
  phrases.push({ text, required: false })
  persist(categoryId)
}

export function removePhrase(categoryId: string, index: number): void {
  const phrases = getPhrases(categoryId)
  phrases.splice(index, 1)
  persist(categoryId)
}

export function movePhrase(categoryId: string, index: number, direction: -1 | 1): void {
  const phrases = getPhrases(categoryId)
  const target = index + direction
  if (target < 0 || target >= phrases.length) return
  // TODO: review whether non-null assertions can be avoided here, e.g. by
  // having ensureLoaded return the array so TypeScript can narrow the type.
  const tmp = phrases[index]!
  phrases[index] = phrases[target]!
  phrases[target] = tmp
  persist(categoryId)
}
