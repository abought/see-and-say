<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { categories } from '@/data/categories'
import { getPhrases, addPhrase, removePhrase, movePhrase } from '@/stores/phrases'
import { speak } from '@/composables/useSpeak'

const route = useRoute()
const categoryId = computed(() => route.params.id as string)
const category = computed(() => categories.find((c) => c.id === categoryId.value))
const phrases = computed(() => getPhrases(categoryId.value))

const newPhraseText = ref('')

function submitNewPhrase() {
  const text = newPhraseText.value.trim()
  if (!text) return
  addPhrase(categoryId.value, text)
  newPhraseText.value = ''
}
</script>

<template>
  <main class="category-view">
    <header class="category-header">
      <span class="category-icon" aria-hidden="true">{{ category?.icon }}</span>
      <h1>{{ category?.label }}</h1>
    </header>

    <p v-if="phrases.length === 0" class="empty-notice">No phrases in this category yet.</p>

    <ol class="phrase-list">
      <li v-for="(phrase, index) in phrases" :key="phrase.text" class="phrase-row">
        <div class="reorder-btns">
          <button
            type="button"
            class="icon-btn"
            :disabled="index === 0"
            :aria-label="`Move '${phrase.text}' up`"
            @click="movePhrase(categoryId, index, -1)"
          >
            ▲
          </button>
          <button
            type="button"
            class="icon-btn"
            :disabled="index === phrases.length - 1"
            :aria-label="`Move '${phrase.text}' down`"
            @click="movePhrase(categoryId, index, 1)"
          >
            ▼
          </button>
        </div>

        <button
          type="button"
          class="phrase-btn"
          :aria-label="`Speak: ${phrase.text}`"
          @click="speak(phrase.text)"
        >
          {{ phrase.text }}
        </button>

        <button
          v-if="!phrase.required"
          type="button"
          class="icon-btn remove-btn"
          :aria-label="`Remove phrase: ${phrase.text}`"
          @click="removePhrase(categoryId, index)"
        >
          ✕
        </button>
        <!-- Placeholder to preserve grid alignment when remove is absent -->
        <span v-else class="icon-btn-placeholder" aria-hidden="true" />
      </li>
    </ol>
    <form class="add-phrase-bar" aria-label="Add a new phrase" @submit.prevent="submitNewPhrase">
      <input
        v-model="newPhraseText"
        class="add-phrase-input"
        type="text"
        placeholder="Add a new phrase..."
        aria-label="New phrase text"
      />
      <button type="submit" class="add-phrase-btn" :disabled="!newPhraseText.trim()">Save</button>
    </form>
  </main>
</template>

<style scoped>
.category-view {
  padding: 1rem;
}

.category-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.category-icon {
  font-size: 2rem;
  line-height: 1;
}

h1 {
  font-size: 1.75rem;
}

.empty-notice {
  color: #666;
  font-size: 1.1rem;
  padding: 1rem 0;
}

/* ── Phrase list ── */
.phrase-list {
  list-style: none;
  display: flex;
  flex-direction: column;
}

.phrase-row {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid #e0e0e0;
}

.phrase-row:nth-child(odd) {
  background: #f8f9fa;
}

.phrase-row:nth-child(even) {
  background: #ffffff;
}

/* ── Phrase speak button ── */
.phrase-btn {
  font-size: 1.15rem;
  font-weight: 500;
  text-align: left;
  padding: 0.6rem 0.25rem;
  background: none;
  border: none;
  cursor: pointer;
  color: #111;
  width: 100%;
  touch-action: manipulation;
  border-radius: 0.35rem;
}

.phrase-btn:focus-visible {
  outline: 3px solid #1a73e8;
}

.phrase-btn:active {
  background: #e8f0fe;
}

/* ── Icon buttons (reorder + remove) ── */
.reorder-btns {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  font-size: 0.85rem;
  background: none;
  border: 1px solid #ccc;
  border-radius: 0.35rem;
  cursor: pointer;
  touch-action: manipulation;
  color: #444;
}

.icon-btn:disabled {
  color: #bbb;
  border-color: #e0e0e0;
  cursor: default;
}

.icon-btn:not(:disabled):active {
  background: #f0f0f0;
}

.remove-btn {
  color: #c62828;
  border-color: #f5c2c2;
}

.remove-btn:active {
  background: #fde8e8;
}

.icon-btn-placeholder {
  display: inline-block;
  width: 2.25rem;
  height: 2.25rem;
}

/* ── Add phrase form ── */
.add-phrase-bar {
  display: flex;
  gap: 0.5rem;
  margin-top: 1.5rem;
}

.add-phrase-input {
  flex: 1;
  font-size: 1.1rem;
  padding: 0.7rem 0.9rem;
  border: 2px solid #ccc;
  border-radius: 0.5rem;
  min-width: 0;
}

.add-phrase-input:focus {
  outline: 3px solid #1a73e8;
  border-color: #1a73e8;
}

.add-phrase-btn {
  font-size: 1.1rem;
  font-weight: 700;
  padding: 0.7rem 1.25rem;
  background: #1a73e8;
  color: #fff;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  white-space: nowrap;
  touch-action: manipulation;
}

.add-phrase-btn:disabled {
  background: #a0b9df;
  cursor: default;
}

.add-phrase-btn:not(:disabled):active {
  background: #1558b0;
}
</style>
