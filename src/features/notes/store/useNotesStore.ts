import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { createId } from "@/utils/id";

export type NoteColor = "cyan" | "violet" | "amber" | "mint";

export type StickyNote = {
  id: string;
  title: string;
  content: string;
  color: NoteColor;
  x: number;
  y: number;
  width: number;
  height: number;
};

type NotesStore = {
  notes: StickyNote[];
  addNote: () => void;
  updateNote: (id: string, value: Partial<Pick<StickyNote, "title" | "content">>) => void;
  moveNote: (id: string, deltaX: number, deltaY: number) => void;
  removeNote: (id: string) => void;
  resetNotes: () => void;
};

const noteColors: NoteColor[] = ["cyan", "violet", "amber", "mint"];

const createSeedNotes = (): StickyNote[] => [
  {
    id: createId(),
    title: "Insight penting",
    content: "Simpan ide produk, pertanyaan AI, atau follow-up meeting di sini.",
    color: "cyan",
    x: 24,
    y: 24,
    width: 240,
    height: 200,
  },
  {
    id: createId(),
    title: "Eksperimen",
    content: "Coba tulis prompt baru, catat hasil, lalu bandingkan dengan iterasi sebelumnya.",
    color: "violet",
    x: 288,
    y: 104,
    width: 240,
    height: 200,
  },
];

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export const useNotesStore = create<NotesStore>()(
  persist(
    (set, get) => ({
      notes: createSeedNotes(),
      addNote: () => {
        const currentCount = get().notes.length;

        set((state) => ({
          notes: [
            ...state.notes,
            {
              id: createId(),
              title: `Catatan ${currentCount + 1}`,
              content: "Tuliskan insight baru di sini.",
              color: noteColors[currentCount % noteColors.length],
              x: 40 + (currentCount % 3) * 54,
              y: 40 + (currentCount % 4) * 48,
              width: 240,
              height: 200,
            },
          ],
        }));
      },
      updateNote: (id, value) =>
        set((state) => ({
          notes: state.notes.map((note) => (note.id === id ? { ...note, ...value } : note)),
        })),
      moveNote: (id, deltaX, deltaY) =>
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id
              ? {
                  ...note,
                  x: clamp(note.x + deltaX, 0, 720),
                  y: clamp(note.y + deltaY, 0, 420),
                }
              : note,
          ),
        })),
      removeNote: (id) =>
        set((state) => ({
          notes: state.notes.filter((note) => note.id !== id),
        })),
      resetNotes: () => set({ notes: createSeedNotes() }),
    }),
    {
      name: "ai-note-board",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
