import { Request, Response, NextFunction } from 'express'
import * as starsBarsService from '../services/starsBarsService'
import { validateStarsBarsInput } from '../utils/validation'

export function calculate(req: Request, res: Response, next: NextFunction) {
  try {
    const { balls, boxes } = req.body
    const validation = validateStarsBarsInput(balls, boxes)
    if (!validation.valid) {
      res.status(400).json({ error: validation.errors.join('; ') })
      return
    }
    const result = starsBarsService.calculateStarsBars({ balls, boxes })
    res.json(result)
  } catch (err) {
    next(err)
  }
}

export function enumerate(req: Request, res: Response, next: NextFunction) {
  try {
    const { balls, boxes } = req.body
    const validation = validateStarsBarsInput(balls, boxes)
    if (!validation.valid) {
      res.status(400).json({ error: validation.errors.join('; ') })
      return
    }
    const result = starsBarsService.enumerate({ balls, boxes })
    res.json(result)
  } catch (err) {
    next(err)
  }
}
