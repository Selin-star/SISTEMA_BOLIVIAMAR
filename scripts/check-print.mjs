import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } })
const errors = []
page.on('pageerror', (error) => errors.push(error.message))
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text())
})

await page.goto('http://127.0.0.1:4173/#/informe', { waitUntil: 'networkidle' })
await page.waitForTimeout(500)
await page.evaluate(() => {
  window.__printed = false
  window.print = () => {
    window.__printed = true
  }
})

const before = await page.evaluate(() => document.querySelectorAll('.mermaid svg').length)
await page.click('#report-print')
await page.waitForFunction(() => window.__printed === true, { timeout: 20000 })
const after = await page.evaluate(() => ({
  svgs: document.querySelectorAll('.mermaid svg').length,
  loading: document.querySelectorAll('.mermaid-loading').length,
  printed: window.__printed,
  buttonText: document.getElementById('report-print')?.textContent.trim(),
}))
console.log(JSON.stringify({ before, after, errors }, null, 2))
await browser.close()
