import { TextContent, LANGUAGES } from "@/lib/types";
import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

export default function LibraryCard({ item }: { item: TextContent }) {
  const lang = LANGUAGES.find((l) => l.code === item.language);

  return (
    <Link
      to={`/read/${item.id}`}
      className="group block rounded-xl border border-border bg-card shadow-card transition-all hover:shadow-popup hover:-translate-y-1"
    >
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
  );
}
