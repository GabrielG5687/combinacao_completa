<template>
  <div class="solve">
    <h1 class="solve__title">Resolver</h1>
    <p class="solve__description">Calcule combinações com repetição usando a técnica Stars and Bars.</p>

    <div class="solve__input">
      <div class="solve__field">
        <label class="solve__label">Bolas (n)</label>
        <input
          v-model.number="store.balls"
          type="number"
          min="0"
          max="20"
          class="solve__input-field"
        />
      </div>
      <div class="solve__field">
        <label class="solve__label">Caixas (r)</label>
        <input
          v-model.number="store.boxes"
          type="number"
          min="1"
          max="10"
          class="solve__input-field"
        />
      </div>
      <button
        class="solve__btn"
        :disabled="store.loading || !isValidInput"
        @click="handleCalculate"
      >
        {{ store.loading ? 'Calculando...' : 'Calcular' }}
      </button>
    </div>

    <div v-if="store.error" class="solve__error">
      {{ store.error }}
    </div>

    <div v-if="store.result" class="solve__result">
      <MathFormula
        :formula="store.result.formula"
        :result="store.result.result"
      />
    </div>

    <div v-if="store.result" class="solve__visualization">
      <h2 class="solve__section-title">Representação Visual</h2>
      <StarsBarsVisualizer :visual="store.result.visual" />
    </div>

    <div v-if="store.result" class="solve__steps">
      <h2 class="solve__section-title">Passo a Passo</h2>
      <StepByStepExplanation :steps="store.result.steps" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStarsBarsStore } from '../stores/starsBarsStore'
import { useStarsBars } from '../composables/useStarsBars'
import MathFormula from '../components/MathFormula.vue'
import StarsBarsVisualizer from '../components/StarsBarsVisualizer.vue'
import StepByStepExplanation from '../components/StepByStepExplanation.vue'

const store = useStarsBarsStore()
const { isValidInput } = useStarsBars()

function handleCalculate() {
  store.calculate()
}
</script>

<style scoped>
.solve {
  max-width: 700px;
  margin: 0 auto;
}

.solve__title {
  font-size: 32px;
  margin: 0 0 8px;
  background: linear-gradient(135deg, #FFD700, #FFA500);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.solve__description {
  color: #888;
  margin: 0 0 32px;
}

.solve__input {
  display: flex;
  gap: 16px;
  align-items: flex-end;
  margin-bottom: 32px;
  flex-wrap: wrap;
}

.solve__field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.solve__label {
  font-size: 14px;
  color: #aaa;
  font-weight: 600;
}

.solve__input-field {
  width: 100px;
  padding: 12px 16px;
  background: #1a1a2e;
  border: 1px solid rgba(78, 205, 196, 0.2);
  border-radius: 12px;
  color: white;
  font-size: 20px;
  font-weight: 600;
  text-align: center;
  outline: none;
  transition: border-color 0.2s;
}

.solve__input-field:focus {
  border-color: #4ECDC4;
}

.solve__btn {
  padding: 12px 28px;
  background: linear-gradient(135deg, #4ECDC4, #45B7D1);
  border: none;
  border-radius: 12px;
  color: white;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.solve__btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(78, 205, 196, 0.3);
}

.solve__btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.solve__error {
  background: rgba(255, 107, 107, 0.1);
  border: 1px solid rgba(255, 107, 107, 0.3);
  color: #FF6B6B;
  padding: 12px 20px;
  border-radius: 12px;
  margin-bottom: 24px;
}

.solve__result {
  margin-bottom: 32px;
}

.solve__visualization {
  margin-bottom: 32px;
}

.solve__steps {
  margin-bottom: 32px;
}

.solve__section-title {
  font-size: 22px;
  color: #ccc;
  margin: 0 0 20px;
}
</style>
