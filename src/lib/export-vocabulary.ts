import { VocabWord } from "./types";

export function exportVocabularyCSV(vocab: VocabWord[]) {
  const headers = ["Word", "Translation", "Pronunciation", "Context", "Status", "Language", "Encounters", "Added"];
  const rows = vocab.map((v) => [
    v.word,
    v.translation,
    v.pronunciation || "",
    `"${v.context.replace(/"/g, '""')}"`,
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
