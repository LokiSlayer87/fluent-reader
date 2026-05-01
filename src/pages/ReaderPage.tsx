import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import { useTextLibrary } from "@/lib/text-store";
import { LANGUAGES, WordStatus } from "@/lib/types";
import { useVocabulary } from "@/lib/vocabulary-store";
import { translateWord } from "@/lib/translate";
import InteractiveWord from "@/components/InteractiveWord";
import WordPopup from "@/components/WordPopup";

const SCROLL_KEY = (id: string) => `reader-scroll:${id}`;

export default function ReaderPage() {
  const { id } = useParams<{ id: string }>();
  const { getTextById, loading: textsLoading, updateProgress } = useTextLibrary();
  const text = getTextById(id || "");
  const { addWord, getWordStatus, updateStatus, vocab } = useVocabulary();

  const [selectedWord, setSelectedWord] = useState<{
    word: string;
    cleanWord: string;
    translation: string;
    pronunciation?: string;
    allTranslations?: string[];
    position: { x: number; y: number };
    sentence: string;
  } | null>(null);

  const [isTranslating, setIsTranslating] = useState(false);

  const paragraphs = useMemo(() => (text?.content || "").split("\n\n").filter(Boolean), [text?.content]);

  const PARAGRAPHS_PER_PAGE = 4;
  const [currentPage, setCurrentPage] = useState(0);
  const restoredRef = useRef(false);
  const saveTimerRef = useRef<number | null>(null);

  const pages = useMemo(() => {
    const result: string[][] = [];
    for (let i = 0; i < paragraphs.length; i += PARAGRAPHS_PER_PAGE) {
      result.push(paragraphs.slice(i, i + PARAGRAPHS_PER_PAGE));
    }
    return result.length ? result : [[]];
  }, [paragraphs]);

  const totalPages = pages.length;

  // Restore saved page once when book loads
  useEffect(() => {
    if (!text || restoredRef.current) return;
    const saved = (text as any).currentPage ?? 0;
    if (saved > 0 && saved < totalPages) {
      setCurrentPage(saved);
    }
    restoredRef.current = true;

    // Restore in-page scroll on next frame so layout exists
    requestAnimationFrame(() => {
      const y = parseInt(localStorage.getItem(SCROLL_KEY(text.id)) || "0", 10);
      if (!isNaN(y) && y > 0) window.scrollTo({ top: y });
    });
  }, [text, totalPages]);

  // Persist scroll position within the current page (debounced)
  useEffect(() => {
    if (!text) return;
    const onScroll = () => {
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = window.setTimeout(() => {
        localStorage.setItem(SCROLL_KEY(text.id), String(window.scrollY));
      }, 200);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    };
  }, [text]);

  // Save current page to DB whenever it changes (after initial restore)
  useEffect(() => {
    if (!text || !restoredRef.current) return;
    const progress = totalPages > 1 ? (currentPage + 1) / totalPages : 1;
    updateProgress(text.id, currentPage, progress);
  }, [currentPage, text, totalPages, updateProgress]);

  const goToPage = useCallback((page: number) => {
    const next = Math.max(0, Math.min(page, totalPages - 1));
    setCurrentPage(next);
    if (text) localStorage.removeItem(SCROLL_KEY(text.id));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [totalPages, text]);


  if (textsLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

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

  const handleWordClick = async (
    e: React.MouseEvent,
    rawWord: string,
    sentence: string
  ) => {
    const cleanWord = rawWord.replace(/[.,;:!?"""''()—\-]/g, "").toLowerCase();
    if (!cleanWord) return;

    const rect = (e.target as HTMLElement).getBoundingClientRect();

    // Show popup immediately with loading state
    setSelectedWord({
      word: rawWord,
      cleanWord,
      translation: "Translating…",
      position: { x: rect.left, y: rect.bottom },
      sentence,
    });
    setIsTranslating(true);

    // Check if we already have this word in vocab
    const existingVocab = vocab.find(
      (v) => v.word.toLowerCase() === cleanWord && v.language === text.language
    );

    let translation: string;
    let pronunciation: string | undefined;
    let allTranslations: string[] | undefined;

    if (existingVocab) {
      translation = existingVocab.translation;
      pronunciation = existingVocab.pronunciation;
    } else {
      const result = await translateWord(cleanWord, text.language, sentence);
      translation = result.translation;
      pronunciation = result.pronunciation || undefined;
      allTranslations = result.allTranslations;
    }

    setSelectedWord({
      word: rawWord,
      cleanWord,
      translation,
      pronunciation,
      allTranslations,
      position: { x: rect.left, y: rect.bottom },
      sentence,
    });
    setIsTranslating(false);

    // Auto-add to vocab
    await addWord({
      word: cleanWord,
      translation,
      pronunciation,
      context: sentence,
      status: getWordStatus(cleanWord, text.language) || "new",
      language: text.language,
    });
  };

  const handleStatusChange = async (status: WordStatus) => {
    if (!selectedWord) return;
    const existing = vocab.find(
      (v) =>
        v.word.toLowerCase() === selectedWord.cleanWord &&
        v.language === text.language
    );
    if (existing) {
      await updateStatus(existing.id, status);
    } else {
      // Word not yet in vocab (translation still in flight) — create it now
      await addWord({
        word: selectedWord.cleanWord,
        translation: selectedWord.translation,
        pronunciation: selectedWord.pronunciation,
        context: selectedWord.sentence,
        status,
        language: text.language,
      });
    }
    setSelectedWord(null);
  };

  // Stats — only count words from THIS book that exist in vocab
  const textWords = text.content
    .split(/\s+/)
    .map((w) => w.replace(/[.,;:!?"""''()—\-]/g, "").toLowerCase())
    .filter(Boolean);
  const uniqueWords = [...new Set(textWords)];
  const uniqueSet = new Set(uniqueWords);
  const bookVocab = vocab.filter(
    (v) => v.language === text.language && uniqueSet.has(v.word.toLowerCase())
  );
  const knownCount = bookVocab.filter((v) => v.status === "known").length;
  const learningCount = bookVocab.filter((v) => v.status === "learning").length;
  const savedCount = bookVocab.length;
  const unseenCount = uniqueWords.length - savedCount;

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
            <span title="Words in this book not yet saved" className="rounded-full bg-word-new-bg px-2 py-0.5">
              {unseenCount} untapped
            </span>
            <span title="Words you're learning" className="rounded-full bg-word-learning-bg px-2 py-0.5 text-primary">
              {learningCount} learning
            </span>
            <span title="Words you know" className="rounded-full bg-muted px-2 py-0.5">
              {knownCount} known
            </span>
          </div>
        </div>
      </header>

      {/* Reading area */}
      <main className="mx-auto max-w-2xl px-6 py-8 md:px-8 md:py-12">
        {/* Page indicator top */}
        {totalPages > 1 && (
          <div className="mb-6 flex items-center justify-between">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 0}
              className="flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="h-4 w-4" /> Previous
            </button>
            <span className="text-xs font-medium text-muted-foreground">
              Page {currentPage + 1} of {totalPages}
            </span>
            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages - 1}
              className="flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Page content with visual border */}
        <div className="rounded-lg border border-border bg-card p-6 md:p-10 shadow-sm min-h-[60vh]">
          <div className="font-reading text-lg leading-[2] text-foreground">
            {pages[currentPage]?.map((para, pi) => {
              const globalPi = currentPage * PARAGRAPHS_PER_PAGE + pi;
              // Split paragraph by single newlines to preserve line breaks
              const lines = para.split("\n");
              return (
                <p key={globalPi} className="mb-6">
                  {lines.map((line, li) => (
                    <span key={`${globalPi}-line-${li}`}>
                      {li > 0 && <br />}
                      {line.split(/(\s+)/).map((token, ti) => {
                        if (/^\s+$/.test(token)) return <span key={ti}> </span>;
                        const cleanWord = token
                          .replace(/[.,;:!?"""''()—-]/g, "")
                          .toLowerCase();
                        const status = getWordStatus(cleanWord, text.language);

                        return (
                          <InteractiveWord
                            key={`${globalPi}-${li}-${ti}`}
                            word={token}
                            status={status}
                            onClick={(e) => handleWordClick(e, token, line)}
                          />
                        );
                      })}
                    </span>
                  ))}
                </p>
              );
            })}
          </div>
        </div>

        {/* Page navigation bottom */}
        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 0}
              className="flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="h-4 w-4" /> Previous
            </button>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <span>Page</span>
              <input
                type="number"
                min={1}
                max={totalPages}
                value={currentPage + 1}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  if (!isNaN(val)) goToPage(val - 1);
                }}
                className="w-12 rounded-md border border-border bg-background px-2 py-1 text-center text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <span>of {totalPages}</span>
            </div>
            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages - 1}
              className="flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </main>

      {/* Word popup */}
      {selectedWord && (
        <WordPopup
          word={selectedWord.word}
          translation={selectedWord.translation}
          pronunciation={selectedWord.pronunciation}
          allTranslations={selectedWord.allTranslations}
          status={getWordStatus(selectedWord.cleanWord, text.language)}
          position={selectedWord.position}
          onClose={() => setSelectedWord(null)}
          onStatusChange={handleStatusChange}
          isLoading={isTranslating}
        />
      )}
    </div>
  );
}
