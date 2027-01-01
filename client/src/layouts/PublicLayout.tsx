import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { LandingNavbar } from '@/components/landing/LandingNavbar/LandingNavbar'
import { Footer } from '@/components/landing/Footer/Footer'

export function PublicLayout() {
    const { pathname } = useLocation()

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' })
    }, [pathname])

    return (
        <div className='flex min-h-screen flex-col bg-page'>
            <LandingNavbar />
            <main className='flex-1'>
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}