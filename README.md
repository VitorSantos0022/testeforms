# RT SAÚDE E RESGATE - Sistema de Formulários

Repositório mínimo para um sistema tipo Google Forms usando Next.js + Supabase.

## O que tem aqui
- Frontend (Next.js + Tailwind)
- Backend (rotas API Next.js) conectando ao Supabase
- Esquema SQL em `sql/schema.sql`
- Exportação CSV para abrir no Excel
- Controles: limite total por formulário e limite por pergunta (lógica básica)

## Como rodar localmente
1. Clone:
   ```bash
   git clone <seu-repo>
   cd rt-saude-resgate
   ```
2. Instale dependências:
   ```bash
   npm install
   ```
3. Crie um projeto no Supabase e rode `sql/schema.sql` no SQL editor.
4. Crie `.env.local` com:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   SUPABASE_SERVICE_ROLE_KEY=eyJ...   # usar somente server-side
   ```
5. Rode em dev:
   ```bash
   npm run dev
   ```
6. Acesse `http://localhost:3000`

## Deploy
- Faça push para GitHub e conecte ao Vercel.
- Configure variáveis de ambiente no Vercel (mesmos nomes).
- Habilite RLS no Supabase e crie políticas conforme necessidade.

## Observações
Este repositório contém implementações mínimas e exemplos. Para produção, implemente transações/RPC para evitar race conditions e proteja chaves sensíveis.
