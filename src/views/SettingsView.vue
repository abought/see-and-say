<script setup lang="ts">
import { watch, computed } from 'vue'
import { settings } from '@/stores/settings'
import { languages, voicesForLanguage } from '@/composables/useSpeechVoices'
import { speak } from '@/composables/useSpeak'

const availableVoices = computed(() => voicesForLanguage(settings.language))

// When language changes, clear the saved voice so the browser picks the best
// default for the new language rather than keeping a stale URI
watch(
  () => settings.language,
  () => {
    settings.voiceURI = ''
  },
)
</script>

<template>
  <main class="settings">
    <h1>Settings</h1>

    <form class="settings-form" aria-label="App settings" @submit.prevent>
      <!-- Language -->
      <div class="field">
        <label for="language">Language</label>
        <select id="language" v-model="settings.language">
          <option v-for="lang in languages" :key="lang" :value="lang">{{ lang }}</option>
          <!-- Ensure saved value is always present even before voices load -->
          <option v-if="!languages.includes(settings.language)" :value="settings.language">
            {{ settings.language }}
          </option>
        </select>
      </div>

      <!-- Voice -->
      <div class="field">
        <label for="voice">Voice</label>
        <select id="voice" v-model="settings.voiceURI" :disabled="availableVoices.length === 0">
          <option value="">Default</option>
          <option v-for="voice in availableVoices" :key="voice.voiceURI" :value="voice.voiceURI">
            {{ voice.name }}
          </option>
        </select>
        <p v-if="availableVoices.length === 0" class="field-hint">
          No voices found for this language.
        </p>
      </div>

      <!-- Speaking rate -->
      <div class="field">
        <label for="rate">Speaking rate — {{ settings.rate.toFixed(1) }}×</label>
        <input
          id="rate"
          v-model.number="settings.rate"
          type="range"
          min="0.1"
          max="10"
          step="0.1"
        />
        <div class="range-hints" aria-hidden="true">
          <span>Slow (0.1×)</span>
          <span>Fast (10×)</span>
        </div>
      </div>

      <!-- Volume -->
      <div class="field">
        <label for="volume">Volume — {{ Math.round(settings.volume * 100) }}%</label>
        <input
          id="volume"
          v-model.number="settings.volume"
          type="range"
          min="0"
          max="1"
          step="0.05"
        />
        <div class="range-hints" aria-hidden="true">
          <span>Silent</span>
          <span>Full</span>
        </div>
      </div>
      <!-- Pitch -->
      <div class="field">
        <label for="pitch">Pitch — {{ settings.pitch.toFixed(1) }}</label>
        <input
          id="pitch"
          v-model.number="settings.pitch"
          type="range"
          min="0"
          max="2"
          step="0.1"
        />
        <div class="range-hints" aria-hidden="true">
          <span>Low (0)</span>
          <span>Default (1)</span>
          <span>High (2)</span>
        </div>
      </div>

      <div class="field">
        <button type="button" class="test-btn" @click="speak('Greetings and salutations')">
          🔊 Test voice
        </button>
      </div>
    </form>
  </main>
</template>

<style scoped>
.settings {
  padding: 1.5rem 1rem;
}

h1 {
  font-size: 1.75rem;
  margin-bottom: 1.5rem;
}

.settings-form {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

label {
  font-size: 1.1rem;
  font-weight: 600;
}

select {
  font-size: 1.1rem;
  padding: 0.6rem 0.75rem;
  border: 2px solid #ccc;
  border-radius: 0.5rem;
  background: #fff;
}

select:focus {
  outline: 3px solid #1a73e8;
  border-color: #1a73e8;
}

select:disabled {
  background: #f0f0f0;
  color: #999;
}

input[type='range'] {
  width: 100%;
  height: 2.5rem;
  accent-color: #1a73e8;
  cursor: pointer;
}

.range-hints {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  color: #666;
}

.field-hint {
  font-size: 0.85rem;
  color: #c62828;
}

.test-btn {
  font-size: 1.1rem;
  font-weight: 700;
  padding: 0.75rem 1.5rem;
  background: #1a73e8;
  color: #fff;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  align-self: flex-start;
  touch-action: manipulation;
}

.test-btn:active {
  background: #1558b0;
}
</style>
