import { createClient } from '@supabase/supabase-js';

// Fallback to empty strings to prevent build crashes; user must provide these in .env.local
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;
