## 1. Architecture Design
```mermaid
flowchart LR
    A["React App Shell"] --> B["Route Layer"]
    B --> C["Workspace Page"]
    C --> D["Reusable UI Components"]
    C --> E["Feature Components"]
    E --> F["Zustand UI Store"]
    E --> G["Mock Data Modules"]
    E --> H["Utility Layer"]
    D --> H
```

## 2. Technology Description
- Frontend: React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide React + Zustand
- Initialization Tool: `vite-init`
- Backend: None for MVP
- Database: None for MVP; all roadmap, chat, memory, notes, quiz, and blurting content uses strongly typed mock data
- State Strategy: Zustand for shared workspace state, local component state for transient UI interactions
- Styling Strategy: Tailwind utility classes with CSS variables for theme tokens and motion-safe component styling

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Main adaptive learning workspace |

## 4. API Definitions
No backend API is implemented in this MVP. To support future integration, frontend-facing TypeScript contracts should model:

```ts
export type ChatRole = 'user' | 'assistant' | 'system'

export interface ChatMessage {
  id: string
  role: ChatRole
  content: string
  timestamp: string
  actions?: string[]
}

export interface LessonNode {
  id: string
  title: string
  durationMinutes: number
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  progress: number
  state: 'completed' | 'current' | 'locked' | 'available'
  lessonChatId: string
}

export interface QuizQuestion {
  id: string
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface StickyNote {
  id: string
  title: string
  body: string
  pinned: boolean
  collapsed: boolean
  color: 'sage' | 'butter' | 'mist'
}

export interface LearnerMemory {
  learningStyle: string
  currentTopic: string
  progressPercent: number
  strengths: string[]
  weakAreas: string[]
  preferences: string[]
  recentActivity: string[]
}
```

## 5. Data Model

### 5.1 Data Model Definition
```mermaid
erDiagram
    SESSION ||--o{ MESSAGE : contains
    SESSION ||--|| ROADMAP : includes
    ROADMAP ||--o{ LESSON : contains
    LESSON ||--o| QUIZ : ends_with
    LESSON ||--o| BLURT : ends_with
    SESSION ||--o{ NOTE : owns
    SESSION ||--|| MEMORY : references
```

### 5.2 Frontend Module Structure
- `src/assets`: logo asset and design tokens
- `src/components`: reusable UI primitives and feature components
- `src/layouts`: app shell and responsive layout wrappers
- `src/pages`: top-level route pages
- `src/hooks`: reusable behavior hooks such as auto-scroll, keyboard shortcuts, and simulated streaming
- `src/types`: shared TypeScript models for roadmap, chat, notes, quiz, and memory
- `src/utils`: helper functions, class merging, formatting, and mock-data utilities

## 6. Implementation Notes
- Use a single-page route with component-driven panel composition for MVP speed and backend handoff clarity.
- Keep each component focused and under the recommended file size threshold; split large features into subcomponents.
- Provide robust keyboard navigation for tabs, buttons, textarea flow, and quiz actions.
- Prefer mock data factories and deterministic seeded content so backend teams can replace data sources with minimal refactoring.
- Verify output with build, diagnostics, and browser-based interaction checks before handoff.
