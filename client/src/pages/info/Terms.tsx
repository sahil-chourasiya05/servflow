import { InfoPage } from '@/components/common/InfoPage/InfoPage'
import { TERMS_SECTIONS } from '@/constants/legal'

export function Terms() {
    return <InfoPage title='Terms & Conditions' sections={TERMS_SECTIONS} />
}