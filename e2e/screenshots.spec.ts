import { test } from '@playwright/test'

// Prints de cada seção para a entrega. Rodar com: SCREENSHOTS=1 npx playwright test screenshots
const sections = [
  ['01-capa', '#inicio'],
  ['02-quem-somos', '#quem-somos'],
  ['03-momentos', '#momentos'],
  ['04-programas', '#programas'],
  ['05-prosa-de-sucesso', '#prosa-de-sucesso'],
  ['06-contato', '#contato'],
  ['07-rodape', 'footer'],
] as const

test.skip(!process.env.SCREENSHOTS, 'só quando SCREENSHOTS=1')

test('prints das seções', async ({ page }, testInfo) => {
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  // Nas capturas de seção, os elementos fixos ficam presos ao topo da página para não cortar a seção.
  const pinFixed = await page.addStyleTag({
    content: 'header, [data-slot="whatsapp-widget"], a[href="#conteudo"] { position: absolute !important; }',
  })
  for (const [name, selector] of sections) {
    const section = page.locator(selector)
    // Rola até o topo da seção, para as entradas dos títulos dispararem como na navegação real.
    await section.evaluate((el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }))
    // Espera a entrada curta das seções terminar.
    await page.waitForTimeout(900)
    await section.screenshot({ path: `docs/screenshots/${testInfo.project.name}/${name}.png` })
  }

  await pinFixed.evaluate((style) => (style as HTMLStyleElement).remove())
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.getByRole('button', { name: 'Conversar pelo WhatsApp' }).click()
  await page.waitForTimeout(400)
  await page.screenshot({ path: `docs/screenshots/${testInfo.project.name}/08-balao-whatsapp.png` })
})
