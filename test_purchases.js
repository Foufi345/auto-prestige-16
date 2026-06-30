import { createClient } from '@supabase/supabase-js'
import fs from 'fs'

const env = fs.readFileSync('.env', 'utf-8')
const vars = {}
env.split('\n').forEach(line => {
  if (line.includes('=')) {
    const [k, v] = line.split('=')
    vars[k.trim()] = v.trim().replace(/^"|"$/g, '')
  }
})

const supabase = createClient(vars['VITE_SUPABASE_URL'], vars['VITE_SUPABASE_ANON_KEY'])

async function run() {
  const { data, error } = await supabase.from('purchases').select('*, cars(*)').order('purchase_date', { ascending: false })
  if (error) {
    console.error("Fetch Error:", error)
  } else {
    console.log("Purchases count:", data.length)
    if (data.length > 0) console.log("First purchase:", data[0])
  }
}
run()
