import { supabase } from "@/integrations/supabase/client";

export type TranslationResult = {
  translation: string;
  pronunciation?: string | null;
  allTranslations?: string[];
};

// In-memory cache for AI translations
const cache = new Map<string, TranslationResult>();
// Dedupe in-flight requests for the same word
const inflight = new Map<string, Promise<TranslationResult>>();

export async function translateWord(
  word: string,
  language: string,
  sentence?: string
): Promise<TranslationResult> {
  const key = `${language}:${word}`;
  if (cache.has(key)) return cache.get(key)!;
  if (inflight.has(key)) return inflight.get(key)!;

  const promise = (async (): Promise<TranslationResult> => {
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
    } finally {
      inflight.delete(key);
    }
  })();

  inflight.set(key, promise);
  return promise;
}
