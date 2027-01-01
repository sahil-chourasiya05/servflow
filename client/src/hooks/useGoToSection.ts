import { useLocation, useNavigate } from 'react-router-dom'
import { scrollToSection } from '@/utils/scrollToSection'

export function useGoToSection() {
    const navigate = useNavigate()
    const { pathname } = useLocation()

    return (id: string) => {
        if (pathname === '/') scrollToSection(id)
        else navigate('/', { state: { section: id } })
    }
}