import type { RequestMode } from '@/types/request.types'

const OPTIONS: { value: RequestMode; title: string; hint: string }[] = [
    { value: 'broadcast', title: 'Nearby providers', hint: 'Send to all online providers around you' },
    { value: 'direct', title: 'Choose providers', hint: 'Pick the providers you want' },
]

interface ModeSelectorProps {
    value: RequestMode
    onChange: (mode: RequestMode) => void
}

export function ModeSelector({ value, onChange }: ModeSelectorProps) {
    return (
        <div role='radiogroup' aria-label='Request type' className='grid grid-cols-2 gap-2'>
            {OPTIONS.map((option) => {
                const active = value === option.value

                return (
                    <button
                        key={option.value}
                        type='button'
                        role='radio'
                        aria-checked={active}
                        onClick={() => onChange(option.value)}
                        className={`option ${active ? 'option-active' : ''}`}
                    >
                        <span className='block font-medium'>{option.title}</span>
                        <span className='block text-xs text-muted'>{option.hint}</span>
                    </button>
                )
            })}
        </div>
    )
}