import { useState, useCallback, useEffect } from "react";
import { TextContent } from "./types";
import { supabase } from "@/integrations/supabase/client";

type TextWithProgress = TextContent & { currentPage: number };

export function useTextLibrary() {
  const [texts, setTexts] = useState<TextWithProgress[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      const { data, error } = await supabase
        .from("books")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Failed to fetch books:", error);
      } else if (data) {
        setTexts(
          data.map((row: any) => ({
            id: row.id,
            title: row.title,
            author: row.author || undefined,
            language: row.language,
            content: row.content,
            coverColor: row.cover_color,
            totalWords: row.total_words,
            readProgress: row.read_progress,
            currentPage: row.current_page ?? 0,
            addedAt: new Date(row.created_at),
          }))
        );
      }
      setLoading(false);
    };
    fetchBooks();
  }, []);

  const addText = useCallback(
    async (text: Omit<TextContent, "id" | "readProgress" | "addedAt">) => {
      const { data, error } = await supabase
        .from("books")
        .insert({
          title: text.title,
          author: text.author || null,
          language: text.language,
          content: text.content,
          cover_color: text.coverColor,
          total_words: text.totalWords,
        })
        .select()
        .single();

      if (error || !data) {
        console.error("Failed to save book:", error);
        return "";
      }

      const row: any = data;
      const newText: TextWithProgress = {
        id: row.id,
        title: row.title,
        author: row.author || undefined,
        language: row.language,
        content: row.content,
        coverColor: row.cover_color,
        totalWords: row.total_words,
        readProgress: row.read_progress,
        currentPage: row.current_page ?? 0,
        addedAt: new Date(row.created_at),
      };
      setTexts((prev) => [newText, ...prev]);
      return newText.id;
    },
    []
  );

  const removeText = useCallback(async (id: string) => {
    const { error } = await supabase.from("books").delete().eq("id", id);
    if (error) {
      console.error("Failed to delete book:", error);
      return;
    }
    setTexts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const updateProgress = useCallback(
    async (id: string, currentPage: number, readProgress: number) => {
      // Optimistic local update
      setTexts((prev) =>
        prev.map((t) =>
          t.id === id ? { ...t, currentPage, readProgress } : t
        )
      );
      const { error } = await supabase
        .from("books")
        .update({ current_page: currentPage, read_progress: readProgress } as any)
        .eq("id", id);
      if (error) console.error("Failed to save progress:", error);
    },
    []
  );

  const getTextById = useCallback(
    (id: string) => texts.find((t) => t.id === id),
    [texts]
  );

  return { texts, addText, removeText, updateProgress, getTextById, loading };
}

