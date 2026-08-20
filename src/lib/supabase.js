import { createClient } from '@supabase/supabase-js';

// TUGAS: Ganti value ini dengan URL dan KEY dari Supabase
const supabaseUrl = 'https://hslpixibiddfftuqsplp.supabase.co';
const supabaseAnonKey = 'sb_publishable_s1xnJ8eiPAwJWt837bmiSQ_QIXeOH5t';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
