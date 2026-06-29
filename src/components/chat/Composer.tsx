import { useEffect, useRef, useState } from 'react'
import { Mic, Paperclip, SendHorizonal } from 'lucide-react'
import { motion } from 'framer-motion'

interface ComposerProps {
  onSend: (value: string) => void
}

export function Composer({ onSend }: ComposerProps) {
  const [value, setValue] = useState('')
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null)

  useEffect(() => {
    const element = textAreaRef.current
    if (!element) {
      return
    }

    element.style.height = '0px'
    element.style.height = `${Math.min(element.scrollHeight, 176)}px`
  }, [value])

  const submit = () => {
    if (!value.trim()) {
      return
    }

    onSend(value)
    setValue('')
  }

  return (
    <div className="rounded-[28px] border border-white/6 bg-[#09090F] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.32)]">
      <div className="flex items-end gap-3">
        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.03] text-[#B8B8C8] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D8D7A]"
          aria-label="Upload reference"
        >
          <Paperclip className="h-4 w-4" />
        </button>

        <div className="flex-1 rounded-[24px] border border-white/6 bg-white/[0.03] px-4 py-3">
          <textarea
            ref={textAreaRef}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault()
                submit()
              }
            }}
            rows={1}
            placeholder="Ask for a clearer explanation, a visual metaphor, or the next quiz."
            className="max-h-44 min-h-[28px] w-full resize-none bg-transparent text-[15px] leading-7 text-[#EFEFEF] outline-none placeholder:text-[#77778A]"
          />
          <div className="mt-2 flex items-center justify-between text-[11px] text-[#77778A]">
            <span className="font-mono">Enter = send</span>
            <span className="font-mono">Shift + Enter = newline</span>
          </div>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.03] text-[#B8B8C8] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D8D7A]"
          aria-label="Use voice"
        >
          <Mic className="h-4 w-4" />
        </button>

        <motion.button
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={submit}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#3D8D7A] text-[#06060A] shadow-[0_10px_30px_rgba(61,141,122,0.28)] transition hover:bg-[#4ca690] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFACD]"
          aria-label="Send message"
        >
          <SendHorizonal className="h-4 w-4" />
        </motion.button>
      </div>
    </div>
  )
}
