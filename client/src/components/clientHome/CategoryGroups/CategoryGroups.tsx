import { CATEGORY_GROUPS, SERVICE_CATEGORIES, type CategoryGroupId } from '@/constants/categories'
import { ServiceCard } from '../ServiceCard/ServiceCard'

export function CategoryGroups({ groupId }: { groupId?: CategoryGroupId }) {
    const groups = CATEGORY_GROUPS.filter((group) => !groupId || group.id === groupId)

    return (
        <div className='flex flex-col gap-8'>
            {groups.map((group) => (
                <section key={group.id} aria-labelledby={`group-${group.id}`}>
                    <h3 id={`group-${group.id}`} className='mb-3 text-sm font-semibold uppercase tracking-wide text-muted'>
                        {group.label}
                    </h3>
                    <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4'>
                        {SERVICE_CATEGORIES.filter((category) => category.group === group.id).map(({ value, label }) => (
                            <ServiceCard key={value} value={value} label={label} />
                        ))}
                    </div>
                </section>
            ))}
        </div>
    )
}