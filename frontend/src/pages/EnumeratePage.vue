<template>
  <div class="enumerate">
    <h1 class="enumerate__title">Enumeração</h1>
    <p class="enumerate__description">Gere todas as distribuições possíveis de bolas entre caixas.</p>

    <div class="enumerate__input">
      <div class="enumerate__field">
        <label class="enumerate__label">Bolas</label>
        <input v-model.number="localBalls" type="number" min="0" max="8" class="enumerate__input-field" />
      </div>
      <div class="enumerate__field">
        <label class="enumerate__label">Caixas</label>
        <input v-model.number="localBoxes" type="number" min="1" max="6" class="enumerate__input-field" />
      </div>
      <button class="enumerate__btn" :disabled="store.loading" @click="handleEnumerate">
        {{ store.loading ? 'Gerando...' : 'Enumerar' }}
      </button>
    </div>

    <div v-if="store.error" class="enumerate__error">
      {{ store.error }}
    </div>

    <div v-if="store.distributions.length > 0" class="enumerate__info">
      <div class="enumerate__stats">
        <div class="enumerate__stat">
          <span class="enumerate__stat-value">{{ store.balls }}</span>
          <span class="enumerate__stat-label">Bolas</span>
        </div>
        <div class="enumerate__stat">
          <span class="enumerate__stat-value">{{ store.boxes }}</span>
          <span class="enumerate__stat-label">Caixas</span>
        </div>
        <div class="enumerate__stat">
          <span class="enumerate__stat-value">{{ store.distributions.length }}</span>
          <span class="enumerate__stat-label">Distribuições</span>
        </div>
      </div>
      <DistributionList :distributions="store.distributions" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useStarsBarsStore } from '../stores/starsBarsStore'
import DistributionList from '../components/DistributionList.vue'

const store = useStarsBarsStore()
const localBalls = ref(4)
const localBoxes = ref(3)

function handleEnumerate() {
  store.setBalls(localBalls.value)
  store.setBoxes(localBoxes.value)
  store.enumerate()
}
</script>

<style scoped>
.enumerate {
  max-width: 800px;
  margin: 0 auto;
}

.enumerate__title {
  font-size: 32px;
  margin: 0 0 8px;
  background: linear-gradient(135deg, #96CEB4, #4ECDC4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.enumerate__description {
  color: #888;
  margin: 0 0 32px;
}

.enumerate__input {
  display: flex;
  gap: 16px;
  align-items: flex-end;
  margin-bottom: 32px;
  flex-wrap: wrap;
}

.enumerate__field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.enumerate__label {
  font-size: 14px;
  color: #aaa;
  font-weight: 600;
}

.enumerate__input-field {
  width: 80px;
  padding: 10px 12px;
  background: #1a1a2e;
  border: 1px solid rgba(150, 206, 180, 0.2);
  border-radius: 12px;
  color: white;
  font-size: 18px;
  font-weight: 600;
  text-align: center;
  outline: none;
  transition: border-color 0.2s;
}

.enumerate__input-field:focus {
  border-color: #96CEB4;
}

.enumerate__btn {
  padding: 10px 24px;
  background: linear-gradient(135deg, #96CEB4, #4ECDC4);
  border: none;
  border-radius: 12px;
  color: white;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.enumerate__btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(150, 206, 180, 0.3);
}

.enumerate__btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.enumerate__error {
  background: rgba(255, 107, 107, 0.1);
  border: 1px solid rgba(255, 107, 107, 0.3);
  color: #FF6B6B;
  padding: 12px 20px;
  border-radius: 12px;
  margin-bottom: 24px;
}

.enumerate__info {
  margin-bottom: 32px;
}

.enumerate__stats {
  display: flex;
  gap: 20px;
  justify-content: center;
  margin-bottom: 24px;
}

.enumerate__stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #1a1a2e;
  border: 1px solid rgba(150, 206, 180, 0.15);
  border-radius: 16px;
  padding: 16px 28px;
}

.enumerate__stat-value {
  font-size: 32px;
  font-weight: 800;
  color: #96CEB4;
}

.enumerate__stat-label {
  font-size: 13px;
  color: #888;
  margin-top: 4px;
}
</style>
