export const formatLastSeen = (iso: string | null): string => {
    if (!iso) return 'Last seen a while ago'

    const minutes = Math.floor((Date.now() - new Date(iso).getTime()) / 60000)

    if (minutes < 5) return 'Active now'
    if (minutes < 60) return `Active ${minutes} min ago`

    return `Active ${Math.floor(minutes / 60)} h ago`
}