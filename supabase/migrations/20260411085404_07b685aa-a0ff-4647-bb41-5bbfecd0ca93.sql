
CREATE TABLE public.vocabulary (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  word TEXT NOT NULL,
  translation TEXT NOT NULL,
  pronunciation TEXT,
  context TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new',
  language TEXT NOT NULL,
  encounters INTEGER NOT NULL DEFAULT 1,
  last_seen TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  added_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.vocabulary ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read vocabulary" ON public.vocabulary FOR SELECT USING (true);
CREATE POLICY "Anyone can insert vocabulary" ON public.vocabulary FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update vocabulary" ON public.vocabulary FOR UPDATE USING (true);
CREATE POLICY "Anyone can delete vocabulary" ON public.vocabulary FOR DELETE USING (true);

CREATE UNIQUE INDEX idx_vocabulary_word_language ON public.vocabulary (lower(word), language);
