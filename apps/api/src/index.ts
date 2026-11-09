import { PORT } from '#lib/config.ts'
import app from './app.ts'
import { connectToDatabase, closeDatabase } from '#lib/db.ts'

const server = app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`)
})
void connectToDatabase()

const shutdown = () => {
  server.close(() => void closeDatabase().then(() => process.exit(0)))
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
