import { useState, type FormEvent } from 'react'
import { Button, Input } from '@/components/ui'
import { useToast } from '@/hooks'
import { changePassword } from '@/services/profileService'
import { MIN_PASSWORD_LENGTH } from '@/utils/validators'

export function ChangePasswordForm() {
    const { showToast } = useToast()
    const [currentPassword, setCurrentPassword] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError('')

        if (!currentPassword) {
            setError('Enter your current password')
        } else if (newPassword.length < MIN_PASSWORD_LENGTH) {
            setError(`New password must be at least ${MIN_PASSWORD_LENGTH} characters`)
        } else if (newPassword !== confirmPassword) {
            setError('Passwords do not match')
        } else {
            setIsSubmitting(true)
            try {
                await changePassword(currentPassword, newPassword)
                showToast('Password updated', 'success')
                setCurrentPassword('')
                setNewPassword('')
                setConfirmPassword('')
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Could not update your password')
            } finally {
                setIsSubmitting(false)
            }
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className='flex flex-col gap-4 rounded-xl bg-white p-6 shadow'>
            <h3 className='font-semibold'>Change password</h3>

            {error && (
                <p role='alert' className='rounded bg-red-50 px-3 py-2 text-sm text-red-700'>
                    {error}
                </p>
            )}

            <Input label='Current password' name='currentPassword' type='password' autoComplete='current-password' value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
            <Input label='New password' name='newPassword' type='password' autoComplete='new-password' value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            <Input label='Confirm new password' name='confirmPassword' type='password' autoComplete='new-password' value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />

            <Button type='submit' isLoading={isSubmitting}>
                Update password
            </Button>
        </form>
    )
}