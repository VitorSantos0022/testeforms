import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'

export default function FormPage(){
  const router = useRouter()
  const { id } = router.query
  const [form, setForm] = useState(null)
  const [answers, setAnswers] = useState({})

  useEffect(()=>{
    if(!id) return
    supabase.from('forms').select('*').eq('id', id).single().then(r=>setForm(r.data))
  },[id])

  async function handleSubmit(e){
    e.preventDefault()
    const payload = { form_id: id, answers: Object.entries(answers).map(([k,v])=>({ question_id: k, answer: v })) }
    const res = await fetch('/api/submit', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify(payload)})
    const j = await res.json()
    if(!res.ok) return alert('Erro: ' + (j.error || JSON.stringify(j)))
    alert('Enviado com sucesso')
  }

  if(!form) return <div className="container">Carregando...</div>

  return (
    <div>
      <header className="header"><h1>RT SAÚDE E RESGATE</h1></header>
      <main className="container">
        <h2>{form.title}</h2>
        <p>{form.description}</p>
        <form onSubmit={handleSubmit} className="mt-4">
          {/* Implementação mínima: here you would render dynamic questions */}
          <div>
            <label>Resposta exemplo</label>
            <input onChange={e=>setAnswers({...answers, ['example']: e.target.value})} className="border p-2 w-full"/>
          </div>
          <button className="mt-4 px-4 py-2 bg-rtBlue text-white">Enviar</button>
        </form>
      </main>
    </div>
  )
}
