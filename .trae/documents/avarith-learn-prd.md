## 1. Product Overview
Avarith Learn is a premium adaptive learning workspace for self-directed learners who want guided mastery instead of fragmented AI chat sessions.
- The product combines conversational tutoring, roadmap planning, quiz validation, blurting reflection, and persistent learning memory in one dark-mode desktop-first environment.
- The frontend MVP is designed to feel credible, elegant, and integration-ready so backend teams can later connect real AI orchestration, persistence, and user accounts without rewriting UI architecture.

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Learner | None for MVP | Create sessions, explore roadmap, chat with AI tutor, complete quizzes, write blurting reflections, manage notes |

### 2.2 Feature Module
1. **Adaptive Workspace**: three-column desktop layout with collapsible navigation, central learning conversation, and contextual learning panel.
2. **Session Navigation**: new session creation, recent sessions, workspace destinations, and profile/settings entry points.
3. **AI Learning Chat**: premium conversational interface with streaming responses, message actions, typing indicator, and contextual prompts.
4. **Personalized Roadmap**: connected lesson nodes with status states, difficulty, duration, progress, and lesson unlock flow.
5. **Lesson Reinforcement**: lesson-to-chat-to-quiz-to-blurting progression with simulated evaluation and unlock states.
6. **Sticky Notes System**: floating notes that support create, edit, delete, pin, collapse, and persistent placement within the UI.
7. **Learning Memory**: learner profile panel showing learning style, progress, strengths, weak areas, preferences, and recent activity.

### 2.3 Page Details
| Page Name | Module Name | Feature Description |
|-----------|-------------|---------------------|
| Adaptive Workspace | Left Sidebar | Collapsible navigation with elegant motion, workspace destinations, recent sessions, profile, and settings |
| Adaptive Workspace | Chat Workspace | Minimal large-spacing chat stream, streaming animation, message tools, auto-scroll, lesson context banners |
| Adaptive Workspace | Bottom Composer | Upload, voice, multiline input, send trigger, keyboard shortcuts, and auto-growing textarea |
| Adaptive Workspace | Right Panel Tabs | Roadmap, Notes, and Memory tabs with fast context switching |
| Adaptive Workspace | Roadmap Tab | Connected lesson graph with current, completed, locked, and upcoming states; node click opens linked lesson thread |
| Adaptive Workspace | Notes Tab | Floating sticky notes with pin/collapse/edit/delete interactions and scroll persistence |
| Adaptive Workspace | Memory Tab | Mock learner memory profile with topic state, progress, strengths, weak areas, and preference memory |
| Lesson Overlay | Quiz Card | Animated answer feedback, score state, unlock messaging, and progression controls |
| Lesson Overlay | Blurting Interface | Large writing canvas, recall prompt, simulated AI evaluation, strengths/missing concepts/suggestions |

## 3. Core Process
The learner enters a topic, reviews an adaptive roadmap, and starts a lesson-linked chat session. After studying, the learner completes a quiz and then a blurting reflection. Passing the quiz and finishing blurting unlocks the next lesson, updates progress, and enriches the memory panel and session context.

```mermaid
flowchart TD
    A["Learner opens workspace"] --> B["Starts or selects a session"]
    B --> C["Chooses a topic to learn"]
    C --> D["AI assessment is simulated"]
    D --> E["Personalized roadmap appears"]
    E --> F["Learner opens current lesson node"]
    F --> G["Lesson chat session runs"]
    G --> H["Learner takes quiz"]
    H --> I["Passing score achieved"]
    I --> J["Blurting reflection is submitted"]
    J --> K["AI evaluation is simulated"]
    K --> L["Next lesson unlocks"]
    L --> M["Progress, notes, and memory update"]
```

## 4. User Interface Design

### 4.1 Design Style
- Aesthetic direction: refined dark workspace with editorial restraint, subtle warmth, and Apple-like motion precision rather than flashy AI dashboard styling
- Primary color: `#3D8D7A`
- Secondary accent: `#FFFACD`
- Background colors: `#06060A`, `#09090F`, `#0C0C14`
- Text colors: `#EFEFEF`, `#B8B8C8`
- Border language: `rgba(255,255,255,.06)` with soft separators and low-contrast depth
- Buttons: compact rounded rectangles with tactile hover lift, subtle pressed feedback, and minimal shadowing
- Typography: Inter for interface content, JetBrains Mono for metadata, timelines, durations, and AI/system labels
- Icon style: thin lucid iconography from `lucide-react`, small size, aligned to a precise grid
- Motion: Framer Motion springs, sidebar collapse, roadmap node transitions, note motion, chat streaming shimmer, and tab transitions

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Adaptive Workspace | Overall Shell | Three-column layout, dense but breathable spacing, premium panel framing, subtle ambient texture |
| Adaptive Workspace | Sidebar | Small animated logo, concise labels, soft reveal on collapse, recent session chips |
| Adaptive Workspace | Chat Stream | Minimal message surfaces, generous whitespace, assistant emphasis through typography not bubble color |
| Adaptive Workspace | Roadmap | Connected node graph, progress chips, lesson cards, state-dependent color logic |
| Adaptive Workspace | Notes | Sticky note cards with tactile drag-inspired styling and pinned-state emphasis |
| Adaptive Workspace | Memory | Structured data cards, progress bars, tag groups, recent activity timeline |
| Lesson Overlay | Quiz | Focus card, clear answer affordances, animated correctness states |
| Lesson Overlay | Blurting | Large writing area, calm editorial composition, evaluation cards with concise structured feedback |

### 4.3 Responsiveness
The product is desktop-first. On tablet, the right panel collapses into a slide-up section and the sidebar becomes icon-forward. On mobile, the workspace becomes a stacked flow with top navigation, chat-first priority, and tabbed secondary content. Keyboard support, visible focus states, and touch-safe hit targets remain intact across breakpoints.
