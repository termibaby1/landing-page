import type { WorkspaceData } from '@/types/workspace'

const sharedActions = [
  { id: 'simpler', label: 'Explain Simpler' },
  { id: 'different', label: 'Explain Differently' },
  { id: 'visualize', label: 'Visualize' },
  { id: 'quiz', label: 'Quiz Me' },
  { id: 'pin', label: 'Pin Note' },
]

export const workspaceData: WorkspaceData = {
  navItems: [
    { id: 'new', label: '+ New Session', icon: 'Sparkles' },
    { id: 'workspace', label: 'Workspace', icon: 'LayoutGrid' },
    { id: 'roadmap', label: 'Roadmap', icon: 'Route' },
    { id: 'library', label: 'Library', icon: 'Library' },
    { id: 'insights', label: 'Insights', icon: 'ChartNoAxesCombined' },
    { id: 'settings', label: 'Settings', icon: 'Settings2' },
  ],
  sessions: [
    {
      id: 'session-assessment',
      title: 'Learning Neural Networks',
      summary: 'Assessment completed, roadmap generated',
      topic: 'Neural Networks',
      updatedAt: '2m ago',
      phase: 'assessment',
    },
    {
      id: 'lesson-foundations',
      title: 'Lesson 1: Neuron Intuition',
      summary: 'Current lesson with active tutor thread',
      topic: 'Neural Networks',
      updatedAt: 'Just now',
      phase: 'lesson',
    },
    {
      id: 'lesson-backprop',
      title: 'Lesson 2: Gradient Signals',
      summary: 'Unlocked after blurting completion',
      topic: 'Neural Networks',
      updatedAt: '18m ago',
      phase: 'practice',
    },
    {
      id: 'lesson-activation',
      title: 'Lesson 3: Activation Geometry',
      summary: 'Waiting in the roadmap',
      topic: 'Neural Networks',
      updatedAt: 'Yesterday',
      phase: 'practice',
    },
  ],
  messages: {
    'session-assessment': [
      {
        id: 'm1',
        role: 'assistant',
        timestamp: '09:12',
        content:
          'You want to learn neural networks for product and engineering work. I ran a short assessment and mapped your strengths in statistics, weak spots in intuition for gradients, and your preference for concise visual explanations.',
        actions: sharedActions,
      },
      {
        id: 'm2',
        role: 'assistant',
        timestamp: '09:14',
        content:
          'Your roadmap is now sequenced into four compact lessons. We will move from neuron intuition into backpropagation, then activation geometry, then model tuning.',
        actions: sharedActions,
      },
    ],
    'lesson-foundations': [
      {
        id: 'm3',
        role: 'assistant',
        timestamp: '09:16',
        lessonId: 'lesson-1',
        content:
          'Lesson 1 starts with a single neuron. Think of it as a weighted decision rule: each input contributes signal, the bias shifts the threshold, and the activation decides how much of that signal survives.',
        actions: sharedActions,
      },
      {
        id: 'm4',
        role: 'user',
        timestamp: '09:18',
        content: 'I understand weights, but why do we need a bias term at all?',
      },
      {
        id: 'm5',
        role: 'assistant',
        timestamp: '09:19',
        lessonId: 'lesson-1',
        content:
          'Without a bias, the neuron can only express boundaries that pass through the origin. Bias gives the model freedom to shift the decision boundary, which is why even simple tasks become more learnable.',
        actions: sharedActions,
      },
    ],
    'lesson-backprop': [
      {
        id: 'm6',
        role: 'assistant',
        timestamp: 'Yesterday',
        lessonId: 'lesson-2',
        content:
          'Backpropagation is error flowing backward through the network. Each weight receives blame proportional to how much it contributed to the final mistake.',
        actions: sharedActions,
      },
    ],
    'lesson-activation': [
      {
        id: 'm7',
        role: 'assistant',
        timestamp: 'Yesterday',
        lessonId: 'lesson-3',
        content:
          'Activation functions reshape what a network can express. ReLU, sigmoid, and tanh each change the geometry of the learned boundary.',
        actions: sharedActions,
      },
    ],
  },
  lessons: [
    {
      id: 'lesson-1',
      title: 'Neuron Intuition',
      description: 'Weights, bias, activation, and the shape of a single decision unit.',
      durationMinutes: 18,
      difficulty: 'Beginner',
      progress: 82,
      state: 'current',
      lessonChatId: 'lesson-foundations',
    },
    {
      id: 'lesson-2',
      title: 'Gradient Signals',
      description: 'How error becomes update signals across a network.',
      durationMinutes: 24,
      difficulty: 'Intermediate',
      progress: 0,
      state: 'available',
      lessonChatId: 'lesson-backprop',
    },
    {
      id: 'lesson-3',
      title: 'Activation Geometry',
      description: 'Why nonlinearities increase representational power.',
      durationMinutes: 16,
      difficulty: 'Intermediate',
      progress: 0,
      state: 'locked',
      lessonChatId: 'lesson-activation',
    },
    {
      id: 'lesson-4',
      title: 'Training Decisions',
      description: 'Learning rates, overfitting, and fast practical tuning.',
      durationMinutes: 22,
      difficulty: 'Advanced',
      progress: 0,
      state: 'locked',
      lessonChatId: 'session-assessment',
    },
  ],
  quizByLesson: {
    'lesson-1': {
      lessonId: 'lesson-1',
      title: 'Neuron Intuition Check',
      passScore: 1,
      question: {
        id: 'q1',
        prompt: 'What is the clearest reason a neuron includes a bias term?',
        options: [
          'It shifts the decision boundary instead of forcing it through the origin.',
          'It prevents gradients from vanishing during training.',
          'It normalizes the scale of every input feature.',
          'It converts a linear model into a convolution.',
        ],
        correctIndex: 0,
        explanation:
          'Bias adds an offset before activation, which lets the learned decision boundary move away from the origin and represent more useful functions.',
      },
    },
    'lesson-2': {
      lessonId: 'lesson-2',
      title: 'Gradient Signals Check',
      passScore: 1,
      question: {
        id: 'q2',
        prompt: 'Backpropagation primarily computes what quantity for each parameter?',
        options: [
          'A probability that the model is already correct.',
          'A gradient showing how the loss changes with respect to the parameter.',
          'A memorized copy of the input batch.',
          'A binary flag for whether the layer is active.',
        ],
        correctIndex: 1,
        explanation:
          'Each parameter receives a gradient, which tells optimization how changing that parameter would change the loss.',
      },
    },
  },
  blurtingByLesson: {
    'lesson-1': {
      lessonId: 'lesson-1',
      strengths: [
        'You clearly remember that weights scale the contribution of each input.',
        'You describe bias as a boundary shift rather than just an extra number.',
      ],
      missingConcepts: [
        'You only briefly referenced activation as the gate that shapes output behavior.',
        'The connection between bias and non-origin decision boundaries can be stated more directly.',
      ],
      suggestions: [
        'Try restating the neuron as weighted sum + bias + activation in one sentence.',
        'Sketch two boundaries mentally: one through the origin and one shifted by bias.',
      ],
    },
    'lesson-2': {
      lessonId: 'lesson-2',
      strengths: [
        'You retain the idea that error distributes backwards through the model.',
      ],
      missingConcepts: [
        'You did not explicitly mention the chain rule linking layers together.',
      ],
      suggestions: [
        'Explain how each layer reuses downstream gradients instead of recomputing them from scratch.',
      ],
    },
  },
  notes: [
    {
      id: 'n1',
      title: 'Bias shortcut',
      body: 'Bias is the offset that lets the neuron place its boundary where the data actually lives.',
      pinned: true,
      collapsed: false,
      color: 'sage',
    },
    {
      id: 'n2',
      title: 'Visual memory',
      body: 'Think of each input as a voice voting, then bias moves the decision threshold left or right.',
      pinned: false,
      collapsed: false,
      color: 'butter',
    },
    {
      id: 'n3',
      title: 'Review later',
      body: 'Need one cleaner explanation for why activation is separate from the weighted sum.',
      pinned: false,
      collapsed: true,
      color: 'mist',
    },
  ],
  memory: {
    learningStyle: 'Prefers concise conceptual explanations with visual metaphors',
    currentTopic: 'Neural Networks',
    progressPercent: 34,
    strengths: ['Systems thinking', 'Pattern recognition', 'Quick recall of key terms'],
    weakAreas: ['Gradient intuition', 'Activation comparisons', 'Training heuristics'],
    rememberedPreferences: [
      'Use short paragraphs',
      'Prefer analogies before equations',
      'Surface the lesson outcome first',
    ],
    recentActivity: [
      'Completed assessment',
      'Pinned a note on bias',
      'Started Lesson 1 quiz',
      'Requested a simpler explanation',
    ],
  },
}

const actionResponses: Record<string, string> = {
  simpler:
    'Simpler version: weights tell the neuron what to care about, bias decides where the cutoff sits, and activation shapes the final response.',
  different:
    'Different angle: imagine every input pushing a door, bias moving the hinge, and activation deciding how far the door can actually open.',
  visualize:
    'Visualization: picture a 2D chart with a line splitting two clusters. Bias is what lets that line slide up or down instead of staying stuck at the origin.',
  quiz:
    'Quiz lens: if you can explain why a boundary without bias is too limited, you understand the lesson core.',
  pin: 'Pinned note idea: “Bias shifts the boundary. Activation shapes the response.”',
}

export function getActionResponse(actionId: string) {
  return actionResponses[actionId] ?? 'I reframed the explanation based on your prompt.'
}

export function getSessionByLesson(sessionIds: WorkspaceData['sessions'], lessonChatId: string) {
  return sessionIds.find((session) => session.id === lessonChatId)
}
