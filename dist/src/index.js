"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var hono_1 = require("hono");
var scrape_1 = require("./routes/scrape");
var app = new hono_1.Hono();
app.route('/scrape', scrape_1.scrapeRoute);
exports.default = app;
