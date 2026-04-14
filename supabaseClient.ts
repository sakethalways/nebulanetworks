import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://edwgklagewlfmjffeesi.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVkd2drbGFnZXdsZm1qZmZlZXNpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ3MDgwMDEsImV4cCI6MjA4MDI4NDAwMX0.FkQ374w2jh0CronBs202NpgIeuOztZPe9CGX4J-MyDc';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
