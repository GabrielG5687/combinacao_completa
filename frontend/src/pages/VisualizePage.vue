<template>
  <div class="visualize">
    <h1 class="visualize__title">Visualizador</h1>
    <p class="visualize__description">Veja a representação visual de bolas (★) e traços (│).</p>

    <div class="visualize__input">
      <div class="visualize__field">
        <label class="visualize__label">Bolas</label>
        <input v-model.number="balls" type="number" min="0" max="15" class="visualize__input-field" />
      </div>
      <div class="visualize__field">
        <label class="visualize__label">Caixas</label>
        <input v-model.number="boxes" type="number" min="1" max="8" class="visualize__input-field" />
      </div>
      <div class="visualize__field">
        <label class="visualize__label">Posição (índice)</label>
        <input v-model.number="distributionIndex" type="number" min="1" :max="distributions.length" class="visualize__input-field" />
      </div>
      <button class="visualize__btn" @click="handleGenerate">
        Gerar Visualização
      </button>
    </div>

    <div v-if="distributions.length > 0 && currentDistribution" class="visualize__display">
      <div class="visualize__counter">
        Distribuição {{ distributionIndex }} de {{ distributions.length }}
      </div>

      <StarsBarsVisualizer
        :visual="currentDistribution.visual"
        :vector="currentDistribution.vector"
      />

      <div class="visualize__vector">
        <span class="visualize__vector-label">Vetor:</span>
        <span class="visualize__vector-value">[{{ currentDistribution.vector.join(', ') }}]</span>
      </div>

      <div class="visualize__controls">
        <button
          class="visualize__control-btn"
          :disabled="distributionIndex <= 1"
          @click="distributionIndex--"
        >
          ◀ Anterior
        </button>
        <button
          class="visualize__control-btn"
          :disabled="distributionIndex >= distributions.length"
          @click="distributionIndex++"
        >
          Próximo ▶
        </button>
      </div>
    </div>

    <div v-else-if="generated" class="visualize__empty">
      Nenhuma distribuição encontrada para esses parâmetros.
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useStarsBarsStore } from '../stores/starsBarsStore'
import StarsBarsVisualizer from '../components/StarsBarsVisualizer.vue'

const store = useStarsBarsStore()
const balls = ref(4)
const boxes = ref(3)
const distributionIndex = ref(1)
const generated = ref(false)

const distributions = computed(() => store.distributions)

const currentDistribution = computed(() => {
  if (distributions.value.length === 0) return null
  const idx = Math.min(distributionIndex.value, distributions.value.length) - 1
  return distributions.value[idx] || null
})

async function handleGenerate() {
  store.setBalls(balls.value)
  store.setBoxes(boxes.value)
  distributionIndex.value = 1
  generated.value = true
  await store.enumerate()
}
</script>

<style scoped>
.visualize {
  max-width: 700px;
  margin: 0 auto;
}

.visualize__title {
  font-size: 32px;
  margin: 0 0 8px;
  background: linear-gradient(135deg, #4ECDC4, #45B7D1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.visualize__description {
  color: #888;
  margin: 0 0 32px;
}

.visualize__input {
  display: flex;
  gap: 16px;
  align-items: flex-end;
  margin-bottom: 32px;
  flex-wrap: wrap;
}

.visualize__field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.visualize__label {
  font-size: 14px;
  color: #aaa;
  font-weight: 600;
}

.visualize__input-field {
  width: 80px;
  padding: 10px 12px;
  background: #1a1a2e;
  border: 1px solid rgba(78, 205, 196, 0.2);
  border-radius: 12px;
  color: white;
  font-size: 18px;
  font-weight: 600;
  text-align: center;
  outline: none;
  transition: border-color 0.2s;
}

.visualize__input-field:focus {
  border-color: #4ECDC4;
}

.visualize__btn {
  padding: 10px 24px;
  background: linear-gradient(135deg, #4ECDC4, #45B7D1);
  border: none;
  border-radius: 12px;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;
}

.visualize__btn:hover {
  transform: translateY(-2px);
}

.visualize__display {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.visualize__counter {
  text-align: center;
  color: #888;
  font-size: 14px;
}

.visualize__vector {
  display: flex;
  align-items: center;
  gap: 12px;
  justify-content: center;
  padding: 16px;
  background: #1a1a2e;
  border-radius: 12px;
}

.visualize__vector-label {
  color: #888;
  font-size: 14px;
}

.visualize__vector-value {
  font-family: 'Courier New', monospace;
  font-size: 20px;
  color: #FFD700;
  font-weight: 600;
}

.visualize__controls {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.visualize__control-btn {
  padding: 10px 24px;
  background: rgba(78, 205, 196, 0.1);
  border: 1px solid rgba(78, 205, 196, 0.3);
  border-radius: 12px;
  color: #4ECDC4;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.visualize__control-btn:hover:not(:disabled) {
  background: rgba(78, 205, 196, 0.2);
}

.visualize__control-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.visualize__empty {
  text-align: center;
  color: #666;
  padding: 40px;
}
</style>
