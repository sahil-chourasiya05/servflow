import http from 'http'
import app from './app.js'
import connectDB from './config/db.js'
import { env } from './config/env.js'
import { initSocket } from './config/socket.js'
import { startJobs } from './jobs/providerPresence.js'
import { startExpireRequestsJob } from './jobs/expireRequests.js'
import { startConfirmationReminderJob } from './jobs/confirmationReminders.js'

const { PORT } = env

const startServer = async (): Promise<void> => {
    try {
        await connectDB()

        const httpServer = http.createServer(app)
        initSocket(httpServer)
        startJobs()
        startExpireRequestsJob()
        startConfirmationReminderJob()

        httpServer.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`)
        })
    } catch (error) {
        console.error('Failed to start server:', error)
        process.exit(1)
    }
}

startServer()