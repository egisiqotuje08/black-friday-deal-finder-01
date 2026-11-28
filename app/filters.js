// Search, filters, sorting, the deal score and the board summary. Pure
// functions over the deal records: no DOM and no clock, so the same options
// always give the same order.

const money = (n) => `$${n.toLocaleString('en-US')}`;

// One decimal place, rounded once, so the printed discount is exactly
// (usual - sale) / usual at the precision the site shows.
function pct(d) {
  return Math.round(((d.usual - d.sale) / d.usual) * 1000) / 10;
}

const VERDICT_POINTS = { 'NEW LOW': 30, 'STRONG DEAL': 20, ROUTINE: 0, INFLATED: -15 };

// Big discounts and big dollar savings rank first; the verdict adjusts for
// whether the cut is real, so an inflated 60% can sit below an honest 45%.
function score(d) {
  return pct(d) * 0.55 + Math.log10(1 + (d.usual - d.sale)) * 8 + (VERDICT_POINTS[d.verdict] ?? 0);
}

const tie = (a, b) => a.id.localeCompare(b.id);

const COMPARATORS = {
  score: (a, b) => score(b) - score(a) || tie(a, b),
  discount: (a, b) => pct(b) - pct(a) || tie(a, b),
  price: (a, b) => a.sale - b.sale || tie(a, b),
  savings: (a, b) => (b.usual - b.sale) - (a.usual - a.sale) || tie(a, b),
};

function select(deals, opts) {
  const terms = (opts.query || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  const store = opts.store || '';
  const category = opts.category || '';
  const minOff = Number(opts.minOff || 0);
  const found = deals.filter((d) => {
    if (store && d.store !== store) return false;
    if (category && d.cat !== category) return false;
    if (pct(d) < minOff) return false;
    const hay = `${d.name} ${d.brand} ${d.store} ${d.cat}`.toLowerCase();
    return terms.every((t) => hay.includes(t));
  });
  return found.sort(COMPARATORS[opts.sort] || COMPARATORS.score);
}

// Header strip numbers for whatever the board is currently showing.
function summary(list) {
  return {
    count: list.length,
    stores: new Set(list.map((d) => d.store)).size,
    savings: list.reduce((total, d) => total + (d.usual - d.sale), 0),
  };
}

export { money, pct, score, select, summary };
