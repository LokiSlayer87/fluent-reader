import { TextContent, LANGUAGES } from "@/lib/types";
import { BookOpen, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

interface LibraryCardProps {
  item: TextContent;
  onDelete?: (id: string) => void;
}

export default function LibraryCard({ item, onDelete }: LibraryCardProps) {
  const lang = LANGUAGES.find((l) => l.code === item.language);

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onDelete && confirm(`Delete "${item.title}"?`)) {
      onDelete(item.id);
    }
  };

  return (
    <div className="group relative rounded-xl border border-border bg-card shadow-card transition-all hover:shadow-popup hover:-translate-y-1">
      <Link to={`/read/${item.id}`} className="block">
        {/* Cover */}
        <div
          className={`flex h-32 items-center justify-center rounded-t-xl bg-gradient-to-br ${item.coverColor}`}
        >
          <BookOpen className="h-10 w-10 text-popover/80" />
        </div>

        <div className="p-4">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span>{lang?.flag}</span>
            <span>{lang?.name}</span>
          </div>
          <h3 className="mt-1 font-reading text-sm font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {item.title}
          </h3>
          {item.author && (
            <p className="text-xs text-muted-foreground mt-0.5">{item.author}</p>
          )}

          {/* Progress bar */}
          <div className="mt-3">
            <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
              <span>{item.totalWords} words</span>
              <span>{Math.round(item.readProgress)}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${item.readProgress}%` }}
              />
            </div>
          </div>
        </div>
      </Link>

      {/* Delete button */}
      {onDelete && (
        <button
          onClick={handleDelete}
          className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
          aria-label="Delete book"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
