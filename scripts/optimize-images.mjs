// Gera as imagens otimizadas de public/ a partir do material do cliente em _briefing/.
// Só entram os arquivos usados na página. Rodar com `npm run images` sempre que o material mudar.
import { copyFile, mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SRC = '_briefing'
const OUT = 'public'
const IMG = path.join(OUT, 'images')

const photos = [
  // Retrato oficial do casal com recorte transparente (capa) e versão em estúdio (quem somos).
  {
    src: 'imagens/fotos/tiago-e-aline-felipe-espaco-infinity-mais.png',
    name: 'tiago-e-aline-felipe-espaco-infinity-mais',
    widths: [360, 540, 720, 881],
  },
  {
    src: 'imagens/fotos/tiago-e-aline-felipe-nossa-essencia-espaco-infinity-mais.png',
    name: 'tiago-e-aline-felipe-nossa-essencia-espaco-infinity-mais',
    widths: [400, 600, 850],
  },
  {
    src: 'imagens/fotos/tiago-e-aline-felipe-fundadores-espaco-infinity-mais.jpg',
    name: 'tiago-e-aline-felipe-fundadores-espaco-infinity-mais',
    widths: [400],
  },
  ...[1, 2, 3, 4, 5].map((n) => ({
    src: `imagens/fotos/encontro-espaco-infinity-mais-${n}.jpg`,
    name: `encontro-espaco-infinity-mais-${n}`,
    widths: [800, 1280, 1800],
  })),
  ...[
    'programa-decolar-espaco-infinity-mais',
    'programa-ps-prosa-de-sucesso-espaco-infinity-mais',
    'programa-mis-mentoria-inteligencia-sistemica-espaco-infinity-mais',
    'programa-ttis-treinamento-terapeutico-espaco-infinity-mais',
    'programa-pfis-sucesso-filhos-espaco-infinity-mais',
    'programa-psr-sucesso-relacao-espaco-infinity-mais',
  ].map((name) => ({
    src: `imagens/programas/${name}.jpg`,
    name,
    widths: [640, 1152],
  })),
  { src: 'imagens/fundos/Infinity-Momentos-que-Transformam-.jpg', name: 'prosa-fundo', widths: [800, 1280] },
]

const svgs = [
  ['logo/logo.svg', 'logo.svg'],
  ['imagens/graficos/plus.svg', 'plus.svg'],
  ['imagens/graficos/infinity.svg', 'infinity.svg'],
  ['imagens/fundos/Branding.svg', 'branding.svg'],
  ['imagens/icones/Decolar.svg', 'icons/decolar.svg'],
  ['imagens/icones/PS-prosa-de-sucesso.svg', 'icons/ps.svg'],
  ['imagens/icones/MIS-mentoria-iteligencia-sistemica.svg', 'icons/mis.svg'],
  ['imagens/icones/TTIS-treinamento-tepapeutico.svg', 'icons/ttis.svg'],
  ['imagens/icones/PFIS-para-que-seu-filho-tenha-sucesso.svg', 'icons/pfis.svg'],
  ['imagens/icones/PSR-para-o-sucesso-de-sua-relacao.svg', 'icons/psr.svg'],
]

async function optimizePhoto({ src, name, widths }) {
  const input = path.join(SRC, src)
  const { width: original = 0 } = await sharp(input).metadata()
  for (const width of widths) {
    if (width > original) throw new Error(`${src}: ${width}px é maior que o original (${original}px)`)
    const base = sharp(input).resize({ width })
    await base
      .clone()
      .avif({ quality: 78, effort: 6 })
      .toFile(path.join(IMG, `${name}-${width}.avif`))
    await base
      .clone()
      .webp({ quality: 90, alphaQuality: 95 })
      .toFile(path.join(IMG, `${name}-${width}.webp`))
  }
}

// Imagem de compartilhamento (Open Graph) 1200x630: fundo da marca, logo e o casal.
async function buildShareImage() {
  const W = 1200
  const H = 630
  const couple = await sharp(path.join(SRC, 'imagens/fotos/tiago-e-aline-felipe-espaco-infinity-mais.png'))
    .resize({ height: 600 })
    .toBuffer()
  const { width: coupleWidth = 0 } = await sharp(couple).metadata()
  const logo = await sharp(path.join(SRC, 'logo/logo.svg'), { density: 300 })
    .resize({ width: 560 })
    .toBuffer()
  const glow = Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="g" cx="78%" cy="55%" r="55%">
        <stop offset="0" stop-color="#F9D261" stop-opacity="0.28"/>
        <stop offset="1" stop-color="#13141D" stop-opacity="0"/>
      </radialGradient></defs>
      <rect width="100%" height="100%" fill="#13141D"/>
      <rect width="100%" height="100%" fill="url(#g)"/>
    </svg>`,
  )
  await sharp(glow)
    .composite([
      { input: couple, left: W - coupleWidth - 40, top: H - 600 },
      { input: logo, left: 72, top: 268 },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(OUT, 'og-image.jpg'))
}

// O infinito decorativo vai como bitmap: o SVG com contorno em degradê, ampliado, custa segundos de renderização no celular.
async function buildInfinityBitmap() {
  await sharp(path.join(SRC, 'imagens/graficos/infinity.svg'), { density: 200 })
    .resize({ width: 1600 })
    .webp({ quality: 60, alphaQuality: 60 })
    .toFile(path.join(IMG, 'infinity-1600.webp'))
}

async function buildFavicons() {
  const src = path.join(SRC, 'logo/favicon.png')
  await sharp(src).resize(32).png().toFile(path.join(OUT, 'favicon-32.png'))
  await sharp(src)
    .resize(180)
    .flatten({ background: '#13141D' })
    .png()
    .toFile(path.join(OUT, 'apple-touch-icon.png'))
}

await rm(IMG, { recursive: true, force: true })
await mkdir(path.join(IMG, 'icons'), { recursive: true })
await Promise.all(photos.map(optimizePhoto))
await Promise.all(svgs.map(([from, to]) => copyFile(path.join(SRC, from), path.join(IMG, to))))
await buildShareImage()
await buildFavicons()
await buildInfinityBitmap()
console.log('Imagens geradas em public/')
