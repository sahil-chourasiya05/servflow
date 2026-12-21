import Fuse from 'fuse.js'
import { useMemo } from 'react'
import { CATEGORY_GROUPS, SERVICE_CATEGORIES } from '@/constants/categories'

const MIN_QUERY_LENGTH = 2

const groupLabels = Object.fromEntries(CATEGORY_GROUPS.map((group) => [group.id, group.label]))

const searchable = SERVICE_CATEGORIES.map((category) => ({
    value: category.value,
    label: category.label,
    keywords: category.keywords,
    group: groupLabels[category.group],
}))

const fuse = new Fuse(searchable, {
    keys: [
        { name: 'label', weight: 0.5 },
        { name: 'keywords', weight: 0.35 },
        { name: 'group', weight: 0.15 },
    ],
    threshold: 0.4,
    ignoreLocation: true,
    minMatchCharLength: MIN_QUERY_LENGTH,
})

export function useCategorySearch(query: string, limit = 8) {
    return useMemo(() => {
        const text = query.trim()
        if (text.length < MIN_QUERY_LENGTH) return []

        return fuse.search(text, { limit }).map(({ item }) => item)
    }, [query, limit])
}