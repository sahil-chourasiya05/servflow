import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui'
import { MAX_MESSAGE_LENGTH } from '@/constants/chat'
import { useAuth, useOrderChat, useChatUnread } from '@/hooks'
import { markOrderRead } from '@/services/chatService'

interface ChatBoxProps {
    orderId: string
    canSend: boolean
}

export function ChatBox({ orderId, canSend }: ChatBoxProps) {
    const { user } = useAuth()
    const { messages, isLoading, error, send } = useOrderChat(orderId)

    const [text, setText] = useState('')
    const [sendError, setSendError] = useState('')
    const [isSending, setIsSending] = useState(false)
    const listRef = useRef<HTMLDivElement>(null)

    const { setActiveChat, refreshUnread } = useChatUnread()
    const lastMessageId = messages[messages.length - 1]?.id

    useEffect(() => {
        setActiveChat(orderId)
        return () => setActiveChat(null)
    }, [orderId, setActiveChat])

    useEffect(() => {
        if (!lastMessageId) return

        markOrderRead(orderId)
            .then(refreshUnread)
            .catch(() => undefined)
    }, [orderId, lastMessageId, refreshUnread])

    useEffect(() => {
        const list = listRef.current
        if (list) list.scrollTop = list.scrollHeight
    }, [messages.length])

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const value = text.trim()
        if (!value) return

        setSendError('')
        setIsSending(true)
        try {
            await send(value)
            setText('')
        } catch (err) {
            setSendError(err instanceof Error ? err.message : 'Could not send your message')
        } finally {
            setIsSending(false)
        }
    }

    return (
        <div className='mt-3 rounded-xl border border-line'>
            <div ref={listRef} className='flex h-64 flex-col gap-2 overflow-y-auto p-3'>
                {isLoading ? (
                    <p className='text-sm text-muted'>Loading messages...</p>
                ) : error ? (
                    <p role='alert' className='text-sm text-red-700'>
                        {error}
                    </p>
                ) : messages.length === 0 ? (
                    <p className='text-sm text-muted'>No messages yet. Say hello!</p>
                ) : (
                    messages.map((message) => {
                        const isMine = message.senderId === user?._id

                        return (
                            <div
                                key={message.id}
                                className={`max-w-[80%] rounded px-3 py-2 text-sm ${isMine
                                    ? 'self-end bg-primary text-on-primary'
                                    : 'self-start bg-soft text-fg'
                                    }`}
                            >
                                <p className='whitespace-pre-wrap wrap-break-words'>{message.text}</p>
                                <p
                                    className={`mt-1 text-[10px] ${isMine ? 'opacity-80' : 'text-muted'
                                        }`}
                                >
                                    {new Date(message.createdAt).toLocaleTimeString([], {
                                        hour: '2-digit',
                                        minute: '2-digit',
                                    })}
                                </p>
                            </div>
                        )
                    })
                )}
            </div>

            {canSend ? (
                <form onSubmit={handleSubmit} className='flex gap-2 border-t border-line p-2'>
                    <input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        maxLength={MAX_MESSAGE_LENGTH}
                        placeholder='Type a message'
                        aria-label='Message'
                        className='flex-1 rounded-xl border border-line px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500'
                    />
                    <Button type='submit' isLoading={isSending}>
                        Send
                    </Button>
                </form>
            ) : (
                <p className='border-t border-line p-2 text-xs text-muted'>
                    Chat is closed for this order.
                </p>
            )}

            {sendError && (
                <p role='alert' className='px-3 pb-2 text-xs text-red-700'>
                    {sendError}
                </p>
            )}
        </div>
    )
}