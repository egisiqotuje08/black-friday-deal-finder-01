// Search, filters, sorting and the deal-score calculation. Pure functions: this
// file knows nothing about the DOM, so the same results can be tested anywhere.

const money = (n) => `$${n.toLocaleString('en-US')}`;

function pct(d) {
  return Math.round(((d.usual - d.sale) / d.usual) * 1000) / 10;
}

const VERDICT_POINTS = { 'NEW LOW': 30, 'STRONG DEAL': 20, ROUTINE: 0, INFLATED: -15 };

function score(d) {
  // Discounts and savings dominate; the verdict adjusts for whether the cut is
  // real. Same-product comparisons are shown separately in the detail view.
  return pct(d) * 0.55 + Math.log10(1 + (d.usual - d.sale)) * 8 + (VERDICT_POINTS[d.verdict] ?? 0);
}

function select(deals, opts) {
  const q = (opts.query || '').trim().toLowerCase();
  const store = opts.store || '';
  const category = opts.category || '';
  const minOff = Number(opts.minOff || 0);
  const terms = q.split(/\s+/).filter(Boolean);
  const found = deals.filter((d) => {
    if (store && d.store !== store) return false;
    if (category && d.cat !== category) return false;
    if (pct(d) < minOff) return false;
    const hay = `${d.name} ${d.brand} ${d.store} ${d.cat}`.toLowerCase();
    return terms.every((t) => hay.includes(t));
  });
  const by = opts.sort || 'score';
  const cmp = {
    score: (a, b) => score(b) - score(a),
    discount: (a, b) => pct(b) - pct(a),
    price: (a, b) => a.sale - b.sale,
    savings: (a, b) => (b.usual - b.sale) - (a.usual - a.sale),
  }[by] || ((a, b) => score(b) - score(a));
  return found.sort((a, b) => cmp(a, b) || a.name.localeCompare(b.name));
}

export { money, pct, score, select };
