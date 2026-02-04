// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js'

// --- PENTING: GANTI INI DENGAN DATA DARI SUPABASE KAMU ---
const supabaseUrl = 'https://lpxiarexaqhkadxvbcbb.supabase.co' 
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxweGlhcmV4YXFoa2FkeHZiY2JiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAxNzk1MTAsImV4cCI6MjA4NTc1NTUxMH0.O-7yFyAKW4LQ6TWlkTCul_aswwwjwhn-YPhgFbGfMmY' 
// ---------------------------------------------------------

export const supabase = createClient(supabaseUrl, supabaseKey)