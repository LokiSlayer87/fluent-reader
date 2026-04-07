import { useState } from "react";
import { useVocabulary } from "@/lib/vocabulary-store";
import { LANGUAGES, WordStatus } from "@/lib/types";
import VocabCard from "@/components/VocabCard";
import { exportVocabularyCSV } from "@/lib/export-vocabulary";
import { Search, BookmarkPlus, GraduationCap, Check, Download } from "lucide-react";

const STATUS_FILTERS: { value: WordStatus | "all"; label: string; icon: typeof BookmarkPlus }[] = [
  { value: "all", label: "All", icon: Search },
  { value: "new", label: "New", icon: BookmarkPlus },
  { value: "learning", label: "Learning", icon: GraduationCap },
  { value: "known", label: "Known", icon: Check },
];

export default function VocabularyPage() {
  const { vocab, updateStatus, removeWord } = useVocabulary();
  const [statusFilter, setStatusFilter] = useState<WordStatus | "all">("all");
  const [search, setSearch] = useState("");

  const filtered = vocab.filter((w) => {
    const matchStatus = statusFilter === "all" || w.status === statusFilter;
    const matchSearch =
      w.word.toLowerCase().includes(search.toLowerCase()) ||
      w.translation.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const counts = {
    all: vocab.length,
    new: vocab.filter((w) => w.status === "new").length,
    learning: vocab.filter((w) => w.status === "learning").length,
    known: vocab.filter((w) => w.status === "known").length,
  };

  return (
    <div className="min-h-screen pb-24 md:pt-20">
      <div className="mx-auto max-w-4xl px-4 pt-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-reading text-2xl font-bold text-foreground">
              Vocabulary
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {vocab.length} words collected across your reading.
            </p>
          </div>
          {filtered.length > 0 && (
            <button
              onClick={() => exportVocabularyCSV(filtered)}
              className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              title="Export vocabulary as CSV"
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Export</span>
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            { label: "New", count: counts.new, color: "bg-word-new-bg text-foreground" },
            { label: "Learning", count: counts.learning, color: "bg-word-learning-bg text-primary" },
            { label: "Known", count: counts.known, color: "bg-primary text-primary-foreground" },
          ].map(({ label, count, color }) => (
            <div
              key={label}
              className={`rounded-xl p-4 text-center ${color}`}
            >
              <div className="text-2xl font-bold">{count}</div>
              <div className="text-xs font-medium opacity-80">{label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search words..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-input bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex gap-1.5">
            {STATUS_FILTERS.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                onClick={() => setStatusFilter(value)}
                className={`flex items-center gap-1 rounded-full px-3 py-2 text-xs font-medium transition-colors ${
                  statusFilter === value
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-3 w-3" />
                {label}
                <span className="ml-0.5 opacity-70">{counts[value]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Word list */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {filtered.map((word) => (
            <VocabCard
              key={word.id}
              word={word}
              onStatusChange={updateStatus}
              onRemove={removeWord}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-12 text-center">
            <GraduationCap className="mx-auto h-10 w-10 text-muted-foreground/40" />
            <p className="mt-3 text-sm text-muted-foreground">
              {vocab.length === 0
                ? "No words yet. Start reading to build your vocabulary!"
                : "No words match your filters."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
