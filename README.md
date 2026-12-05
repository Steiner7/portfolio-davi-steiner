# Portfólio · Davi Steiner Freitas

Portfólio pessoal com landing page, carrossel de projetos, página de case para cada trabalho e formulário de contato.

| Parte | Tecnologia | Hospedagem |
|---|---|---|
| Site (`web/`) | Astro + TypeScript | Cloudflare Workers (assets estáticos) |
| API (`api/`) | Node.js + Hono + Drizzle ORM | Render |
| Banco | PostgreSQL | Neon |

```
web/
  src/data/perfil.ts      textos, stack, trajetória, redes
  src/data/projetos.ts    projetos usados como fallback e no seed do banco
  src/components/         seções da landing page
  src/pages/              página inicial, case de cada projeto e 404
api/
  src/app.ts              rotas da API
  src/db/schema.ts        tabelas projetos e mensagens
  scripts/seed.ts         envia os projetos de web/src/data para o banco
render.yaml               blueprint do Render
```

## Rodando localmente

```bash
cd api
cp .env.example .env
npm install
npm run db:push
npm run db:seed
npm run dev
```

```bash
cd web
cp .env.example .env
npm install
npm run dev
```

No `web/.env`, use `PUBLIC_API_URL=http://localhost:3000`. Sem essa variável, o site usa os projetos de `web/src/data/projetos.ts` e o formulário abre o e-mail.

## API

| Método | Rota | Descrição |
|---|---|---|
| GET | `/projetos` | lista os projetos |
| GET | `/projetos/:slug` | um projeto |
| POST | `/contato` | salva uma mensagem (`nome`, `email`, `mensagem`) |
| GET | `/admin/mensagens` | mensagens recebidas (Bearer `ADMIN_TOKEN`) |
| PUT | `/admin/projetos/:slug` | cria ou atualiza um projeto (Bearer `ADMIN_TOKEN`) |
| DELETE | `/admin/projetos/:slug` | remove um projeto (Bearer `ADMIN_TOKEN`) |

## Deploy

### 1. Neon
Crie um projeto em neon.tech, copie a connection string e rode `npm run db:push` e `npm run db:seed` dentro de `api/` com ela no `.env`.

### 2. Resend (aviso de mensagens por e-mail)
Crie uma conta em resend.com usando o mesmo e-mail que vai receber os avisos e gere uma API Key em *API Keys*. Cada mensagem enviada pelo formulário é salva no banco e chega por e-mail; responder o e-mail responde direto para quem escreveu. Para enviar de um endereço próprio (ex.: `contato@seudominio.com`), verifique o domínio no Resend e preencha `EMAIL_FROM`.

### 3. Render
New → Blueprint → selecione este repositório. O `render.yaml` cria o serviço `portfolio-api`. Preencha:
- `DATABASE_URL`: connection string do Neon
- `ALLOWED_ORIGINS`: URL do site no Cloudflare, por exemplo `https://portfolio-davi-steiner.davisteiner.workers.dev`
- `RESEND_API_KEY`: chave do Resend (`NOTIFY_EMAIL` já vem preenchido)

### 4. Cloudflare
Workers & Pages → Create → Import a repository → selecione este repositório.
- Root directory: `web`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Variável de build: `PUBLIC_API_URL` = URL do Render

Os projetos são lidos da API no momento do build, então o site só mostra mudanças do banco depois de um novo build. Para isso acontecer sozinho, crie um Deploy Hook no Cloudflare (Settings → Builds → Deploy Hooks, branch `main`) e coloque a URL dele em `CLOUDFLARE_DEPLOY_HOOK`:
- no `api/.env`, para o `npm run db:seed` pedir o build ao terminar;
- no Render, para as rotas `PUT` e `DELETE /admin/projetos/:slug` pedirem o build depois de alterar o banco.
