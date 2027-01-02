export function StartOtpDisplay({ code }: { code: string }) {
    return (
        <div className='mt-3 rounded-xl bg-primary/10 px-3 py-2'>
            <p className='text-xs text-muted-600'>Job start OTP</p>
            <p className='text-2xl font-bold tracking-widest text-primary'>{code}</p>
            <p className='text-xs text-muted-500'>
                Share this with the provider only after they arrive.
            </p>
        </div>
    )
}