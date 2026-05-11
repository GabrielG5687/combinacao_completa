export function binomialCoefficient(n: number, k: number): number {
  if (k < 0 || k > n) return 0
  if (k === 0 || k === n) return 1
  const kMin = Math.min(k, n - k)
  let result = 1
  for (let i = 1; i <= kMin; i++) {
    result = result * (n - kMin + i) / i
  }
  return result
}

export function starsBarsFormula(n: number, r: number): number {
  return binomialCoefficient(n + r - 1, r)
}

export function validateInput(balls: number, boxes: number): string | null {
  if (!Number.isInteger(balls) || balls < 0) return 'Bolas deve ser um inteiro não negativo'
  if (!Number.isInteger(boxes) || boxes < 1) return 'Caixas deve ser um inteiro positivo'
  return null
}

export function generateColor(index: number): string {
  const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
    '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
    '#BB8FCE', '#85C1E9', '#F0B27A', '#82E0AA'
  ]
  return colors[index % colors.length]
}
