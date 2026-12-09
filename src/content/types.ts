// Tipos do conteúdo da página. Todo texto visível sai de src/content/site.ts.

/** Foto otimizada por scripts/optimize-images.mjs: /images/{name}-{w}.{avif,webp} */
export type Photo = {
  name: string
  widths: readonly number[]
  width: number
  height: number
  alt: string
}

/** Botão que abre o WhatsApp com uma mensagem pronta dizendo de onde a pessoa veio. */
export type WhatsAppCta = {
  label: string
  message: string
  /** Rótulo acessível quando o texto visível não basta (ex.: "Saiba Mais"). */
  ariaLabel?: string
}

export type SectionIntro = {
  eyebrow: string
  title: string
  lead?: string
}

export type Founder = {
  name: string
  specialties: string
}

export type Program = {
  id: 'decolar' | 'ps' | 'mis' | 'ttis' | 'pfis' | 'psr'
  name: string
  icon: string
  photo: Photo
  headline: string
  text: string
  badge?: string
  cta: WhatsAppCta
}

export type NavLink = { label: string; href: `#${string}` }
