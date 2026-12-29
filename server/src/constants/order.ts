export const ORDER_STATUSES = ['accepted', 'in_progress', 'awaiting_client_confirmation', 'disputed', 'completed', 'cancelled'] as const

export type OrderStatus = (typeof ORDER_STATUSES)[number]

export const START_OTP_LENGTH = 6
export const START_OTP_MAX_ATTEMPTS = 5
export const START_OTP_WINDOW_MS = 15 * 60 * 1000

export const CHAT_OPEN_STATUSES: readonly OrderStatus[] = [
    'accepted',
    'in_progress',
    'awaiting_client_confirmation',
    'disputed',
]

export const MIN_DISPUTE_REASON_LENGTH = 10
export const MAX_DISPUTE_REASON_LENGTH = 500
export const CONFIRMATION_REMINDER_MS = 24 * 60 * 60 * 1000
export const CONFIRMATION_REVIEW_MS = 48 * 60 * 60 * 1000
export const CONFIRMATION_JOB_INTERVAL_MS = 60_000