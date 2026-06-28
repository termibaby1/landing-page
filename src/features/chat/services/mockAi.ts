import { roadmapItems } from "@/features/roadmap/data/roadmapData";

const quickSuggestions = [
  "Coba tulis pertanyaan yang lebih spesifik agar jawaban AI terasa lebih terarah.",
  "Gunakan sticky note untuk menyimpan insight penting dari percakapan ini.",
  "Kalau ingin belajar bertahap, buka roadmap dan pilih fase yang paling relevan.",
];

function inferFocus(prompt: string) {
  const input = prompt.toLowerCase();

  if (input.includes("roadmap") || input.includes("belajar")) {
    const suggestedItem = roadmapItems.find((item) => input.includes(item.slug.split("-")[0])) ?? roadmapItems[0];

    return `Kalau fokus Anda adalah belajar lebih dalam, mulai dari "${suggestedItem.title}". Tahap ini membantu membangun dasar sebelum naik ke materi yang lebih teknis.`;
  }

  if (input.includes("note") || input.includes("sticky")) {
    return "Saya sarankan pakai sticky note untuk memecah ide menjadi judul singkat, langkah aksi, dan insight yang ingin diingat.";
  }

  if (input.includes("produk") || input.includes("website") || input.includes("ui")) {
    return "Untuk produk AI, prioritaskan alur yang jelas: empty state yang meyakinkan, composer yang terasa ringan, dan panel konteks yang tidak mengganggu fokus chat.";
  }

  return "Saya bisa membantu merapikan ide, menyusun langkah, atau memberi arah belajar berdasarkan kebutuhan Anda saat ini.";
}

export function summarizeConversationTitle(prompt: string) {
  const compact = prompt.replace(/\s+/g, " ").trim();

  if (!compact) {
    return "Percakapan baru";
  }

  return compact.length > 34 ? `${compact.slice(0, 34)}...` : compact;
}

export async function generateAssistantReply(prompt: string) {
  const focus = inferFocus(prompt);
  const hint = quickSuggestions[Math.floor(Math.random() * quickSuggestions.length)];

  return new Promise<string>((resolve) => {
    window.setTimeout(() => {
      resolve(`${focus}\n\nSaran cepat: ${hint}`);
    }, 900);
  });
}
