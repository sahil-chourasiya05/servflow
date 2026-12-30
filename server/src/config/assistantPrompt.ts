import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

const DEFAULT_PROMPT = `You are the ServFlow help assistant. Answer only questions about ServFlow, in the user's language. You cannot take any action. Use plain text.`

const file = process.env.ASSISTANT_PROMPT_FILE ?? path.resolve(process.cwd(), 'assistant-prompt.local.txt')

export const SYSTEM_PROMPT = existsSync(file) ? readFileSync(file, 'utf8') : DEFAULT_PROMPT