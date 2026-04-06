import { VocabWord, WordStatus } from "@/lib/types";
import { Check, GraduationCap, BookmarkPlus, Trash2 } from "lucide-react";

type VocabCardProps = {
  word: VocabWord;
  onStatusChange: (id: string, status: WordStatus) => void;
  onRemove: (id: string) => void;
};

export default function VocabCard({ word, onStatusChange, onRemove }: VocabCardProps) {
  const statusColors = {
    new: "border-l-accent",
    learning: "border-l-primary",
    known: "border-l-muted-foreground",
  };

  return (
    <div
      className={`rounded-lg border border-border bg-card p-4 shadow-card border-l-4 ${statusColors[word.status]} animate-fade-in`}
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-reading text-lg font-semibold text-foreground">
            {word.word}
          </h3>
          {word.pronunciation && (
            <p className="text-xs text-muted-foreground">/{word.pronunciation}/</p>
          )}
          <p className="mt-1 text-sm font-medium text-primary">{word.translation}</p>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <span>{word.encounters}×</span>
        </div>
      </div>

      <p className="mt-2 text-xs text-muted-foreground italic line-clamp-2 font-reading">
        "{word.context}"
      </p>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex gap-1">
          {(["new", "learning", "known"] as WordStatus[]).map((s) => {
            const icons = { new: BookmarkPlus, learning: GraduationCap, known: Check };
            const Icon = icons[s];
            return (
              <button
                key={s}
                onClick={() => onStatusChange(word.id, s)}
                className={`rounded-full p-1.5 transition-colors ${
                  word.status === s
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
                title={s}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            );
          })}
        </div>
        <button
          onClick={() => onRemove(word.id)}
          className="rounded-full p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
