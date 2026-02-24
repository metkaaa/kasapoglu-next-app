import { createClient } from "@supabase/supabase-js";

const fallbackSupabaseUrl = "https://ttvrhjbuolemkqcbvmtx.supabase.co";
const fallbackSupabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR0dnJoamJ1b2xlbWtxY2J2bXR4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE5NTY5NzIsImV4cCI6MjA4NzUzMjk3Mn0.scY_bgZcCMeWE9ZaRK6FirHaMm48C8v5ychNW8rFf9o";
const envSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const envSupabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseUrl = envSupabaseUrl || fallbackSupabaseUrl;
const supabaseAnonKey = envSupabaseAnonKey || fallbackSupabaseAnonKey;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing Supabase environment variables: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY"
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
