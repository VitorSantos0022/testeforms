import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function Create(){
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')

  async function handleCreate(e){
    e.preventDefault()
    const { data, error } = await supabase.from('forms').insert([{ title, description: desc }]).select().single()
    if (error) return alert('Erro: ' + error.message)
    alert('Form criado: ' + data.id)
  }

  return (
    <div>
      <header className="header"><h1 className="text-2xl">RT SAÚDE E RESGATE</h1></header>
      <main className="container">
        <h2>Criar formulário</h2>
        <form onSubmit={handleCreate} className="mt-4 space-y-3">
          <div>
            <label className="block">Título</label>
            <input value={title} onChange={e=>setTitle(e.target.value)} className="border p-2 w-full"/>
          </div>
          <div>
            <label className="block">Descrição</label>
            <textarea value={desc} onChange={e=>setDesc(e.target.value)} className="border p-2 w-full"/>
          </div>
          <button className="px-4 py-2 bg-rtBlue text-white">Criar</button>
        </form>
      </main>
    </div>
  )
}
