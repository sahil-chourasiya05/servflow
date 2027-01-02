import { Link } from 'react-router-dom'

export function BackLink({ to, label }: { to: string; label: string }) {
    return (
        <Link to={to} className='inline-flex w-fit items-center gap-1 rounded-lg border border-line bg-surface px-3 py-1.5 text-sm text-muted hover:bg-soft hover:text-fg'>
            ← {label}
        </Link>
    )
}