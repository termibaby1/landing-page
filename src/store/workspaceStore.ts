import { create } from 'zustand'

import type {
  BlurtingEvaluation,
  ChatMessage,
  LessonNode,
  RightPanelTab,
  StickyNote,
} from '@/types/workspace'
import { getActionResponse, workspaceData } from '@/utils/mockData'

interface WorkspaceState {
  sidebarCollapsed: boolean
  activeTab: RightPanelTab
  activeSessionId: string
  activeLessonId: string
  activeOverlay: 'quiz' | 'blurting' | null
  messages: Record<string, ChatMessage[]>
  lessons: LessonNode[]
  notes: StickyNote[]
  streamMessageId: string | null
  blurtingDraft: string
  blurtingEvaluation: BlurtingEvaluation | null
  toggleSidebar: () => void
  setActiveTab: (tab: RightPanelTab) => void
  selectLesson: (lessonId: string) => void
  sendMessage: (content: string) => void
  useMessageAction: (actionId: string) => void
  openQuiz: () => void
  openBlurting: () => void
  closeOverlay: () => void
  answerQuiz: (isCorrect: boolean) => void
  updateBlurtingDraft: (value: string) => void
  submitBlurting: () => void
  toggleNotePin: (noteId: string) => void
  toggleNoteCollapse: (noteId: string) => void
  updateNote: (noteId: string, value: string) => void
  addNote: () => void
  deleteNote: (noteId: string) => void
}

const INITIAL_SESSION_ID = 'lesson-foundations'
const INITIAL_LESSON_ID = 'lesson-1'

function createAssistantMessage(content: string, lessonId?: string): ChatMessage {
  return {
    id: `assistant-${Date.now()}`,
    role: 'assistant',
    content,
    timestamp: 'Now',
    lessonId,
    actions: [
      { id: 'simpler', label: 'Explain Simpler' },
      { id: 'different', label: 'Explain Differently' },
      { id: 'visualize', label: 'Visualize' },
      { id: 'quiz', label: 'Quiz Me' },
      { id: 'pin', label: 'Pin Note' },
    ],
  }
}

function createUserMessage(content: string): ChatMessage {
  return {
    id: `user-${Date.now()}`,
    role: 'user',
    content,
    timestamp: 'Now',
  }
}

function unlockNextLesson(lessons: LessonNode[], activeLessonId: string) {
  const currentIndex = lessons.findIndex((lesson) => lesson.id === activeLessonId)

  return lessons.map((lesson, index) => {
    if (lesson.id === activeLessonId) {
      return {
        ...lesson,
        progress: 100,
        state: 'completed' as const,
      }
    }

    if (index === currentIndex + 1) {
      return {
        ...lesson,
        state: 'current' as const,
        progress: Math.max(lesson.progress, 18),
      }
    }

    if (lesson.state === 'current' && lesson.id !== activeLessonId) {
      return {
        ...lesson,
        state: 'available' as const,
      }
    }

    return lesson
  })
}

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  sidebarCollapsed: false,
  activeTab: 'roadmap',
  activeSessionId: INITIAL_SESSION_ID,
  activeLessonId: INITIAL_LESSON_ID,
  activeOverlay: null,
  messages: workspaceData.messages,
  lessons: workspaceData.lessons,
  notes: workspaceData.notes,
  streamMessageId: workspaceData.messages[INITIAL_SESSION_ID]?.at(-1)?.id ?? null,
  blurtingDraft: '',
  blurtingEvaluation: null,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setActiveTab: (tab) => set({ activeTab: tab }),
  selectLesson: (lessonId) => {
    const lesson = get().lessons.find((entry) => entry.id === lessonId)
    if (!lesson || lesson.state === 'locked') {
      return
    }

    set({
      activeLessonId: lessonId,
      activeSessionId: lesson.lessonChatId,
      activeOverlay: null,
      activeTab: 'roadmap',
      blurtingEvaluation: null,
      streamMessageId: get().messages[lesson.lessonChatId]?.at(-1)?.id ?? null,
    })
  },
  sendMessage: (content) => {
    const trimmed = content.trim()
    if (!trimmed) {
      return
    }

    const { activeSessionId, activeLessonId } = get()
    const userMessage = createUserMessage(trimmed)
    const assistantMessage = createAssistantMessage(
      `I heard your question about "${trimmed}". Here is the concise learning version: connect it back to ${workspaceData.lessons.find((lesson) => lesson.id === activeLessonId)?.title.toLowerCase() ?? 'the active lesson'}, then test whether you can explain it in one sentence without looking.`,
      activeLessonId,
    )

    set((state) => ({
      messages: {
        ...state.messages,
        [activeSessionId]: [...(state.messages[activeSessionId] ?? []), userMessage, assistantMessage],
      },
      streamMessageId: assistantMessage.id,
    }))
  },
  useMessageAction: (actionId) => {
    const { activeSessionId, activeLessonId } = get()
    const assistantMessage = createAssistantMessage(getActionResponse(actionId), activeLessonId)

    set((state) => ({
      messages: {
        ...state.messages,
        [activeSessionId]: [...(state.messages[activeSessionId] ?? []), assistantMessage],
      },
      streamMessageId: assistantMessage.id,
      activeOverlay: actionId === 'quiz' ? 'quiz' : state.activeOverlay,
    }))
  },
  openQuiz: () => set({ activeOverlay: 'quiz' }),
  openBlurting: () => set({ activeOverlay: 'blurting' }),
  closeOverlay: () => set({ activeOverlay: null }),
  answerQuiz: (isCorrect) => {
    const { activeLessonId, activeSessionId } = get()
    const content = isCorrect
      ? 'Correct. You passed the lesson check. Blurting is now ready so you can test recall before the next lesson unlocks.'
      : 'Not quite yet. Review the current lesson framing once more, then try the quiz again.'

    const assistantMessage = createAssistantMessage(content, activeLessonId)

    set((state) => ({
      messages: {
        ...state.messages,
        [activeSessionId]: [...(state.messages[activeSessionId] ?? []), assistantMessage],
      },
      activeOverlay: isCorrect ? 'blurting' : 'quiz',
      streamMessageId: assistantMessage.id,
    }))
  },
  updateBlurtingDraft: (value) => set({ blurtingDraft: value }),
  submitBlurting: () => {
    const { activeLessonId, activeSessionId } = get()
    const evaluation = workspaceData.blurtingByLesson[activeLessonId] ?? null
    const completionMessage = createAssistantMessage(
      'Blurting review complete. I highlighted what you retained, what was missing, and unlocked the next lesson in your roadmap.',
      activeLessonId,
    )

    set((state) => ({
      blurtingDraft: '',
      blurtingEvaluation: evaluation,
      activeOverlay: 'blurting',
      lessons: unlockNextLesson(state.lessons, activeLessonId),
      messages: {
        ...state.messages,
        [activeSessionId]: [...(state.messages[activeSessionId] ?? []), completionMessage],
      },
      streamMessageId: completionMessage.id,
    }))
  },
  toggleNotePin: (noteId) =>
    set((state) => ({
      notes: state.notes.map((note) => (note.id === noteId ? { ...note, pinned: !note.pinned } : note)),
    })),
  toggleNoteCollapse: (noteId) =>
    set((state) => ({
      notes: state.notes.map((note) => (note.id === noteId ? { ...note, collapsed: !note.collapsed } : note)),
    })),
  updateNote: (noteId, value) =>
    set((state) => ({
      notes: state.notes.map((note) => (note.id === noteId ? { ...note, body: value } : note)),
    })),
  addNote: () =>
    set((state) => ({
      notes: [
        {
          id: `note-${Date.now()}`,
          title: 'New note',
          body: 'Capture the mental model you want to remember.',
          pinned: false,
          collapsed: false,
          color: 'butter',
        },
        ...state.notes,
      ],
    })),
  deleteNote: (noteId) =>
    set((state) => ({
      notes: state.notes.filter((note) => note.id !== noteId),
    })),
}))
