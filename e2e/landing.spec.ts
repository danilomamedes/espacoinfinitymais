import { expect, test } from '@playwright/test'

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

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('tudo aparece sem depender da animação', async ({ page }) => {
    await page.goto('/')
    for (const id of ['#quem-somos', '#programas', '#contato']) {
      await page.locator(id).scrollIntoViewIfNeeded()
      await expect(page.locator(`${id} h2`)).toBeVisible()
    }
    // Sem deslocamento: o título da capa já está na posição final.
    const transform = await page.locator('h1').evaluate((el) => getComputedStyle(el).transform)
    expect(['none', 'matrix(1, 0, 0, 1, 0, 0)']).toContain(transform)
  })
})
