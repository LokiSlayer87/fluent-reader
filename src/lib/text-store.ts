import { useState, useCallback } from "react";
import { TextContent } from "./types";
import { SAMPLE_TEXTS } from "./sample-data";

let globalTexts: TextContent[] = [...SAMPLE_TEXTS];

export function useTextLibrary() {
  const [texts, setTexts] = useState<TextContent[]>(globalTexts);

  const addText = useCallback((text: Omit<TextContent, "id" | "readProgress" | "addedAt">) => {
    const newText: TextContent = {
      ...text,
      id: `t${Date.now()}`,
      readProgress: 0,
      addedAt: new Date(),
    };
    globalTexts = [...globalTexts, newText];
    setTexts([...globalTexts]);
    return newText.id;
  }, []);

  const removeText = useCallback((id: string) => {
    globalTexts = globalTexts.filter((t) => t.id !== id);
    setTexts([...globalTexts]);
  }, []);

  const getTextById = useCallback((id: string) => {
    return globalTexts.find((t) => t.id === id);
  }, []);

  return { texts, addText, removeText, getTextById };
}
