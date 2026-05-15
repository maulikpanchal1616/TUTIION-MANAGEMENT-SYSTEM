import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Standard client for client-side and public data fetching
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Admin client for backend operations (Requires Service Role Key)
// Use only in Server Components or API Routes
export const supabaseAdmin = (roleKey: string) => createClient(supabaseUrl, roleKey)
