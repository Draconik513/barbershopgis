import { createClient } from '@supabase/supabase-js';

// Gunakan nilai hardcoded langsung (lebih aman untuk development)
const supabaseUrl = 'https://bjljqrzmhqpnbjmomefz.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJqbGpxcnptaHFwbmJqbW9tZWZ6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY3ODUzODUsImV4cCI6MjA3MjM2MTM4NX0.gOdjgGEvH2oYwi2dF9KSOGyGYUqSw9EEpq-jwLdpmFQ';

// Buat dan ekspor client Supabase
export const supabase = createClient(supabaseUrl, supabaseKey);