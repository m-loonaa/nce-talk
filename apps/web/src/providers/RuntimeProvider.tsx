'use client'

import type { ReactNode } from 'react'
import { useChatRuntime, AssistantChatTransport } from '@assistant-ui/ai-sdk'
import {
  AssistantRuntimeProvider,
  useRemoteThreadListRuntime,
} from '@assistant-ui/react'

import { threadListAdapter } from '@/lib/thread-adapter'

function useThreadRuntime() {
  return useChatRuntime({
    transport: new AssistantChatTransport({
      api: '/api/chat',
    }),
  })
}

export function RuntimeProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  const runtime = useRemoteThreadListRuntime({
    runtimeHook: useThreadRuntime,
    adapter: threadListAdapter,
  })
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      {children}
    </AssistantRuntimeProvider>
  )
}
