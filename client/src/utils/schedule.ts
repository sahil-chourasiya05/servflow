import { MAX_AHEAD_HOURS, MAX_AHEAD_MS, MIN_AHEAD_MS } from '@/constants/schedule'
import type { Schedule, ScheduleDraft } from '@/types/request.types'

const pad = (value: number) => String(value).padStart(2, '0')

export const toDateInput = (date: Date) =>
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

export const toDateTimeInput = (date: Date) =>
    `${toDateInput(date)}T${pad(date.getHours())}:${pad(date.getMinutes())}`

const formatDateTime = (iso: string) =>
    new Date(iso).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })

export const formatVisit = (iso: string) => formatDateTime(iso)

export const formatSchedule = ({ kind, end }: Schedule) => {
    if (kind === 'exact') return formatDateTime(end)
    if (kind === 'day') {
        return `${new Date(end).toLocaleDateString([], { day: 'numeric', month: 'short' })}, any time`
    }

    return `Any time before ${formatDateTime(end)}`
}

const isWithinLimits = (time: number) =>
    time >= Date.now() + MIN_AHEAD_MS - 60_000 && time <= Date.now() + MAX_AHEAD_MS

const toSchedule = (kind: Schedule['kind'], start: number, end: number): Schedule => ({
    kind,
    start: new Date(start).toISOString(),
    end: new Date(end).toISOString(),
})

export const buildSchedule = (draft: ScheduleDraft): { schedule?: Schedule; error?: string } => {
    const now = Date.now()
    const earliest = now + MIN_AHEAD_MS
    const latest = now + MAX_AHEAD_MS

    if (draft.option === 'within') {
        const hours = Number(draft.hours)
        if (!Number.isInteger(hours) || hours < 1 || hours > MAX_AHEAD_HOURS) {
            return { error: `Enter hours from 1 to ${MAX_AHEAD_HOURS}` }
        }
        return { schedule: toSchedule('flexible', earliest, now + hours * 60 * 60 * 1000) }
    }

    if (draft.option === 'exact') {
        const time = new Date(draft.dateTime).getTime()
        if (!isWithinLimits(time)) return { error: 'Pick a time from 1 hour to 10 days from now' }
        return { schedule: toSchedule('exact', time, time) }
    }

    const dayStart = new Date(`${draft.date}T00:00`).getTime()
    const dayEnd = Math.min(new Date(`${draft.date}T23:59`).getTime(), latest)

    if (Number.isNaN(dayStart) || dayStart > latest || dayEnd < earliest) {
        return { error: 'Pick a date within the next 10 days' }
    }

    return draft.option === 'day'
        ? { schedule: toSchedule('day', Math.max(dayStart, earliest), dayEnd) }
        : { schedule: toSchedule('flexible', earliest, dayEnd) }
}