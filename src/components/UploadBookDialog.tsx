import { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { LANGUAGES } from "@/lib/types";
import { useTextLibrary } from "@/lib/text-store";
import { Upload, FileText, Loader2 } from "lucide-react";
import * as pdfjsLib from "pdfjs-dist";

// Set worker from CDN
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs`;

interface UploadBookDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function UploadBookDialog({ open, onOpenChange }: UploadBookDialogProps) {
  const { addText } = useTextLibrary();
  const fileRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [language, setLanguage] = useState("es");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const COVER_COLORS = [
    "from-amber-400 to-orange-500",
    "from-blue-400 to-indigo-500",
    "from-emerald-400 to-teal-500",
    "from-rose-400 to-pink-500",
    "from-violet-400 to-purple-500",
    "from-cyan-400 to-sky-500",
  ];

  const reset = () => {
    setTitle("");
    setAuthor("");
    setLanguage("es");
    setFile(null);
    setError("");
    setLoading(false);
  };

  const extractTextFromPDF = async (f: File): Promise<string> => {
    const arrayBuffer = await f.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const pages: string[] = [];

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const items = content.items.filter((item: any) => "str" in item) as any[];

      if (items.length === 0) {
        pages.push("");
        continue;
      }

      // Sort items by vertical position (top to bottom), then horizontal (left to right)
      // PDF y-axis goes bottom-up, so we sort descending by y
      items.sort((a: any, b: any) => {
        const ay = a.transform[5];
        const by = b.transform[5];
        if (Math.abs(ay - by) > 2) return by - ay; // different lines
        return a.transform[4] - b.transform[4]; // same line, sort by x
      });

      const lines: string[] = [];
      let currentLine = "";
      let lastY: number | null = null;
      let lastLineHeight = 12;

      for (const item of items) {
        const y = item.transform[5];
        const height = item.height || Math.abs(item.transform[3]) || 12;

        if (lastY !== null) {
          const gap = lastY - y;

          if (gap > height * 1.8) {
            // Large gap → paragraph break
            lines.push(currentLine);
            lines.push(""); // empty line = paragraph separator
            currentLine = item.str;
          } else if (gap > 2) {
            // Normal line break
            lines.push(currentLine);
            currentLine = item.str;
          } else {
            // Same line — append with space if needed
            if (item.str === "" || item.str === " ") {
              currentLine += " ";
            } else if (currentLine && !currentLine.endsWith(" ") && !item.str.startsWith(" ")) {
              currentLine += " " + item.str;
            } else {
              currentLine += item.str;
            }
          }
        } else {
          currentLine = item.str;
        }

        lastY = y;
        lastLineHeight = height;
      }

      if (currentLine) lines.push(currentLine);

      pages.push(lines.join("\n"));
    }

    // Join pages with a clear page separator (double newline)
    return pages.join("\n\n");
  };

  const extractTextFromTXT = (f: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error("Failed to read file"));
      reader.readAsText(f);
    });
  };

  const handleSubmit = async () => {
    if (!file) {
      setError("Please select a file.");
      return;
    }
    if (!title.trim()) {
      setError("Please enter a title.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      let content: string;
      if (file.name.endsWith(".pdf")) {
        content = await extractTextFromPDF(file);
      } else {
        content = await extractTextFromTXT(file);
      }

      if (!content.trim()) {
        setError("Could not extract text from this file.");
        setLoading(false);
        return;
      }

      const wordCount = content.split(/\s+/).filter(Boolean).length;
      const coverColor = COVER_COLORS[Math.floor(Math.random() * COVER_COLORS.length)];

      addText({
        title: title.trim(),
        author: author.trim() || undefined,
        language,
        content,
        coverColor,
        totalWords: wordCount,
      });

      reset();
      onOpenChange(false);
    } catch (err) {
      setError("Failed to parse the file. Please try another.");
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) reset(); onOpenChange(v); }}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Upload a Book</DialogTitle>
          <DialogDescription>
            Add a PDF or text file to your library.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 space-y-4">
          {/* File input */}
          <div>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border bg-muted/50 p-6 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
            >
              {file ? (
                <>
                  <FileText className="h-5 w-5 text-primary" />
                  <span className="truncate max-w-[200px]">{file.name}</span>
                </>
              ) : (
                <>
                  <Upload className="h-5 w-5" />
                  Choose .pdf or .txt file
                </>
              )}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.txt"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setFile(f);
              }}
            />
          </div>

          {/* Title */}
          <div>
            <label className="mb-1 block text-xs font-medium text-foreground">Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Don Quijote"
              className="w-full rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {/* Author */}
          <div>
            <label className="mb-1 block text-xs font-medium text-foreground">Author</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="e.g. Miguel de Cervantes"
              className="w-full rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {/* Language */}
          <div>
            <label className="mb-1 block text-xs font-medium text-foreground">Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.name}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p className="text-xs text-destructive">{error}</p>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              "Add to Library"
            )}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
