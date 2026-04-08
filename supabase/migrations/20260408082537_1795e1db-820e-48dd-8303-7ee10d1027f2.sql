
CREATE TABLE public.french_dictionary (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  french TEXT NOT NULL,
  english TEXT NOT NULL
);

CREATE INDEX idx_french_dictionary_french ON public.french_dictionary (french);
CREATE INDEX idx_french_dictionary_french_lower ON public.french_dictionary (lower(french));

ALTER TABLE public.french_dictionary ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read dictionary entries"
  ON public.french_dictionary
  FOR SELECT
  USING (true);
