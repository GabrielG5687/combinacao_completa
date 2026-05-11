import { combinationsWithRepetition } from '../combinatorics/combinatorics'

export interface StarsBarsInput {
  balls: number
  boxes: number
}

export interface StarsBarsResult {
  result: number
  formula: string
  formulaLatex: string
  visual: string
  steps: Step[]
}

export interface Step {
  title: string
  description: string
  detail: string
}

export interface Distribution {
  vector: number[]
  visual: string
}

function generateVisual(balls: number, boxes: number): string {
  const base = Math.floor(balls / boxes)
  const remainder = balls % boxes
  const groups: number[] = []
  for (let i = 0; i < boxes; i++) {
    groups.push(base + (i < remainder ? 1 : 0))
  }
  return groups.map((v, i) => {
    const stars = '*'.repeat(v)
    const bar = i < boxes - 1 ? '|' : ''
    return stars + bar
  }).join('')
}

export function solveStarsBars(input: StarsBarsInput): StarsBarsResult {
  const { balls, boxes } = input
  const resultado = combinationsWithRepetition(balls, boxes)

  const formula = `(${balls} + ${boxes} - 1)! / (${balls}! * (${boxes} - 1)!)`
  const formulaLatex = `\\frac{(${balls} + ${boxes} - 1)!}{${balls}! \\cdot (${boxes} - 1)!}`

  const visual = generateVisual(balls, boxes)

  const steps: Step[] = [
    {
      title: 'Identificar elementos',
      description: `Temos ${balls} bolas (representadas por *) e ${boxes} caixas (separadas por ${boxes - 1} traços |)`,
      detail: `Precisamos distribuir ${balls} bolas idênticas em ${boxes} caixas distintas.`
    },
    {
      title: 'Aplicar fórmula de combinação com repetição',
      description: `CR(n, r) = C(n + r - 1, r - 1) onde n = ${balls} e r = ${boxes}`,
      detail: `Usamos combinação com repetição porque as bolas são idênticas e as caixas são distintas.`
    },
    {
      title: 'Calcular',
      description: `CR(${balls}, ${boxes}) = C(${balls + boxes - 1}, ${boxes - 1}) = ${resultado}`,
      detail: `Total de permutações de ${balls} asteriscos e ${boxes - 1} barras.`
    }
  ]

  return { result: resultado, formula, formulaLatex, visual, steps }
}

export function enumerateDistributions(balls: number, boxes: number): Distribution[] {
  const distributions: Distribution[] = []

  function generate(current: number[], remaining: number, depth: number) {
    if (depth === boxes - 1) {
      const vector = [...current, remaining]
      const visual = vector.map((v, i) => {
        const stars = '*'.repeat(v)
        const bar = i < boxes - 1 ? '|' : ''
        return stars + bar
      }).join('')
      distributions.push({ vector, visual })
      return
    }
    for (let i = 0; i <= remaining; i++) {
      generate([...current, i], remaining - i, depth + 1)
    }
  }

  generate([], balls, 0)
  return distributions
}
