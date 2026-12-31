import { CategoryGroups, CategorySearch } from '@/components/clientHome'

export function Home() {
    return (
        <div className='flex flex-col gap-6'>
            <div>
                <h2 className='font-display text-2xl font-bold'>What do you need help with?</h2>
                <p className='mt-1 text-sm text-muted'>Choose a service to find providers near you.</p>
            </div>

            <CategorySearch>
                <CategoryGroups />
            </CategorySearch>
        </div>
    )
}