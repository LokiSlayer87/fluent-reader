

## Plan: PDF Book Upload + Dark Mode Toggle

### 1. Dark Mode Toggle

**Add to `AppNav.tsx`**: A sun/moon icon button that toggles the `dark` class on `<html>`. Persist the preference in `localStorage`. On mount, read from localStorage (or system preference via `prefers-color-scheme`).

**Create `src/hooks/use-theme.ts`**: A small hook that manages the `dark` class on `document.documentElement` and syncs with localStorage key `"theme"`.

### 2. PDF/Book Upload

**Create `src/lib/text-store.ts`**: An in-memory store (similar to `vocabulary-store.ts`) that holds the user's text library — seeded with `SAMPLE_TEXTS` and allowing additions. Exposes `useTextLibrary()` with `texts`, `addText()`, `removeText()`.

**Create `src/components/UploadBookDialog.tsx`**: A dialog (using existing shadcn Dialog) with:
- File input accepting `.pdf` and `.txt` files
- Title, author, and language fields (language as a select from `LANGUAGES`)
- On submit: parse the file (PDF via `pdfjs-dist` for text extraction, or `.txt` via `FileReader`), create a `TextContent` entry, and add it to the store

**Install `pdfjs-dist`**: For client-side PDF text extraction.

**Update `LibraryPage.tsx`**: 
- Add an "Upload Book" button that opens the dialog
- Switch from importing `SAMPLE_TEXTS` directly to using `useTextLibrary()` hook

**Update `Index.tsx`**: Also use `useTextLibrary()` for the sample library section.

**Update `ReaderPage.tsx`**: Look up text by ID from `useTextLibrary()` instead of `SAMPLE_TEXTS`.

### Technical Details

- **PDF parsing**: `pdfjs-dist` extracts text page-by-page, concatenated with newlines. The worker will be loaded from CDN.
- **Dark mode**: Uses the `class` strategy already configured in `tailwind.config.ts` (`darkMode: ["class"]`). CSS variables for dark mode are already defined in `index.css`.
- **Theme hook** stores `"light"` | `"dark"` in localStorage and applies the class immediately.
- **Text store** follows the same global mutable array + React state pattern used in `vocabulary-store.ts`.

### Files Changed/Created

| File | Action |
|------|--------|
| `src/hooks/use-theme.ts` | Create |
| `src/lib/text-store.ts` | Create |
| `src/components/UploadBookDialog.tsx` | Create |
| `src/components/AppNav.tsx` | Edit — add dark mode toggle |
| `src/pages/LibraryPage.tsx` | Edit — add upload button, use text store |
| `src/pages/Index.tsx` | Edit — use text store |
| `src/pages/ReaderPage.tsx` | Edit — use text store |
| `package.json` | Add `pdfjs-dist` |

