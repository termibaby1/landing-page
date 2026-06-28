export type RoadmapLevel = "dasar" | "menengah" | "lanjutan";

export type RoadmapItem = {
  id: string;
  slug: string;
  title: string;
  level: RoadmapLevel;
  duration: string;
  summary: string;
  goals: string[];
  topics: string[];
  outcome: string;
};

export const roadmapItems: RoadmapItem[] = [
  {
    id: "foundation",
    slug: "fondasi-ai-modern",
    title: "Fondasi AI Modern",
    level: "dasar",
    duration: "1-2 minggu",
    summary: "Mengenali konsep AI, machine learning, model generatif, dan cara kerja prompt yang efektif.",
    goals: [
      "Memahami istilah inti di ekosistem AI",
      "Membedakan AI tradisional dan AI generatif",
      "Menulis prompt yang jelas dan terstruktur",
    ],
    topics: [
      "Apa itu model bahasa",
      "Prompt engineering dasar",
      "Kapan memakai AI dan kapan tidak",
    ],
    outcome: "Punya fondasi berpikir yang cukup untuk memakai AI secara sadar dan efisien.",
  },
  {
    id: "workflow",
    slug: "workflow-ai-produktif",
    title: "Workflow AI Produktif",
    level: "dasar",
    duration: "1 minggu",
    summary: "Menyusun alur kerja harian dengan AI untuk riset, menulis, meringkas, dan brainstorming.",
    goals: [
      "Membuat pola kerja yang konsisten dengan AI",
      "Menggunakan sticky note untuk menyimpan ide penting",
      "Memecah tugas kompleks menjadi prompt kecil",
    ],
    topics: [
      "Template prompt untuk riset",
      "Prompt untuk penulisan dan ringkasan",
      "Sistem catatan visual dengan sticky note",
    ],
    outcome: "Workflow harian menjadi lebih cepat tanpa kehilangan konteks dan ide penting.",
  },
  {
    id: "building",
    slug: "membangun-produk-ai",
    title: "Membangun Produk AI",
    level: "menengah",
    duration: "2-3 minggu",
    summary: "Belajar merancang fitur AI dalam produk digital, termasuk UX percakapan dan validasi use case.",
    goals: [
      "Merancang pengalaman chat yang natural",
      "Memilih use case AI yang benar-benar bermanfaat",
      "Menentukan metrik keberhasilan fitur AI",
    ],
    topics: [
      "UX untuk chat interface",
      "State loading, streaming, dan feedback",
      "Evaluasi kualitas jawaban AI",
    ],
    outcome: "Mampu mengubah ide AI menjadi fitur produk yang masuk akal dan usable.",
  },
  {
    id: "integration",
    slug: "integrasi-llm-dan-data",
    title: "Integrasi LLM dan Data",
    level: "menengah",
    duration: "2 minggu",
    summary: "Mempelajari penghubung model AI dengan data, tool, dan konteks bisnis agar output lebih relevan.",
    goals: [
      "Memahami retrieval, grounding, dan memory",
      "Menentukan data apa yang aman untuk dipakai",
      "Menyiapkan fondasi integrasi API model",
    ],
    topics: [
      "RAG dasar",
      "Tool calling dan function orchestration",
      "Guardrail, observability, dan keamanan data",
    ],
    outcome: "Paham bagaimana membuat AI yang terasa kontekstual dan lebih berguna untuk pengguna.",
  },
  {
    id: "scale",
    slug: "scale-dan-evaluasi-ai",
    title: "Scale dan Evaluasi AI",
    level: "lanjutan",
    duration: "3 minggu",
    summary: "Menata evaluasi kualitas, performa, biaya, dan maintainability ketika produk AI mulai digunakan luas.",
    goals: [
      "Mengukur kualitas respons secara sistematis",
      "Menjaga biaya inference tetap terkendali",
      "Menyusun arsitektur yang mudah diobservasi dan dirawat",
    ],
    topics: [
      "Prompt eval dan human review",
      "Caching, latency, dan fallback",
      "Versioning workflow dan dokumentasi tim",
    ],
    outcome: "Siap merancang produk AI yang lebih matang, terukur, dan aman berkembang.",
  },
];
