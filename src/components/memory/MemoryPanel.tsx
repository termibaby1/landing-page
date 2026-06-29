import { BrainCircuit, Compass, Gauge, HeartHandshake, Sparkles } from 'lucide-react'

import type { MemoryData } from '@/types/workspace'

interface MemoryPanelProps {
  memory: MemoryData
}

export function MemoryPanel({ memory }: MemoryPanelProps) {
  const sections = [
    { icon: BrainCircuit, label: 'Learning Style', value: memory.learningStyle },
    { icon: Compass, label: 'Current Topic', value: memory.currentTopic },
    { icon: Gauge, label: 'Progress', value: `${memory.progressPercent}% complete` },
  ]

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-[#B8B8C8]">Learning memory</p>
        <h2 className="mt-2 text-lg font-semibold text-[#EFEFEF]">What the system remembers about this learner</h2>
      </div>

      <div className="grid gap-3">
        {sections.map(({ icon: Icon, label, value }) => (
          <article key={label} className="rounded-[24px] border border-white/6 bg-white/[0.03] p-4">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#B8B8C8]">
              <Icon className="h-3.5 w-3.5" />
              {label}
            </div>
            <p className="mt-3 text-sm leading-7 text-[#EFEFEF]">{value}</p>
          </article>
        ))}
      </div>

      <article className="rounded-[24px] border border-[#3D8D7A]/22 bg-[#3D8D7A]/10 p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#B8B8C8]">Strengths</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {memory.strengths.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#3D8D7A]/25 bg-black/10 px-3 py-1 text-xs text-[#EFEFEF]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <Sparkles className="h-5 w-5 text-[#FFFACD]" />
        </div>
      </article>

      <article className="rounded-[24px] border border-white/6 bg-white/[0.03] p-4">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#B8B8C8]">
          <HeartHandshake className="h-3.5 w-3.5" />
          Weak Areas
        </div>
        <ul className="mt-3 space-y-2 text-sm text-[#EFEFEF]">
          {memory.weakAreas.map((item) => (
            <li key={item} className="rounded-2xl border border-white/6 bg-black/10 px-3 py-3">
              {item}
            </li>
          ))}
        </ul>
      </article>

      <article className="rounded-[24px] border border-white/6 bg-white/[0.03] p-4">
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#B8B8C8]">Remembered Preferences</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {memory.rememberedPreferences.map((item) => (
            <span key={item} className="rounded-full border border-white/8 px-3 py-1 text-xs text-[#B8B8C8]">
              {item}
            </span>
          ))}
        </div>
      </article>

      <article className="rounded-[24px] border border-white/6 bg-white/[0.03] p-4">
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#B8B8C8]">Recent Activity</p>
        <ul className="mt-4 space-y-3">
          {memory.recentActivity.map((item) => (
            <li key={item} className="flex items-center gap-3 text-sm text-[#EFEFEF]">
              <span className="h-2 w-2 rounded-full bg-[#3D8D7A]" />
              {item}
            </li>
          ))}
        </ul>
      </article>
    </div>
  )
}
