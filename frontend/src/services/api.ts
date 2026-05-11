export interface Step {
  title: string
  description: string
  detail: string
}

export interface StarsBarsResult {
  result: number
  formula: string
  formulaLatex: string
  visual: string
  steps: Step[]
}

export interface Distribution {
  vector: number[]
  visual: string
}

const BASE_URL = 'http://localhost:3000/api'

async function request<T>(path: string, body: unknown): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  if (!response.ok) {
    const err = await response.json().catch(() => ({ error: 'Request failed' }))
    throw new Error(err.error || `HTTP ${response.status}`)
  }
  return response.json()
}

export const api = {
  calculateStarsBars(balls: number, boxes: number): Promise<StarsBarsResult> {
    return request('/stars-bars', { balls, boxes })
  },
  enumerate(balls: number, boxes: number): Promise<Distribution[]> {
    return request('/stars-bars/enumerate', { balls, boxes })
  }
}
