import { VocabWord } from "./types";

function escapeCsvField(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function exportVocabularyCSV(vocab: VocabWord[]) {
  const headers = ["Word", "Translation", "Pronunciation", "Context", "Status", "Language", "Encounters", "Added"];
  const rows = vocab.map((v) => [
    escapeCsvField(v.word),
    escapeCsvField(v.translation),
    escapeCsvField(v.pronunciation || ""),
    escapeCsvField(v.context),
    v.status,
    v.language,
    String(v.encounters),
    v.addedAt.toISOString().split("T")[0],
  ]);

  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "vocabulary-export.csv";
  a.click();
  URL.revokeObjectURL(url);
}
