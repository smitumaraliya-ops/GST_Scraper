import { Hono } from 'hono'
import { scrapeGST } from '../scraper/gstScraper'

export const scrapeRoute = new Hono()

scrapeRoute.get('/', async (c) => {
    const gst = c.req.query('gst')

    if (!gst) {
        return c.json({ error: 'GST/PAN is required' }, 400)
    }

    try {
        const result = await scrapeGST(gst)
        return c.json(result)
    } catch (err) {
        return c.json({ error: 'Scraping failed' }, 500)
    }
})
