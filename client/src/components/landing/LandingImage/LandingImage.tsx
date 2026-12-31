import { useState } from 'react'

export function LandingImage({ src, alt }: { src: string; alt: string }) {
    const [isMissing, setIsMissing] = useState(false)

    if (isMissing) return null

    return (
        <img
            src={src}
            alt={alt}
            onError={() => setIsMissing(true)}
            className='aspect-16/10 w-full rounded-2xl object-cover'
        />
    )
}