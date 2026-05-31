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
    id: "image-ai",
    name: "Image AI",
    glyph: "IMG",
    grad: gradients.rose,
    description: "Generowanie obrazow, grafik, zdjec i materialow wizualnych AI."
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
    image: "assets/images/tools/notebooklm.png",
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
    image: "assets/images/tools/digen..png",
    grad: ["#111827", "#7c3aed"],
    url: "https://digen.ai/pl/explore",
    affiliateUrl: null,
    supports: {
      bookmarks: true,
      affiliate: true
    }
  },
  {
    id: "tiktok-symphony",
    name: "TikTok Symphony",
    category: "Video AI",
    tagline: "Darmowe narzedzia AI od TikToka do generowania obrazow i wideo. Co tydzien otrzymujesz okolo 1000 kredytow do tworzenia materialow marketingowych, grafik i krotkich filmow AI. Wymaga konta TikTok. Funkcje AI Video znajduja sie w lewym menu.",
    badges: ["Free limits", "Video AI", "Image AI", "Marketing"],
    badgeKind: "limited",
    featured: false,
    recent: true,
    pricing: "Darmowe z limitami",
    tag: "Video AI",
    tags: ["Image AI", "Generowanie obrazow", "Generowanie wideo", "TikTok", "Marketing", "Free limits"],
    glyph: "TS",
    image: "assets/images/tools/tiktok-symphony.png",
    grad: ["#111827", "#ff0050"],
    url: "https://ads.tiktok.com/creative/creativestudio/create9",
    affiliateUrl: null,
    supports: {
      bookmarks: true,
      affiliate: true
    }
  },
  {
    id: "perchance-ai",
    name: "Perchance AI",
    category: "Image AI",
    tagline: "Calkowicie darmowy generator obrazow AI dzialajacy w przegladarce. WebGL, WebGPU, wiele stylow i szybkie generowanie bez logowania.",
    badges: ["100% darmowe", "Image AI", "Bez logowania"],
    badgeKind: "free",
    featured: false,
    recent: true,
    pricing: "100% darmowe",
    tag: "Image AI",
    tags: ["Image AI", "Generator obrazow", "WebGL", "WebGPU", "Bez logowania"],
    grad: ["#f59e0b", "#ec4899"],
    url: "https://perchance.org/ai-text-to-image-generator",
    affiliateUrl: null,
    supports: {
      bookmarks: true,
      affiliate: true
    }
  },
  {
    id: "freeforai",
    name: "FreeForAI",
    category: "Image AI",
    tagline: "Darmowy generator obrazow AI oparty o FLUX.1 Dev. Pozwala tworzyc grafiki i zdjecia bez zakladania konta.",
    badges: ["100% darmowe", "Image AI", "FLUX.1 Dev", "Bez konta"],
    badgeKind: "free",
    featured: false,
    recent: true,
    pricing: "100% darmowe",
    tag: "Image AI",
    tags: ["Image AI", "Generator obrazow", "FLUX.1 Dev", "Bez konta"],
    glyph: "FAI",
    image: "assets/images/tools/freeforai.png",
    grad: ["#22c55e", "#14b8a6"],
    url: "https://draw.freeforai.com",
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
    image: "assets/images/tools/Google ai studio .png",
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
    image: "assets/images/tools/Deepseak.png",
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
    image: "assets/images/tools/Windsurf.png",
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
