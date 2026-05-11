import { factorial } from '../math/factorial'

export function combinationsWithRepetition(n: number, r: number): number {
  if (n < 0 || r < 1) throw new Error('n must be non-negative, r must be positive')
  return combinations(n + r - 1, r - 1)
}

export function combinations(n: number, r: number): number {
  if (n < 0 || r < 0) throw new Error('n and r must be non-negative')
  if (r > n) return 0
  const numerator = factorial(n)
  const denominator = factorial(r) * factorial(n - r)
  return numerator / denominator
}

export function permutations(n: number, r: number): number {
  if (n < 0 || r < 0) throw new Error('n and r must be non-negative')
  if (r > n) return 0
  return factorial(n) / factorial(n - r)
}
