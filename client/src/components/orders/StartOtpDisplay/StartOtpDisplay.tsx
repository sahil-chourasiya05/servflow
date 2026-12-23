export function StartOtpDisplay({ code }: { code: string }) {
    return (
        <div className='mt-3 rounded border border-blue-200 bg-blue-50 px-3 py-2'>
            <p className='text-xs text-gray-600'>Job start OTP</p>
            <p className='text-2xl font-bold tracking-widest text-blue-700'>{code}</p>
            <p className='text-xs text-gray-500'>
                Share this with the provider only after they arrive.
            </p>
        </div>
    )
}