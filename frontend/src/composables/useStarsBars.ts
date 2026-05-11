import { useStarsBarsStore } from '../stores/starsBarsStore'
import { computed } from 'vue'

export function useStarsBars() {
  const store = useStarsBarsStore()

  const formulaDescription = computed(() => {
    return `C(${store.balls} + ${store.boxes} - 1, ${store.boxes}) = C(${store.balls + store.boxes - 1}, ${store.boxes})`
  })

  const totalPositions = computed(() => store.balls + store.boxes - 1)

  const isValidInput = computed(() => {
    return store.balls >= 0 && store.boxes >= 1
  })

  return {
    ...store,
    formulaDescription,
    totalPositions,
    isValidInput
  }
}
