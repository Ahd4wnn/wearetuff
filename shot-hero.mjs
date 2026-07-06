import { chromium } from 'playwright-core'

const browser = await chromium.launch({ channel: 'msedge', headless: true })

for (const vp of [
  { name: 'dotfield-mobile', width: 375, height: 812, isMobile: true },
  { name: 'dotfield-desktop', width: 1440, height: 900, isMobile: false },
]) {
  const page = await browser.newPage({
    viewport: { width: vp.width, height: vp.height },
    isMobile: vp.isMobile,
    hasTouch: vp.isMobile,
  })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('http://localhost:5174', { waitUntil: 'networkidle' })
  await page.waitForTimeout(4500) // preloader + field fade-in + a few wave frames
  if (!vp.isMobile) {
    await page.mouse.move(720, 300)
    await page.mouse.move(760, 340, { steps: 10 })
  }
  await page.waitForTimeout(600)
  await page.screenshot({ path: `shots/${vp.name}.png` })
  console.log(`${vp.name} errors:`, errors.length ? errors : 'none')
  await page.close()
}
await browser.close()
