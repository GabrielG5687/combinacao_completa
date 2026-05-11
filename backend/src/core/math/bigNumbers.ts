export function binomialCoefficientBig(n: number, k: number): bigint {
  if (k < 0 || k > n) return 0n
  if (k === 0 || k === n) return 1n
  const kMin = Math.min(k, n - k)
  let result = 1n
  for (let i = 1; i <= kMin; i++) {
    result = result * BigInt(n - kMin + i) / BigInt(i)
  }
  return result
}
