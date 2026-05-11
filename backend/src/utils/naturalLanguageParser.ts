export interface ParsedProblem {
  balls: number
  boxes: number
  type: 'combinations_with_repetition'
  confidence: number
}

const BALL_KEYWORDS = ['bola', 'bolas', 'bala', 'balas', 'item', 'itens', 'objeto', 'objetos', 'elemento', 'elementos']
const BOX_KEYWORDS = ['caixa', 'caixas', 'criança', 'crianças', 'pessoa', 'pessoas', 'grupo', 'grupos', 'categoria', 'categorias']
const DISTRIBUTION_KEYWORDS = ['distribuir', 'dividir', 'alocar', 'separar', 'repartir']

export function parseNaturalLanguage(text: string): ParsedProblem | null {
  const lower = text.toLowerCase()
  const words = lower.split(/\s+/)

  let balls: number | null = null
  let boxes: number | null = null

  for (let i = 0; i < words.length; i++) {
    const num = parseInt(words[i], 10)
    if (!isNaN(num)) {
      if (i + 1 < words.length && BALL_KEYWORDS.includes(words[i + 1])) {
        balls = num
      }
      if (i + 1 < words.length && BOX_KEYWORDS.includes(words[i + 1])) {
        boxes = num
      }
    }
  }

  if (balls === null || boxes === null) return null

  return {
    balls,
    boxes,
    type: 'combinations_with_repetition',
    confidence: 0.85
  }
}
