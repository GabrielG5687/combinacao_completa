export function factorial(n: number): number {
  if (n < 0) throw new Error('Factorial is not defined for negative numbers')
  if (n === 0 || n === 1) return 1
  let result = 1
  for (let i = 2; i <= n; i++) {
    result *= i
  }
  return result
}

export function factorialBig(n: number): bigint {
  if (n < 0) throw new Error('Factorial is not defined for negative numbers')
  if (n === 0 || n === 1) return 1n
  let result = 1n
  for (let i = 2; i <= n; i++) {
    result *= BigInt(i)
  }
  return result
}
