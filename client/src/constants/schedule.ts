export const MIN_AHEAD_MS = 60 * 60 * 1000
export const MAX_AHEAD_MS = 10 * 24 * 60 * 60 * 1000
export const MAX_AHEAD_HOURS = 240

export const SCHEDULE_OPTIONS = [
    { value: 'within', label: 'Within a few hours' },
    { value: 'exact', label: 'On a date and time' },
    { value: 'day', label: 'Any time on a date' },
    { value: 'until', label: 'Any time up to a date' },
] as const