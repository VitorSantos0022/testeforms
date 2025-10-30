import Link from 'next/link'

export default function Home(){
  return (
    <div>
      <header className="header">
        <h1 className="text-2xl font-bold">RT SAÚDE E RESGATE</h1>
      </header>
      <main className="container">
        <h2 className="text-xl mt-4">Painel</h2>
        <ul className="mt-4 space-y-2">
          <li><Link href="/create"><a className="underline">Criar Formulário</a></Link></li>
          <li><Link href="/admin/dashboard"><a className="underline">Painel Admin</a></Link></li>
        </ul>
      </main>
    </div>
  )
}
