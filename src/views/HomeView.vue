<script setup lang="ts">
import { ref } from 'vue'
import { categories } from '@/data/categories'
import { speak } from '@/composables/useSpeak'

const spokenText = ref('')

function speakInput() {
  speak(spokenText.value)
}

</script>

<template>
  <main class="home">
    <form class="speak-bar" aria-label="Type and speak" @submit.prevent="speakInput">
      <input
        v-model="spokenText"
        class="speak-input"
        type="text"
        placeholder="What do you want to say?"
        aria-label="Text to speak"
      />
      <button class="speak-btn" type="submit" :disabled="!spokenText.trim()">Speak</button>
    </form>

    <section class="categories" aria-label="Phrase categories">
      <RouterLink
        v-for="cat in categories"
        :key="cat.id"
        class="category-tile"
        :style="{ backgroundColor: cat.color }"
        :to="`/category/${cat.id}`"
        :aria-label="cat.label"
      >
        <span class="category-icon" aria-hidden="true">{{ cat.icon }}</span>
        <span class="category-label">{{ cat.label }}</span>
      </RouterLink>

      <RouterLink class="category-tile" style="background-color: #f5f5f5" to="/settings" aria-label="Settings">
        <span class="category-icon" aria-hidden="true">⚙️</span>
        <span class="category-label">Settings</span>
      </RouterLink>
    </section>
  </main>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding: 1rem;
}

/* ── Speak bar ── */
.speak-bar {
  display: flex;
  gap: 0.5rem;
}

.speak-input {
  flex: 1;
  font-size: 1.25rem;
  padding: 0.75rem 1rem;
  border: 2px solid #ccc;
  border-radius: 0.5rem;
  min-width: 0;
}

.speak-input:focus {
  outline: 3px solid #1a73e8;
  border-color: #1a73e8;
}

.speak-btn {
  font-size: 1.25rem;
  font-weight: 700;
  padding: 0.75rem 1.5rem;
  background: #1a73e8;
  color: #fff;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  white-space: nowrap;
  touch-action: manipulation;
}

.speak-btn:disabled {
  background: #a0b9df;
  cursor: default;
}

.speak-btn:not(:disabled):active {
  background: #1558b0;
}

/* ── Category tiles ── */
.categories {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.category-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1.5rem 0.5rem;
  border: 2px solid rgba(0, 0, 0, 0.08);
  border-radius: 1rem;
  cursor: pointer;
  touch-action: manipulation;
  transition: filter 0.1s;
  /* color set inline via :style */
}

.category-tile:active {
  filter: brightness(0.92);
}

.category-icon {
  font-size: 3rem;
  line-height: 1;
}

.category-label {
  font-size: 1rem;
  font-weight: 600;
  text-align: center;
  color: #333;
}
</style>
