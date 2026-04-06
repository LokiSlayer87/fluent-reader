import { useState, useCallback } from "react";
import { VocabWord, WordStatus } from "./types";
import { SAMPLE_VOCAB } from "./sample-data";

// Simple in-memory store (will be replaced with DB later)
let globalVocab: VocabWord[] = [...SAMPLE_VOCAB];

export function useVocabulary() {
  const [vocab, setVocab] = useState<VocabWord[]>(globalVocab);

  const addWord = useCallback(
    (word: Omit<VocabWord, "id" | "encounters" | "lastSeen" | "addedAt">) => {
      const existing = globalVocab.find(
        (v) => v.word.toLowerCase() === word.word.toLowerCase() && v.language === word.language
      );
      if (existing) {
        globalVocab = globalVocab.map((v) =>
          v.id === existing.id
            ? { ...v, encounters: v.encounters + 1, lastSeen: new Date() }
            : v
        );
      } else {
        const newWord: VocabWord = {
          ...word,
          id: `v${Date.now()}`,
          encounters: 1,
          lastSeen: new Date(),
          addedAt: new Date(),
        };
        globalVocab = [...globalVocab, newWord];
      }
      setVocab([...globalVocab]);
    },
    []
  );

  const updateStatus = useCallback((wordId: string, status: WordStatus) => {
    globalVocab = globalVocab.map((v) =>
      v.id === wordId ? { ...v, status } : v
    );
    setVocab([...globalVocab]);
  }, []);

  const removeWord = useCallback((wordId: string) => {
    globalVocab = globalVocab.filter((v) => v.id !== wordId);
    setVocab([...globalVocab]);
  }, []);

  const getWordStatus = useCallback(
    (word: string, language: string): WordStatus | undefined => {
      return globalVocab.find(
        (v) => v.word.toLowerCase() === word.toLowerCase() && v.language === language
      )?.status;
    },
    [vocab]
  );

  return { vocab, addWord, updateStatus, removeWord, getWordStatus };
}
