import api from '@/services/api'
import type { ApiResponse } from '@/types/auth.types'

export interface ChatTurn {
    role: 'user' | 'assistant'
    content: string
}

export const askAssistant = async (messages: ChatTurn[]): Promise<string> => {
    const res = await api.post<ApiResponse<{ reply: string }>>('/assistant/chat', { messages })
    return res.data.data.reply
}