# Autoescola André · Landing page

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion. Pronta para deploy na Vercel, sem configuração extra.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Onde trocar cada coisa

| O quê | Onde |
| --- | --- |
| Nome, endereço, CEP, WhatsApp, e-mail, horários, Instagram, bairros, domínio, credenciamento no Detran-MG | `lib/site.ts` |
| Mensagens pré-preenchidas do WhatsApp | `lib/site.ts` → `mensagens` |
| Perguntas do FAQ (também usadas no JSON-LD) | `lib/faq.ts` |
| Logo | Oficial em `public/imagens/logo.png` (fundo transparente) e o losango do favicon em `public/imagens/logo-icone.png`. Ao trocar, rode `npm run gerar-imagens` para refazer favicon, ícone da Apple e imagem OG. Original em alta em `fotos-originais/logo-andre.png`. |
| Imagem de compartilhamento (1200x630) | `public/imagens/og.jpg` |
| Foto do topo | `public/imagens/hero/` + `components/secoes/Hero.tsx` |
| Fotos de aprovados | `public/imagens/aprovados/` + `components/secoes/Aprovados.tsx` |
| Foto da equipe | `public/imagens/equipe/` + `components/secoes/PorQue.tsx` |
| Avaliações do Google (texto e nota) | `components/secoes/Aprovados.tsx` → `destaques` e `avaliacoesCurtas`; nota e total em `lib/site.ts` → `google` |
| Pista com o carrinho (Como funciona + Aprovados) | `components/PistaRolagem.tsx` (envolve as duas seções em `app/page.tsx`) |
| Placas e semáforos decorativos | `components/Sinalizacao.tsx` |

As fotos ficam em WebP, com no máximo 1600 px no lado maior; o `next/image` entrega AVIF/WebP no tamanho certo para cada tela. Os originais em JPG estão em `fotos-originais/`, fora do site e ignorados no git. Para converter fotos novas: `sharp` com `.rotate().resize({ width: 1600, height: 1600, fit: "inside" }).webp({ quality: 80 })`.

Cada `<PhotoPlaceholder />` tem um comentário `TODO` com o `<Image />` que entra no lugar. Fotos do Instagram só com autorização do cliente e dos alunos.

## Domínio

Enquanto o domínio não estiver definido, os deploys na Vercel usam automaticamente o domínio de produção do projeto (`VERCEL_PROJECT_PRODUCTION_URL`) em canonical, sitemap, robots e Open Graph. Para fixar o domínio, defina `NEXT_PUBLIC_SITE_URL` na Vercel ou troque `DOMINIO_PADRAO` em `lib/site.ts`.

Para achar todas as pendências: procure por `TODO` no projeto.
