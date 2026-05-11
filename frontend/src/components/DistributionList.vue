<template>
  <div class="distributions">
    <div class="distributions__header">
      <span class="distributions__header-item">#</span>
      <span class="distributions__header-item">Vetor</span>
      <span class="distributions__header-item">Visual</span>
    </div>
    <div
      v-for="(dist, index) in distributions"
      :key="index"
      class="distributions__row"
      :style="{ animationDelay: `${index * 0.03}s` }"
    >
      <span class="distributions__index">{{ index + 1 }}</span>
      <span class="distributions__vector">
        [{{ dist.vector.join(', ') }}]
      </span>
      <span class="distributions__visual">
        <span
          v-for="(count, i) in dist.vector"
          :key="i"
          class="distributions__group"
          :style="{ color: getColor(i) }"
        >
          <template v-for="j in count" :key="j">★</template>
          <span v-if="i < dist.vector.length - 1" class="distributions__bar">│</span>
        </span>
      </span>
    </div>
    <div class="distributions__total">
      Total: <strong>{{ distributions.length }}</strong> distribuições
    </div>
  </div>
</template>

<script setup lang="ts">
import { generateColor } from '../utils/mathUtils'
import type { Distribution } from '../services/api'

defineProps<{
  distributions: Distribution[]
}>()

const getColor = (index: number) => generateColor(index)
</script>

<style scoped>
.distributions {
  display: flex;
  flex-direction: column;
  background: #1a1a2e;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.distributions__header {
  display: grid;
  grid-template-columns: 50px 1fr 2fr;
  gap: 12px;
  padding: 16px 20px;
  background: rgba(78, 205, 196, 0.1);
  border-bottom: 1px solid rgba(78, 205, 196, 0.2);
}

.distributions__header-item {
  font-weight: 700;
  font-size: 13px;
  color: #4ECDC4;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.distributions__row {
  display: grid;
  grid-template-columns: 50px 1fr 2fr;
  gap: 12px;
  padding: 12px 20px;
  align-items: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  animation: fadeInRow 0.2s ease-out both;
  transition: background 0.2s;
}

.distributions__row:hover {
  background: rgba(78, 205, 196, 0.05);
}

.distributions__row:last-child {
  border-bottom: none;
}

.distributions__index {
  color: #666;
  font-size: 13px;
  font-family: 'Courier New', monospace;
}

.distributions__vector {
  font-family: 'Courier New', monospace;
  font-size: 14px;
  color: #FFD700;
}

.distributions__visual {
  font-size: 16px;
  letter-spacing: 2px;
  font-family: 'Courier New', monospace;
}

.distributions__group {
  display: inline;
}

.distributions__bar {
  color: #4ECDC4;
  font-weight: bold;
  margin: 0 4px;
}

.distributions__total {
  padding: 16px 20px;
  text-align: center;
  color: #888;
  font-size: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.distributions__total strong {
  color: #FFD700;
  font-size: 18px;
}

@keyframes fadeInRow {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
