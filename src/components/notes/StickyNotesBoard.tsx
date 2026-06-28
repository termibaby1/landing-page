import {
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useDraggable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { Grip, Plus, RotateCcw, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { StickyNote } from "@/features/notes/store/useNotesStore";
import { cn } from "@/lib/utils";

type StickyNotesBoardProps = {
  notes: StickyNote[];
  onAddNote: () => void;
  onMoveNote: (id: string, deltaX: number, deltaY: number) => void;
  onRemoveNote: (id: string) => void;
  onResetNotes: () => void;
  onUpdateNote: (id: string, value: Partial<Pick<StickyNote, "title" | "content">>) => void;
};

const colorStyles: Record<StickyNote["color"], string> = {
  cyan: "from-cyan-200/90 to-cyan-100/85 text-slate-900",
  violet: "from-violet-200/90 to-fuchsia-100/85 text-slate-900",
  amber: "from-amber-200/90 to-orange-100/85 text-slate-900",
  mint: "from-emerald-200/90 to-lime-100/85 text-slate-900",
};

function DraggableNote({
  note,
  onRemoveNote,
  onUpdateNote,
}: {
  note: StickyNote;
  onRemoveNote: (id: string) => void;
  onUpdateNote: (id: string, value: Partial<Pick<StickyNote, "title" | "content">>) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: note.id,
  });

  return (
    <motion.article
      ref={setNodeRef}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.22 }}
      className={cn(
        "absolute rounded-[24px] border border-white/30 bg-gradient-to-br p-4 shadow-[0_18px_40px_rgba(15,23,42,0.18)] backdrop-blur-sm",
        colorStyles[note.color],
        isDragging ? "z-50 ring-2 ring-white/60" : "z-10",
      )}
      style={{
        width: note.width,
        height: note.height,
        left: note.x,
        top: note.y,
        transform: CSS.Translate.toString(transform),
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <div
          {...listeners}
          {...attributes}
          className="inline-flex cursor-grab items-center gap-2 rounded-full bg-slate-950/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-slate-800"
        >
          <Grip className="h-3 w-3" />
          Drag
        </div>

        <button
          type="button"
          onClick={() => onRemoveNote(note.id)}
          className="rounded-full bg-slate-950/10 p-2 text-slate-700 transition hover:bg-slate-950/20"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <input
        value={note.title}
        onChange={(event) => onUpdateNote(note.id, { title: event.target.value })}
        className="mt-4 w-full border-none bg-transparent text-sm font-semibold outline-none placeholder:text-slate-700/60"
      />
      <textarea
        value={note.content}
        onChange={(event) => onUpdateNote(note.id, { content: event.target.value })}
        className="mt-3 h-[108px] w-full resize-none border-none bg-transparent text-sm leading-6 outline-none placeholder:text-slate-700/60"
      />
    </motion.article>
  );
}

export default function StickyNotesBoard({
  notes,
  onAddNote,
  onMoveNote,
  onRemoveNote,
  onResetNotes,
  onUpdateNote,
}: StickyNotesBoardProps) {
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor));

  const handleDragEnd = (event: DragEndEvent) => {
    if (!event.active.id) {
      return;
    }

    onMoveNote(String(event.active.id), event.delta.x, event.delta.y);
  };

  return (
    <section className="glass-panel rounded-[30px] p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Sticky notes</p>
          <h3 className="font-display text-2xl text-white">Papan ide yang bisa dipindah</h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onResetNotes}
            className="rounded-2xl border border-white/8 bg-white/5 p-3 text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onAddNote}
            className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950 transition hover:translate-y-[-1px]"
          >
            <Plus className="h-4 w-4" />
            Note baru
          </button>
        </div>
      </div>

      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
        Tambahkan note kapan saja, lalu drag gagangnya untuk mengatur hubungan ide dengan cara yang lebih visual.
      </p>

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="note-board mt-5 relative h-[34rem] overflow-hidden rounded-[28px] border border-white/8">
          {notes.map((note) => (
            <DraggableNote
              key={note.id}
              note={note}
              onRemoveNote={onRemoveNote}
              onUpdateNote={onUpdateNote}
            />
          ))}
        </div>
      </DndContext>
    </section>
  );
}
