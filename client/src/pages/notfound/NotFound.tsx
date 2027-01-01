import { Link } from 'react-router-dom'
import { PRIMARY_BUTTON } from '@/constants/landing'

export function NotFound() {
    return (
        <div className='flex flex-col items-center gap-4 px-4 py-24 text-center'>
            <p className='font-display text-7xl font-bold text-primary'>404</p>
            <h1 className='font-display text-2xl font-bold'>Page not found</h1>
            <p className='text-muted'>The page you are looking for does not exist or has moved.</p>
            <Link to='/' className={PRIMARY_BUTTON}>Go home</Link>
        </div>
    )
}