export const ORDER_STATUSES = ['accepted', 'in_progress', 'completed', 'cancelled'] as const

export type OrderStatus = (typeof ORDER_STATUSES)[number]

export const START_OTP_LENGTH = 6
export const START_OTP_MAX_ATTEMPTS = 5
export const START_OTP_WINDOW_MS = 15 * 60 * 1000