import { useState } from "react";
import { useTextLibrary } from "@/lib/text-store";
import { LANGUAGES } from "@/lib/types";
import LibraryCard from "@/components/LibraryCard";
import UploadBookDialog from "@/components/UploadBookDialog";
import { Search, Plus } from "lucide-react";

export default function LibraryPage() {
  const { texts, removeText } = useTextLibrary();
  const [search, setSearch] = useState("");
  const [langFilter, setLangFilter] = useState<string | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);

  const filtered = texts.filter((t) => {
    const matchSearch =
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.author?.toLowerCase().includes(search.toLowerCase());
    const matchLang = !langFilter || t.language === langFilter;
    return matchSearch && matchLang;
  });

  const activeLangs = [...new Set(texts.map((t) => t.language))];

  return (
    <div className="min-h-screen pb-24 md:pt-20">
      <div className="mx-auto max-w-4xl px-4 pt-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-reading text-2xl font-bold text-foreground">Library</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Your reading collection. Tap a text to start reading.
            </p>
          </div>
          <button
            onClick={() => setUploadOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Upload</span>
          </button>
        </div>

        {/* Search + Filter */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search titles or authors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-input bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setLangFilter(null)}
              className={`rounded-full px-3 py-2 text-xs font-medium transition-colors ${
                !langFilter
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              All
            </button>
            {activeLangs.map((code) => {
              const lang = LANGUAGES.find((l) => l.code === code);
              return (
                <button
                  key={code}
                  onClick={() => setLangFilter(code)}
                  className={`rounded-full px-3 py-2 text-xs font-medium transition-colors ${
                    langFilter === code
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {lang?.flag} {lang?.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((text) => (
            <LibraryCard key={text.id} item={text} onDelete={removeText} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-12 text-center text-sm text-muted-foreground">
            No texts found. Try adjusting your search or filters.
          </div>
        )}
      </div>

      <UploadBookDialog open={uploadOpen} onOpenChange={setUploadOpen} />
    </div>
  );
}
