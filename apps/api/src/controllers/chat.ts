import type { Request, Response } from 'express'
import { run } from '@openai/agents'
import { createAiSdkUiMessageStream } from '@openai/agents-extensions/ai-sdk-ui'
import { pipeUIMessageStreamToResponse, type UIMessage } from 'ai'
import { toAgentInput } from '#lib/message-converters.ts'
import { tutorAgent } from '#agents/index.ts'

const chat = async (
  req: Request<unknown, unknown, { messages?: UIMessage[] | UIMessage }>,
  res: Response,
) => {
  const messages = Array.isArray(req.body.messages) ? req.body.messages : []
  const lastUserMessage = [...messages]
    .reverse()
    .find((message) => message.role === 'user')
  const input = lastUserMessage ? toAgentInput([lastUserMessage]) : []

  const result = await run(tutorAgent, input, {
    stream: true,
  })
  await pipeUIMessageStreamToResponse({
    response: res,
    stream: createAiSdkUiMessageStream(result),
    // `no-transform` stops the Next.js rewrite proxy from gzipping this SSE
    // response; gzip buffers the stream until it ends, so the client would
    // only see the answer after it is fully generated.
    headers: { 'cache-control': 'no-cache, no-transform' },
  })
}

export { chat }
