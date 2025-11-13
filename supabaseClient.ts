import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://vzrnbrpfmuhjldzljaub.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ6cm5icnBmbXVoamxkemxqYXViIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI4NzE2MDIsImV4cCI6MjA3ODQ0NzYwMn0.5nRx3EO8m62v3NQyLNA4vfKuTAF0ofzjAtHsBSN9HBA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
