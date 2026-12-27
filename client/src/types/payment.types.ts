export interface CheckoutDetails {
    keyId: string
    razorpayOrderId: string
    amount: number
    serviceAmount: number
    platformFee: number
    totalAmount: number
}

export type PaymentStart = CheckoutDetails | { paidOrderId: string }

export interface CheckoutResult {
    razorpayOrderId: string
    razorpayPaymentId: string
    razorpaySignature: string
}

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded'