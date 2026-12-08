import { chromium } from 'playwright'

const base = 'http://127.0.0.1:4173'
const browser = await chromium.launch()
const out = { problems: [] }

// 1. Initial payload + lazy CSS
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  page.on('pageerror', (error) => out.problems.push(`home pageerror: ${error.message}`))
  page.on('console', (message) => {
    if (message.type() === 'error') out.problems.push(`home console: ${message.text()}`)
  })
  await page.goto(`${base}/#/inicio`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)

  out.initialResources = await page.evaluate(() => {
    const resources = performance
      .getEntriesByType('resource')
      .map((entry) => entry.name.split('/').pop())
    return {
      scripts: resources.filter((name) => name.endsWith('.js')),
      styles: resources.filter((name) => name.endsWith('.css')),
      reportChunkLoaded: resources.some((name) => name.startsWith('ReportPage')),
      catalogChunkLoaded: resources.some((name) => name.startsWith('CatalogPage')),
      reportCssLoaded: [...document.styleSheets].some((sheet) =>
        (sheet.href || '').includes('ReportPage'),
      ),
    }
  })

  // 2. Suspense loader with a delayed route chunk
  await page.route('**/CatalogPage-*.js', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1200))
    await route.continue()
  })
  await page.getByRole('link', { name: /Explorar catálogo/i }).click()
  await page.waitForTimeout(250)
  out.loaderShown = await page.isVisible('.ts-page-loader')
  await page.waitForSelector('.ts-product-card', { timeout: 15000 })
  out.loaderGone = !(await page.isVisible('.ts-page-loader'))
  out.catalogCards = await page.locator('.ts-product-card').count()
  await page.close()
}

// 3. Report CSS + button styling + diagrams
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } })
  page.on('pageerror', (error) => out.problems.push(`report pageerror: ${error.message}`))
  page.on('console', (message) => {
    if (message.type() === 'error') out.problems.push(`report console: ${message.text()}`)
  })
  await page.goto(`${base}/#/informe?sec=15`, { waitUntil: 'networkidle' })
  await page.waitForSelector('.mermaid svg', { timeout: 20000 })
  await page.waitForTimeout(600)

  out.report = await page.evaluate(() => {
    const button = document.querySelector('.btn')
    const computed = button ? getComputedStyle(button) : null
    return {
      reportCssLoaded: [...document.styleSheets].some((sheet) =>
        (sheet.href || '').includes('ReportPage'),
      ),
      svgs: document.querySelectorAll('.mermaid svg').length,
      buttonPadding: computed?.padding,
      buttonRadius: computed?.borderRadius,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    }
  })

  await page.screenshot({
    path: 'C:/Users/Tsumiko/AppData/Local/Temp/opencode/report-final.png',
    fullPage: false,
  })
  await page.close()
}

await browser.close()
console.log(JSON.stringify(out, null, 2))
