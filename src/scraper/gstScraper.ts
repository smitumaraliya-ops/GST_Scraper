import { chromium } from 'playwright'

function log(step: string) {
  console.log(`[${new Date().toISOString()}] ${step}`)
}

export async function scrapeGST(gstOrPan: string) {
  log(`Starting scrape for GST/PAN: ${gstOrPan}`)
  const browser = await chromium.launch({ headless: true })
  const page = await browser.newPage()

  await page.goto(
    'https://www.knowyourgst.com/gst-number-search/by-name-pan/',
    { waitUntil: 'domcontentloaded' }
  )

  await page.fill(
    'input[placeholder="Type Name or PAN or GST Number"]',
    gstOrPan
  )

  await page.click('button:has-text("Search GST number")')
  await page.waitForSelector('#searchresult h5', { timeout: 15000 })

  const companyName = await page.textContent('#searchresult h5')

  await browser.close()

  return { companyName: companyName?.trim() || null }
}