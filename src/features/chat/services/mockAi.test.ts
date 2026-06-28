import { describe, expect, it } from "vitest";
import { summarizeConversationTitle } from "@/features/chat/services/mockAi";

describe("summarizeConversationTitle", () => {
  it("mengembalikan judul default ketika prompt kosong", () => {
    expect(summarizeConversationTitle("   ")).toBe("Percakapan baru");
  });

  it("memangkas judul panjang agar tetap ringkas", () => {
    expect(summarizeConversationTitle("Ini adalah prompt yang sangat panjang untuk menguji judul percakapan")).toBe(
      "Ini adalah prompt yang sangat panj...",
    );
  });

  it("mempertahankan judul pendek", () => {
    expect(summarizeConversationTitle("Buat roadmap AI")).toBe("Buat roadmap AI");
  });
});
