import type { PropsWithChildren } from 'react'

import { cn } from '@/utils/cn'

interface PanelProps extends PropsWithChildren {
  className?: string
}

export function Panel({ children, className }: PanelProps) {
  return (
    <section
      className={cn(
        'rounded-[28px] border border-white/6 bg-[rgba(12,12,20,0.94)] shadow-[0_20px_60px_rgba(0,0,0,0.28)] backdrop-blur-sm',
        className,
      )}
    >
      {children}
    </section>
  )
}
