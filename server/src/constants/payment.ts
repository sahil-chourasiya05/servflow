export const PAYMENT_STATUSES = ['pending', 'paid', 'failed', 'refunded'] as const
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number]

export const FEE_THRESHOLD = 1000
export const LOW_PLATFORM_FEE = 40
export const HIGH_PLATFORM_FEE = 60
export const PAYMENT_HOLD_MS = 10 * 60 * 1000