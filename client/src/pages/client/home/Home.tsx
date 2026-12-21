import { CategoryGroups, CategorySearch } from '@/components/clientHome'

export function Home() {
    return (
        <div className='mx-auto flex max-w-3xl flex-col gap-6'>
            <div>
                <h2 className='text-xl font-bold'>What do you need help with?</h2>
                <p className='mt-1 text-sm text-gray-600'>Choose a service to find providers near you.</p>
            </div>

            <CategorySearch>
                <CategoryGroups />
            </CategorySearch>
        </div>
    )
}