export type RightPanelTab = 'roadmap' | 'notes' | 'memory'
export type MessageRole = 'assistant' | 'user' | 'system'
export type LessonState = 'completed' | 'current' | 'locked' | 'available'
export type LessonDifficulty = 'Beginner' | 'Intermediate' | 'Advanced'
export type NoteTone = 'sage' | 'butter' | 'mist'

export interface NavItem {
  id: string
  label: string
  icon: string
  badge?: string
}

export interface Session {
  id: string
  title: string
  summary: string
  topic: string
  updatedAt: string
  phase: 'assessment' | 'lesson' | 'practice'
}

export interface MessageAction {
  id: string
  label: string
}

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  timestamp: string
  lessonId?: string
  actions?: MessageAction[]
}

export interface LessonNode {
  id: string
  title: string
  description: string
  durationMinutes: number
  difficulty: LessonDifficulty
  progress: number
  state: LessonState
  lessonChatId: string
}

export interface QuizQuestion {
  id: string
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface QuizConfig {
  lessonId: string
  title: string
  passScore: number
  question: QuizQuestion
}

export interface BlurtingEvaluation {
  lessonId: string
  strengths: string[]
  missingConcepts: string[]
  suggestions: string[]
}

export interface StickyNote {
  id: string
  title: string
  body: string
  pinned: boolean
  collapsed: boolean
  color: NoteTone
}

export interface MemoryData {
  learningStyle: string
  currentTopic: string
  progressPercent: number
  strengths: string[]
  weakAreas: string[]
  rememberedPreferences: string[]
  recentActivity: string[]
}

export interface WorkspaceData {
  navItems: NavItem[]
  sessions: Session[]
  messages: Record<string, ChatMessage[]>
  lessons: LessonNode[]
  quizByLesson: Record<string, QuizConfig>
  blurtingByLesson: Record<string, BlurtingEvaluation>
  notes: StickyNote[]
  memory: MemoryData
}
