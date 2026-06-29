import { motion } from 'framer-motion'

import logoUrl from '@/assets/avarith-logo.svg'
import { cn } from '@/utils/cn'

interface BrandMarkProps {
  collapsed: boolean
}

export function BrandMark({ collapsed }: BrandMarkProps) {
  return (
    <div className="flex items-center gap-3">
      <motion.div
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 3.2, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/8 bg-black/30"
      >
        <img src={logoUrl} alt="Avarith Learn" className="h-8 w-8" />
      </motion.div>

      <motion.div
        animate={{ opacity: collapsed ? 0 : 1, x: collapsed ? -6 : 0 }}
        className={cn('overflow-hidden', collapsed && 'pointer-events-none w-0')}
      >
        <p className="text-[11px] uppercase tracking-[0.32em] text-[#B8B8C8]">Avarith</p>
        <p className="text-sm font-medium text-[#EFEFEF]">Learn Workspace</p>
      </motion.div>
    </div>
  )
}
