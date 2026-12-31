This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Scripts

- `npm run dev` — desenvolvimento
- `npm run build` — build de produção
- `npm run start` — servidor de produção
- `npm run lint` — lint (ESLint)
- `npm run lint:fix` — lint com correção automática
- `npm run typecheck` — verificação de tipos (tsc)
- `npm run test` — testes unitários (Vitest)
- `npm run format` — formatação com Prettier
- `npm run format:check` — verificação de formatação

## Automação

- **CI**: `.github/workflows/ci.yml` roda lint, typecheck, testes e build em push/PR.
- **Deploy**: `.github/workflows/deploy.yml` faz deploy no Vercel quando há push em `main` (requer os secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID` e `VERCEL_PROJECT_ID`).
- **Formulário de contacto**: a rota `POST /api/contact` recebe os envios do formulário da secção "Contacto". Configure a variável `CONTACT_WEBHOOK_URL` (ex.: Formspree, Make, n8n) para receber os dados.
- **Dados centralizados**: WhatsApp, e-mails, navegação, horários, feriados e conteúdo (serviços, projetos, slides, sobre) vivem em `app/site-config.ts`, `lib/holidays.ts` e `lib/content.tsx`.
- **Sitemap**: gerado a partir de `app/routes.ts`.
- **Prospecção**: `docs/prospects.md` lista empresas/instituições sem site/sistema e as propostas correspondentes.
