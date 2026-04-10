import { useState, useCallback, useEffect } from "react";
import { TextContent } from "./types";
import { supabase } from "@/integrations/supabase/client";

export function useTextLibrary() {
  const [texts, setTexts] = useState<TextContent[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch books from database on mount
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
          data.map((row) => ({
            id: row.id,
            title: row.title,
            author: row.author || undefined,
            language: row.language,
            content: row.content,
            coverColor: row.cover_color,
            totalWords: row.total_words,
            readProgress: row.read_progress,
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

      if (error) {
        console.error("Failed to save book:", error);
        return "";
      }

      const newText: TextContent = {
        id: data.id,
        title: data.title,
        author: data.author || undefined,
        language: data.language,
        content: data.content,
        coverColor: data.cover_color,
        totalWords: data.total_words,
        readProgress: data.read_progress,
        addedAt: new Date(data.created_at),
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

  const getTextById = useCallback(
    (id: string) => {
      return texts.find((t) => t.id === id);
    },
    [texts]
  );

  return { texts, addText, removeText, getTextById, loading };
}
