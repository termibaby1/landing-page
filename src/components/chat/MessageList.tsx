import { AnimatePresence, motion } from 'framer-motion'

import { MessageActions } from '@/components/chat/MessageActions'
import { TypingIndicator } from '@/components/chat/TypingIndicator'
import { useAutoScroll } from '@/hooks/useAutoScroll'
import { useStreamingText } from '@/hooks/useStreamingText'
import type { ChatMessage } from '@/types/workspace'
import { cn } from '@/utils/cn'

interface MessageListProps {
  messages: ChatMessage[]
  streamMessageId: string | null
  onAction: (actionId: string) => void
}

function MessageBubble({
  message,
  streaming,
  onAction,
}: {
  message: ChatMessage
  streaming: boolean
  onAction: (actionId: string) => void
}) {
  const { rendered, isComplete } = useStreamingText(message.content, streaming)
  const isUser = message.role === 'user'

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={cn('max-w-3xl', isUser && 'ml-auto')}
    >
      <div className={cn('mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em]', isUser ? 'justify-end text-[#FFFACD]' : 'text-[#B8B8C8]')}>
        <span>{isUser ? 'You' : 'Avarith AI'}</span>
        <span className="font-mono tracking-[0.14em] text-white/40">{message.timestamp}</span>
      </div>

      <div
        className={cn(
          'rounded-[28px] border px-5 py-4 shadow-[0_18px_50px_rgba(0,0,0,0.18)]',
          isUser
            ? 'border-[#3D8D7A]/20 bg-[#3D8D7A]/10 text-[#EFEFEF]'
            : 'border-white/6 bg-white/[0.03] text-[#EFEFEF]',
        )}
      >
        <p className="text-[15px] leading-8 text-[#EFEFEF]">{rendered}</p>
        {!isUser && message.actions && isComplete && <MessageActions actions={message.actions} onAction={onAction} />}
      </div>
    </motion.article>
  )
}

export function MessageList({ messages, streamMessageId, onAction }: MessageListProps) {
  const scrollRef = useAutoScroll<HTMLDivElement>(`${messages.length}-${streamMessageId}`)
  const isStreaming = messages.some((message) => message.id === streamMessageId)

  return (
    <div ref={scrollRef} className="flex-1 space-y-8 overflow-y-auto pr-2">
      <AnimatePresence initial={false}>
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            streaming={message.id === streamMessageId}
            onAction={onAction}
          />
        ))}
      </AnimatePresence>

      {isStreaming && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-2">
          <TypingIndicator />
        </motion.div>
      )}
    </div>
  )
}
