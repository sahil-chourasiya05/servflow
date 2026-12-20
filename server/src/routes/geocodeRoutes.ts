import { Router } from 'express'
import { reverseGeocodeLocation } from '@/controllers/geocodeController.js'
import { geocodeLimiter } from '@/middlewares/rateLimiters.js'

const router = Router()

router.get('/reverse', geocodeLimiter, reverseGeocodeLocation)

export default router