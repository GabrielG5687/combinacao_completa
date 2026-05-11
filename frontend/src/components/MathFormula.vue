<template>
  <div class="formula">
    <div class="formula__display">
      <div class="formula__text">{{ formula }}</div>
      <div class="formula__result">
        <span class="formula__equals">=</span>
        <span class="formula__value">{{ result }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  formula: string
  result: number
}>()
</script>

<style scoped>
.formula {
  background: #1a1a2e;
  border: 1px solid rgba(78, 205, 196, 0.2);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.formula__display {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.formula__text {
  font-family: 'Courier New', Courier, monospace;
  font-size: 18px;
  color: #4ECDC4;
  text-align: center;
  line-height: 1.6;
  background: rgba(78, 205, 196, 0.08);
  padding: 16px 24px;
  border-radius: 12px;
  width: 100%;
}

.formula__result {
  display: flex;
  align-items: center;
  gap: 12px;
}

.formula__equals {
  font-size: 28px;
  color: #666;
}

.formula__value {
  font-size: 48px;
  font-weight: 800;
  background: linear-gradient(135deg, #FFD700, #FFA500);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style>
