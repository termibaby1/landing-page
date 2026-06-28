import { MessageSquarePlus, PanelLeftOpen, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Conversation } from "@/features/chat/store/useChatStore";
import { cn } from "@/lib/utils";

type ChatSidebarProps = {
  conversations: Conversation[];
  activeConversationId: string;
  onCreateConversation: () => void;
  onSelectConversation: (id: string) => void;
};

export default function ChatSidebar({
  conversations,
  activeConversationId,
  onCreateConversation,
  onSelectConversation,
}: ChatSidebarProps) {
  return (
    <aside className="glass-panel flex h-full flex-col gap-4 rounded-[28px] p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-slate-400">Aether AI</p>
          <h1 className="font-display text-2xl text-white">Workspace</h1>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-2 text-slate-200">
          <PanelLeftOpen className="h-4 w-4" />
        </div>
      </div>

      <button
        type="button"
        onClick={onCreateConversation}
        className="group flex items-center justify-between rounded-2xl border border-cyan-400/30 bg-cyan-300/10 px-4 py-3 text-left transition hover:border-cyan-300/60 hover:bg-cyan-300/15"
      >
        <div>
          <p className="text-sm font-semibold text-white">Percakapan baru</p>
          <p className="text-xs text-slate-300">Mulai ide, riset, atau eksperimen baru</p>
        </div>
        <MessageSquarePlus className="h-4 w-4 text-cyan-200 transition group-hover:rotate-6" />
      </button>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
        <p className="mb-3 text-xs uppercase tracking-[0.24em] text-slate-400">Riwayat chat</p>
        <div className="flex max-h-[32rem] flex-col gap-2 overflow-y-auto pr-1">
          {conversations.map((conversation, index) => (
            <motion.button
              key={conversation.id}
              type="button"
              onClick={() => onSelectConversation(conversation.id)}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.04 * index, duration: 0.28 }}
              className={cn(
                "rounded-2xl border px-3 py-3 text-left transition",
                conversation.id === activeConversationId
                  ? "border-cyan-300/60 bg-white/12 shadow-[0_0_0_1px_rgba(103,232,249,0.16)]"
                  : "border-white/10 bg-transparent hover:border-white/15 hover:bg-white/10",
              )}
            >
              <p className="truncate text-sm font-semibold text-white">{conversation.title}</p>
              <p className="mt-1 max-h-10 overflow-hidden text-xs leading-5 text-slate-400">
                {conversation.messages.at(-1)?.content ?? "Belum ada pesan"}
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="mt-auto rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-4">
        <div className="mb-2 flex items-center gap-2 text-cyan-200">
          <Sparkles className="h-4 w-4" />
          <p className="text-sm font-semibold text-white">AI workspace yang fokus</p>
        </div>
        <p className="text-xs leading-6 text-slate-300">
          Simpan insight di sticky note, lalu eksplor roadmap belajar tanpa meninggalkan layar chat.
        </p>
      </div>
    </aside>
  );
}
