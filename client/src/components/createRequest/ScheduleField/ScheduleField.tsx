import { useState } from 'react'
import { Input, Select } from '@/components/ui'
import { MAX_AHEAD_MS, MIN_AHEAD_MS, SCHEDULE_OPTIONS } from '@/constants/schedule'
import type { ScheduleDraft } from '@/types/request.types'
import { toDateInput, toDateTimeInput } from '@/utils/schedule'

interface ScheduleFieldProps {
    value: ScheduleDraft
    error?: string
    onChange: (value: ScheduleDraft) => void
}

export function ScheduleField({ value, error, onChange }: ScheduleFieldProps) {
    const [limits] = useState(() => ({
        min: new Date(Date.now() + MIN_AHEAD_MS),
        max: new Date(Date.now() + MAX_AHEAD_MS),
    }))

    return (
        <div className='flex flex-col gap-2'>
            <Select
                label='When do you need it?'
                name='scheduleOption'
                options={SCHEDULE_OPTIONS}
                value={value.option}
                onChange={(e) => onChange({ ...value, option: e.target.value as ScheduleDraft['option'] })}
            />

            {value.option === 'within' ? (
                <Input
                    label='Within how many hours?'
                    name='hours'
                    type='number'
                    value={value.hours}
                    onChange={(e) => onChange({ ...value, hours: e.target.value })}
                    error={error}
                />
            ) : value.option === 'exact' ? (
                <Input
                    label='Date and time'
                    name='dateTime'
                    type='datetime-local'
                    min={toDateTimeInput(limits.min)}
                    max={toDateTimeInput(limits.max)}
                    value={value.dateTime}
                    onChange={(e) => onChange({ ...value, dateTime: e.target.value })}
                    error={error}
                />
            ) : (
                <Input
                    label='Date'
                    name='date'
                    type='date'
                    min={toDateInput(limits.min)}
                    max={toDateInput(limits.max)}
                    value={value.date}
                    onChange={(e) => onChange({ ...value, date: e.target.value })}
                    error={error}
                />
            )}
        </div>
    )
}