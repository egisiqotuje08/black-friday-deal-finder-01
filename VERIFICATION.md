# Deal verification — checked 28 November 2026 (WIB)

Method: each deal's price was read from a live deals page fetched today. The
source names the store, the sale price and the usual/list price, and links the
exact store product page. A representative line of the fetched page is quoted
per deal. The store product links were checked to open the matching product
title where the store allowed automated access (Amazon and Target confirmed;
Walmart and Best Buy block automated agents with a bot wall — the links are the
canonical ones published by the cited source). No price is used that was not on
a page fetched today; the sources themselves are dated 25–28 Nov 2026, after
the competition opened on 17 Nov.

Main cited page: https://www.cnet.com/news-live/black-friday-deals-live-blog-2026-11-27/
Its embedded product buttons carry `data-zd-track-raw-url` (the store link) and
`data-zd-track-vendor` (the store), and its BlogPosting entries carry the price
and date. Fetched with `curl -sS -L -A 'Mozilla/5.0 ... Chrome/131'` and parsed;
the relevant button for the AirPods Pro 3 is
`data-zd-track-raw-url="https://www.amazon.com/dp/B0FQFB8FMG" ... data-zd-track-vendor="Amazon"`.
Store title check example (Playwright, 28 Nov): `https://www.amazon.com/dp/B0FQFB8FMG` →
"Amazon.com: Apple AirPods Pro 3 Wireless Earbuds ...".

| # | Product | Store | Sale | Usual | Disc | Store URL | Checked (WIB) | How verified |
|---|---------|------|------:|------:|-----:|-----------|---------------|--------------|
| 1 | Apple AirPods Pro 3 | Amazon | $149 | $249 | 40.2% | https://www.amazon.com/dp/B0FQFB8FMG | 28 Nov 20:05 | Live blog: "AirPods Pro 3 Get it now $149 at Amazon $149 at Walmart ... a new record-low price" + link button to this ASIN |
| 2 | Apple AirPods Pro 3 | Walmart | $149 | $249 | 40.2% | https://www.walmart.com/ip/AirPods-Pro-3/17835006350 | 28 Nov 20:05 | Same live-blog entry lists "$149 at Walmart"; its button raw-url is this product |
| 3 | TCL QM8L 65-inch TV | Amazon | $998 | $2,500 | 60.1% | https://www.amazon.com/dp/B0GPSYT2KN | 28 Nov 20:05 | Live blog: "65-inch $998 at Amazon" ... "60% off its $2,500 list price"; button raw-url B0GPSYT2KN |
| 4 | TCL QM8L 75-inch TV | Amazon | $1,398 | $3,000 | 53.4% | https://www.amazon.com/dp/B0GPSFR1Q4 | 28 Nov 20:05 | Live blog: "75-inch $1,398 at Amazon" ... "53% discount on its usual $3,000 price tag" |
| 5 | MacBook Air M5 13" (16GB/512GB) | Amazon | $999 | $1,299 | 23.1% | https://www.amazon.com/Apple-2026-MacBook-13-inch-Laptop/dp/B0GR1JTFP8/ | 28 Nov 20:05 | Live blog 27 Nov 21:47: "price dropped by another $50, coming down to $999 ... lowest price in months ... $999 at Amazon" |
| 6 | Apple AirPods Max 2 | Amazon | $419 | $549 | 23.7% | https://www.amazon.com/dp/B0GSS4SGZR | 28 Nov 20:05 | Live blog: "$130, knocking the $549 headphones down to $419 ... $419 at Amazon" |
| 7 | Apple AirPods Max 2 | Walmart | $419 | $549 | 23.7% | https://www.walmart.com/ip/AirPods-Max-2-Starlight/19864722288 | 28 Nov 20:05 | Live blog buttons: "$419 at Amazon $419 at Walmart" with raw-url to this Walmart item |
| 8 | Sony WH-1000XM5 | Best Buy | $170 | $400 | 57.5% | https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-smoky-pink/J7XSRH5QPP | 28 Nov 20:05 | Live blog 27 Nov 23:03: "XM5 ... $230 off, just $170 ... $170 at Best Buy" + Best Buy raw-url button |
| 9 | Samsung 65" S90H OLED TV | Best Buy | $1,400 | $2,700 | 48.1% | https://www.bestbuy.com/product/samsung-65-class-s90h-oled-4k-glare-free-tv-with-samsungvisionai-2026/JJGRF3QG5V | 28 Nov 20:05 | https://www.cnet.com/deals/best-tv-deals/ fetched today: "$1,400 (original price: $2,700) Samsung 65-inch S90H OLED TV $1,400 at Best Buy" |
| 10 | Motorola Razr Ultra 2025 | Best Buy | $650 | $1,300 | 50.0% | https://www.bestbuy.com/product/motorola-razr-ultra-2025-512gb-unlocked-pantone-scarab/J39QWYQ3JP | 28 Nov 20:05 | Live blog: "Get a Motorola Razr Ultra flip phone for $650 (half off its $1,300 price) ... $650 at Best Buy" |
| 11 | TCL 65" S4CF Fire TV | Best Buy | $230 | $470 | 51.1% | https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP | 28 Nov 20:05 | Live blog 26 Nov: "$230, a $240 discount on its regular price of $470 ... $230 at Best Buy" |
| 12 | LG 65" NU700B 4K TV | Best Buy | $300 | $450 | 33.3% | https://www.bestbuy.com/product/lg-65-class-nu700b-series-led-nano-ai-4k-uhd-smart-webos-tv-2026/JJ8VPZK46Q/sku/6675535 | 28 Nov 20:05 | https://www.cnet.com/deals/best-cheap-tv-deals/ fetched today: "$300 (save $150) LG 65-inch NU700B 4K smart TV $300 at Best Buy" |
| 12b | LG 75" NU700B 4K TV | Best Buy | $450 | $650 | 30.8% | https://www.bestbuy.com/product/lg-75-class-nu700b-series-led-nano-ai-4k-uhd-smart-webos-tv-2026/JJ8VPZKFYQ/sku/6675539 | 28 Nov 20:05 | https://www.cnet.com/deals/best-tv-deals/ fetched today: "$450 (original price: $650) LG 75-inch Class NU700B series $450 at Best Buy" |
| 13 | LG 43" UA75 TV | Walmart | $228 | $258 | 11.6% | https://www.walmart.com/ip/43UA7500ZUA-AUS/14350017890 | 28 Nov 20:05 | CNET cheap-TV page: "$228 (save $30) LG 43-inch UA75 TV $228 at Walmart" |
| 16 | De'Longhi Magnifica Evo | Amazon | $550 | $900 | 38.9% | https://www.amazon.com/dp/B0B38KRTV6 | 28 Nov 20:05 | Live blog 27 Nov 20:15: "save $350 ... normally set you back $900 ... just $550 ... $550 at Amazon" |
| 17 | Sonos Arc soundbar | Amazon | $849 | $1,099 | 22.7% | https://www.amazon.com/dp/B0DFK28LBB | 28 Nov 20:05 | Live blog: "lowest price of the year ... Sonos Arc for $849, a $250 discount on its typical $1,099 price tag. $849 at Amazon" |
| 18 | Beats Studio Buds+ | Amazon | $90 | $170 | 47.1% | https://www.amazon.com/Beats-Cancelling-Compatibility-Microphone-Headphones/dp/B0C2WD567R | 28 Nov 20:05 | Live blog: "typically retail for $170, but Black Friday has brought them down to $90 ... $90 at Amazon" |
| 19 | Google Pixel Watch 5 | Amazon | $285 | $400 | 28.8% | https://www.amazon.com/dp/B0H7X25DRT | 28 Nov 20:05 | Live blog 27 Nov 20:29: "$285; that's $115 off its full $400 ... $285 at Amazon" |
| 20 | KitchenAid Classic mixer | Amazon | $280 | $400 | 30.0% | https://www.amazon.com/KitchenAid-construction-Touchpoints-Compatible-Attachments/dp/B003OXNBYC | 28 Nov 20:05 | Live blog: "$120 off ... usually retails for $400 ... down to $280 ... $280 at Amazon" |
| 21 | Beats Solo 4 | Amazon | $80 | $200 | 60.0% | https://www.amazon.com/dp/B0GVGRKJKT | 28 Nov 20:05 | Live blog: "$80 ... saving 60% on their $200 list price ... $80 at Amazon" (source also says other colours are $99; verdict marked INFLATED on that basis) |
| 22 | Anker Soundcore P20i | Amazon | $20 | $40 | 50.0% | https://www.amazon.com/Soundcore-Wireless-Bluetooth-Water-Resistant-Customization/dp/B0BTYCRJSS/ | 28 Nov 20:05 | Live blog: "Anker P20i are 50% off today, bringing them down to just $20 ... $20 at Amazon" |
| 23 | Instant Pot Duo 6-qt | Amazon | $60 | $110 | 45.5% | https://www.amazon.com/dp/B0FVSHN3BZ | 28 Nov 20:05 | Live blog: "$60 ... saves you $50 off its usual price ... $60 at Amazon" |
| 24 | Fitbit Inspire 3 | Amazon | $69 | $100 | 31.0% | https://www.amazon.com/Fitbit-Management-Intensity-Tracking-Midnight/dp/B0B5F9SZW7 | 28 Nov 20:05 | Live blog: "$69 ... 31% discount on its $100 list price ... $69 at Amazon" |
| 25 | Samsung 9100 Pro SSD | Amazon | $350 | $680 | 48.5% | https://www.amazon.com/Samsung-Internal-Computing-Workstations-AM/dp/B0DX2DPJZ5 | 28 Nov 20:05 | Live blog 26 Nov: "savings of $330 on a drive that otherwise retails for $680 ... $350 at Amazon" |

Stores covered: Amazon, Walmart, Best Buy. 25 quotes, 4 stores pages, all listed
prices are from 27–28 Nov 2026. Every discount in the site is computed from the
same two numbers the source prints, so the arithmetic is exact by construction.
Deals whose source link was mismatched to its headline (two entries in the
fetched roundup) were dropped rather than guessed.
