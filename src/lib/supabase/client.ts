import { createClient } from '@supabase/supabase-js'

// Placeholder values allow the module to initialize safely during next build
// without env vars. At runtime, real values must be set via .env.local.
// Requests will fail gracefully (caught by TanStack Query) if values are missing.
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://placeholder.supabase.co',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? 'placeholder-key'
)
