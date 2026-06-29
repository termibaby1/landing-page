import { CheckCircle2, Clock3, Lock, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

import { Panel } from '@/components/ui/Panel'
import type { LessonNode } from '@/types/workspace'
import { cn } from '@/utils/cn'

interface RoadmapPanelProps {
  lessons: LessonNode[]
  activeLessonId: string
  onSelectLesson: (lessonId: string) => void
}

export function RoadmapPanel({ lessons, activeLessonId, onSelectLesson }: RoadmapPanelProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#B8B8C8]">Personalized roadmap</p>
          <h2 className="mt-2 text-lg font-semibold text-[#EFEFEF]">Neural networks, sequenced for you</h2>
        </div>
        <div className="rounded-full border border-[#FFFACD]/15 bg-[#FFFACD]/8 px-3 py-1 text-[11px] font-medium text-[#FFFACD]">
          Adaptive path
        </div>
      </div>

      <div className="space-y-3">
        {lessons.map((lesson, index) => {
          const isActive = lesson.id === activeLessonId
          const isLocked = lesson.state === 'locked'
          const isCompleted = lesson.state === 'completed'

          return (
            <div key={lesson.id} className="relative pl-10">
              {index < lessons.length - 1 && (
                <div className="absolute bottom-[-18px] left-[18px] top-[56px] w-px bg-white/8" aria-hidden="true" />
              )}

              <motion.button
                whileHover={isLocked ? undefined : { y: -2 }}
                whileTap={isLocked ? undefined : { scale: 0.995 }}
                type="button"
                onClick={() => onSelectLesson(lesson.id)}
                disabled={isLocked}
                className={cn(
                  'group relative w-full rounded-[24px] border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D8D7A]',
                  isActive && 'border-[#3D8D7A]/45 bg-[#3D8D7A]/10',
                  isCompleted && 'border-[#3D8D7A]/30 bg-[#3D8D7A]/8',
                  !isActive && !isCompleted && !isLocked && 'border-white/6 bg-white/[0.03] hover:bg-white/[0.05]',
                  isLocked && 'cursor-not-allowed border-white/6 bg-white/[0.02] opacity-55',
                )}
              >
                <span
                  className={cn(
                    'absolute left-[-40px] top-5 flex h-9 w-9 items-center justify-center rounded-full border',
                    isCompleted && 'border-[#3D8D7A]/40 bg-[#3D8D7A]/14 text-[#8DE2C8]',
                    isActive && 'border-[#FFFACD]/30 bg-[#FFFACD]/10 text-[#FFFACD]',
                    !isCompleted && !isActive && !isLocked && 'border-white/8 bg-white/[0.03] text-[#B8B8C8]',
                    isLocked && 'border-white/8 bg-white/[0.02] text-[#666679]',
                  )}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : isLocked ? (
                    <Lock className="h-4 w-4" />
                  ) : isActive ? (
                    <Sparkles className="h-4 w-4" />
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-current" />
                  )}
                </span>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-medium text-[#EFEFEF]">{lesson.title}</h3>
                      <span className="rounded-full border border-white/8 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#B8B8C8]">
                        {lesson.difficulty}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[#B8B8C8]">{lesson.description}</p>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full border border-white/8 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#B8B8C8]">
                    <Clock3 className="h-3.5 w-3.5" />
                    {lesson.durationMinutes} min
                  </div>
                </div>

                <div className="mt-4">
                  <div className="mb-2 flex items-center justify-between text-[11px] text-[#B8B8C8]">
                    <span>Progress</span>
                    <span className="font-mono">{lesson.progress}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/[0.05]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${lesson.progress}%` }}
                      transition={{ type: 'spring', stiffness: 160, damping: 22 }}
                      className={cn(
                        'h-full rounded-full',
                        isCompleted ? 'bg-[#3D8D7A]' : isActive ? 'bg-[#FFFACD]' : 'bg-white/30',
                      )}
                    />
                  </div>
                </div>
              </motion.button>
            </div>
          )
        })}
      </div>

      <Panel className="border-dashed p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-[#B8B8C8]">Flow</p>
        <p className="mt-2 text-sm leading-7 text-[#EFEFEF]">
          Lesson <span className="text-[#B8B8C8]">→</span> Chat <span className="text-[#B8B8C8]">→</span> Quiz{' '}
          <span className="text-[#B8B8C8]">→</span> Blurting <span className="text-[#B8B8C8]">→</span> Next lesson unlocked
        </p>
      </Panel>
    </div>
  )
}
