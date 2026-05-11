export interface ValidationResult {
  valid: boolean
  errors: string[]
}

export function validateStarsBarsInput(balls: unknown, boxes: unknown): ValidationResult {
  const errors: string[] = []

  if (typeof balls !== 'number' || !Number.isInteger(balls) || balls < 0) {
    errors.push('balls must be a non-negative integer')
  }

  if (typeof boxes !== 'number' || !Number.isInteger(boxes) || boxes < 1) {
    errors.push('boxes must be a positive integer')
  }

  return { valid: errors.length === 0, errors }
}
