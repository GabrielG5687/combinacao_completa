import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { StarsBarsResult, Distribution } from '../services/api'
import { api } from '../services/api'

export const useStarsBarsStore = defineStore('starsBars', () => {
  const balls = ref(4)
  const boxes = ref(3)
  const result = ref<StarsBarsResult | null>(null)
  const distributions = ref<Distribution[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function calculate() {
    loading.value = true
    error.value = null
    try {
      const data = await api.calculateStarsBars(balls.value, boxes.value)
      result.value = data
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro ao calcular'
    } finally {
      loading.value = false
    }
  }

  async function enumerate() {
    loading.value = true
    error.value = null
    try {
      const data = await api.enumerate(balls.value, boxes.value)
      distributions.value = data
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro ao enumerar'
    } finally {
      loading.value = false
    }
  }

  function setBalls(n: number) {
    balls.value = n
  }

  function setBoxes(n: number) {
    boxes.value = n
  }

  return {
    balls, boxes, result, distributions, loading, error,
    calculate, enumerate, setBalls, setBoxes
  }
})
