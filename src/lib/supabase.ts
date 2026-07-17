import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || 'https://mock.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || 'mock-key';

if (supabaseUrl === 'https://mock.supabase.co') {
  console.warn('[AI Studio] Supabase not connected — missing environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
