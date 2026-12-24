export const SCHEDULE_KINDS = ['exact', 'day', 'flexible'] as const
export type ScheduleKind = (typeof SCHEDULE_KINDS)[number]

export const MIN_SCHEDULE_AHEAD_MS = 60 * 60 * 1000
export const MAX_SCHEDULE_AHEAD_MS = 10 * 24 * 60 * 60 * 1000
export const SCHEDULE_GRACE_MS = 5 * 60 * 1000
export const ORDER_SLOT_MS = 60 * 60 * 1000