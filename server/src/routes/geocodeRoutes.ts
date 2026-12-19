import { Router } from 'express'
import { reverseGeocodeLocation } from '@/controllers/geocodeController.js'
import { authMiddleware } from '@/middlewares/authMiddleware.js'

const router = Router()

router.get('/reverse', authMiddleware, reverseGeocodeLocation)

export default router