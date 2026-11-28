// Entry point: wires the controls to the pure selection logic and swaps the
// board and detail views on hash routes. window.__shotReady lets the screenshot
// runner know when a view is fully painted.

import { deals, categories } from './data.js';
import { select, money } from './filters.js';
import { board, boardRow, detail } from './views.js';

const app = document.getElementById('app');
const controls = document.getElementById('controls');
const state = { query: '', store: '', category: '', minOff: 0, sort: 'score' };

const stores = [...new Set(deals.map((d) => d.store))].sort();
const checked = deals.reduce((a, d) => (d.checked > a ? d.checked : a), deals[0].checked);

function options(list, current) {
  return list.map((v) => `<option value="${v}"${v === current ? ' selected' : ''}>${v}</option>`).join('');
}

function paintControls() {
  controls.innerHTML = `
    <label class="searchbox"><span>SEARCH</span><input id="q" type="search" aria-label="Search deals by product or brand" placeholder="Search product or brand" value="${state.query}" autocomplete="off"></label>
    <label><span>CATEGORY</span><select id="category" aria-label="Filter by category"><option value="">All categories</option>${options(categories, state.category)}</select></label>
    <label><span>STORE</span><select id="store" aria-label="Filter by store"><option value="">All stores</option>${options(stores, state.store)}</select></label>
    <label><span>MIN DISCOUNT</span><select id="minOff" aria-label="Minimum discount">${[0, 10, 20, 30, 40, 50].map((v) => `<option value="${v}"${v === state.minOff ? ' selected' : ''}>${v === 0 ? 'Any discount' : `${v}% + off`}</option>`).join('')}</select></label>
    <label><span>SORT BY</span><select id="sort" aria-label="Sort deals">${[['score', 'Best deals first'], ['discount', 'Discount %'], ['price', 'Sale price'], ['savings', 'Savings $']].map(([v, t]) => `<option value="${v}"${v === state.sort ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
    <button id="clear" type="button">RESET</button>`;
  const bind = (id, key) => controls.querySelector(`#${id}`).addEventListener('input', (e) => {
    state[key] = e.target.value;
    paintResults();
  });
  bind('q', 'query'); bind('category', 'category'); bind('store', 'store');
  bind('minOff', 'minOff'); bind('sort', 'sort');
  controls.querySelector('#clear').addEventListener('click', () => {
    Object.assign(state, { query: '', store: '', category: '', minOff: 0, sort: 'score' });
    paintControls(); paintResults();
  });
}

function paintResults() {
  const list = select(deals, state);
  const shownStores = new Set(list.map((d) => d.store)).size;
  const rows = list.map((d, i) => boardRow(d, i + 1, deals.filter((p) => p.name === d.name && p.id !== d.id)));
  app.innerHTML = board(rows.join(''), list.length, shownStores, checked, state.query);
  app.querySelectorAll('button.detail').forEach((b) => b.addEventListener('click', () => {
    location.hash = `#/deal/${b.dataset.id}`;
  }));
  const total = deals.reduce((s, d) => s + (d.usual - d.sale), 0);
  document.getElementById('summary').textContent =
    `${deals.length} checked quotes / ${stores.length} stores / ${money(total)} total savings on the board`;
}

function paintDetail(id) {
  const d = deals.find((x) => x.id === id);
  if (!d) { location.hash = '#/'; return; }
  app.innerHTML = detail(d, deals);
}

function render() {
  window.__shotReady = false;
  const m = location.hash.match(/^#\/deal\/(.+)$/);
  const detailMode = Boolean(m);
  document.body.classList.toggle('detailmode', detailMode);
  controls.hidden = detailMode;
  const ticker = document.querySelector('.ticker');
  if (ticker) ticker.hidden = detailMode;
  document.title = detailMode ? 'Proof sheet | Price Index' : 'Price Index | Black Friday deals checked today';
  if (detailMode) paintDetail(decodeURIComponent(m[1])); else paintResults();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
paintControls();
render();
