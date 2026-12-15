import { useEffect, useState } from 'react'
import { getResizedPhotoUrl } from '@/utils/cloudinary'

interface PhotoThumbnailProps {
    src: string
    alt: string
}

export function PhotoThumbnail({ src, alt }: PhotoThumbnailProps) {
    const [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        if (!isOpen) return

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsOpen(false)
        }

        document.addEventListener('keydown', onKeyDown)
        return () => document.removeEventListener('keydown', onKeyDown)
    }, [isOpen])

    return (
        <>
            <button
                type='button'
                onClick={() => setIsOpen(true)}
                aria-label={`View ${alt}`}
                className='mt-2 block overflow-hidden rounded border border-gray-200'
            >
                <img
                    src={getResizedPhotoUrl(src, 400)}
                    alt={alt}
                    loading='lazy'
                    className='h-28 w-40 object-cover'
                />
            </button>

            {isOpen && (
                <div
                    role='dialog'
                    aria-modal='true'
                    aria-label={alt}
                    onClick={() => setIsOpen(false)}
                    className='fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4'
                >
                    <img
                        src={getResizedPhotoUrl(src, 1400)}
                        alt={alt}
                        className='max-h-full max-w-full rounded'
                    />
                    <button
                        type='button'
                        onClick={() => setIsOpen(false)}
                        aria-label='Close'
                        className='absolute right-4 top-4 rounded bg-white px-3 py-1 text-sm'
                    >
                        Close
                    </button>
                </div>
            )}
        </>
    )
}