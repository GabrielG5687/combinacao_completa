import { solveStarsBars, enumerateDistributions, StarsBarsInput } from '../core/stars-bars/starsBars'

export function calculateStarsBars(input: StarsBarsInput) {
  return solveStarsBars(input)
}

export function enumerate(input: StarsBarsInput) {
  return enumerateDistributions(input.balls, input.boxes)
}
