import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://izszamzjaflpoxdatkiz.supabase.co'

const supabaseKey = 'sb_publishable_4-X91idHQsX6y7XinnJgiQ_L7tO-LSC'

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)