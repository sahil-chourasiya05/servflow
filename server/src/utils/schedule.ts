import {
    MAX_SCHEDULE_AHEAD_MS,
    MIN_SCHEDULE_AHEAD_MS,
    SCHEDULE_GRACE_MS,
    SCHEDULE_KINDS,
    type ScheduleKind,
} from '@/constants/schedule.js'
import { ApiError } from '@/utils/ApiError.js'

export interface Schedule {
    kind: ScheduleKind
    start: Date
    end: Date
}

const toDate = (value: unknown): Date => {
    const date = new Date(typeof value === 'string' ? value : NaN)
    if (Number.isNaN(date.getTime())) throw ApiError.badRequest('Invalid date and time')

    return date
}

const assertWithinLimits = (date: Date): void => {
    const now = Date.now()

    if (date.getTime() < now + MIN_SCHEDULE_AHEAD_MS - SCHEDULE_GRACE_MS) {
        throw ApiError.badRequest('Time must be at least 1 hour from now')
    }
    if (date.getTime() > now + MAX_SCHEDULE_AHEAD_MS + SCHEDULE_GRACE_MS) {
        throw ApiError.badRequest('Time cannot be more than 10 days from now')
    }
}

export const parseSchedule = (input: unknown): Schedule => {
    const { kind, start, end } = (input ?? {}) as Record<string, unknown>

    if (!SCHEDULE_KINDS.includes(kind as ScheduleKind)) {
        throw ApiError.badRequest('Select when you need the service')
    }

    const endDate = toDate(end)
    assertWithinLimits(endDate)

    if (kind === 'exact') return { kind, start: endDate, end: endDate }

    const startDate = toDate(start)
    if (startDate > endDate) throw ApiError.badRequest('Invalid time range')

    const minStart = Math.min(Date.now() + MIN_SCHEDULE_AHEAD_MS, endDate.getTime())

    return {
        kind: kind as ScheduleKind,
        start: new Date(Math.max(startDate.getTime(), minStart)),
        end: endDate,
    }
}

export const parseBidTime = (value: unknown, schedule: Schedule): Date => {
    const time = toDate(value)
    const isRequested = time.getTime() > Date.now() && time >= schedule.start && time <= schedule.end

    if (!isRequested) assertWithinLimits(time)

    return time
}