import { Router } from 'express'
import { chat } from '#controllers/chat.ts'
import {
  getThreads,
  createThread,
  updateThread,
  getThreadMessages,
  createThreadMessage,
  deleteThread,
  generateThreadTitle,
} from '#controllers/threads.ts'

const router = Router()

router.post('/', chat)
router.get('/threads', getThreads)
router.post('/threads', createThread)
router.patch('/threads/:id', updateThread)
router.delete('/threads/:id', deleteThread)
router.get('/threads/:id/messages', getThreadMessages)
router.post('/threads/:id/messages', createThreadMessage)
router.post('/threads/:id/title', generateThreadTitle)

export default router
