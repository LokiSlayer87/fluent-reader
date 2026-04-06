export type WordStatus = "new" | "learning" | "known";

export type Language = {
  code: string;
  name: string;
  flag: string;
};

export type VocabWord = {
  id: string;
  word: string;
  translation: string;
  pronunciation?: string;
  context: string;
  status: WordStatus;
  language: string;
  encounters: number;
  lastSeen: Date;
  addedAt: Date;
};

export type TextContent = {
  id: string;
  title: string;
  author?: string;
  language: string;
  content: string;
  coverColor: string;
  totalWords: number;
  readProgress: number;
  addedAt: Date;
};

export const LANGUAGES: Language[] = [
  { code: "es", name: "Spanish", flag: "🇪🇸" },
  { code: "fr", name: "French", flag: "🇫🇷" },
  { code: "de", name: "German", flag: "🇩🇪" },
  { code: "it", name: "Italian", flag: "🇮🇹" },
  { code: "pt", name: "Portuguese", flag: "🇧🇷" },
  { code: "ja", name: "Japanese", flag: "🇯🇵" },
  { code: "ko", name: "Korean", flag: "🇰🇷" },
  { code: "zh", name: "Chinese", flag: "🇨🇳" },
  { code: "ru", name: "Russian", flag: "🇷🇺" },
  { code: "ar", name: "Arabic", flag: "🇸🇦" },
];
