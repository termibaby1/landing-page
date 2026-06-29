import { motion } from 'framer-motion'

import type { MessageAction } from '@/types/workspace'

interface MessageActionsProps {
  actions: MessageAction[]
  onAction: (actionId: string) => void
}

export function MessageActions({ actions, onAction }: MessageActionsProps) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {actions.map((action) => (
        <motion.button
          key={action.id}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={() => onAction(action.id)}
          className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium text-[#B8B8C8] transition hover:border-[#3D8D7A]/40 hover:text-[#EFEFEF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D8D7A]"
        >
          {action.label}
        </motion.button>
      ))}
    </div>
  )
}
