import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ygkyimelwpkvqvpabsbn.supabase.co';
const supabaseAnonKey = 'sb_publishable_DjIBqzBnMVN0X2yAf4_a6A_Ee1CWfdk';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
