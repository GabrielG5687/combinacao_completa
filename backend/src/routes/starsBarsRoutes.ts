import { Router } from 'express'
import { calculate, enumerate } from '../controllers/starsBarsController'

const router = Router()

router.post('/', calculate)
router.post('/enumerate', enumerate)

export default router
