import { Router } from 'express'
import { uploadPhoto } from '@/controllers/uploadController.js'
import { authMiddleware } from '@/middlewares/authMiddleware.js'
import { authorizeRoles } from '@/middlewares/roleMiddleware.js'
import { uploadServiceRequestPhoto } from '@/middlewares/uploadMiddleware.js'

const router = Router()

router.post('/request-photo', authMiddleware, authorizeRoles('client'), uploadServiceRequestPhoto, uploadPhoto)

export default router