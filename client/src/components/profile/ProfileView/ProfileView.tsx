import { useAuth } from '@/hooks'
import { ChangePasswordForm } from '../ChangePasswordForm/ChangePasswordForm'
import { ProfileDetailsForm } from '../ProfileDetailsForm/ProfileDetailsForm'
import { SavedAddresses } from '../SavedAddresses/SavedAddresses'

export function ProfileView() {
    const { user } = useAuth()

    return (
        <div className='mx-auto flex max-w-xl flex-col gap-6'>
            <h2 className='text-lg font-semibold'>My profile</h2>
            <ProfileDetailsForm />
            {user?.role === 'client' && (<SavedAddresses
                key={user.savedAddresses.map((saved) => `${saved.label}:${saved.address ?? ''}`).join('|')}
            />)}
            <ChangePasswordForm />
        </div>
    )
}