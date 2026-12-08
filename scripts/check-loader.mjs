import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const requests = []
page.on('request', (request) => {
  if (request.url().includes('CatalogPage')) requests.push(request.url())
})
page.on('console', (message) => console.log('console', message.type(), message.text()))
await page.goto('http://127.0.0.1:4173/#/inicio', { waitUntil: 'networkidle' })
await page.waitForTimeout(300)

await page.route('**/CatalogPage-*.js', async (route) => {
  console.log('delaying', route.request().url())
  await new Promise((resolve) => setTimeout(resolve, 1500))
  await route.continue()
})

await page.getByRole('link', { name: /Explorar catálogo/i }).click()
for (const wait of [100, 300, 600, 1000, 1600, 2200]) {
  await page.waitForTimeout(wait)
  const state = await page.evaluate(() => ({
    hash: location.hash,
    loader: Boolean(document.querySelector('.ts-page-loader')),
    h1: document.querySelector('h1')?.textContent.trim(),
    cards: document.querySelectorAll('.ts-product-card').length,
  }))
  console.log(wait, state)
}
console.log('requests', requests)
await browser.close()
