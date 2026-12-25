import Razorpay from 'razorpay'
import { env } from '@/config/env.js'

export const razorpay = new Razorpay({
    key_id: env.RAZORPAY.keyId,
    key_secret: env.RAZORPAY.keySecret,
})