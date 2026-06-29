import { motion } from 'framer-motion'
import { Check, Circle, X } from 'lucide-react'
import { useState } from 'react'

import type { QuizConfig } from '@/types/workspace'
import { cn } from '@/utils/cn'

interface QuizCardProps {
  quiz: QuizConfig
  onPass: (passed: boolean) => void
}

export function QuizCard({ quiz, onPass }: QuizCardProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const isCorrect = submitted && selectedIndex === quiz.question.correctIndex

  return (
    <article className="rounded-[28px] border border-white/6 bg-[#09090F] p-5 shadow-[0_22px_50px_rgba(0,0,0,0.28)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#B8B8C8]">Quiz</p>
          <h3 className="mt-2 text-xl font-semibold text-[#EFEFEF]">{quiz.title}</h3>
        </div>
        <div className="rounded-full border border-[#FFFACD]/16 bg-[#FFFACD]/8 px-3 py-1 font-mono text-[11px] text-[#FFFACD]">
          Pass score {quiz.passScore}/{quiz.passScore}
        </div>
      </div>

      <p className="mt-5 text-base leading-8 text-[#EFEFEF]">{quiz.question.prompt}</p>

      <div className="mt-5 space-y-3">
        {quiz.question.options.map((option, index) => {
          const selected = selectedIndex === index
          const showCorrect = submitted && index === quiz.question.correctIndex
          const showWrong = submitted && selected && !showCorrect

          return (
            <motion.button
              key={option}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.995 }}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={cn(
                'flex w-full items-start gap-3 rounded-[22px] border px-4 py-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D8D7A]',
                selected ? 'border-[#3D8D7A]/35 bg-[#3D8D7A]/10' : 'border-white/6 bg-white/[0.03]',
                showCorrect && 'border-[#3D8D7A]/45',
                showWrong && 'border-rose-400/45 bg-rose-400/10',
              )}
            >
              <span className="mt-0.5">
                {showCorrect ? (
                  <Check className="h-4 w-4 text-[#8DE2C8]" />
                ) : showWrong ? (
                  <X className="h-4 w-4 text-rose-300" />
                ) : (
                  <Circle className="h-4 w-4 text-[#B8B8C8]" />
                )}
              </span>
              <span className="text-sm leading-7 text-[#EFEFEF]">{option}</span>
            </motion.button>
          )
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm leading-7 text-[#B8B8C8]">
          {submitted ? quiz.question.explanation : 'Choose one answer, then submit to reveal feedback.'}
        </p>

        <motion.button
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          disabled={selectedIndex === null}
          onClick={() => {
            const passed = selectedIndex === quiz.question.correctIndex
            setSubmitted(true)
            onPass(passed)
          }}
          className="rounded-full bg-[#3D8D7A] px-4 py-2 text-sm font-medium text-[#06060A] transition disabled:cursor-not-allowed disabled:opacity-40"
        >
          Submit answer
        </motion.button>
      </div>

      {submitted && (
        <div
          className={cn(
            'mt-5 rounded-[22px] border px-4 py-4 text-sm',
            isCorrect ? 'border-[#3D8D7A]/30 bg-[#3D8D7A]/10 text-[#EFEFEF]' : 'border-rose-400/30 bg-rose-400/10 text-[#F4D4D8]',
          )}
        >
          {isCorrect
            ? 'Passing result recorded. Finish blurting to unlock the next lesson.'
            : 'This answer does not pass yet. Use the explanation above and try again.'}
        </div>
      )}
    </article>
  )
}
