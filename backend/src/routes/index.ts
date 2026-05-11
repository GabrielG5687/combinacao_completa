import { Router } from 'express'
import starsBarsRoutes from './starsBarsRoutes'

const router = Router()

router.use('/stars-bars', starsBarsRoutes)

export default router
