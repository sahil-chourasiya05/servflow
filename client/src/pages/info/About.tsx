import { InfoPage } from '@/components/common/InfoPage/InfoPage'
import { ABOUT_SECTIONS } from '@/constants/legal'

export function About() {
    return <InfoPage title='About ServFlow' sections={ABOUT_SECTIONS} />
}