import { chromium } from 'playwright'

const base = 'http://127.0.0.1:4173'
const browser = await chromium.launch()
const problems = []
const report = []

const watch = (page, label) => {
  page.on('pageerror', (error) => problems.push(`${label}: pageerror ${error.message}`))
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`${label}: console ${message.text()}`)
  })
}

const open = async (page, route, wait = 350) => {
  await page.goto(`${base}/#${route}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(wait)
}

const snapshot = async (page, label, extra = {}) =>
  report.push({
    label,
    url: page.url().replace(base, ''),
    ...extra,
    overflow: await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    ),
    brokenImages: await page.evaluate(() =>
      [...document.querySelectorAll('img')]
        .filter((image) => image.complete && image.naturalWidth === 0)
        .map((image) => image.getAttribute('src')),
    ),
  })

// Guest home, desktop
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  watch(page, 'home-1440')
  await open(page, '/inicio')
  const data = await page.evaluate(() => ({
    h1: document.querySelector('h1')?.textContent.replace(/\s+/g, ' ').trim(),
    logos: document.querySelectorAll('.rainbow-logo').length,
    heroArt: Boolean(document.querySelector('.ts-hero-art')),
    heroMessage: document.querySelector('.ts-hero-message-title')?.textContent.trim(),
    productCards: document.querySelectorAll('.ts-product-card').length,
  }))
  await snapshot(page, 'home-1440', data)

  // Skip link
  await page.keyboard.press('Tab')
  const skipFocused = await page.evaluate(() =>
    document.activeElement?.classList.contains('ts-skip-link'),
  )
  await page.keyboard.press('Enter')
  const mainFocused = await page.evaluate(() => document.activeElement?.id === 'app')
  report.push({ label: 'skip-link', skipFocused, mainFocused })

  // Footer contact should scroll without changing the hash route
  const hashBeforeContact = await page.evaluate(() => location.hash)
  await page.getByRole('link', { name: 'Contacto' }).click()
  await page.waitForTimeout(700)
  const contact = await page.evaluate(() => ({
    hash: location.hash,
    inView: (() => {
      const box = document.getElementById('contacto')?.getBoundingClientRect()
      return Boolean(box && box.top < window.innerHeight && box.bottom > 0)
    })(),
  }))
  report.push({ label: 'footer-contact', hashBeforeContact, ...contact })

  // Navigate to catalog through the hero CTA (lazy route)
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.getByRole('link', { name: /Explorar catálogo/i }).click()
  await page.waitForFunction(
    () => document.querySelector('h1')?.textContent.trim() === 'Todos los juguetes',
  )
  await page.waitForTimeout(300)
  const catalog = await page.evaluate(() => ({
    h1: document.querySelector('h1')?.textContent.trim(),
    cards: document.querySelectorAll('.ts-product-card').length,
    loader: Boolean(document.querySelector('.ts-page-loader')),
  }))
  await snapshot(page, 'catalog-1440', catalog)

  // Filter search
  await page.fill('aside input[type="search"]', 'oso')
  await page.waitForTimeout(400)
  const search = await page.evaluate(() => ({
    cards: document.querySelectorAll('.ts-product-card').length,
    url: location.hash,
  }))
  report.push({ label: 'catalog-search', ...search })

  // Product detail
  await page.getByRole('link', { name: /Ver el detalle de/i }).first().click()
  await page.waitForTimeout(500)
  const detail = await page.evaluate(() => ({
    h1: document.querySelector('h1')?.textContent.trim(),
    addButton: Boolean(document.querySelector('.ts-detail-buy button, .ts-detail-buy a')),
  }))
  await snapshot(page, 'product-detail-1440', detail)
  await page.close()
}

// Report page
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  watch(page, 'report-1440')
  await open(page, '/informe', 800)
  const before = await page.evaluate(() => ({
    h1: document.querySelector('h1')?.textContent.trim(),
    svgs: document.querySelectorAll('.mermaid svg').length,
    loading: document.querySelectorAll('.mermaid-loading').length,
    cardBg: getComputedStyle(document.querySelector('.card-custom')).backgroundColor,
    btnPadding: getComputedStyle(document.querySelector('.btn')).padding,
  }))
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 120))
    }
  })
  await page.waitForTimeout(1200)
  const after = await page.evaluate(() => ({
    svgs: document.querySelectorAll('.mermaid svg').length,
    loading: document.querySelectorAll('.mermaid-loading').length,
  }))
  await snapshot(page, 'report-1440', { before, after })

  // Zoom modal
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(200)
  await page.getByRole('button', { name: /Ampliar Diagrama/i }).first().click()
  await page.waitForTimeout(400)
  const zoomOpen = await page.evaluate(() => ({
    visible: !document.getElementById('diagram-zoom-modal')?.hidden,
    hasSvg: Boolean(document.querySelector('#diagram-zoom-content svg')),
  }))
  await page.keyboard.press('Escape')
  await page.waitForTimeout(200)
  const zoomClosed = await page.evaluate(() => document.getElementById('diagram-zoom-modal')?.hidden)
  report.push({ label: 'report-zoom', ...zoomOpen, closed: zoomClosed })
  await page.close()
}

// Logins and dashboards
for (const account of [
  { user: 'admin', pass: 'juguete123', label: 'admin', panel: '/admin' },
  { user: 'empleado', pass: 'empleado123', label: 'employee', panel: '/empleado' },
  { user: 'cliente', pass: 'cliente123', label: 'client', panel: '/mi-cuenta' },
]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  watch(page, account.label)
  await open(page, '/login', 500)
  await page.fill('#login-usuario', account.user)
  await page.fill('#login-password', account.pass)
  await page.click('button[type="submit"]')
  await page.waitForTimeout(900)
  const afterLogin = await page.evaluate(() => ({
    hash: location.hash,
    h1: document.querySelector('h1')?.textContent.trim(),
    logos: document.querySelectorAll('.rainbow-logo').length,
    userMenu: Boolean(document.querySelector('.ts-user-menu')),
  }))
  await snapshot(page, `${account.label}-panel`, afterLogin)

  await open(page, account.panel, 700)
  const panel = await page.evaluate(() => ({
    h1: document.querySelector('h1')?.textContent.trim(),
    kpis: document.querySelectorAll('.ts-kpi').length,
    loader: Boolean(document.querySelector('.ts-page-loader')),
  }))
  await snapshot(page, `${account.label}-panel-direct`, panel)

  if (account.label === 'admin') {
    await open(page, '/productos', 700)
    const products = await page.evaluate(() => ({
      h1: document.querySelector('h1')?.textContent.trim(),
      rows: document.querySelectorAll('tbody tr').length,
    }))
    await snapshot(page, 'admin-products', products)

    await open(page, '/ventas/nueva', 700)
    const sale = await page.evaluate(() => ({
      h1: document.querySelector('h1')?.textContent.trim(),
      selects: document.querySelectorAll('select').length,
    }))
    await snapshot(page, 'admin-new-sale', sale)
  }

  if (account.label === 'client') {
    await open(page, '/catalogo', 700)
    await page.getByRole('button', { name: /Agregar .* al carrito/i }).first().click()
    await page.waitForTimeout(400)
    const cart = await page.evaluate(() => ({
      badge: document.querySelector('.ts-cart-button span')?.textContent.trim(),
      toast: document.querySelector('.ts-toast')?.textContent.trim(),
    }))
    report.push({ label: 'client-add-to-cart', ...cart })
  }

  await page.close()
}

// Mobile
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  watch(page, 'mobile')
  await open(page, '/inicio', 500)
  const mobileHome = await page.evaluate(() => ({
    heroArt: Boolean(document.querySelector('.ts-hero-art')),
    burger: Boolean(document.querySelector('.ts-burger')),
  }))
  await snapshot(page, 'mobile-home', mobileHome)
  await page.click('.ts-burger')
  await page.waitForTimeout(300)
  const menuOpen = await page.evaluate(() => document.querySelector('.ts-nav')?.classList.contains('open'))
  report.push({ label: 'mobile-menu', menuOpen })
  await page.getByRole('link', { name: /Catálogo/i }).first().click()
  await page.waitForFunction(
    () => document.querySelector('h1')?.textContent.trim() === 'Todos los juguetes',
  )
  await page.waitForTimeout(300)
  await snapshot(page, 'mobile-catalog', {
    cards: await page.locator('.ts-product-card').count(),
  })
  await page.close()
}

await browser.close()

console.log(JSON.stringify({ problems, report }, null, 2))
