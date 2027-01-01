import { useState, type InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string
    error?: string
}

export function Input({ label, error, id, type, className = '', ...props }: InputProps) {
    const [isVisible, setIsVisible] = useState(false)
    const inputId = id ?? props.name
    const isPassword = type === 'password'

    return (
        <div className='flex flex-col gap-1.5'>
            <label htmlFor={inputId} className='text-sm font-medium text-fg'>
                {label}
            </label>
            <div className='relative'>
                <input
                    id={inputId}
                    type={isPassword && isVisible ? 'text' : type}
                    aria-invalid={Boolean(error)}
                    className={`h-11 w-full rounded-lg border bg-surface px-3.5 text-sm text-fg outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 ${isPassword ? 'pr-16' : ''} ${error ? 'border-red-500' : 'border-line'} ${className}`}
                    {...props}
                />
                {isPassword && (
                    <button
                        type='button'
                        onClick={() => setIsVisible(!isVisible)}
                        aria-label={isVisible ? 'Hide password' : 'Show password'}
                        className='absolute inset-y-0 right-0 cursor-pointer px-3 text-xs font-semibold text-muted hover:text-fg'
                    >
                        {isVisible ? 'Hide' : 'Show'}
                    </button>
                )}
            </div>
            {error && <p className='text-xs text-red-600'>{error}</p>}
        </div>
    )
}