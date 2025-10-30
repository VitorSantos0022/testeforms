import { supabase } from '../../lib/supabaseClient'
import Papa from 'papaparse'

export default async function handler(req, res){
  const form_id = req.query.form_id
  if(!form_id) return res.status(400).send('form_id required')

  const { data: submissions, error } = await supabase.from('submissions').select('*').eq('form_id', form_id)
  if(error) return res.status(500).send(error.message)

  // normalize: columns submission_id, created_at, then answers as JSON string
  const rows = submissions.map(s => ({
    submission_id: s.id,
    created_at: s.created_at,
    answers: JSON.stringify(s.answers),
    metadata: s.metadata ? JSON.stringify(s.metadata) : ''
  }))

  const csv = Papa.unparse(rows)
  res.setHeader('Content-Type', 'text/csv')
  res.setHeader('Content-Disposition', `attachment; filename="form_${form_id}_export.csv"`)
  res.send(csv)
}
