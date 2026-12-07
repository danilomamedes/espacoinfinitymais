# SEO · Espaço Infinity + Vida e Saúde

Só dados do briefing. Idioma: `pt-BR`. Página única, sem blog.

## Título e descrição

- **Title (≈58 caracteres):** `Espaço Infinity + Vida e Saúde | Terapia Sistêmica em Goiânia`
- **Meta description (≈155 caracteres):** `Terapia sistêmica, mentorias e treinamentos em Goiânia, online ou presencial. Agende gratuitamente sua Sessão de Prosa de Sucesso pelo WhatsApp.`
- **Canonical:** `https://espacoinfinitymais.com.br/` (o domínio ainda está no WordPress; só ativar quando o Danilo decidir publicar)
- **robots:** `index, follow`
- **lang:** `<html lang="pt-BR">`
- **theme-color:** `#13141D`
- **Favicon:** `logo/favicon.png`

Palavras-chave de apoio (para os textos já existentes, sem inventar conteúdo novo): terapia sistêmica Goiânia, constelação familiar Goiânia, constelação empresarial, mentoria sistêmica, terapia de casais, atendimento online. A principal é "terapia sistêmica em Goiânia" (o briefing descreve o negócio assim).

## H1/H2

H1 único na capa (Transforme Sua Vida, Cuidando da Alma!). Cada seção usa um H2 (os do `copy.md`). Cada programa usa H3. Ordem sem pular níveis.

## Open Graph e Twitter

```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="pt_BR" />
<meta property="og:site_name" content="Espaço Infinity + Vida e Saúde" />
<meta property="og:url" content="https://espacoinfinitymais.com.br/" />
<meta
  property="og:title"
  content="Espaço Infinity + Vida e Saúde | Transforme sua vida, cuidando da sua alma"
/>
<meta
  property="og:description"
  content="Terapia sistêmica, mentorias e treinamentos em Goiânia, online ou presencial. Agende gratuitamente sua Sessão de Prosa de Sucesso."
/>
<meta property="og:image" content="https://espacoinfinitymais.com.br/og-image.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Tiago e Aline Felipe, fundadores do Espaço Infinity + Vida e Saúde" />
<meta name="twitter:card" content="summary_large_image" />
```

- **Imagem 1200×630:** o Theo monta com as fotos do briefing (Tiago e Aline + logo, fundo `#13141D`, amarelo `#F9D261`). Arquivo `public/og-image.jpg`, abaixo de 300 KB. A URL absoluta só vale após definir o domínio final (usar variável `VITE_SITE_URL`).
- Sem texto pequeno na imagem; margem de segurança de 60 px.

## Schema.org (JSON-LD)

Tipo `ProfessionalService` (negócio local de serviços). Só dados do briefing: sem avaliações, notas, horários, preços, coordenadas ou CEP (ainda não temos). Preencher os itens que faltam quando o cliente enviar (ver `pending-data.md`).

```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://espacoinfinitymais.com.br/#negocio",
  "name": "Espaço Infinity + Vida e Saúde",
  "description": "Alcance uma vida plena e equilibrada, superando desafios emocionais, profissionais, financeiros e de relacionamentos.",
  "url": "https://espacoinfinitymais.com.br/",
  "logo": "https://espacoinfinitymais.com.br/logo.svg",
  "image": "https://espacoinfinitymais.com.br/og-image.jpg",
  "email": "contato@espacoinfinitymais.com.br",
  "telephone": "+5562981209231",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Avenida Madri, 1494, Faiçalville",
    "addressLocality": "Goiânia",
    "addressRegion": "GO",
    "addressCountry": "BR"
  },
  "areaServed": { "@type": "City", "name": "Goiânia" },
  "availableLanguage": "pt-BR",
  "sameAs": ["https://www.instagram.com/espacoinfinitymais/"],
  "founder": [
    { "@type": "Person", "name": "Tiago Felipe" },
    { "@type": "Person", "name": "Aline Felipe" }
  ],
  "knowsAbout": [
    "Terapia sistêmica",
    "Constelações Familiares e Empresariais",
    "Mentoria",
    "Terapia de casais"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Programas",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Decolar" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "PS - Prosa de Sucesso" } },
      {
        "@type": "Offer",
        "itemOffered": { "@type": "Service", "name": "MIS - Mentoria Inteligência Sistêmica" }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "TTIS - Treinamento Terapêutico com Inteligência Sistêmica"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": { "@type": "Service", "name": "PFIS - Para que seu Filho Tenha Sucesso" }
      },
      {
        "@type": "Offer",
        "itemOffered": { "@type": "Service", "name": "PSR - Para o Sucesso de Sua Relação" }
      }
    ]
  }
}
```

Observações:

- Os dois nomes (`Tiago Felipe`, `Aline Felipe`) vêm do briefing; sem `jobTitle` para não repetir títulos como credencial formal.
- Não usar `MedicalBusiness`/`HealthAndBeautyBusiness` nem `Physician`/`Psychologist`: o briefing não afirma atuação regulada de saúde.
- `priceRange`, `openingHours`, `geo`, `postalCode`, `aggregateRating`: não incluir até haver dado real.
- Não usar FAQPage (não há FAQ e o Google não dá mais rich result para ele).
- O JSON-LD deve ficar em um `<script type="application/ld+json">` no `index.html`. Validar no Rich Results Test depois de publicar.

## Arquivos técnicos

- `public/robots.txt`: `User-agent: *` / `Allow: /` / `Sitemap: https://espacoinfinitymais.com.br/sitemap.xml` (só ao publicar; enquanto o domínio estiver no WordPress, não publicar).
- `public/sitemap.xml`: uma URL (`/`).
- `public/llms.txt` (opcional, baixo esforço): nome, descrição, programas, contato e endereço, igual ao `copy.md`.
- Imagens: `width`/`height` definidos, `loading="lazy"` abaixo da dobra, a foto da capa com `fetchpriority="high"`, formatos WebP/AVIF, fonte Bai Jamjuree com `font-display: swap` e só os pesos usados (400, 600, 700).
- Meta de GEO: o texto da seção "Contato" e o JSON-LD devem dizer sempre o mesmo (nome, endereço, e-mail, WhatsApp).
- Migração: ao publicar no domínio atual, manter `https://espacoinfinitymais.com.br/` como a única URL e fazer 301 das URLs antigas do WordPress que tinham tráfego (lista a pedir ao cliente via Search Console).
