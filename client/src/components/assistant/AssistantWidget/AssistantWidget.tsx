import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui'
import { MAX_ASSISTANT_MESSAGE_LENGTH } from '@/constants/assistant'
import { QUICK_QUESTIONS } from '@/constants/assistantQuickQuestions'
import { useAuth } from '@/hooks'
import { askAssistant, type ChatTurn } from '@/services/assistantService'

export function AssistantWidget() {
    const { user } = useAuth()
    const [isOpen, setIsOpen] = useState(false)
    const [messages, setMessages] = useState<ChatTurn[]>([])
    const [text, setText] = useState('')
    const [error, setError] = useState('')
    const [isSending, setIsSending] = useState(false)
    const endRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages, isSending, isOpen])

    if (!user) return null

    const answerLocally = (question: string, answer: string) => {
        setError('')
        setMessages((current) => [
            ...current,
            { role: 'user', content: question },
            { role: 'assistant', content: answer },
        ])
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const content = text.trim()
        if (!content || isSending) return

        const next: ChatTurn[] = [...messages, { role: 'user', content }]
        setMessages(next)
        setText('')
        setError('')
        setIsSending(true)

        try {
            const reply = await askAssistant(next.slice(-8))
            setMessages([...next, { role: 'assistant', content: reply }])
        } catch (err) {
            setMessages(messages)
            setText(content)
            setError(err instanceof Error ? err.message : 'Could not send the message')
        } finally {
            setIsSending(false)
        }
    }

    return (
        <div className='fixed bottom-4 left-4 z-40 flex flex-col items-start gap-2'>
            {isOpen && (
                <div className='flex h-112 max-h-[70vh] w-80 max-w-[calc(100vw-2rem)] flex-col rounded-lg border border-gray-200 bg-white shadow-xl'>
                    <div className='border-b px-3 py-2'>
                        <p className='font-medium'>ServFlow Assistant</p>
                        <p className='text-xs text-gray-500'>
                            AI answers can be inaccurate. Do not share personal details or OTPs.
                        </p>
                    </div>

                    <div className='flex-1 space-y-2 overflow-y-auto p-3 text-sm'>
                        {messages.map((message, index) => (
                            <p
                                key={index}
                                className={`w-fit max-w-[85%] whitespace-pre-wrap wrap-break-word rounded-lg px-3 py-2 ${message.role === 'user' ? 'ml-auto bg-blue-600 text-white' : 'bg-gray-100 text-gray-800'
                                    }`}
                            >
                                {message.content}
                            </p>
                        ))}

                        {isSending && <p className='text-xs text-gray-500'>Typing...</p>}

                        {!isSending && (
                            <div className='flex flex-wrap gap-2 pt-1'>
                                {QUICK_QUESTIONS[user.role].map(({ question, answer }) => (
                                    <button
                                        key={question}
                                        type='button'
                                        onClick={() => answerLocally(question, answer)}
                                        className='rounded-full border border-blue-200 px-3 py-1 text-xs text-blue-700 hover:bg-blue-50'
                                    >
                                        {question}
                                    </button>
                                ))}
                            </div>
                        )}
                        <div ref={endRef} />
                    </div>

                    {error && <p role='alert' className='px-3 pb-1 text-xs text-red-700'>{error}</p>}

                    <form onSubmit={handleSubmit} className='flex gap-2 border-t p-2'>
                        <input
                            aria-label='Message'
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            maxLength={MAX_ASSISTANT_MESSAGE_LENGTH}
                            placeholder='Ask your question...'
                            className='min-w-0 flex-1 rounded border border-gray-300 px-3 py-2 text-sm'
                        />
                        <Button type='submit' disabled={isSending || !text.trim()}>
                            Send
                        </Button>
                    </form>
                </div>
            )}

            <button
                type='button'
                onClick={() => setIsOpen((open) => !open)}
                className='rounded-full bg-gray-900 px-4 py-3 text-sm font-medium text-white shadow-lg'
            >
                {isOpen ? 'Close' : 'Help'}
            </button>
        </div>
    )
}