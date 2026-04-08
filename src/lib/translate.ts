import { supabase } from "@/integrations/supabase/client";

type TranslationResult = {
  translation: string;
  pronunciation?: string | null;
};

// In-memory cache to avoid re-translating the same word
const cache = new Map<string, TranslationResult>();

export async function translateWord(
  word: string,
  language: string,
  sentence?: string
): Promise<TranslationResult> {
  const key = `${language}:${word}`;
  if (cache.has(key)) return cache.get(key)!;

  try {
    const { data, error } = await supabase.functions.invoke("translate", {
      body: { word, language, sentence },
    });

    if (error) {
      console.error("Translation error:", error);
      return { translation: "Translation unavailable" };
    }

    const result: TranslationResult = {
      translation: data.translation || "Translation unavailable",
      pronunciation: data.pronunciation || undefined,
    };

    cache.set(key, result);
    return result;
  } catch (e) {
    console.error("Translation fetch error:", e);
    return { translation: "Translation unavailable" };
  }
}
