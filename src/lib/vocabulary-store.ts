import { useState, useCallback, useEffect } from "react";
import { VocabWord, WordStatus } from "./types";
import { supabase } from "@/integrations/supabase/client";

export function useVocabulary() {
  const [vocab, setVocab] = useState<VocabWord[]>([]);
  const [loading, setLoading] = useState(true);

  // Load from database on mount
  useEffect(() => {
    const fetchVocab = async () => {
      const { data, error } = await supabase
        .from("vocabulary")
        .select("*")
        .order("added_at", { ascending: false });

      if (!error && data) {
        setVocab(
          data.map((row) => ({
            id: row.id,
            word: row.word,
            translation: row.translation,
            pronunciation: row.pronunciation || undefined,
            context: row.context,
            status: row.status as WordStatus,
            language: row.language,
            encounters: row.encounters,
            lastSeen: new Date(row.last_seen),
            addedAt: new Date(row.added_at),
          }))
        );
      }
      setLoading(false);
    };
    fetchVocab();
  }, []);

  const addWord = useCallback(
    async (word: Omit<VocabWord, "id" | "encounters" | "lastSeen" | "addedAt">) => {
      const existing = vocab.find(
        (v) => v.word.toLowerCase() === word.word.toLowerCase() && v.language === word.language
      );

      if (existing) {
        const newEncounters = existing.encounters + 1;
        const now = new Date();

        await supabase
          .from("vocabulary")
          .update({ encounters: newEncounters, last_seen: now.toISOString() })
          .eq("id", existing.id);

        setVocab((prev) =>
          prev.map((v) =>
            v.id === existing.id
              ? { ...v, encounters: newEncounters, lastSeen: now }
              : v
          )
        );
      } else {
        const now = new Date();
        const { data, error } = await supabase
          .from("vocabulary")
          .insert({
            word: word.word,
            translation: word.translation,
            pronunciation: word.pronunciation || null,
            context: word.context,
            status: word.status,
            language: word.language,
            encounters: 1,
            last_seen: now.toISOString(),
            added_at: now.toISOString(),
          })
          .select()
          .single();

        if (!error && data) {
          const newWord: VocabWord = {
            id: data.id,
            word: data.word,
            translation: data.translation,
            pronunciation: data.pronunciation || undefined,
            context: data.context,
            status: data.status as WordStatus,
            language: data.language,
            encounters: data.encounters,
            lastSeen: new Date(data.last_seen),
            addedAt: new Date(data.added_at),
          };
          setVocab((prev) => [newWord, ...prev]);
        }
      }
    },
    [vocab]
  );

  const updateStatus = useCallback(async (wordId: string, status: WordStatus) => {
    await supabase.from("vocabulary").update({ status }).eq("id", wordId);
    setVocab((prev) =>
      prev.map((v) => (v.id === wordId ? { ...v, status } : v))
    );
  }, []);

  const removeWord = useCallback(async (wordId: string) => {
    await supabase.from("vocabulary").delete().eq("id", wordId);
    setVocab((prev) => prev.filter((v) => v.id !== wordId));
  }, []);

  const getWordStatus = useCallback(
    (word: string, language: string): WordStatus | undefined => {
      return vocab.find(
        (v) => v.word.toLowerCase() === word.toLowerCase() && v.language === language
      )?.status;
    },
    [vocab]
  );

  return { vocab, addWord, updateStatus, removeWord, getWordStatus, loading };
}
