import mongoose from 'mongoose'
import { env } from '@/config/env.js'
import '@/models/User.js'
import '@/models/Provider.js'
import '@/models/ServiceRequest.js'
import '@/models/Bid.js'
import '@/models/Order.js'
import '@/models/Payment.js'
import '@/models/Subscription.js'
import '@/models/Review.js'
import '@/models/Message.js'
import '@/models/Otp.js'

const run = async () => {
    await mongoose.connect(env.MONGO_URI, { autoIndex: false })

    for (const name of mongoose.modelNames()) {
        try {
            await mongoose.model(name).createIndexes()
            console.log(`Indexes ready: ${name}`)
        } catch (error) {
            process.exitCode = 1
            console.error(`Index creation failed: ${name}`, error)
        }
    }

    await mongoose.disconnect()
}

run().catch((error) => {
    console.error(error)
    process.exit(1)
})