interface ChipGroupProps<T extends string | number> {
    label: string
    options: readonly { value: T; label: string }[]
    value: T
    onChange: (value: T) => void
}

export function ChipGroup<T extends string | number>({ label, options, value, onChange }: ChipGroupProps<T>) {
    return (
        <div role='radiogroup' aria-label={label}>
            <p className='mb-2 text-sm font-medium'>{label}</p>
            <div className='flex flex-wrap gap-2'>
                {options.map((option) => (
                    <button
                        key={option.value}
                        type='button'
                        role='radio'
                        aria-checked={value === option.value}
                        onClick={() => onChange(option.value)}
                        className={`option rounded-full px-4 py-2 ${value === option.value ? 'option-active' : ''}`}
                    >
                        {option.label}
                    </button>
                ))}
            </div>
        </div>
    )
}