<template>
  <div class="visualizer">
    <div class="visualizer__container">
      <div
        v-for="(char, index) in visual"
        :key="index"
        class="visualizer__char"
        :class="{
          'visualizer__char--star': char === '*',
          'visualizer__char--bar': char === '|'
        }"
        :style="{ animationDelay: `${index * 0.1}s` }"
      >
        <span v-if="char === '*'" class="visualizer__star">★</span>
        <span v-else class="visualizer__bar">│</span>
      </div>
    </div>
    <div class="visualizer__labels">
      <span
        v-for="(count, index) in vector"
        :key="index"
        class="visualizer__label"
        :style="{ color: getColor(index) }"
      >
        {{ count }} bola{{ count !== 1 ? 's' : '' }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { generateColor } from '../utils/mathUtils'

const props = defineProps<{
  visual: string
  vector?: number[]
}>()

const getColor = (index: number) => generateColor(index)
</script>

<style scoped>
.visualizer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: #1a1a2e;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.visualizer__container {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  flex-wrap: wrap;
}

.visualizer__char {
  width: 48px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  font-size: 24px;
  animation: fadeInScale 0.3s ease-out both;
  transition: transform 0.2s, box-shadow 0.2s;
}

.visualizer__char:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.visualizer__char--star {
  background: linear-gradient(135deg, #FFD700, #FFA500);
  box-shadow: 0 4px 12px rgba(255, 215, 0, 0.3);
}

.visualizer__char--star .visualizer__star {
  color: #1a1a2e;
  text-shadow: 0 2px 4px rgba(255, 215, 0, 0.5);
}

.visualizer__char--bar {
  background: linear-gradient(135deg, #4ECDC4, #45B7D1);
  box-shadow: 0 4px 12px rgba(78, 205, 196, 0.3);
}

.visualizer__char--bar .visualizer__bar {
  color: white;
  font-weight: bold;
}

.visualizer__labels {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
}

.visualizer__label {
  font-size: 14px;
  font-weight: 600;
  padding: 4px 12px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 20px;
}

@keyframes fadeInScale {
  from {
    opacity: 0;
    transform: scale(0.5);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
