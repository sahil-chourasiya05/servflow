import type { TextareaHTMLAttributes } from 'react'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string
    error?: string
}

export function Textarea({ label, error, id, className = '', ...props }: TextareaProps) {
    const textareaId = id ?? props.name

    return (
        <div className='flex flex-col gap-1'>
            <label htmlFor={textareaId} className='text-sm font-medium text-fg'>
                {label}
            </label>
            <textarea
                id={textareaId}
                rows={4}
                aria-invalid={Boolean(error)}
                className={`rounded-lg border bg-surface text-fg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary ${error ? 'border-red-500' : 'border-line'
                    } ${className}`}
                {...props}
            />
            {error && <p className='text-xs text-red-600'>{error}</p>}
        </div>
    )
}