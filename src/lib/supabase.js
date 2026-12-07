import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

// Ganti dengan Project URL & Anon Key dari Supabase Dashboard -> Project Settings -> API
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://nszxtynkvvudgurwmayt.supabase.co';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_dslUCGZYPQhuiiaTv9boVg_Ca7RXdK4';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);