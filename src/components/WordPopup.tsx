import { X, BookmarkPlus, Check, GraduationCap, Loader2 } from "lucide-react";
import { WordStatus } from "@/lib/types";

type WordPopupProps = {
  word: string;
  translation: string;
  pronunciation?: string;
  allTranslations?: string[];
  context?: string;
  status?: WordStatus;
  position: { x: number; y: number };
  onClose: () => void;
  onStatusChange: (status: WordStatus) => void;
  isLoading?: boolean;
};

export default function WordPopup({
  word,
  translation,
  pronunciation,
  allTranslations,
  status,
  position,
  onClose,
  onStatusChange,
  isLoading,
}: WordPopupProps) {
  const style: React.CSSProperties = {
    left: Math.min(position.x, window.innerWidth - 280),
    top: position.y + 8,
  };

  // Deduplicate and limit alternate translations
  const extras = allTranslations
    ? [...new Set(allTranslations)].filter((t) => t !== translation).slice(0, 5)
    : [];

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div
        className="fixed z-50 w-[280px] rounded-xl bg-popover p-4 shadow-popup animate-pop max-h-[60vh] overflow-y-auto"
        style={style}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground font-reading">
              {word}
            </h3>
            {pronunciation && !isLoading && (
              <p className="text-xs text-muted-foreground mt-0.5">
                /{pronunciation}/
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1 text-muted-foreground hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-2">
          {isLoading ? (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Looking up…</span>
            </div>
          ) : (
            <>
              <p className="text-sm font-medium text-primary">{translation}</p>
              {extras.length > 0 && (
                <div className="mt-2 space-y-1">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Also means
                  </p>
                  {extras.map((t, i) => (
                    <p key={i} className="text-xs text-muted-foreground">
                      • {t}
                    </p>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Status buttons */}
        {!isLoading && (
          <div className="mt-3 flex gap-1.5">
            <button
              onClick={() => onStatusChange("new")}
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                status === "new"
                  ? "bg-word-new-bg text-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              <BookmarkPlus className="h-3 w-3" />
              New
            </button>
            <button
              onClick={() => onStatusChange("learning")}
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                status === "learning"
                  ? "bg-word-learning-bg text-primary"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              <GraduationCap className="h-3 w-3" />
              Learning
            </button>
            <button
              onClick={() => onStatusChange("known")}
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                status === "known"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              <Check className="h-3 w-3" />
              Known
            </button>
          </div>
        )}
      </div>
    </>
  );
}
