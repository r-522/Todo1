-- Todo App Schema
-- Run this in your Supabase SQL editor to set up the database.

CREATE TABLE todos (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  title       TEXT        NOT NULL CHECK (char_length(title) BETWEEN 1 AND 500),
  completed   BOOLEAN     NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-update updated_at on row modification
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER todos_updated_at
  BEFORE UPDATE ON todos
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- Indexes for common query patterns
CREATE INDEX todos_created_at_idx ON todos (created_at DESC);
CREATE INDEX todos_completed_idx ON todos (completed);

-- Row Level Security (open policy for MVP — restrict per-user in production)
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public_access"
  ON todos
  FOR ALL
  USING (true)
  WITH CHECK (true);
