import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } })
await page.goto('http://127.0.0.1:4173/#/informe', { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)

const data = await page.evaluate(() => {
  const button = document.querySelector('.btn')
  const badge = document.querySelector('.badge')
  const table = document.querySelector('.table')
  const style = (node) => {
    if (!node) return null
    const computed = getComputedStyle(node)
    return {
      className: node.className,
      padding: computed.padding,
      paddingLeft: computed.paddingLeft,
      background: computed.backgroundColor,
      border: computed.border,
      fontSize: computed.fontSize,
      borderRadius: computed.borderRadius,
    }
  }
  return {
    sheets: [...document.styleSheets].map((sheet) => sheet.href || 'inline'),
    button: style(button),
    badge: style(badge),
    table: style(table),
    bootstrapLoaded: [...document.styleSheets].some((sheet) =>
      (sheet.href || '').includes('index-'),
    ),
  }
})

console.log(JSON.stringify(data, null, 2))
await page.screenshot({
  path: 'C:/Users/Tsumiko/AppData/Local/Temp/opencode/report-top.png',
  fullPage: false,
})
await page.evaluate(() => {
  document.getElementById('sec-15')?.scrollIntoView()
})
await page.waitForTimeout(1200)
await page.screenshot({
  path: 'C:/Users/Tsumiko/AppData/Local/Temp/opencode/report-section15.png',
  fullPage: false,
})
await browser.close()
