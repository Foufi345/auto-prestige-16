import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })
const supabase = createClient(process.env.VITE_SUPABASE_URL, process.env.VITE_SUPABASE_ANON_KEY)

async function run() {
  const { data, error } = await supabase.from('purchases').select('*').limit(1)
  console.log("Purchases columns:", data ? Object.keys(data[0] || {}) : "Empty table")
  if (error) console.error("Error:", error.message)
}
run()
