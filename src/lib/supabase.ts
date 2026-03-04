import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

function isValidConfig(url?: string, key?: string): boolean {
  if (!url || !key) return false
  if (key === 'YOUR_ANON_KEY_HERE') return false
  try {
    new URL(url)
  } catch {
    return false
  }
  return true
}

export const supabase = isValidConfig(supabaseUrl, supabaseAnonKey)
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null

if (!supabase) {
  console.info('[HvA] Supabase not configured — check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env')
}
