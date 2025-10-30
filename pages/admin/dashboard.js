import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import Link from 'next/link'

export default function Dashboard(){
  const [forms, setForms] = useState([])

  useEffect(()=>{ supabase.from('forms').select('*').then(r=>setForms(r.data || [])) },[])

  return (
    <div>
      <header className="header"><h1>RT SAÚDE E RESGATE - Admin</h1></header>
      <main className="container">
        <h2>Formulários</h2>
        <ul className="mt-4 space-y-2">
          {forms.map(f=>(
            <li key={f.id} className="p-3 border rounded">
              <strong>{f.title}</strong> <div className="text-sm">{f.created_at}</div>
              <div className="mt-2 space-x-2">
                <Link href={`/form/${f.id}`}><a className="underline">Abrir formulário</a></Link>
                <a className="underline" href={`/api/export?form_id=${f.id}`}>Exportar CSV</a>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
