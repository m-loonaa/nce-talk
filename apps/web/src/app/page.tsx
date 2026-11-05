import { RuntimeProvider } from '@/providers/RuntimeProvider'
import { Thread } from '@/components/assistant-ui/elements/thread.aui'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { ThreadListSidebar } from '@/components/assistant-ui/elements/threadlist-sidebar.aui'
import { Show, UserButton } from '@clerk/nextjs'

export default function Page() {
  return (
    <RuntimeProvider>
      <SidebarProvider>
        <ThreadListSidebar />
        <SidebarInset>
          <Show when="signed-in">
            <div className="flex justify-end items-center p-4 gap-4 h-16">
              <UserButton />
            </div>
          </Show>

          <Thread />
        </SidebarInset>
      </SidebarProvider>
    </RuntimeProvider>
  )
}
