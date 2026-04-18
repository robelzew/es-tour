import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://flqzmlcuexlfffylubbp.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZscXptbGN1ZXhsZmZmeWx1YmJwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYwMDUyOTUsImV4cCI6MjA5MTU4MTI5NX0.gX_vp_DXu_If1UgiSOeDcmSK4U9rRjL0Zou2_7P_5cY";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);