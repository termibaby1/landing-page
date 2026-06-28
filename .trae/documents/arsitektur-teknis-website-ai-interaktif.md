## 1. Desain Arsitektur
```mermaid
flowchart TD
    A["Pengguna"] --> B["Frontend React + Vite"]
    B --> C["Lapisan UI Presentasional"]
    C --> D["Lapisan State dan Interaksi"]
    D --> E["Penyimpanan Lokal Browser"]
    D --> F["Data Mock Internal"]
    F --> G["Modul Roadmap"]
    E --> H["Riwayat chat"]
    E --> I["Sticky note"]
    E --> J["Preferensi UI"]
```

Arsitektur menggunakan frontend-only agar implementasi cepat, ringan, dan mudah dirawat. State aplikasi dipisah ke dalam lapisan yang jelas agar fitur chat, sticky note, dan roadmap dapat berkembang tanpa membuat komponen saling terikat erat.

## 2. Deskripsi Teknologi
- Frontend: React 18 + TypeScript + Vite
- Styling: Tailwind CSS 3 + CSS variables untuk tema, spacing, glow, dan motion token
- Animasi: Framer Motion untuk transisi panel, pesan, hover state, dan expand roadmap
- Drag and drop: dnd-kit untuk interaksi sticky note yang fleksibel dan mudah dipelihara
- State management: Zustand untuk state global ringan dan modular
- Persistensi: localStorage melalui middleware persist agar chat, note, dan preferensi tetap tersimpan
- Komponen utilitas: clsx, tailwind-merge, dan ikon ringan berbasis React
- Backend: Tidak ada pada fase awal, menggunakan data mock dan simulasi respons AI di sisi klien
- Inisialisasi proyek: Vite

## 3. Definisi Route
| Route | Tujuan |
|-------|--------|
| / | Halaman utama aplikasi AI berisi sidebar, area chat, sticky note, dan roadmap |
| /roadmap/:slug | Tampilan detail tahap roadmap untuk mempelajari topik tertentu lebih mendalam |

## 4. Definisi API
Karena fase awal tidak menggunakan backend, interaksi AI memakai service mock di frontend untuk mensimulasikan jawaban dan loading state.

```ts
type ChatRole = "user" | "assistant";

type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string;
};

type Conversation = {
  id: string;
  title: string;
  messages: ChatMessage[];
  updatedAt: string;
};

type StickyNote = {
  id: string;
  title: string;
  content: string;
  color: "cyan" | "violet" | "amber" | "mint";
  x: number;
  y: number;
  width: number;
  height: number;
  createdAt: string;
};

type RoadmapItem = {
  id: string;
  slug: string;
  title: string;
  level: "dasar" | "menengah" | "lanjutan";
  summary: string;
  goals: string[];
  topics: string[];
};

type SendPromptRequest = {
  conversationId: string;
  prompt: string;
};

type SendPromptResponse = {
  conversationId: string;
  userMessage: ChatMessage;
  assistantMessage: ChatMessage;
};
```

## 5. Model Data
### 5.1 Definisi Model Data
```mermaid
erDiagram
    CONVERSATION ||--o{ CHAT_MESSAGE : "memiliki"
    CONVERSATION {
        string id
        string title
        string updatedAt
    }
    CHAT_MESSAGE {
        string id
        string role
        string content
        string createdAt
    }
    STICKY_NOTE {
        string id
        string title
        string content
        string color
        number x
        number y
        number width
        number height
        string createdAt
    }
    ROADMAP_ITEM {
        string id
        string slug
        string title
        string level
        string summary
    }
```

### 5.2 Definisi Penyimpanan
- `conversations`: array percakapan aktif dan histori chat.
- `activeConversationId`: id percakapan yang sedang dibuka.
- `stickyNotes`: daftar sticky note beserta posisi dan ukurannya.
- `roadmapItems`: data roadmap statis yang bisa diperluas.
- `uiPreferences`: status drawer, panel terbuka, dan mode tampilan.

## 6. Struktur Proyek yang Direkomendasikan
```txt
src/
  app/
    router.tsx
    providers.tsx
  components/
    chat/
    notes/
    roadmap/
    layout/
    ui/
  features/
    chat/
      components/
      store/
      services/
      types/
    notes/
      components/
      store/
      utils/
      types/
    roadmap/
      components/
      data/
      utils/
      types/
  hooks/
  lib/
  pages/
  styles/
  types/
```

## 7. Prinsip Maintainability
- Pisahkan komponen presentasional dari logika fitur agar refactor lebih aman.
- Simpan state per domain fitur, bukan per halaman, sehingga sticky note dan roadmap bisa diuji dan dikembangkan terpisah.
- Gunakan type yang eksplisit untuk seluruh entitas aplikasi.
- Buat motion token terpusat agar animasi konsisten dan mudah disesuaikan.
- Hindari coupling langsung antara area chat, sticky note, dan roadmap; integrasi dilakukan lewat store dan props yang jelas.
- Sediakan data roadmap dalam file terpisah agar developer non-UI dapat memperbarui konten tanpa mengubah komponen inti.
