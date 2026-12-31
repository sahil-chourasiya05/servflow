import { Link } from 'react-router-dom'
import { getCreateRequestPath } from '@/constants/routes'
import type { ServiceCategory } from '@/constants/categories'

interface ServiceCardProps {
    value: ServiceCategory
    label: string
}

export function ServiceCard({ value, label }: ServiceCardProps) {
    return (
        <Link
            to={getCreateRequestPath(value)}
            className='flex flex-col gap-1 rounded-xl border border-line bg-surface p-5 transition hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary'
        >
            <span className='font-semibold'>{label}</span>
            <span className='text-xs text-muted'>View providers near you</span>
        </Link>
    )
}