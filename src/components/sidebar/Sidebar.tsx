import {
  ChartNoAxesCombined,
  ChevronLeft,
  LayoutGrid,
  Library,
  Route,
  Settings2,
  Sparkles,
  UserRound,
} from 'lucide-react'
import { motion } from 'framer-motion'

import { BrandMark } from '@/components/sidebar/BrandMark'
import { Panel } from '@/components/ui/Panel'
import { workspaceData } from '@/utils/mockData'
import { cn } from '@/utils/cn'

const iconMap = {
  Sparkles,
  LayoutGrid,
  Route,
  Library,
  ChartNoAxesCombined,
  Settings2,
} as const

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  activeSessionId: string
  onSelectSession: (sessionId: string) => void
}

export function Sidebar({ collapsed, onToggle, activeSessionId, onSelectSession }: SidebarProps) {
  return (
    <motion.aside
      animate={{ width: collapsed ? 92 : 280 }}
      transition={{ type: 'spring', stiffness: 220, damping: 28 }}
      className="hidden shrink-0 xl:block"
    >
      <Panel className="flex h-[calc(100vh-48px)] flex-col p-4">
        <div className="flex items-center justify-between">
          <BrandMark collapsed={collapsed} />
          <button
            type="button"
            onClick={onToggle}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/8 bg-white/[0.03] text-[#B8B8C8] transition hover:border-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D8D7A]"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <motion.div animate={{ rotate: collapsed ? 180 : 0 }}>
              <ChevronLeft className="h-4 w-4" />
            </motion.div>
          </button>
        </div>

        <nav className="mt-8 space-y-2">
          {workspaceData.navItems.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap]
            return (
              <button
                key={item.id}
                type="button"
                className={cn(
                  'flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm text-[#B8B8C8] transition hover:bg-white/[0.04] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D8D7A]',
                  item.id === 'new' && 'bg-[#3D8D7A]/12 text-[#EFEFEF]',
                  collapsed && 'justify-center px-0',
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </button>
            )
          })}
        </nav>

        <div className="mt-8 flex-1 overflow-hidden rounded-[24px] border border-white/6 bg-black/20 p-3">
          {!collapsed && (
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#B8B8C8]">Recent Sessions</p>
              <span className="rounded-full border border-white/8 px-2 py-1 font-mono text-[10px] text-[#FFFACD]">
                4
              </span>
            </div>
          )}

          <div className="space-y-2 overflow-y-auto pr-1">
            {workspaceData.sessions.map((session) => (
              <button
                key={session.id}
                type="button"
                onClick={() => onSelectSession(session.id)}
                className={cn(
                  'w-full rounded-2xl border border-transparent px-3 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D8D7A]',
                  activeSessionId === session.id
                    ? 'border-[#3D8D7A]/50 bg-[#3D8D7A]/10'
                    : 'bg-white/[0.03] hover:border-white/8 hover:bg-white/[0.05]',
                  collapsed && 'px-0 py-4 text-center',
                )}
              >
                {collapsed ? (
                  <span className="font-mono text-[11px] text-[#FFFACD]">
                    {session.title
                      .split(' ')
                      .slice(0, 2)
                      .map((part) => part[0])
                      .join('')}
                  </span>
                ) : (
                  <>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-[#EFEFEF]">{session.title}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B8B8C8]">
                        {session.updatedAt}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-[#B8B8C8]">{session.summary}</p>
                  </>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-[24px] border border-white/6 bg-white/[0.03] p-3">
          <div className={cn('flex items-center gap-3', collapsed && 'justify-center')}>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFFACD]/10 text-[#FFFACD]">
              <UserRound className="h-4 w-4" />
            </div>
            {!collapsed && (
              <div>
                <p className="text-sm font-medium text-[#EFEFEF]">Maya Patel</p>
                <p className="font-mono text-[11px] text-[#B8B8C8]">Deep work mode</p>
              </div>
            )}
          </div>
        </div>
      </Panel>
    </motion.aside>
  )
}
