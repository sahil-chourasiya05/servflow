import { createHmac, timingSafeEqual } from 'node:crypto'
import { env } from '@/config/env.js'
import { START_OTP_LENGTH } from '@/constants/order.js'
import { Order } from '@/models/Order.js'
import { ApiError } from '@/utils/ApiError.js'

export const getStartOtp = (orderId: string): string => {
    const digest = createHmac('sha256', env.JWT_SECRET).update(`job-start:${orderId}`).digest()

    return (digest.readUInt32BE(0) % 10 ** START_OTP_LENGTH)
        .toString()
        .padStart(START_OTP_LENGTH, '0')
}

export const assertStartOtp = async (orderId: string, providerId: string, otp: unknown): Promise<void> => {
    const order = await Order.findOne({ _id: orderId, provider: providerId }).select('status paymentStatus')
    if (!order) throw ApiError.notFound('Order not found')

    if (order.status !== 'accepted') {
        throw ApiError.badRequest(`Cannot start an order that is ${order.status.replace('_', ' ')}`)
    }

    if (order.paymentStatus !== 'paid') throw ApiError.badRequest('Payment is not completed for this order')

    if (typeof otp !== 'string' || !new RegExp(`^\\d{${START_OTP_LENGTH}}$`).test(otp)) {
        throw ApiError.badRequest(`Enter the ${START_OTP_LENGTH}-digit OTP from the client`)
    }

    const expected = Buffer.from(getStartOtp(order._id.toString()))

    if (!timingSafeEqual(expected, Buffer.from(otp))) {
        throw ApiError.badRequest('Incorrect OTP')
    }
}