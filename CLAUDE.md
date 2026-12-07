# Espaço Infinity + Vida e Saúde · Landing page

Landing page de página única (one-page) do Espaço Infinity + Vida e Saúde, de Tiago e Aline Felipe (terapia
sistêmica, mentorias e treinamentos em Goiânia). Substitui o site em WordPress de
https://espacoinfinitymais.com.br. A ação principal é agendar a Sessão de Prosa de Sucesso gratuita pelo WhatsApp.

No Paperclip: projeto "DMR Digital · espacoinfinitymais", feito pelo time (Maya → Theo → Argus).

## Horas

**Não se lançam horas deste projeto no DMR Track** (decidido pelo Danilo em 07/12/2026), nem se pergunta em qual
projeto lançar.

## Material

- `_briefing/CONTEUDO.md`: todo o conteúdo do site antigo, na ordem da página (textos, botões, links, contatos,
  cores e fontes). Ler primeiro.
- `_briefing/logo/`, `_briefing/imagens/` (fotos, gráficos, ícones, fundos) e `_briefing/nao-usados/` (reserva).
- `_briefing/` fica fora do Git. Para `public/` vão só os arquivos usados, já otimizados.

## Decisões

- Visual novo e moderno, com a mesma identidade: logo, azul-escuro `#13141D`, amarelo `#F9D261`, fonte
  Bai Jamjuree, fotos e as seções do site atual.
- A Maya pode melhorar os textos, sem mudar programas, contatos, endereço e WhatsApp.
- Nada de depoimentos, números, preços, títulos ou promessas que não estejam no briefing.

## Estrutura

Landing sem back-end: tudo na raiz do projeto (sem `frontend/` nem `backend/`), um só `package.json`.
Stack: React + Vite + TypeScript + Tailwind + shadcn/ui + Motion + Lucide.

## Comandos

- `npm run dev`: abre a página em localhost (http://localhost:5173).
- `npm run build`: typecheck, build e pré-renderização do HTML em `dist/`; `npm run preview` serve o build.
- `npm run lint`, `npm run typecheck`, `npm test` (Vitest) e `npm run test:e2e` (Playwright sobre o build).
- `SCREENSHOTS=1 npx playwright test screenshots`: prints de cada seção em `docs/screenshots/`.
- `npm run images`: regera as imagens de `public/` a partir de `_briefing/`.
- Conteúdo: tudo em `src/content/site.ts` (textos de `docs/copy.md`); links do WhatsApp só por `src/lib/whatsapp.ts`.

## Publicar

Ainda não. O domínio continua no WordPress até o Danilo decidir onde e quando publicar. Nada de deploy, DNS ou
contas sem autorização.
