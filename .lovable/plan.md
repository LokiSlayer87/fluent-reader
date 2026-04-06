

## Plan: Add Vocabulary Export

Add an export button to the Vocabulary page that lets users download their vocabulary as a CSV file.

### What changes

**1. Create `src/lib/export-vocabulary.ts`** — utility function that converts the vocabulary array to CSV format (columns: word, translation, pronunciation, context, status, language, encounters, added date) and triggers a browser download.

**2. Update `src/pages/VocabularyPage.tsx`** — add a "Download" icon button next to the page header that calls the export function with the current filtered vocabulary list. Uses the `Download` icon from lucide-react.

### Details
- CSV includes headers: Word, Translation, Pronunciation, Context, Status, Language, Encounters, Added
- Exports whatever is currently filtered (so users can export just "learning" words, etc.)
- Uses `Blob` + `URL.createObjectURL` for client-side download — no backend needed
- File named `vocabulary-export.csv`

