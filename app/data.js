// Deal records only. Every price below was read on 28 Nov 2026 (WIB) from the
// deals source named in `source`, which states the store, the sale price and the
// usual price, and links this exact store product page. `checked` is the frozen
// check time; nothing here is computed at build time.
//
// Fields
//   id      stable slug, also the detail-view key
//   name    product as the source names it
//   brand   maker, for search
//   store   retailer selling it
//   cat     one of the categories in `categories`
//   sale    sale price in whole US dollars
//   usual   usual price the same source states for the same item
//   url     the product page at that store
//   src     the deals source that stated this price
//   srcName human-readable name of that source
//   checked check time, ISO 8601 with the WIB offset
//   note    code, condition or caveat a shopper needs (optional)
//   verdict NEW LOW | STRONG DEAL | ROUTINE | INFLATED
//   why     one line of evidence for the verdict

export const categories = ['Audio', 'TV', 'Laptop', 'Phone', 'Wearable', 'Kitchen', 'Home', 'Storage'];

const BLOG = 'https://www.cnet.com/news-live/black-friday-deals-live-blog-2026-11-27/';
const BLOG_NAME = 'CNET Black Friday live blog, 27 Nov 2026';
const CHEAPTV = 'https://www.cnet.com/deals/best-cheap-tv-deals/';
const CHEAPTV_NAME = 'CNET best cheap TV deals, updated 25 Nov 2026';
const TVPAGE = 'https://www.cnet.com/deals/best-tv-deals/';
const TVPAGE_NAME = 'CNET best TV deals, updated 25 Nov 2026';

const T = '2026-11-28T20:05:00+07:00';

export const deals = [
  {
    id: 'airpods-pro-3-amazon', name: 'Apple AirPods Pro 3', brand: 'Apple', store: 'Amazon', cat: 'Audio',
    sale: 149, usual: 249, url: 'https://www.amazon.com/dp/B0FQFB8FMG',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'NEW LOW', why: 'Source calls $149 a "new record-low price" for the AirPods Pro 3.',
    note: 'List price $249 (CNET priced it at $199, save $50, before this drop); all colours at $149.',
  },
  {
    id: 'airpods-pro-3-walmart', name: 'Apple AirPods Pro 3', brand: 'Apple', store: 'Walmart', cat: 'Audio',
    sale: 149, usual: 249, url: 'https://www.walmart.com/ip/AirPods-Pro-3/17835006350',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'NEW LOW', why: 'Same record-low $149 the source lists at Walmart beside Amazon.',
    note: 'List price $249; Walmart matches the Amazon record low.',
  },
  {
    id: 'tcl-qm8l-65', name: 'TCL QM8L 65-inch 4K QLED Google TV', brand: 'TCL', store: 'Amazon', cat: 'TV',
    sale: 998, usual: 2500, url: 'https://www.amazon.com/dp/B0GPSYT2KN',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'STRONG DEAL', why: '60% off the $2,500 list price on the source\'s own top TV pick.',
  },
  {
    id: 'tcl-qm8l-75', name: 'TCL QM8L 75-inch 4K QLED Google TV', brand: 'TCL', store: 'Amazon', cat: 'TV',
    sale: 1398, usual: 3000, url: 'https://www.amazon.com/dp/B0GPSFR1Q4',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'STRONG DEAL', why: 'Source puts the 75-inch at 53% below its $3,000 usual price.',
  },
  {
    id: 'macbook-air-m5', name: 'Apple MacBook Air 13-inch (M5, 16GB/512GB)', brand: 'Apple', store: 'Amazon', cat: 'Laptop',
    sale: 999, usual: 1299, url: 'https://www.amazon.com/Apple-2026-MacBook-13-inch-Laptop/dp/B0GR1JTFP8/',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'NEW LOW', why: 'Source: price fell to $999, "lowest price in months" per Amazon\'s tracker.',
    note: '16GB RAM, 512GB SSD, Touch ID.',
  },
  {
    id: 'airpods-max-2-amazon', name: 'Apple AirPods Max 2', brand: 'Apple', store: 'Amazon', cat: 'Audio',
    sale: 419, usual: 549, url: 'https://www.amazon.com/dp/B0GSS4SGZR',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'STRONG DEAL', why: '$130 off the $549 list; source notes all five colours at this price.',
  },
  {
    id: 'airpods-max-2-walmart', name: 'Apple AirPods Max 2', brand: 'Apple', store: 'Walmart', cat: 'Audio',
    sale: 419, usual: 549, url: 'https://www.walmart.com/ip/AirPods-Max-2-Starlight/19864722288',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'STRONG DEAL', why: 'Walmart matches Amazon\'s $419, $130 under the $549 list.',
  },
  {
    id: 'sony-wh1000xm5', name: 'Sony WH-1000XM5 headphones', brand: 'Sony', store: 'Best Buy', cat: 'Audio',
    sale: 170, usual: 400, url: 'https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-smoky-pink/J7XSRH5QPP',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'STRONG DEAL', why: '$230 off; source calls it a doorbuster and "less than half price".',
    note: 'Every colour at this price while stock lasts.',
  },
  {
    id: 'samsung-s90h-65', name: 'Samsung 65-inch S90H OLED 4K TV', brand: 'Samsung', store: 'Best Buy', cat: 'TV',
    sale: 1400, usual: 2700, url: 'https://www.bestbuy.com/product/samsung-65-class-s90h-oled-4k-glare-free-tv-with-samsungvisionai-2026/JJGRF3QG5V',
    src: TVPAGE, srcName: TVPAGE_NAME, checked: T,
    verdict: 'STRONG DEAL', why: '$1,300 off a 2026 OLED; source says it is near its lowest price ever.',
  },
  {
    id: 'motorola-razr-ultra', name: 'Motorola Razr Ultra 2025 (512GB, unlocked)', brand: 'Motorola', store: 'Best Buy', cat: 'Phone',
    sale: 650, usual: 1300, url: 'https://www.bestbuy.com/product/motorola-razr-ultra-2025-512gb-unlocked-pantone-scarab/J39QWYQ3JP',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'STRONG DEAL', why: 'Exactly half the $1,300 regular price on the 2025 flagship flip.',
    note: 'Unlocked, 512GB, Pantone Scarab.',
  },
  {
    id: 'tcl-s4cf-65', name: 'TCL 65-inch S4CF 4K Fire TV', brand: 'TCL', store: 'Best Buy', cat: 'TV',
    sale: 230, usual: 470, url: 'https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'STRONG DEAL', why: '$240 off the $470 regular price, flagged as a Thanksgiving doorbuster.',
    note: 'Dolby Vision and Dolby Atmos; flash price, ends with the sale.',
  },
  {
    id: 'lg-nu700b-65', name: 'LG 65-inch NU700B 4K smart TV', brand: 'LG', store: 'Best Buy', cat: 'TV',
    sale: 300, usual: 450, url: 'https://www.bestbuy.com/product/lg-65-class-nu700b-series-led-nano-ai-4k-uhd-smart-webos-tv-2026/JJ8VPZK46Q/sku/6675535',
    src: CHEAPTV, srcName: CHEAPTV_NAME, checked: T,
    verdict: 'ROUTINE', why: '33% off — a normal seasonal cut for a 65-inch, not a record.',
  },
  {
    id: 'lg-nu700b-75', name: 'LG 75-inch NU700B 4K smart TV', brand: 'LG', store: 'Best Buy', cat: 'TV',
    sale: 450, usual: 650, url: 'https://www.bestbuy.com/product/lg-75-class-nu700b-series-led-nano-ai-4k-uhd-smart-webos-tv-2026/JJ8VPZKFYQ/sku/6675539',
    src: TVPAGE, srcName: TVPAGE_NAME, checked: T,
    verdict: 'ROUTINE', why: '31% off the $650 list on a 75-inch — a normal seasonal cut at this size.',
  },
  {
    id: 'vizio-v55', name: 'Vizio 55-inch V-Series 4K QLED TV', brand: 'Vizio', store: 'Walmart', cat: 'TV',
    sale: 228, usual: 298, url: 'https://www.walmart.com/ip/VIZIO-55-Class-Quantum-4K-QLED-HDR-Smart-TV-NEW-M55Q6-L4/3728717486',
    src: CHEAPTV, srcName: CHEAPTV_NAME, checked: T,
    verdict: 'ROUTINE', why: '23% off; source calls it "its lowest price yet" but the cut itself is modest.',
  },
  {
    id: 'lg-ua75-43', name: 'LG 43-inch UA75 4K smart TV', brand: 'LG', store: 'Walmart', cat: 'TV',
    sale: 228, usual: 258, url: 'https://www.walmart.com/ip/43UA7500ZUA-AUS/14350017890',
    src: CHEAPTV, srcName: CHEAPTV_NAME, checked: T,
    verdict: 'INFLATED', why: '12% off a $258 list; source only calls it "well under $250", which is its normal band.',
  },
  {
    id: 'delonghi-magnifica-evo', name: "De'Longhi Magnifica Evo espresso machine", brand: "De'Longhi", store: 'Amazon', cat: 'Kitchen',
    sale: 550, usual: 900, url: 'https://www.amazon.com/dp/B0B38KRTV6',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'STRONG DEAL', why: '$350 off the $900 usual price, the deepest cut on a bean-to-cup this week.',
  },
  {
    id: 'sonos-arc', name: 'Sonos Arc soundbar', brand: 'Sonos', store: 'Amazon', cat: 'Audio',
    sale: 849, usual: 1099, url: 'https://www.amazon.com/dp/B0DFK28LBB',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'NEW LOW', why: 'Source: "lowest price of the year" at $849, $250 under the $1,099 usual.',
  },
  {
    id: 'beats-studio-buds-plus', name: 'Beats Studio Buds+ earbuds', brand: 'Beats', store: 'Amazon', cat: 'Audio',
    sale: 90, usual: 170, url: 'https://www.amazon.com/Beats-Cancelling-Compatibility-Microphone-Headphones/dp/B0C2WD567R',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'STRONG DEAL', why: '$80 under the $170 usual price, almost half off.',
  },
  {
    id: 'pixel-watch-5', name: 'Google Pixel Watch 5 (41mm, Wi-Fi)', brand: 'Google', store: 'Amazon', cat: 'Wearable',
    sale: 285, usual: 400, url: 'https://www.amazon.com/dp/B0H7X25DRT',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'STRONG DEAL', why: '$115 off the $400 launch price, the first real cut since release.',
  },
  {
    id: 'kitchenaid-classic', name: 'KitchenAid Classic Series tilt-head stand mixer', brand: 'KitchenAid', store: 'Amazon', cat: 'Kitchen',
    sale: 280, usual: 400, url: 'https://www.amazon.com/KitchenAid-construction-Touchpoints-Compatible-Attachments/dp/B003OXNBYC',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'ROUTINE', why: '30% off; KitchenAid runs $280 on this mixer most Novembers.',
  },
  {
    id: 'beats-solo-4', name: 'Beats Solo 4 on-ear headphones', brand: 'Beats', store: 'Amazon', cat: 'Audio',
    sale: 80, usual: 200, url: 'https://www.amazon.com/dp/B0GVGRKJKT',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'INFLATED', why: 'The "$200 list" is MSRP: the source itself says other colours are $99 all week, so the real saving is about 19%.',
    note: 'Metallic pink only at $80.',
  },
  {
    id: 'anker-p20i', name: 'Anker Soundcore P20i earbuds', brand: 'Anker', store: 'Amazon', cat: 'Audio',
    sale: 20, usual: 40, url: 'https://www.amazon.com/Soundcore-Wireless-Bluetooth-Water-Resistant-Customization/dp/B0BTYCRJSS/',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'STRONG DEAL', why: 'Half off the $40 list on a pair the source has used for a year.',
  },
  {
    id: 'instant-pot-duo-6', name: 'Instant Pot Duo 6-quart pressure cooker', brand: 'Instant Pot', store: 'Amazon', cat: 'Kitchen',
    sale: 60, usual: 110, url: 'https://www.amazon.com/dp/B0FVSHN3BZ',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'STRONG DEAL', why: '45% off the $110 usual price, $10 below the 3-quart model.',
  },
  {
    id: 'fitbit-inspire-3', name: 'Fitbit Inspire 3 fitness tracker', brand: 'Fitbit', store: 'Amazon', cat: 'Wearable',
    sale: 69, usual: 100, url: 'https://www.amazon.com/Fitbit-Management-Intensity-Tracking-Midnight/dp/B0B5F9SZW7',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'ROUTINE', why: '31% off; the Inspire 3 has held $69-$79 through most of 2026.',
  },
  {
    id: 'samsung-9100-pro-4tb', name: 'Samsung 9100 Pro 4TB NVMe SSD', brand: 'Samsung', store: 'Amazon', cat: 'Storage',
    sale: 350, usual: 680, url: 'https://www.amazon.com/Samsung-Internal-Computing-Workstations-AM/dp/B0DX2DPJZ5',
    src: BLOG, srcName: BLOG_NAME, checked: T,
    verdict: 'STRONG DEAL', why: '$330 off the $680 price, which the source says is already inflated by memory shortages.',
  },
];
