
const SUPABASE_URL = "https://vffpmojkffynnrordwjc.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_oQFzB3k-5xExkYd4Y9Dayw_W7aeh3N2";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

console.log("LOVE AGAIN connected to Supabase!");
