import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// Anon client for client-side reads (subject to RLS).
export const supabase = createClient(url, anonKey);

// Admin client for server-side reads. Bypasses RLS — most of our API routes
// use this for convenience.
export const supabaseAdmin = createClient(url, serviceRoleKey);
