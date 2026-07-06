import { chromium } from 'playwright-core'

const browser = await chromium.launch({ channel: 'msedge', headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:5174', { waitUntil: 'networkidle' })
await page.waitForTimeout(3500) // preloader finishes
await page.screenshot({ path: 'shots/hero.png' })

// scroll through the page in steps, capturing key sections
const steps = [0.18, 0.35, 0.5, 0.65, 0.98]
for (let i = 0; i < steps.length; i++) {
  await page.evaluate((f) => {
    window.scrollTo(0, document.documentElement.scrollHeight * f)
  }, steps[i])
  await page.waitForTimeout(1400)
  await page.screenshot({ path: `shots/scroll-${i}.png` })
}

const errors = []
page.on('pageerror', (e) => errors.push(e.message))
console.log('errors:', errors.length ? errors : 'none')
await browser.close()
