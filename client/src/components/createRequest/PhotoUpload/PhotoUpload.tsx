import { useEffect, useState, type ChangeEvent } from 'react'
import { ALLOWED_IMAGE_TYPES, MAX_UPLOAD_SIZE_BYTES } from '@/constants/upload'
import { uploadRequestPhoto } from '@/services/uploadService'

interface PhotoUploadProps {
    value: string | null
    onChange: (url: string | null) => void
    onUploadingChange: (isUploading: boolean) => void
}

export function PhotoUpload({ value, onChange, onUploadingChange }: PhotoUploadProps) {
    const [preview, setPreview] = useState<string | null>(null)
    const [isUploading, setIsUploading] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview)
        }
    }, [preview])

    const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        e.target.value = ''
        if (!file) return

        if (!(ALLOWED_IMAGE_TYPES as readonly string[]).includes(file.type)) {
            setError('Only JPG, PNG or WebP images are allowed')
            return
        }
        if (file.size > MAX_UPLOAD_SIZE_BYTES) {
            setError(`Image must be smaller than ${MAX_UPLOAD_SIZE_BYTES / 1024 / 1024} MB`)
            return
        }

        setError('')
        setPreview(URL.createObjectURL(file))
        setIsUploading(true)
        onUploadingChange(true)

        try {
            onChange(await uploadRequestPhoto(file))
        } catch (err) {
            setPreview(null)
            onChange(null)
            setError(err instanceof Error ? err.message : 'Could not upload the photo')
        } finally {
            setIsUploading(false)
            onUploadingChange(false)
        }
    }

    const handleRemove = () => {
        setPreview(null)
        setError('')
        onChange(null)
    }

    const src = preview ?? value

    return (
        <div className='flex flex-col gap-2'>
            <span className='text-sm font-medium text-gray-700'>Photo (optional)</span>

            {src && (
                <div className='relative w-fit'>
                    <img
                        src={src}
                        alt='Problem preview'
                        className='max-h-48 rounded border border-gray-200 object-cover'
                    />
                    {isUploading && (
                        <div className='absolute inset-0 flex items-center justify-center rounded bg-white/70 text-sm'>
                            Uploading...
                        </div>
                    )}
                </div>
            )}

            <div className='flex items-center gap-3'>
                <label
                    className={`cursor-pointer rounded border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50 focus-within:ring-2 focus-within:ring-blue-500 ${isUploading ? 'pointer-events-none opacity-60' : ''
                        }`}
                >
                    {src ? 'Change photo' : 'Add a photo'}
                    <input
                        type='file'
                        accept='image/jpeg,image/png,image/webp'
                        onChange={handleFileChange}
                        disabled={isUploading}
                        className='sr-only'
                    />
                </label>

                {src && !isUploading && (
                    <button
                        type='button'
                        onClick={handleRemove}
                        className='text-sm text-red-600 underline'
                    >
                        Remove
                    </button>
                )}
            </div>

            {error && (
                <p role='alert' className='text-xs text-red-600'>
                    {error}
                </p>
            )}
        </div>
    )
}