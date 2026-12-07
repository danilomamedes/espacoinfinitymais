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

// A partir daqui o Motion cuida das entradas [data-reveal] (ver src/styles/index.css).
document.documentElement.dataset.hydrated = ''

// No build a página já vem pré-renderizada (scripts/prerender.mjs); no `npm run dev`, não.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
