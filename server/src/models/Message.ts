import { Schema, model } from 'mongoose'
import { IMessage } from '@/types/index.js'
import { MAX_MESSAGE_LENGTH } from '@/constants/chat.js'

const messageSchema = new Schema<IMessage>(
    {
        order: { type: Schema.Types.ObjectId, ref: 'Order', required: true },
        sender: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        text: {
            type: String,
            required: [true, 'Message cannot be empty'],
            trim: true,
            minlength: [1, 'Message cannot be empty'],
            maxlength: [MAX_MESSAGE_LENGTH, `Message cannot exceed ${MAX_MESSAGE_LENGTH} characters`],
        },
    },
    { timestamps: true }
)

messageSchema.index({ order: 1, createdAt: 1 })

export const Message = model<IMessage>('Message', messageSchema)