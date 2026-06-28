import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUp, Bot, CornerDownLeft, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ChatMessage, Conversation } from "@/features/chat/store/useChatStore";

type ChatWorkspaceProps = {
  conversation?: Conversation;
  isThinking: boolean;
  onSubmitPrompt: (prompt: string) => Promise<void>;
};

function MessageBubble({ message }: { message: ChatMessage }) {
  const isAssistant = message.role === "assistant";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32 }}
      className={`flex ${isAssistant ? "justify-start" : "justify-end"}`}
    >
      <div
        className={`max-w-[85%] rounded-[26px] px-5 py-4 shadow-[0_16px_42px_rgba(15,23,42,0.22)] ${
          isAssistant
            ? "border border-white/8 bg-white/8 text-slate-100"
            : "border border-cyan-300/20 bg-cyan-300/14 text-white"
        }`}
      >
        <div className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-slate-400">
          {isAssistant ? <Bot className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
          <span>{isAssistant ? "Assistant" : "Anda"}</span>
        </div>
        <p className="whitespace-pre-line text-sm leading-7 text-inherit">{message.content}</p>
      </div>
    </motion.div>
  );
}

export default function ChatWorkspace({
  conversation,
  isThinking,
  onSubmitPrompt,
}: ChatWorkspaceProps) {
  const [prompt, setPrompt] = useState("");
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const messages = conversation?.messages ?? [];

  useEffect(() => {
    if (!viewportRef.current) {
      return;
    }

    viewportRef.current.scrollTo({
      top: viewportRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages.length, isThinking]);

  const quickPrompts = useMemo(
    () => [
      "Buat roadmap belajar AI untuk pemula",
      "Ringkas ide produk AI saya",
      "Susun langkah validasi fitur chat AI",
    ],
    [],
  );

  const handleSubmit = async () => {
    const cleanedPrompt = prompt.trim();

    if (!cleanedPrompt) {
      return;
    }

    setPrompt("");
    await onSubmitPrompt(cleanedPrompt);
  };

  return (
    <section className="glass-panel flex h-full min-h-[44rem] flex-col rounded-[32px] p-5">
      <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Aether core</p>
          <h2 className="font-display text-3xl text-white">Percakapan yang terasa ringan</h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300">
            Antarmuka chat ini dirancang agar fokus utama tetap pada ide, bukan pada kerumitan tool.
          </p>
        </div>

        <div className="hidden rounded-3xl border border-white/10 bg-white/5 p-4 lg:block">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Mood</p>
          <p className="mt-2 text-sm text-slate-200">Calm intelligence, subtle motion, tactile panels.</p>
        </div>
      </div>

      <div ref={viewportRef} className="mt-5 flex-1 space-y-4 overflow-y-auto pr-2">
        {messages.length === 0 ? (
          <div className="flex h-full items-center justify-center rounded-[28px] border border-dashed border-white/10 bg-white/5">
            <div className="max-w-md text-center">
              <h3 className="font-display text-3xl text-white">Mulai percakapan baru</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Tulis prompt untuk brainstorming produk, menyusun ide, atau menemukan jalur belajar AI yang paling relevan.
              </p>
            </div>
          </div>
        ) : (
          messages.map((message) => <MessageBubble key={message.id} message={message} />)
        )}

        <AnimatePresence>
          {isThinking ? (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex max-w-sm items-center gap-3 rounded-[24px] border border-white/8 bg-white/8 px-4 py-3"
            >
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-cyan-300" />
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-cyan-200 [animation-delay:120ms]" />
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-cyan-100 [animation-delay:240ms]" />
              </div>
              <p className="text-sm text-slate-200">AI sedang menyusun respons...</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {quickPrompts.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setPrompt(item)}
            className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-left text-xs leading-6 text-slate-300 transition hover:border-cyan-300/30 hover:bg-white/10 hover:text-white"
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-[28px] border border-white/8 bg-slate-950/70 p-3 shadow-[0_18px_40px_rgba(15,23,42,0.26)]">
        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={async (event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              await handleSubmit();
            }
          }}
          placeholder="Tanyakan ide produk, strategi roadmap, atau insight yang ingin Anda pecah menjadi note..."
          className="min-h-[110px] w-full resize-none bg-transparent px-2 py-2 text-sm leading-7 text-white outline-none placeholder:text-slate-500"
        />

        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="hidden items-center gap-2 text-xs text-slate-400 sm:flex">
            <CornerDownLeft className="h-3.5 w-3.5" />
            <span>`Enter` kirim, `Shift + Enter` baris baru</span>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="ml-auto inline-flex items-center gap-2 rounded-2xl bg-cyan-300 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:translate-y-[-1px] hover:bg-cyan-200"
          >
            Kirim prompt
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
