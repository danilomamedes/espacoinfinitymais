import { expect, type Locator, type Page, test } from '@playwright/test'

const WHATSAPP = 'https://wa.me/5562981209231'

test.describe('landing page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('tem um só H1, com o título do briefing', async ({ page }) => {
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('h1')).toHaveText('Transforme Sua Vida, Cuidando da Sua Alma!')
  })

  test('todo link do WhatsApp vai para o número oficial, com mensagem, em nova aba', async ({ page }) => {
    // O balão do WhatsApp só existe aberto; abre para conferir o link dele também.
    await page.getByRole('button', { name: 'Conversar pelo WhatsApp' }).click()
    const links = page.locator('a[href*="wa.me"]')
    const count = await links.count()
    expect(count).toBeGreaterThanOrEqual(12)
    for (let i = 0; i < count; i++) {
      const link = links.nth(i)
      const href = (await link.getAttribute('href')) ?? ''
      const url = new URL(href)
      expect(url.origin + url.pathname).toBe(WHATSAPP)
      expect(url.searchParams.get('text')?.startsWith('Olá!')).toBeTruthy()
      await expect(link).toHaveAttribute('target', '_blank')
      await expect(link).toHaveAttribute('rel', /noopener/)
    }
  })

  test('contatos do briefing', async ({ page }) => {
    await expect(page.locator('a[href="mailto:contato@espacoinfinitymais.com.br"]').first()).toBeVisible()
    await expect(
      page.locator('a[href="https://www.instagram.com/espacoinfinitymais/"]').first(),
    ).toBeVisible()
    await expect(page.getByText('Avenida Madri, 1494 · Faiçalville · Goiânia - GO')).toBeVisible()
  })

  test('rodapé com o ano atual', async ({ page }) => {
    const year = new Date().getFullYear()
    await expect(
      page.getByText(`Espaço Infinity + Vida e Saúde © ${year}. Transformando Pessoas, Cuidando da Alma.`),
    ).toBeVisible()
  })

  test('nada passa da largura da tela', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBe(0)
  })

  test('carrossel anda pelas setas e pelo teclado', async ({ page }) => {
    const carousel = page.getByRole('region', { name: 'Fotos dos encontros do Espaço Infinity' })
    const next = carousel.getByRole('button', { name: 'Próxima foto' }).locator('visible=true')
    await next.scrollIntoViewIfNeeded()
    await expect(carousel.getByRole('button', { name: 'Ir para a foto 1' })).toHaveAttribute(
      'aria-current',
      'true',
    )
    await next.click()
    await expect(carousel.getByRole('button', { name: 'Ir para a foto 2' })).toHaveAttribute(
      'aria-current',
      'true',
    )
    await next.focus()
    await page.keyboard.press('ArrowRight')
    await expect(carousel.getByRole('button', { name: 'Ir para a foto 3' })).toHaveAttribute(
      'aria-current',
      'true',
    )
    await page.keyboard.press('ArrowLeft')
    await expect(carousel.getByRole('button', { name: 'Ir para a foto 2' })).toHaveAttribute(
      'aria-current',
      'true',
    )
  })

  test('balão do WhatsApp abre, fecha com Esc e não mexe a página para o lado', async ({ page }) => {
    const toggle = page.getByRole('button', { name: 'Conversar pelo WhatsApp' })
    const before = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      bodyLeft: document.body.getBoundingClientRect().left,
    }))
    await toggle.click()
    const dialog = page.getByRole('dialog', { name: 'Infinity +' })
    await expect(dialog).toBeVisible()
    await expect(dialog.getByText('Ei, como posso te ajudar hoje?')).toBeVisible()
    const after = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      bodyLeft: document.body.getBoundingClientRect().left,
    }))
    expect(after).toEqual(before)
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(page.getByRole('button', { name: 'Conversar pelo WhatsApp' })).toBeFocused()
  })

  test('skip link é o primeiro item do Tab', async ({ page, isMobile }) => {
    test.skip(isMobile, 'teclado só no desktop')
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: 'Pular para o conteúdo' })).toBeFocused()
  })
})

// toBeVisible() aceita opacidade 0; aqui conferimos a opacidade de verdade.
const opacityOf = (locator: Locator) => locator.evaluate((el) => Number(getComputedStyle(el).opacity))

/** Opacidade do elemento e de todos os ancestrais (a animação pode estar num wrapper). */
const effectiveOpacityOf = (locator: Locator) =>
  locator.evaluate((el) => {
    let opacity = 1
    for (let node: Element | null = el; node; node = node.parentElement) {
      opacity *= Number(getComputedStyle(node).opacity)
    }
    return opacity
  })

const SECTION_IDS = ['#quem-somos', '#momentos', '#programas', '#prosa-de-sucesso', '#contato']

test('áreas de toque do contato com 44 px ou mais', async ({ page }) => {
  await page.goto('/')
  const contact = page.locator('#contato')
  const links = [
    contact.locator('a[href*="wa.me"]'),
    contact.locator('a[href^="mailto:"]'),
    contact.getByRole('link', { name: /Ver no mapa/ }),
    page.getByRole('link', { name: /início da página/ }),
  ]
  for (const link of links) {
    const box = await link.boundingBox()
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44)
  }
})

test('chamada final mostra o número em texto, caso o WhatsApp não abra', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('#prosa-de-sucesso')
  await expect(section.getByText('Prefere ligar ou salvar?')).toBeVisible()
  await expect(section.locator('a[href="tel:+5562981209231"]')).toHaveText('(62) 98120-9231')
})

test.describe('hidratação com o JS atrasado', () => {
  test.beforeEach(async ({ page }) => {
    // Atrasa o bundle para a página pré-renderizada ficar na tela antes de hidratar.
    await page.route('**/assets/*.js', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      await route.continue()
    })
    // A cada quadro, desde o HTML puro: o título de Programas está na tela? com que opacidade?
    await page.addInitScript(() => {
      const frames: { onScreen: boolean; opacity: number }[] = []
      Object.assign(window, { __frames: frames })
      const sample = () => {
        const el = document.getElementById('programas-title')
        if (el) {
          const rect = el.getBoundingClientRect()
          let opacity = 1
          for (let node: Element | null = el; node; node = node.parentElement) {
            opacity *= Number(getComputedStyle(node).opacity)
          }
          frames.push({ onScreen: rect.bottom > 0 && rect.top < window.innerHeight, opacity })
        }
        requestAnimationFrame(sample)
      }
      requestAnimationFrame(sample)
    })
  })

  /** Falha se o título apareceu inteiro na tela e depois sumiu (a "piscada"). */
  async function expectNoFlicker(page: Page) {
    await expect(page.locator('html[data-hydrated]')).toHaveCount(1)
    await page.waitForTimeout(1500)
    const frames = await page.evaluate(
      () => (window as unknown as { __frames: { onScreen: boolean; opacity: number }[] }).__frames,
    )
    const shownAt = frames.findIndex((f) => f.onScreen && f.opacity > 0.99)
    expect(shownAt).toBeGreaterThanOrEqual(0)
    const hiddenLater = frames.slice(shownAt).filter((f) => f.onScreen && f.opacity < 0.5)
    expect(hiddenLater).toHaveLength(0)
  }

  test('quem chega por âncora não vê o título piscar', async ({ page }) => {
    await page.goto('/#programas', { waitUntil: 'commit' })
    await expectNoFlicker(page)
  })

  test('quem rola antes do JS carregar não vê o título piscar', async ({ page }) => {
    await page.goto('/', { waitUntil: 'commit' })
    await page.locator('#programas-title').scrollIntoViewIfNeeded()
    await expect(page.locator('html[data-hydrated]')).toHaveCount(0)
    await expectNoFlicker(page)
  })
})

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('o HTML pré-renderizado mostra a capa, os títulos e os programas', async ({ page }) => {
    await page.goto('/')
    const heroCta = page.locator('#inicio a[href*="wa.me"]')
    await expect.poll(() => effectiveOpacityOf(page.locator('h1'))).toBeGreaterThan(0.99)
    await expect.poll(() => effectiveOpacityOf(heroCta)).toBeGreaterThan(0.99)
    for (const id of SECTION_IDS) {
      expect(await effectiveOpacityOf(page.locator(`${id} h2`)), id).toBeGreaterThan(0.99)
    }
    const cards = page.locator('#programas li')
    await expect(cards).toHaveCount(6)
    for (let i = 0; i < 6; i++) {
      expect(await opacityOf(cards.nth(i))).toBeGreaterThan(0.99)
    }
  })
})

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('tudo aparece sem depender da animação', async ({ page }) => {
    await page.goto('/')
    for (const id of SECTION_IDS) {
      // Rola até o título (não a seção): no celular, a de programas é mais alta que a tela.
      await page.locator(`${id} h2`).scrollIntoViewIfNeeded()
      await expect.poll(() => effectiveOpacityOf(page.locator(`${id} h2`)), id).toBeGreaterThan(0.99)
    }
    // Sem deslocamento: o título da capa já está na posição final.
    const transform = await page.locator('h1').evaluate((el) => getComputedStyle(el).transform)
    expect(['none', 'matrix(1, 0, 0, 1, 0, 0)']).toContain(transform)
  })
})
