import { motion } from 'framer-motion'

export function TypingIndicator() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-3 py-2 text-xs text-[#B8B8C8]">
      <span>AI is composing</span>
      <div className="flex items-center gap-1">
        {[0, 1, 2].map((index) => (
          <motion.span
            // eslint-disable-next-line react/no-array-index-key
            key={index}
            animate={{ opacity: [0.2, 1, 0.2], y: [0, -2, 0] }}
            transition={{ duration: 0.9, repeat: Number.POSITIVE_INFINITY, delay: index * 0.12 }}
            className="h-1.5 w-1.5 rounded-full bg-[#3D8D7A]"
          />
        ))}
      </div>
    </div>
  )
}
