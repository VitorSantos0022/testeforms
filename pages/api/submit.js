import { supabase } from '../../lib/supabaseClient'

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).end()
  const { form_id, answers, metadata } = req.body
  if(!form_id || !answers) return res.status(400).json({ error: 'Dados incompletos' })

  // fetch form and questions
  const { data: form } = await supabase.from('forms').select('*').eq('id', form_id).single()
  const { data: questions } = await supabase.from('questions').select('*').eq('form_id', form_id)

  // check max submissions
  if(form && form.max_submissions > 0){
    const { count } = await supabase.from('submissions').select('id', { count: 'exact' }).eq('form_id', form_id)
    if(count >= form.max_submissions) return res.status(409).json({ error: 'Limite total de inscrições atingido' })
  }

  // simple per-question check (naive)
  if(questions && questions.length){
    for(const q of questions){
      if(!q.max_answers || q.max_answers === 0) continue
      const answered = answers.find(a=>a.question_id === q.id)
      if(!answered) continue
      // count submissions with non-null answer for question_id
      const { count } = await supabase.rpc('count_answers_for_question', { qid: q.id }).catch(()=>({ data:null, error:null }))
      if(count && count >= q.max_answers) return res.status(409).json({ error: `Limite atingido para pergunta: ${q.label}` })
    }
  }

  const insert = await supabase.from('submissions').insert([{ form_id, answers, metadata }])
  if(insert.error) return res.status(500).json({ error: insert.error.message })
  res.status(201).json({ success:true })
}
