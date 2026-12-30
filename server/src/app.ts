import express, { Application, Request, Response } from 'express'
import cors from 'cors'
import { env } from '@/config/env.js'
import { errorMiddleware, notFoundHandler } from './middlewares/errorMiddleware.js'
import cookieParser from 'cookie-parser'
import authRoutes from '@/routes/authRoutes.js'
import requestRoutes from '@/routes/requestRoutes.js'
import providerRoutes from '@/routes/providerRoutes.js'
import bidRoutes from '@/routes/bidRoutes.js'
import orderRoutes from './routes/orderRoutes.js'
import uploadRoutes from './routes/uploadRoutes.js'
import geocodeRoutes from './routes/geocodeRoutes.js'
import activityRoutes from './routes/activityRoutes.js'
import paymentRoutes from './routes/paymentRoutes.js'
import subscriptionRoutes from './routes/subscriptionRoutes.js'
import earningRoutes from './routes/earningRoutes.js'
import assistantRoutes from './routes/assistantRoutes.js'

const app: Application = express()

app.use(cors({
    origin: env.CLIENT_ORIGIN,
    credentials: true
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

app.use('/api/auth', authRoutes)
app.use('/api/requests', requestRoutes)
app.use('/api/providers', providerRoutes)
app.use('/api/bids', bidRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/uploads', uploadRoutes)
app.use('/api/geocode', geocodeRoutes)
app.use('/api/activity', activityRoutes)
app.use('/api/payments', paymentRoutes)
app.use('/api/subscriptions', subscriptionRoutes)
app.use('/api/earnings', earningRoutes)
app.use('/api/assistant', assistantRoutes)
app.use(notFoundHandler)
app.use(errorMiddleware)

export default app