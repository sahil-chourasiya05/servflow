import { InfoPage } from '@/components/common/InfoPage/InfoPage'
import { PRIVACY_SECTIONS } from '@/constants/legal'

export function Privacy() {
    return <InfoPage title='Privacy Policy' sections={PRIVACY_SECTIONS} />
}