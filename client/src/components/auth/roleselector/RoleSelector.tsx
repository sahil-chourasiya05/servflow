import type { UserRole } from '@/types/auth.types'

const OPTIONS: { value: UserRole; title: string; hint: string }[] = [
    { value: 'client', title: 'Client', hint: 'I need a service' },
    { value: 'provider', title: 'Provider', hint: 'I provide services' },
]

interface RoleSelectorProps {
    value: UserRole
    onChange: (role: UserRole) => void
}

export function RoleSelector({ value, onChange }: RoleSelectorProps) {
    return (
        <div role='radiogroup' aria-label='Account type' className='grid grid-cols-2 gap-2'>
            {OPTIONS.map((opt) => {
                const active = value === opt.value
                return (
                    <button
                        key={opt.value}
                        type='button'
                        role='radio'
                        aria-checked={active}
                        onClick={() => onChange(opt.value)}
                        className={`cursor-pointer rounded-xl border p-4 text-left text-sm transition ${active
                            ? 'border-primary bg-primary/10 ring-1 ring-primary'
                            : 'border-line hover:bg-soft'}`}
                    >
                        <span className='block font-medium'>{opt.title}</span>
                        <span className='block text-xs text-muted'>{opt.hint}</span>
                    </button>
                )
            })}
        </div>
    )
}