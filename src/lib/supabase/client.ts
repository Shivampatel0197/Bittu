import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type MoodLog = {
    id: string;
    user_id: string;
    mood_score: number;
    emotion_tags: string[];
    stress_level: string;
    created_at: string;
};

export type JournalEntry = {
    id: string;
    user_id: string;
    content: string;
    ai_summary: string | null;
    detected_emotions: string[];
    created_at: string;
};
