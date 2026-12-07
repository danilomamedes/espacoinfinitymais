import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { HomePage } from '@/pages/home-page'

// Usado só no build (scripts/prerender.mjs): gera o HTML da página para a foto da capa
// e os textos aparecerem antes do JavaScript, o que derruba o LCP no celular.
export function render(): string {
  return renderToString(
    <StrictMode>
      <HomePage />
    </StrictMode>,
  )
}
