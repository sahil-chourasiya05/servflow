import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react'
import { ToastContext, type ToastContextValue, type ToastType } from '@/context/ToastContext'

const TOAST_DURATION_MS = 5000
const MAX_TOASTS = 4

const TOAST_STYLES: Record<ToastType, string> = {
    info: 'bg-gray-900 text-white',
    success: 'bg-green-600 text-white',
    error: 'bg-red-600 text-white',
}

interface Toast {
    id: number
    message: string
    type: ToastType
}

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([])
    const nextId = useRef(0)

    const dismiss = useCallback((id: number) => {
        setToasts((current) => current.filter((toast) => toast.id !== id))
    }, [])

    const showToast = useCallback(
        (message: string, type: ToastType = 'info') => {
            const id = nextId.current++

            setToasts((current) => [...current.slice(-(MAX_TOASTS - 1)), { id, message, type }])
            window.setTimeout(() => dismiss(id), TOAST_DURATION_MS)
        },
        [dismiss]
    )

    const value = useMemo<ToastContextValue>(() => ({ showToast }), [showToast])

    return (
        <ToastContext.Provider value={value}>
            {children}
            <div
                aria-live='polite'
                className='pointer-events-none fixed bottom-4 right-4 z-50 flex w-72 flex-col gap-2'
            >
                {toasts.map((toast) => (
                    <button
                        key={toast.id}
                        type='button'
                        onClick={() => dismiss(toast.id)}
                        className={`pointer-events-auto rounded px-4 py-3 text-left text-sm shadow-lg ${TOAST_STYLES[toast.type]}`}
                    >
                        {toast.message}
                    </button>
                ))}
            </div>
        </ToastContext.Provider>
    )
}