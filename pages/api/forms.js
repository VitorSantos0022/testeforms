import { supabase } from '../../lib/supabaseClient'

export default async function handler(req, res){
  if(req.method === 'GET'){
    const { data, error } = await supabase.from('forms').select('*')
    if(error) return res.status(500).json({ error: error.message })
    return res.json(data)
  }
  return res.status(405).end()
}
