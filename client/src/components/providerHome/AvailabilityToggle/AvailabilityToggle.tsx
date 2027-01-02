import { useState } from 'react'

interface AvailabilityToggleProps {
    isOnline: boolean
    onToggle: (next: boolean) => Promise<void>
}

export function AvailabilityToggle({ isOnline, onToggle }: AvailabilityToggleProps) {
    const [isPending, setIsPending] = useState(false)
    const [error, setError] = useState('')

    const handleClick = async () => {
        setIsPending(true)
        setError('')
        try {
            await onToggle(!isOnline)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not update status')
        } finally {
            setIsPending(false)
        }
    }

    return (
        <div className={`card p-6 py-4 ${isOnline ? 'border-green-500/50 bg-green-500/10' : ''}`}>
            <div className='flex items-center justify-between gap-4'>
                <div>
                    <p className='flex items-center gap-2 font-display text-lg font-bold'>
                        <span className={`h-2.5 w-2.5 rounded-full ${isOnline ? 'bg-green-500' : 'bg-muted'}`} />
                        {isOnline ? 'You are online' : 'You are offline'}
                    </p>
                    <p className='mt-1 text-sm text-muted'>
                        {isOnline ? 'New requests nearby will appear below.' : 'Go online to receive requests.'}
                    </p>
                </div>
                <button
                    type='button'
                    role='switch'
                    aria-label='Online status'
                    aria-checked={isOnline}
                    onClick={handleClick}
                    disabled={isPending}
                    className={`relative h-8 w-14 shrink-0 cursor-pointer rounded-full transition-colors disabled:opacity-60 ${isOnline ? 'bg-green-500' : 'bg-line'}`}
                >
                    <span className={`absolute left-1 top-1 h-6 w-6 rounded-full bg-[#fff] shadow transition-transform ${isOnline ? 'translate-x-6' : ''}`} />
                </button>
            </div>
            {error && <p role='alert' className='alert-error mt-3'>{error}</p>}
        </div>
    )
}