# Espaço Infinity + Vida e Saúde · Landing page

Página única do Espaço Infinity + Vida e Saúde (Tiago e Aline Felipe, Goiânia). Substitui o site em WordPress de
https://espacoinfinitymais.com.br. A ação principal é agendar a Sessão de Prosa de Sucesso gratuita pelo WhatsApp.

Stack: React 19 + Vite + TypeScript (strict) + Tailwind CSS v4 + shadcn/ui (Carousel/Embla) + Motion + Lucide.
Sem back-end e sem Analytics por enquanto.

## Como rodar

Requisitos: Node 22+ (testado no 24).

```bash
npm install
npm run dev        # abre em http://localhost:5173
```

## Scripts

| Comando                                         | O que faz                                                                                   |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `npm run dev`                                   | Servidor de desenvolvimento                                                                 |
| `npm run build`                                 | Typecheck + build + pré-renderização do HTML (`dist/`)                                      |
| `npm run preview`                               | Serve o `dist/` localmente                                                                  |
| `npm run lint` / `npm run typecheck`            | ESLint / TypeScript                                                                         |
| `npm run format`                                | Prettier                                                                                    |
| `npm test`                                      | Testes unitários (Vitest): links do WhatsApp e conteúdo                                     |
| `npm run test:e2e`                              | Testes no navegador (Playwright, desktop 1440 e celular 390) sobre o build                  |
| `SCREENSHOTS=1 npx playwright test screenshots` | Gera os prints de cada seção em `docs/screenshots/`                                         |
| `npm run images`                                | Regera as imagens otimizadas de `public/` a partir de `_briefing/` (precisa da pasta local) |

## Onde está cada coisa

- `src/content/site.ts`: **todo o conteúdo** (textos, programas, mensagens do WhatsApp, contatos). Os textos vêm de
  `docs/copy.md`. Nenhum componente tem texto fixo.
- `src/lib/whatsapp.ts`: único lugar que monta os links `wa.me` (codifica a mensagem).
- `src/features/<seção>/`: uma pasta por seção da página; `src/components/`: peças reutilizáveis.
- `src/styles/index.css`: tokens da marca (cores, tipografia fluida, raio, motion) e regras da barra de rolagem.
- `src/entry-server.tsx` + `scripts/prerender.mjs`: no build, o HTML da página é pré-renderizado (a foto da capa e
  os textos aparecem antes do JavaScript; melhora o LCP no celular). No navegador, o React hidrata esse HTML.
- `index.html`: title, description, canonical, Open Graph e o JSON-LD (Schema.org) do negócio.
- `public/`: só os arquivos usados (AVIF/WebP em vários tamanhos, SVGs da marca, `og-image.jpg`, favicons,
  `robots.txt`, `sitemap.xml`).
- `docs/`: `copy.md`, `seo.md` e `pending-data.md` (Maya) e os prints da entrega.

## Publicar

**Ainda não.** O domínio continua no WordPress até o Danilo decidir onde e quando publicar. Quando for autorizado:
o `dist/` é estático (qualquer hospedagem de site estático serve); configurar cache longo para `/assets/*` e
redirecionamentos 301 das URLs antigas do WordPress (ver `docs/seo.md`).
