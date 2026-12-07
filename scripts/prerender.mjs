// Pós-build: injeta o HTML pré-renderizado da página em dist/index.html.
// Pré-requisito: `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
import { readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const ROOT_MARKUP = '<div id="root"></div>'
const indexPath = path.resolve('dist/index.html')
const serverEntry = pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href

const { render } = await import(serverEntry)
const template = await readFile(indexPath, 'utf8')
if (!template.includes(ROOT_MARKUP)) throw new Error(`dist/index.html não tem ${ROOT_MARKUP}`)

await writeFile(indexPath, template.replace(ROOT_MARKUP, `<div id="root">${render()}</div>`))
await rm('dist-ssr', { recursive: true, force: true })
console.log('Página pré-renderizada em dist/index.html')
