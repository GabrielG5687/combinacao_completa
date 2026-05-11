<template>
  <div class="steps">
    <div
      v-for="(step, index) in steps"
      :key="index"
      class="steps__item"
      :style="{ animationDelay: `${index * 0.15}s` }"
    >
      <div class="steps__number">{{ index + 1 }}</div>
      <div class="steps__content">
        <h3 class="steps__title">{{ step.title }}</h3>
        <p class="steps__description">{{ step.description }}</p>
        <p class="steps__detail">{{ step.detail }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Step } from '../services/api'

defineProps<{
  steps: Step[]
}>()
</script>

<style scoped>
.steps {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.steps__item {
  display: flex;
  gap: 20px;
  background: #1a1a2e;
  border: 1px solid rgba(78, 205, 196, 0.15);
  border-radius: 16px;
  padding: 20px 24px;
  animation: slideIn 0.4s ease-out both;
  transition: transform 0.2s, box-shadow 0.2s;
}

.steps__item:hover {
  transform: translateX(4px);
  box-shadow: 0 4px 20px rgba(78, 205, 196, 0.1);
}

.steps__number {
  width: 40px;
  height: 40px;
  min-width: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #4ECDC4, #45B7D1);
  border-radius: 50%;
  font-weight: 700;
  font-size: 18px;
  color: white;
}

.steps__content {
  flex: 1;
}

.steps__title {
  margin: 0 0 8px;
  font-size: 18px;
  color: #4ECDC4;
}

.steps__description {
  margin: 0 0 4px;
  font-size: 15px;
  color: #ccc;
  line-height: 1.5;
}

.steps__detail {
  margin: 0;
  font-size: 13px;
  color: #888;
  font-style: italic;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>
