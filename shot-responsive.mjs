import { chromium } from 'playwright-core'

const browser = await chromium.launch({ channel: 'msedge', headless: true })

const viewports = [
  { name: 'mobile', width: 375, height: 812, touch: true },
  { name: 'tablet', width: 768, height: 1024, touch: true },
]

for (const vp of viewports) {
  const page = await browser.newPage({
    viewport: { width: vp.width, height: vp.height },
    hasTouch: vp.touch,
    isMobile: vp.touch,
  })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('http://localhost:5174', { waitUntil: 'networkidle' })
  await page.waitForTimeout(3500)
  await page.screenshot({ path: `shots/${vp.name}-hero.png` })

  const steps = [0.2, 0.42, 0.62, 0.99]
  for (let i = 0; i < steps.length; i++) {
    await page.evaluate((f) => {
      window.scrollTo(0, document.documentElement.scrollHeight * f)
    }, steps[i])
    await page.waitForTimeout(1400)
    await page.screenshot({ path: `shots/${vp.name}-${i}.png` })
  }
  // check horizontal overflow
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  console.log(`${vp.name}: overflow=${overflow}px, errors:`, errors.length ? errors : 'none')
  await page.close()
}
await browser.close()
