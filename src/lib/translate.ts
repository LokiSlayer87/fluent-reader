import { supabase } from "@/integrations/supabase/client";
import { lookupFrenchWord } from "./dictionary-lookup";

export type TranslationResult = {
  translation: string;
  pronunciation?: string | null;
  allTranslations?: string[];
};

// In-memory cache for AI translations
const cache = new Map<string, TranslationResult>();

export async function translateWord(
  word: string,
  language: string,
  sentence?: string
): Promise<TranslationResult> {
  const key = `${language}:${word}`;
  if (cache.has(key)) return cache.get(key)!;

  // For French, use local dictionary first
  if (language === "fr") {
    const dictResult = await lookupFrenchWord(word);
    if (dictResult) {
      const result: TranslationResult = {
        translation: dictResult.translation,
        allTranslations: dictResult.allTranslations,
      };
      cache.set(key, result);
      return result;
    }
  }

  // Fallback to AI translation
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
