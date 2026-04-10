import { supabase } from "@/integrations/supabase/client";

export type DictionaryResult = {
  translation: string;
  allTranslations: string[];
};

// In-memory cache
const cache = new Map<string, DictionaryResult>();

export async function lookupFrenchWord(word: string): Promise<DictionaryResult | null> {
  const key = word.toLowerCase().trim();
  if (cache.has(key)) return cache.get(key)!;

  const { data, error } = await supabase
    .from("french_dictionary")
    .select("english")
    .ilike("french", key)
    .limit(20);

  if (error || !data || data.length === 0) return null;

  const allTranslations = data.map((r) => r.english);
  const result: DictionaryResult = {
    translation: allTranslations[0],
    allTranslations,
  };

  cache.set(key, result);
  return result;
}
