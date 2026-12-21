import { useState, type FormEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCreateRequestPath } from '@/constants/routes'
import { useCategorySearch } from '@/hooks'
import { ServiceCard } from '../ServiceCard/ServiceCard'

export function CategorySearch({ children }: { children: ReactNode }) {
    const navigate = useNavigate()
    const [query, setQuery] = useState('')
    const results = useCategorySearch(query)
    const text = query.trim()
    const isSearching = text.length >= 2

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (results[0]) navigate(getCreateRequestPath(results[0].value))
    }

    return (
        <div className='flex flex-col gap-6'>
            <form role='search' onSubmit={handleSubmit} className='flex flex-col gap-1'>
                <label htmlFor='category-search' className='sr-only'>
                    Search services
                </label>
                <div className='flex gap-2'>
                    <input
                        id='category-search'
                        type='search'
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder='Search a service, like "AC", "plumber" or "bijli"'
                        autoComplete='off'
                        className='flex-1 rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500'
                    />
                    {query && (
                        <button
                            type='button'
                            onClick={() => setQuery('')}
                            className='rounded border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50'
                        >
                            Clear
                        </button>
                    )}
                </div>
                {results.length > 0 && (
                    <p className='text-xs text-gray-500'>Press Enter to open the best match.</p>
                )}
            </form>

            {!isSearching ? (
                children
            ) : results.length > 0 ? (
                <div className='grid grid-cols-2 gap-4 sm:grid-cols-3' aria-live='polite'>
                    {results.map(({ value, label }) => (
                        <ServiceCard key={value} value={value} label={label} />
                    ))}
                </div>
            ) : (
                <p className='rounded bg-gray-50 px-3 py-2 text-sm text-gray-500' aria-live='polite'>
                    No service found for "{text}". Try another word.
                </p>
            )}
        </div>
    )
}