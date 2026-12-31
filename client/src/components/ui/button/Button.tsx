import type { ButtonHTMLAttributes } from 'react'

const VARIANTS = {
    primary: 'bg-primary text-on-primary hover:opacity-90',
    secondary: 'border border-line bg-surface text-fg hover:bg-soft',
    danger: 'bg-red-600 text-white hover:bg-red-700',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    isLoading?: boolean
    variant?: keyof typeof VARIANTS
}

export function Button({
    isLoading = false,
    variant = 'primary',
    disabled,
    children,
    className = '',
    ...props
}: ButtonProps) {
    return (
        <button
            disabled={disabled || isLoading}
            className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed
                  disabled:opacity-60 ${VARIANTS[variant]} ${className}`}
            {...props}
        >
            {isLoading ? 'Please wait...' : children}
        </button>
    )
}