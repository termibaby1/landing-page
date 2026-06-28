import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { generateAssistantReply, summarizeConversationTitle } from "@/features/chat/services/mockAi";
import { createId } from "@/utils/id";

export type ChatRole = "user" | "assistant";

export type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string;
};

export type Conversation = {
  id: string;
  title: string;
  messages: ChatMessage[];
  updatedAt: string;
};

type ChatStore = {
  conversations: Conversation[];
  activeConversationId: string;
  isThinking: boolean;
  createConversation: () => string;
  selectConversation: (id: string) => void;
  sendPrompt: (prompt: string) => Promise<void>;
};

const createMessage = (role: ChatRole, content: string): ChatMessage => ({
  id: createId(),
  role,
  content,
  createdAt: new Date().toISOString(),
});

const createWelcomeConversation = (): Conversation => ({
  id: createId(),
  title: "Selamat datang",
  updatedAt: new Date().toISOString(),
  messages: [
    createMessage(
      "assistant",
      "Halo, saya siap membantu Anda berpikir lebih jernih. Tanyakan ide produk, simpan insight di sticky note, atau buka roadmap untuk mempelajari AI langkah demi langkah.",
    ),
  ],
});

const initialConversation = createWelcomeConversation();

export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      conversations: [initialConversation],
      activeConversationId: initialConversation.id,
      isThinking: false,
      createConversation: () => {
        const conversation = createWelcomeConversation();

        set((state) => ({
          conversations: [conversation, ...state.conversations],
          activeConversationId: conversation.id,
        }));

        return conversation.id;
      },
      selectConversation: (id) => set({ activeConversationId: id }),
      sendPrompt: async (prompt) => {
        const cleanedPrompt = prompt.trim();

        if (!cleanedPrompt) {
          return;
        }

        const state = get();
        const activeId = state.activeConversationId || state.conversations[0]?.id || state.createConversation();
        const userMessage = createMessage("user", cleanedPrompt);

        set((current) => ({
          isThinking: true,
          activeConversationId: activeId,
          conversations: current.conversations.map((conversation) =>
            conversation.id === activeId
              ? {
                  ...conversation,
                  title:
                    conversation.messages.length <= 1
                      ? summarizeConversationTitle(cleanedPrompt)
                      : conversation.title,
                  updatedAt: new Date().toISOString(),
                  messages: [...conversation.messages, userMessage],
                }
              : conversation,
          ),
        }));

        const assistantReply = await generateAssistantReply(cleanedPrompt);
        const assistantMessage = createMessage("assistant", assistantReply);

        set((current) => ({
          isThinking: false,
          conversations: current.conversations.map((conversation) =>
            conversation.id === activeId
              ? {
                  ...conversation,
                  updatedAt: new Date().toISOString(),
                  messages: [...conversation.messages, assistantMessage],
                }
              : conversation,
          ),
        }));
      },
    }),
    {
      name: "ai-chat-workspace",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        conversations: state.conversations,
        activeConversationId: state.activeConversationId,
      }),
      onRehydrateStorage: () => (state) => {
        if (state && !state.activeConversationId && state.conversations[0]) {
          state.activeConversationId = state.conversations[0].id;
        }
      },
    },
  ),
);
