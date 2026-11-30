ALTER TABLE public.certificates
  ADD COLUMN IF NOT EXISTS assessment_type TEXT NOT NULL DEFAULT 'AI-graded knowledge assessment',
  ADD COLUMN IF NOT EXISTS project_url TEXT;

