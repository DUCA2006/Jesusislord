import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ockfzpuqobdwvempxoqq.supabase.co";

const supabaseKey = "sb_publishable_US9luFbFtFypD4hxG5O8nw_QBl7Xbls";

export const supabase = createClient(supabaseUrl, supabaseKey, {
  
  auth: {
    
    persistSession: true,
    
    autoRefreshToken: true,
    
    detectSessionInUrl: true,
    
  },
  
});