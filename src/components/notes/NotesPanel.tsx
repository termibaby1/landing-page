import { Edit3, Minimize2, Pin, Plus, Trash2 } from 'lucide-react'
import { motion } from 'framer-motion'

import type { StickyNote } from '@/types/workspace'
import { cn } from '@/utils/cn'

const toneMap = {
  sage: 'bg-[#3D8D7A]/12 border-[#3D8D7A]/25',
  butter: 'bg-[#FFFACD]/10 border-[#FFFACD]/18',
  mist: 'bg-white/[0.05] border-white/8',
} as const

interface NotesPanelProps {
  notes: StickyNote[]
  onAdd: () => void
  onDelete: (noteId: string) => void
  onTogglePin: (noteId: string) => void
  onToggleCollapse: (noteId: string) => void
  onUpdate: (noteId: string, value: string) => void
}

export function NotesPanel({
  notes,
  onAdd,
  onDelete,
  onTogglePin,
  onToggleCollapse,
  onUpdate,
}: NotesPanelProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#B8B8C8]">Sticky notes</p>
          <h2 className="mt-2 text-lg font-semibold text-[#EFEFEF]">Capture what should remain visible</h2>
        </div>

        <motion.button
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={onAdd}
          className="inline-flex items-center gap-2 rounded-full border border-[#3D8D7A]/30 bg-[#3D8D7A]/12 px-4 py-2 text-xs font-medium text-[#EFEFEF] transition hover:border-[#3D8D7A]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D8D7A]"
        >
          <Plus className="h-4 w-4" />
          New Note
        </motion.button>
      </div>

      <div className="grid gap-3">
        {notes.map((note, index) => (
          <motion.article
            key={note.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            className={cn(
              'sticky rounded-[24px] border p-4 shadow-[0_16px_40px_rgba(0,0,0,0.2)]',
              toneMap[note.color],
              note.pinned && 'ring-1 ring-[#FFFACD]/16',
            )}
            style={{ top: `${16 + index * 18}px` }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-medium text-[#EFEFEF]">{note.title}</h3>
                  {note.pinned && <Pin className="h-3.5 w-3.5 text-[#FFFACD]" />}
                </div>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#B8B8C8]">Floating note</p>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onTogglePin(note.id)}
                  className="rounded-full p-2 text-[#B8B8C8] transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D8D7A]"
                  aria-label="Pin note"
                >
                  <Pin className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleCollapse(note.id)}
                  className="rounded-full p-2 text-[#B8B8C8] transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D8D7A]"
                  aria-label="Collapse note"
                >
                  <Minimize2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(note.id)}
                  className="rounded-full p-2 text-[#B8B8C8] transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D8D7A]"
                  aria-label="Delete note"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {!note.collapsed && (
              <label className="mt-4 block">
                <span className="sr-only">Edit note</span>
                <div className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#B8B8C8]">
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit
                </div>
                <textarea
                  value={note.body}
                  onChange={(event) => onUpdate(note.id, event.target.value)}
                  className="min-h-28 w-full resize-none rounded-[20px] border border-white/6 bg-black/10 px-3 py-3 text-sm leading-6 text-[#EFEFEF] outline-none focus-visible:ring-2 focus-visible:ring-[#3D8D7A]"
                />
              </label>
            )}
          </motion.article>
        ))}
      </div>
    </div>
  )
}
