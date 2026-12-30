import { env } from '@/config/env.js'
import {
    ASSISTANT_TIMEOUT_MS,
    MAX_ASSISTANT_HISTORY,
    MAX_ASSISTANT_MESSAGE_LENGTH,
} from '@/constants/assistant.js'
import { ASSISTANT_PROMPT, SERVFLOW_KNOWLEDGE } from '@/config/assistantPrompt.local.js'
import type { UserRole } from '@/types/index.js'
import { ApiError } from '@/utils/ApiError.js'

interface ChatTurn {
    role: 'user' | 'assistant'
    content: string
}

const parseHistory = (input: unknown): ChatTurn[] => {
    if (!Array.isArray(input) || input.length === 0) throw ApiError.badRequest('Write a message')

    const turns = input.slice(-MAX_ASSISTANT_HISTORY).map((item): ChatTurn => {
        const role = item?.role === 'assistant' ? 'assistant' : 'user'
        const content = typeof item?.content === 'string' ? item.content.trim() : ''

        if (!content) throw ApiError.badRequest('Write a message')
        if (role === 'user' && content.length > MAX_ASSISTANT_MESSAGE_LENGTH) {
            throw ApiError.badRequest(`Keep messages under ${MAX_ASSISTANT_MESSAGE_LENGTH} characters`)
        }

        return { role, content: content.slice(0, MAX_ASSISTANT_MESSAGE_LENGTH * 2) }
    })

    if (turns.at(-1)?.role !== 'user') throw ApiError.badRequest('Write a message')

    while (turns[0]?.role === 'assistant') turns.shift()

    return turns
}

export const askAssistant = async (role: UserRole, input: unknown): Promise<string> => {
    const history = parseHistory(input)

    if (!env.AI.url || !env.AI.key || !env.AI.model) {
        throw new ApiError(503, 'The assistant is not available right now')
    }

    const system = `${ASSISTANT_PROMPT}\n\nThe user is a ${role}.\n\nKnowledge:\n${SERVFLOW_KNOWLEDGE}`

    try {
        const res = await fetch(env.AI.url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.AI.key}` },
            body: JSON.stringify({
                model: env.AI.model,
                messages: [{ role: 'system', content: system }, ...history],
                temperature: 0.3,
                max_tokens: 600,
            }),
            signal: AbortSignal.timeout(ASSISTANT_TIMEOUT_MS),
        })

        if (!res.ok) throw new Error(`AI API ${res.status}: ${await res.text()}`)

        const data = (await res.json()) as { choices?: { message?: { content?: string } }[] }
        const reply = data.choices?.[0]?.message?.content?.trim()
        if (!reply) throw new Error('AI API returned an empty reply')

        return reply
    } catch (error) {
        console.error('Assistant failed:', error)
        throw new ApiError(502, 'The assistant is busy. Please try again in a while')
    }
}