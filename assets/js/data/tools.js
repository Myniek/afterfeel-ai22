(() => {
const gradients = {
  violet: ["#a78bfa", "#7c3aed"],
  lilac: ["#c4b5fd", "#8b5cf6"],
  indigo: ["#a5b4fc", "#6366f1"],
  sky: ["#a5d8ff", "#60a5fa"],
  mint: ["#a7f3d0", "#34d399"],
  peach: ["#fbcfe8", "#f0abfc"],
  amber: ["#fde68a", "#fbbf24"],
  rose: ["#fecdd3", "#fb7185"]
};

const categories = [
  {
    id: "ai-research",
    name: "AI Research",
    glyph: "R",
    grad: gradients.lilac,
    description: "Notatki, dokumenty, research, nauka i praca ze zrodlami."
  },
  {
    id: "video-ai",
    name: "Video AI",
    glyph: "VID",
    grad: gradients.peach,
    description: "Generowanie krotkich filmow, scen i wideo AI z promptow."
  },
  {
    id: "ai-developer-tools",
    name: "AI Developer Tools",
    glyph: "{ }",
    grad: gradients.indigo,
    description: "Testowanie modeli, promptow, API i prostych prototypow AI."
  },
  {
    id: "ai-chat",
    name: "AI Chat",
    glyph: "C",
    grad: gradients.sky,
    description: "Chatboty do pisania, nauki, kodowania i szybkich odpowiedzi."
  },
  {
    id: "ai-coding",
    name: "AI Coding",
    glyph: "</>",
    grad: gradients.mint,
    description: "Asystenci kodowania dla developerow i pracy w edytorze."
  }
];

const tools = [
  {
    id: "notebooklm",
    name: "NotebookLM",
    category: "AI Research",
    tagline: "Darmowy asystent Google do notatek, zrodel, PDF-ow i nauki. Dobry do researchu, streszczen i pracy z materialami.",
    badges: ["100% darmowe", "Research", "Google"],
    badgeKind: "free",
    featured: true,
    recent: true,
    pricing: "100% darmowe",
    tag: "Research",
    glyph: "NLM",
    grad: ["#4285f4", "#7c3aed"],
    url: "https://workspace.google.com/products/notebooklm/",
    affiliateUrl: null,
    supports: {
      bookmarks: true,
      affiliate: true
    }
  },
  {
    id: "digen-ai",
    name: "Digen.ai",
    category: "Video AI",
    tagline: "Digen.ai to narzedzie do generowania wideo AI. Pozwala tworzyc krotkie filmy i sceny z promptow, korzystajac z darmowych modeli oraz gotowych presetow.",
    badges: ["Darmowe z limitami", "Video AI", "Prompt to video", "Free limits"],
    badgeKind: "limited",
    featured: false,
    recent: true,
    pricing: "Darmowe z limitami",
    tag: "Video AI",
    tags: ["Video AI", "Generowanie wideo", "Prompt to video", "Free limits"],
    glyph: "D",
    grad: ["#111827", "#7c3aed"],
    url: "https://digen.ai/pl/explore",
    affiliateUrl: null,
    supports: {
      bookmarks: true,
      affiliate: true
    }
  },
  {
    id: "google-ai-studio",
    name: "Google AI Studio",
    category: "AI Developer Tools",
    tagline: "Darmowe srodowisko Google do testowania modeli Gemini, promptow i prostych prototypow AI.",
    badges: ["100% darmowe", "Gemini", "AI Developer Tools"],
    badgeKind: "free",
    featured: true,
    recent: false,
    pricing: "100% darmowe",
    tag: "Dev tools",
    glyph: "AI",
    grad: ["#34a853", "#4285f4"],
    url: "https://aistudio.google.com",
    affiliateUrl: null,
    supports: {
      bookmarks: true,
      affiliate: true
    }
  },
  {
    id: "deepseek-chat",
    name: "DeepSeek Chat",
    category: "AI Chat",
    tagline: "Darmowy chatbot AI do pisania, kodowania, nauki i szybkich odpowiedzi. Dobra alternatywa dla znanych asystentow AI.",
    badges: ["100% darmowe", "AI Chat", "Kodowanie"],
    badgeKind: "free",
    featured: false,
    recent: false,
    pricing: "100% darmowe",
    tag: "Chat",
    glyph: "DS",
    grad: ["#2563eb", "#60a5fa"],
    url: "https://chat.deepseek.com",
    affiliateUrl: null,
    supports: {
      bookmarks: true,
      affiliate: true
    }
  },
  {
    id: "windsurf",
    name: "Windsurf",
    category: "AI Coding",
    tagline: "AI coding assistant dla developerow. Pomaga pisac, refactorowac i rozumiec kod w edytorze.",
    badges: ["AI coding", "Darmowe z limitami", "Developerzy"],
    badgeKind: "limited",
    featured: true,
    recent: true,
    pricing: "Darmowe z limitami",
    tag: "Kod",
    glyph: "WS",
    grad: ["#06b6d4", "#2563eb"],
    url: "https://windsurf.com",
    affiliateUrl: null,
    supports: {
      bookmarks: true,
      affiliate: true
    }
  }
];

window.AF_DATA = {
  categories,
  tools
};
})();
