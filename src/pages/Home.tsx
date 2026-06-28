import { Compass, LayoutPanelLeft, NotebookText } from "lucide-react";
import { motion } from "framer-motion";
import ChatSidebar from "@/components/chat/ChatSidebar";
import ChatWorkspace from "@/components/chat/ChatWorkspace";
import StickyNotesBoard from "@/components/notes/StickyNotesBoard";
import RoadmapPanel from "@/components/roadmap/RoadmapPanel";
import { useChatStore } from "@/features/chat/store/useChatStore";
import { useNotesStore } from "@/features/notes/store/useNotesStore";
import { roadmapItems } from "@/features/roadmap/data/roadmapData";

export default function Home() {
  const {
    conversations,
    activeConversationId,
    createConversation,
    selectConversation,
    sendPrompt,
    isThinking,
  } = useChatStore();
  const { notes, addNote, moveNote, removeNote, resetNotes, updateNote } = useNotesStore();
  const activeConversation =
    conversations.find((conversation) => conversation.id === activeConversationId) ?? conversations[0];

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-4 text-white sm:px-6 lg:px-8 lg:py-6">
      <div className="aurora-bg" />

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto max-w-[1640px]"
      >
        <div className="mb-4 grid gap-4 xl:grid-cols-[300px_1fr]">
          <div className="hidden xl:block">
            <ChatSidebar
              conversations={conversations}
              activeConversationId={activeConversation?.id ?? ""}
              onCreateConversation={createConversation}
              onSelectConversation={selectConversation}
            />
          </div>

          <div className="space-y-4">
            <div className="glass-panel flex flex-col gap-4 rounded-[30px] px-5 py-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-slate-400">AI interface system</p>
                <h1 className="font-display text-4xl text-white lg:text-5xl">Chat, think, map, and move.</h1>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3">
                  <div className="mb-2 inline-flex rounded-xl bg-cyan-300/12 p-2 text-cyan-200">
                    <LayoutPanelLeft className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-semibold text-white">Chat layout</p>
                  <p className="mt-1 text-xs text-slate-400">Familiar seperti AI workspace modern.</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3">
                  <div className="mb-2 inline-flex rounded-xl bg-violet-300/12 p-2 text-violet-200">
                    <NotebookText className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-semibold text-white">Sticky notes</p>
                  <p className="mt-1 text-xs text-slate-400">Tambah, geser, edit, dan rapikan ide.</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3">
                  <div className="mb-2 inline-flex rounded-xl bg-amber-300/12 p-2 text-amber-200">
                    <Compass className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-semibold text-white">Roadmap</p>
                  <p className="mt-1 text-xs text-slate-400">Klik tiap fase untuk belajar lebih dalam.</p>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-[28px] p-4 xl:hidden">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Percakapan</p>
                  <p className="text-sm text-slate-200">Akses cepat riwayat chat di layar kecil.</p>
                </div>
                <button
                  type="button"
                  onClick={createConversation}
                  className="rounded-2xl bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950"
                >
                  Baru
                </button>
              </div>

              <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
                {conversations.map((conversation) => (
                  <button
                    key={conversation.id}
                    type="button"
                    onClick={() => selectConversation(conversation.id)}
                    className={`min-w-[180px] rounded-2xl border px-3 py-3 text-left ${
                      conversation.id === activeConversation?.id
                        ? "border-cyan-300/50 bg-white/10"
                        : "border-white/10 bg-white/5"
                    }`}
                  >
                    <p className="truncate text-sm font-semibold text-white">{conversation.title}</p>
                    <p className="mt-1 truncate text-xs text-slate-400">
                      {conversation.messages.at(-1)?.content ?? "Belum ada pesan"}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 2xl:grid-cols-[1.28fr_0.72fr]">
              <ChatWorkspace conversation={activeConversation} isThinking={isThinking} onSubmitPrompt={sendPrompt} />

              <div className="space-y-4">
                <StickyNotesBoard
                  notes={notes}
                  onAddNote={addNote}
                  onMoveNote={moveNote}
                  onRemoveNote={removeNote}
                  onResetNotes={resetNotes}
                  onUpdateNote={updateNote}
                />
                <RoadmapPanel items={roadmapItems} />
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
