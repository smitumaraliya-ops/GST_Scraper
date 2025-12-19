import { Hono } from 'hono'
import { scrapeRoute } from './routes/scrape'
import { scrapeGST } from './scraper/gstScraper'

const app = new Hono()

app.route('/scrape', scrapeRoute)

export default app
