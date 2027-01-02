import { useEffect, useRef, type ReactNode } from 'react'

export function OrderDialog({ onClose, children }: { onClose: () => void; children: ReactNode }) {
    const ref = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const dialog = ref.current
        if (dialog && !dialog.open) dialog.showModal()
    }, [])

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}
            className='m-auto max-h-[90vh] w-[calc(100vw-1.5rem)] max-w-4xl overflow-y-auto rounded-2xl border border-line bg-surface p-0 text-fg backdrop:bg-black/50'
        >
            <div className='p-5 sm:p-6'>
                <div className='mb-4 flex items-center justify-between'>
                    <h2 className='font-display text-xl font-bold'>Order details</h2>
                    <button type='button' onClick={() => ref.current?.close()} className='btn-secondary py-1.5'>Close</button>
                </div>
                {children}
            </div>
        </dialog>
    )
}