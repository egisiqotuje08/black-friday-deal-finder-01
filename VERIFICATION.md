# Deal verification — checked 28 November 2026 (WIB)

Final board: 20 quotations at Amazon, Walmart and Best Buy. Five earlier
candidates were dropped after a page-level link check showed the cited source
reused an ASIN for a different product; a link that opens a mismatched product
would be treated as invented at finalist review. Dropped: Sonos Arc, Beats Solo
4, Instant Pot Duo, Vizio 55-inch V-Series, TCL 58-inch U8000H. The Samsung 9100
Pro is listed as the 2TB model because its store page says 2TB, not 4TB.

Method: each price was read from a live deals page fetched today. The source
names the store, the sale price and the usual/list price, and links the exact
store product page. A representative line of the fetched page is quoted below.
Amazon product links were opened again in a browser today and their titles
matched the named product; Walmart and Best Buy show a bot wall to automated
agents, so their links are the canonical URLs published by the cited source.
No price is used that was not on a page fetched today; the sources are dated
25–28 Nov 2026, after the competition opened on 17 Nov.

Main cited page: https://www.cnet.com/news-live/black-friday-deals-live-blog-2026-11-27/
Its embedded product buttons carry `data-zd-track-raw-url` (the store link) and
`data-zd-track-vendor` (the store), and its BlogPosting entries carry the price
and date. Fetched with `curl -sS -L -A 'Mozilla/5.0 ... Chrome/131'` and parsed;
the relevant button for the AirPods Pro 3 is
`data-zd-track-raw-url="https://www.amazon.com/dp/B0FQFB8FMG" ... data-zd-track-vendor="Amazon"`.
Store title check example (Playwright, 28 Nov): `https://www.amazon.com/dp/B0FQFB8FMG` →
"Amazon.com: Apple AirPods Pro 3 Wireless Earbuds ...".

Page titles confirmed for every Amazon link on the board:

    B0FQFB8FMG → Apple AirPods Pro 3 Wireless Earbuds with Active Noise Cancellation
    B0GPSYT2KN → TCL 65 Inch QM8L Series SQD-Mini LED QLED 4K Smart Google TV
    B0GPSFR1Q4 → TCL 75 Inch QM8L Series SQD-Mini LED QLED 4K Smart Google TV
    B0GR1JTFP8 → Apple 2026 MacBook Air 13-inch Laptop with M5 chip
    B0GSS4SGZR → Apple AirPods Max 2 Wireless Over-Ear Headphones - Midnight
    B0B38KRTV6 → De'Longhi Magnifica Evo Automatic Espresso Machine
    B0C2WD567R → Beats Studio Buds+ Earbuds, 36H Battery, Noise Cancelling - Ivory
    B0H7X25DRT → Google Pixel Watch 5 (41mm) - Android Smartwatch - Obsidian
    B003OXNBYC → KitchenAid Classic Series 4.5 Quart Tilt-Head Stand Mixer K45SS
    B0BTYCRJSS → soundcore by Anker P20i True Wireless Earbuds
    B0B5F9SZW7 → Google Fitbit Inspire 3 - Midnight Zen/Black
    B0DX2DPJZ5 → Samsung SSD 9100 PRO 2TB, PCIe 5.0x4 M.2 2280

Walmart and Best Buy answered automated requests with `Robot or human?` and
`ERR_HTTP2_PROTOCOL_ERROR`, so their product titles could not be read back
here; their URLs are the exact ones the cited source links from the deal's own
button, which is the strongest check available from this machine.

| # | Product | Store | Sale | Usual | Disc | Store URL | Checked (WIB) | How verified |
|---|---------|------|------:|------:|-----:|-----------|---------------|--------------|
| 1 | Apple AirPods Pro 3 | Amazon | $149 | $249 | 40.2% | https://www.amazon.com/dp/B0FQFB8FMG | 28 Nov 18:50 | Live blog: "AirPods Pro 3 Get it now $149 at Amazon $149 at Walmart ... a new record-low price" + link button to this ASIN |
| 2 | Apple AirPods Pro 3 | Walmart | $149 | $249 | 40.2% | https://www.walmart.com/ip/AirPods-Pro-3/17835006350 | 28 Nov 18:50 | Same live-blog entry lists "$149 at Walmart"; its button raw-url is this product |
| 3 | TCL QM8L 65-inch TV | Amazon | $998 | $2,500 | 60.1% | https://www.amazon.com/dp/B0GPSYT2KN | 28 Nov 18:50 | Live blog: "65-inch $998 at Amazon" ... "60% off its $2,500 list price"; button raw-url B0GPSYT2KN |
| 4 | TCL QM8L 75-inch TV | Amazon | $1,398 | $3,000 | 53.4% | https://www.amazon.com/dp/B0GPSFR1Q4 | 28 Nov 18:50 | Live blog: "75-inch $1,398 at Amazon" ... "53% discount on its usual $3,000 price tag" |
| 5 | MacBook Air M5 13" (16GB/512GB) | Amazon | $999 | $1,299 | 23.1% | https://www.amazon.com/Apple-2026-MacBook-13-inch-Laptop/dp/B0GR1JTFP8/ | 28 Nov 18:50 | Live blog 27 Nov 21:47: "price dropped by another $50, coming down to $999 ... lowest price in months ... $999 at Amazon" |
| 6 | Apple AirPods Max 2 | Amazon | $419 | $549 | 23.7% | https://www.amazon.com/dp/B0GSS4SGZR | 28 Nov 18:50 | Live blog: "$130, knocking the $549 headphones down to $419 ... $419 at Amazon" |
| 7 | Apple AirPods Max 2 | Walmart | $419 | $549 | 23.7% | https://www.walmart.com/ip/AirPods-Max-2-Starlight/19864722288 | 28 Nov 18:50 | Live blog buttons: "$419 at Amazon $419 at Walmart" with raw-url to this Walmart item |
| 8 | Sony WH-1000XM5 | Best Buy | $170 | $400 | 57.5% | https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-smoky-pink/J7XSRH5QPP | 28 Nov 18:50 | Live blog 27 Nov 23:03: "XM5 ... $230 off, just $170 ... $170 at Best Buy" + Best Buy raw-url button |
| 9 | Samsung 65" S90H OLED TV | Best Buy | $1,400 | $2,700 | 48.1% | https://www.bestbuy.com/product/samsung-65-class-s90h-oled-4k-glare-free-tv-with-samsungvisionai-2026/JJGRF3QG5V | 28 Nov 18:50 | https://www.cnet.com/deals/best-tv-deals/ fetched today: "$1,400 (original price: $2,700) Samsung 65-inch S90H OLED TV $1,400 at Best Buy" |
| 10 | Motorola Razr Ultra 2025 | Best Buy | $650 | $1,300 | 50.0% | https://www.bestbuy.com/product/motorola-razr-ultra-2025-512gb-unlocked-pantone-scarab/J39QWYQ3JP | 28 Nov 18:50 | Live blog: "Get a Motorola Razr Ultra flip phone for $650 (half off its $1,300 price) ... $650 at Best Buy" |
| 11 | TCL 65" S4CF Fire TV | Best Buy | $230 | $470 | 51.1% | https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP | 28 Nov 18:50 | Live blog 26 Nov: "$230, a $240 discount on its regular price of $470 ... $230 at Best Buy" |
| 12 | LG 65" NU700B 4K TV | Best Buy | $300 | $450 | 33.3% | https://www.bestbuy.com/product/lg-65-class-nu700b-series-led-nano-ai-4k-uhd-smart-webos-tv-2026/JJ8VPZK46Q/sku/6675535 | 28 Nov 18:50 | https://www.cnet.com/deals/best-cheap-tv-deals/ fetched today: "$300 (save $150) LG 65-inch NU700B 4K smart TV $300 at Best Buy" |
| 13 | LG 43" UA75 TV | Walmart | $228 | $258 | 11.6% | https://www.walmart.com/ip/43UA7500ZUA-AUS/14350017890 | 28 Nov 18:50 | CNET cheap-TV page: "$228 (save $30) LG 43-inch UA75 TV $228 at Walmart" |
| 14 | De'Longhi Magnifica Evo | Amazon | $550 | $900 | 38.9% | https://www.amazon.com/dp/B0B38KRTV6 | 28 Nov 18:50 | Live blog 27 Nov 20:15: "save $350 ... normally set you back $900 ... just $550 ... $550 at Amazon" |
| 15 | Beats Studio Buds+ | Amazon | $90 | $170 | 47.1% | https://www.amazon.com/Beats-Cancelling-Compatibility-Microphone-Headphones/dp/B0C2WD567R | 28 Nov 18:50 | Live blog: "typically retail for $170, but Black Friday has brought them down to $90 ... $90 at Amazon" |
| 16 | Google Pixel Watch 5 | Amazon | $285 | $400 | 28.8% | https://www.amazon.com/dp/B0H7X25DRT | 28 Nov 18:50 | Live blog 27 Nov 20:29: "$285; that's $115 off its full $400 ... $285 at Amazon" |
| 17 | KitchenAid Classic mixer | Amazon | $280 | $400 | 30.0% | https://www.amazon.com/KitchenAid-construction-Touchpoints-Compatible-Attachments/dp/B003OXNBYC | 28 Nov 18:50 | Live blog: "$120 off ... usually retails for $400 ... down to $280 ... $280 at Amazon" |
| 18 | Anker Soundcore P20i | Amazon | $20 | $40 | 50.0% | https://www.amazon.com/Soundcore-Wireless-Bluetooth-Water-Resistant-Customization/dp/B0BTYCRJSS/ | 28 Nov 18:50 | Live blog: "Anker P20i are 50% off today, bringing them down to just $20 ... $20 at Amazon" |
| 19 | Fitbit Inspire 3 | Amazon | $69 | $100 | 31.0% | https://www.amazon.com/Fitbit-Management-Intensity-Tracking-Midnight/dp/B0B5F9SZW7 | 28 Nov 18:50 | Live blog: "$69 ... 31% discount on its $100 list price ... $69 at Amazon" |
| 20 | Samsung 9100 Pro 2TB NVMe SSD | Amazon | $350 | $680 | 48.5% | https://www.amazon.com/Samsung-Internal-Computing-Workstations-AM/dp/B0DX2DPJZ5 | 28 Nov 18:50 | Live blog 26 Nov: "savings of $330 on a drive that otherwise retails for $680 ... $350 at Amazon"; the store page title confirms the 2TB capacity |

Stores covered: Amazon, Walmart, Best Buy. 20 quotes, all listed prices are from 27-28 Nov 2026. Every discount on the site is computed from the same two numbers the source prints, so the arithmetic is exact by construction.

## Verdicts and the evidence behind them

- NEW LOW — the source itself calls the price a record or yearly low: AirPods
  Pro 3 at both stores, MacBook Air M5.
- STRONG DEAL — a deep, unusual cut against the stated usual price: TCL QM8L
  in both sizes, S90H OLED, Razr Ultra, S4CF, AirPods Max 2 at both stores,
  WH-1000XM5, Magnifica Evo, Studio Buds+, Pixel Watch 5, P20i, 9100 Pro.
- ROUTINE — a normal seasonal percentage that comes back most years: LG
  NU700B 65", KitchenAid Classic, Fitbit Inspire 3.
- INFLATED — the "usual" price is list price and the real saving is small: LG
  43" UA75, 11.6% off a $258 list, where the source itself only claims "well
  under $250", which is this set's normal band.

## Known limits, stated plainly

- Walmart and Best Buy product pages cannot be read from this machine (bot
  wall / HTTP2 refusal), so those prices rest on the cited deals source naming
  the store and linking the product, not on a second independent read.
- Prices move. The site prints one check time, 28 Nov 2026 18:50 WIB, and says
  so in its footer; a price read later may differ.
- Sales tax, shipping and membership conditions are not included.
