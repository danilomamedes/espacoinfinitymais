import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { HomePage } from '@/pages/home-page'
import '@/styles/index.css'

const root = document.getElementById('root')
if (!root) throw new Error('Elemento #root não encontrado no index.html')

const app = (
  <StrictMode>
    <HomePage />
  </StrictMode>
)

// No build a página já vem pré-renderizada (scripts/prerender.mjs); no `npm run dev`, não.
const prerendered = root.hasChildNodes()

// O que a pessoa já viu antes do JS (chegou por âncora, rolagem restaurada ou rolou cedo) não
// pode sumir e entrar de novo: fica marcado como visto e o CSS o mantém visível.
if (prerendered) {
  for (const el of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
    if (el.getBoundingClientRect().top < window.innerHeight) el.dataset.seen = ''
  }
}

// A partir daqui o Motion cuida das outras entradas [data-reveal] (ver src/styles/index.css).
document.documentElement.dataset.hydrated = ''

// A abertura (index.html) some sozinha via CSS; aqui só sai do DOM quando a animação de saída acaba.
const preloader = document.getElementById('preloader')
if (preloader && getComputedStyle(preloader).visibility === 'hidden') preloader.remove()
preloader?.addEventListener('animationend', (event) => {
  if (event.animationName === 'preloader-out') preloader.remove()
})

if (prerendered) hydrateRoot(root, app)
else createRoot(root).render(app)
