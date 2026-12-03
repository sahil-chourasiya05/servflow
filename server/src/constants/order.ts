export const ORDER_STATUSES = ['accepted', 'in_progress', 'completed', 'cancelled'] as const

export type OrderStatus = (typeof ORDER_STATUSES)[number]