import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, BookOpen, BarChart3 } from "lucide-react";
import { MOCK_TRANSLATIONS } from "@/lib/sample-data";
import { useTextLibrary } from "@/lib/text-store";
import { LANGUAGES, WordStatus } from "@/lib/types";
import { useVocabulary } from "@/lib/vocabulary-store";
import InteractiveWord from "@/components/InteractiveWord";
import WordPopup from "@/components/WordPopup";

export default function ReaderPage() {
  const { id } = useParams<{ id: string }>();
  const { getTextById } = useTextLibrary();
  const text = getTextById(id || "");
  const { addWord, getWordStatus, updateStatus, vocab } = useVocabulary();

  const [selectedWord, setSelectedWord] = useState<{
    word: string;
    cleanWord: string;
    translation: string;
    pronunciation?: string;
    position: { x: number; y: number };
    sentence: string;
  } | null>(null);

  if (!text) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Text not found</p>
          <Link to="/library" className="mt-2 text-primary hover:underline text-sm">
            Back to Library
          </Link>
        </div>
      </div>
    );
  }

  const lang = LANGUAGES.find((l) => l.code === text.language);
  const dict = MOCK_TRANSLATIONS[text.language] || {};

  const paragraphs = text.content.split("\n\n").filter(Boolean);

  const handleWordClick = (
    e: React.MouseEvent,
    rawWord: string,
    sentence: string
  ) => {
    const cleanWord = rawWord.replace(/[.,;:!?"""''()—\-]/g, "").toLowerCase();
    if (!cleanWord) return;

    const entry = dict[cleanWord];
    const translation = entry?.translation || "Translation unavailable";
    const pronunciation = entry?.pronunciation;

    const rect = (e.target as HTMLElement).getBoundingClientRect();

    setSelectedWord({
      word: rawWord,
      cleanWord,
      translation,
      pronunciation,
      position: { x: rect.left, y: rect.bottom },
      sentence,
    });

    // Auto-add to vocab on first tap
    addWord({
      word: cleanWord,
      translation,
      pronunciation,
      context: sentence,
      status: getWordStatus(cleanWord, text.language) || "new",
      language: text.language,
    });
  };

  const handleStatusChange = (status: WordStatus) => {
    if (!selectedWord) return;
    const existing = vocab.find(
      (v) =>
        v.word.toLowerCase() === selectedWord.cleanWord &&
        v.language === text.language
    );
    if (existing) {
      updateStatus(existing.id, status);
    }
    setSelectedWord(null);
  };

  // Stats
  const textWords = text.content
    .split(/\s+/)
    .map((w) => w.replace(/[.,;:!?"""''()—\-]/g, "").toLowerCase())
    .filter(Boolean);
  const uniqueWords = [...new Set(textWords)];
  const knownCount = uniqueWords.filter(
    (w) => getWordStatus(w, text.language) === "known"
  ).length;
  const learningCount = uniqueWords.filter(
    (w) => getWordStatus(w, text.language) === "learning"
  ).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <Link
            to="/library"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Library</span>
          </Link>

          <div className="text-center">
            <h1 className="text-sm font-semibold text-foreground line-clamp-1">
              {text.title}
            </h1>
            <p className="text-[10px] text-muted-foreground">
              {lang?.flag} {lang?.name}
            </p>
          </div>

          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="rounded-full bg-word-new-bg px-2 py-0.5">
              {uniqueWords.length - knownCount - learningCount} new
            </span>
            <span className="rounded-full bg-word-learning-bg px-2 py-0.5 text-primary">
              {learningCount}
            </span>
            <span className="rounded-full bg-muted px-2 py-0.5">
              {knownCount} ✓
            </span>
          </div>
        </div>
      </header>

      {/* Reading area */}
      <main className="mx-auto max-w-2xl px-6 py-8 md:px-8 md:py-12">
        <div className="font-reading text-lg leading-[2] text-foreground">
          {paragraphs.map((para, pi) => (
            <p key={pi} className="mb-6">
              {para.split(/(\s+)/).map((token, ti) => {
                if (/^\s+$/.test(token)) return <span key={ti}> </span>;
                const cleanWord = token
                  .replace(/[.,;:!?"""''()—\-]/g, "")
                  .toLowerCase();
                const status = getWordStatus(cleanWord, text.language);

                return (
                  <InteractiveWord
                    key={`${pi}-${ti}`}
                    word={token}
                    status={status}
                    onClick={(e) => handleWordClick(e, token, para)}
                  />
                );
              })}
            </p>
          ))}
        </div>
      </main>

      {/* Word popup */}
      {selectedWord && (
        <WordPopup
          word={selectedWord.word}
          translation={selectedWord.translation}
          pronunciation={selectedWord.pronunciation}
          status={getWordStatus(selectedWord.cleanWord, text.language)}
          position={selectedWord.position}
          onClose={() => setSelectedWord(null)}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
}
