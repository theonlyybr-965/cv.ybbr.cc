import { chromium } from 'playwright'

const url = 'http://localhost:5173/'
const browser = await chromium.launch()

// Force all scroll-reveal elements visible so a full-page screenshot
// shows true layout regardless of IntersectionObserver timing.
const FORCE_VISIBLE = `*{opacity:1 !important; transform:none !important; filter:none !important;}`

async function scrollThrough(page) {
  await page.addStyleTag({ content: FORCE_VISIBLE })
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(300)
}

// Desktop full page (scroll first to trigger reveals)
const d = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await d.goto(url, { waitUntil: 'networkidle' })
await scrollThrough(d)
await d.waitForTimeout(600)
await d.screenshot({ path: 'scripts/shot-desktop.png', fullPage: true })

// Mobile full page
const m = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
await m.goto(url, { waitUntil: 'networkidle' })
await scrollThrough(m)
await m.waitForTimeout(600)
await m.screenshot({ path: 'scripts/shot-mobile.png', fullPage: true })

// Mobile with menu open
await m.click('button[aria-label="Open menu"]')
await m.waitForTimeout(500)
await m.screenshot({ path: 'scripts/shot-mobile-menu.png' })

// Cert modal open (desktop)
await d.click('text=Threat Hunting with Google + Threat Space')
await d.waitForTimeout(900)
await d.screenshot({ path: 'scripts/shot-modal.png' })

await browser.close()
console.log('done')
