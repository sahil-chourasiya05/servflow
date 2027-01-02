import { useState } from 'react'
import { useAuth } from '@/hooks'
import { ChangePasswordForm } from '../ChangePasswordForm/ChangePasswordForm'
import { ProfileDetailsForm } from '../ProfileDetailsForm/ProfileDetailsForm'
import { SavedAddresses } from '../SavedAddresses/SavedAddresses'

export function ProfileView() {
    const { user } = useAuth()
    const [tab, setTab] = useState('Details')
    const tabs = user?.role === 'client' ? ['Details', 'Addresses', 'Password'] : ['Details', 'Password']

    return (
        <div className='mx-auto flex max-w-2xl flex-col gap-6'>
            <div className='flex items-center gap-4'>
                <span className='flex h-16 w-16 items-center justify-center rounded-full bg-primary font-display text-2xl font-bold text-on-primary'>
                    {user?.name.charAt(0).toUpperCase()}
                </span>
                <div>
                    <h1 className='font-display text-2xl font-bold'>{user?.name}</h1>
                    <p className='text-sm text-muted'>{user?.email} · <span className='capitalize'>{user?.role}</span></p>
                </div>
            </div>

            <div className='flex flex-wrap gap-2'>
                {tabs.map((item) => (
                    <button key={item} type='button' onClick={() => setTab(item)} aria-pressed={tab === item}
                        className={`option rounded-full px-4 py-2 ${tab === item ? 'option-active' : ''}`}>
                        {item}
                    </button>
                ))}
            </div>

            <div hidden={tab !== 'Details'}><ProfileDetailsForm /></div>
            {user?.role === 'client' && (
                <div hidden={tab !== 'Addresses'}>
                    <SavedAddresses key={user.savedAddresses.map((saved) => `${saved.label}:${saved.address ?? ''}`).join('|')} />
                </div>
            )}
            <div hidden={tab !== 'Password'}><ChangePasswordForm /></div>
        </div>
    )
}