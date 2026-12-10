# Essência Blog

Blog editorial com CMS próprio, construído sem WordPress. É composto por uma área pública para leitura e um painel administrativo protegido em `/admin`, onde os artigos são escritos, publicados e organizados. Quando um artigo é publicado, ele aparece no blog na hora, sem precisar de um novo deploy.

> Projeto de portfólio que demonstra UI/UX, front-end, back-end, autenticação, banco de dados com RLS e gerenciamento de conteúdo.

## Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components, Server Actions) |
| Linguagem | TypeScript |
| Estilo | Tailwind CSS v4 + shadcn/ui (Radix) |
| Ícones | Lucide |
| Banco | Supabase Postgres com Row Level Security |
| Autenticação | Supabase Auth (e-mail e senha) via `@supabase/ssr` |
| Arquivos | Supabase Storage (bucket público `media`) |
| Editor | Tiptap 3 |
| Validação | Zod |

## Funcionalidades

**Área pública**
- Página inicial com artigo em destaque, publicações recentes e filtro por categoria
- Páginas de artigo com URL amigável (`/artigo/titulo-do-artigo`), capa, subtítulo, autor, data, tempo de leitura, barra de progresso, botões de compartilhamento e artigos relacionados
- Páginas de categoria (`/categoria/slug`) e busca (`/busca?q=`) com atalho `/` ou `Ctrl+K`
- Modo claro e escuro, layout responsivo e animações discretas que respeitam `prefers-reduced-motion`
- SEO: metadados por página, Open Graph, Twitter Cards, JSON-LD `BlogPosting`, `sitemap.xml`, `robots.txt` e URLs canônicas

**Painel administrativo (`/admin`)**
- Login com e-mail e senha. Apenas usuários cadastrados na tabela `admins` têm acesso
- Visão geral com o total de artigos publicados, rascunhos e categorias
- Listagem com filtros por status e busca
- Criação, edição e exclusão de artigos, com confirmação antes de excluir
- Editor visual com títulos, negrito, itálico, sublinhado, listas, citações, links e imagens
- Upload da capa (arrastar e soltar) e de imagens no meio do texto para o Supabase Storage
- Botões para salvar como rascunho ou publicar
- Pré-visualização em tempo real (modal) e página dedicada de pré-visualização
- Gerenciamento de categorias: criar, renomear e excluir
- Feedback com toasts, estados de carregamento, validação por campo e aviso de alterações não salvas

## Estrutura

```
src/
├── app/
│   ├── (site)/                 # Área pública: home, artigo, categoria, busca
│   ├── admin/
│   │   ├── login/              # Tela de login
│   │   ├── sem-acesso/         # Conta autenticada, mas sem permissão
│   │   └── (painel)/           # Dashboard, publicações, editor e categorias
│   ├── sitemap.ts · robots.ts · not-found.tsx · layout.tsx · globals.css
├── components/
│   ├── site/                   # Header, footer, cards, filtro, busca, tema
│   ├── article/                # Layout editorial, compartilhamento, progresso
│   ├── admin/                  # Shell do painel, editor, tabelas, upload
│   └── ui/                     # Componentes shadcn/ui
├── lib/
│   ├── data/public.ts          # Leituras públicas com cache ("use cache" + tags)
│   ├── data/admin.ts           # Leituras do painel com verificação de admin
│   ├── actions/                # Server Actions: auth, posts, categorias
│   ├── supabase/               # Clientes: público, servidor, navegador e proxy
│   ├── validations.ts          # Schemas Zod
│   └── sanitize.ts             # Sanitização do HTML dos artigos
└── proxy.ts                    # Renova a sessão e protege /admin
supabase/
├── migrations/…_schema.sql     # Tabelas, gatilhos, RLS e storage
└── seed.sql                    # 6 categorias e 6 artigos de demonstração
```

## Como funciona

### Publicação sem novo deploy
As leituras públicas (`src/lib/data/public.ts`) usam `"use cache"` com as tags `posts` e `categories`. Toda Server Action que altera conteúdo chama `updateTag()`, que invalida o cache na hora. As páginas são servidas como HTML estático e rápido, e a próxima visita já mostra o conteúdo atualizado.

### Segurança em camadas
1. **Proxy** (`src/proxy.ts`): renova a sessão e redireciona visitantes sem login para `/admin/login`.
2. **Servidor**: cada leitura do painel chama `ensureAdmin()`, e cada Server Action chama `requireAdmin()`. As duas confirmam o usuário com `auth.getUser()` e a permissão com a função `is_admin()`.
3. **Banco (RLS)**: visitantes (`anon`) só leem posts com `status = 'published'`. Só administradores leem rascunhos e podem inserir, editar ou excluir posts, categorias e arquivos do bucket `media`.

O front-end usa apenas a URL do projeto e a chave **anon/publishable**, que é pública por design. A `service_role` não é usada em nenhum lugar da aplicação. O HTML dos artigos é sanitizado com `sanitize-html` ao salvar e ao renderizar.

## Instalação local

Requisitos: Node.js 20.9 ou superior e uma conta gratuita no [Supabase](https://supabase.com).

```bash
npm install
cp .env.example .env.local   # preencha com os dados do seu projeto
npm run dev                  # http://localhost:3000
```

| Variável | Onde encontrar |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API Keys → `anon` (ou a chave *publishable*) |
| `NEXT_PUBLIC_SITE_URL` | URL pública do site (`http://localhost:3000` em desenvolvimento) |

## Configuração do Supabase

### 1. Crie o projeto
Em [supabase.com/dashboard](https://supabase.com/dashboard), crie um novo projeto e copie a URL e a chave anon para o `.env.local`.

### 2. Crie o schema
Abra **SQL Editor → New query**, cole o conteúdo de `supabase/migrations/20261209000000_schema.sql` e execute. O script cria:
- o enum `post_status` e as tabelas `posts`, `categories` e `admins`
- a função `is_admin()` e o gatilho que preenche `updated_at` e `published_at`
- as políticas RLS de todas as tabelas
- o bucket público `media` (até 5 MB por arquivo, apenas imagens) e as políticas de escrita

> Com a [Supabase CLI](https://supabase.com/docs/guides/cli), o mesmo resultado vem de `supabase link --project-ref SEU_REF` seguido de `supabase db push`.

### 3. Carregue o conteúdo de demonstração
No SQL Editor, execute `supabase/seed.sql`. Ele cria as 6 categorias e os 6 artigos com imagens do Unsplash. O script é idempotente: pode ser executado mais de uma vez sem duplicar dados.

### 4. Crie o administrador
1. Vá em **Authentication → Users → Add user → Create new user**, informe e-mail e senha e marque **Auto Confirm User**.
2. No SQL Editor, conceda a permissão de administrador:

```sql
insert into public.admins (user_id)
select id from auth.users where email = 'seu-email@exemplo.com';
```

3. Opcional: para exibir seu nome no painel e como autor padrão, defina o metadata do usuário:

```sql
update auth.users
set raw_user_meta_data = raw_user_meta_data || '{"full_name": "Seu Nome"}'
where email = 'seu-email@exemplo.com';
```

### 5. Desative cadastros públicos
Em **Authentication → Sign In / Providers → Email**, desative **Allow new users to sign up**. Mesmo que alguém consiga criar uma conta, ela não terá acesso ao painel sem estar na tabela `admins`.

Pronto: acesse `/admin`, entre com o usuário criado e publique.

## Deploy na Vercel

1. Envie o projeto para um repositório no GitHub.
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório. O framework Next.js é detectado automaticamente.
3. Em **Environment Variables**, cadastre as três variáveis. Em `NEXT_PUBLIC_SITE_URL`, use o domínio final (ex.: `https://essencia-blog.vercel.app`).
4. Clique em **Deploy**.
5. No Supabase, em **Authentication → URL Configuration**, ajuste o **Site URL** para o domínio da Vercel.

Depois do deploy, novas publicações aparecem no site sem rebuild: o cache é invalidado pelas tags no momento em que o artigo é salvo.

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm start` | Servidor de produção (depois do build) |
| `npm run lint` | ESLint |

## Créditos
As imagens de demonstração vêm do [Unsplash](https://unsplash.com). Os textos dos artigos são fictícios, escritos para este projeto.
