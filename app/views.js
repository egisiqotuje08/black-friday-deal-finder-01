// HTML fragments for the board and the detail view. Every value from the deal
// data is escaped here. Nothing in this file fetches anything.

import { money, pct, score } from './filters.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function timeLabel(iso) {
  // Frozen strings from data.js; format without constructing a new Date.
  const [day, clock] = iso.split('T');
  return `${day} ${clock.slice(0, 5)} WIB`;
}

function badge(d) {
  return `<span class="v v-${d.verdict.toLowerCase().replace(' ', '-')}">${esc(d.verdict)}</span>`;
}

// Short source label for the dense row; the full citation is in the detail sheet.
const srcShort = (s) => String(s).split(',')[0];

export function boardRow(d, rank, peers) {
  const off = pct(d);
  const saving = d.usual - d.sale;
  const also = (peers || []).filter((p) => p.store !== d.store);
  const alsoHtml = also.length
    ? `<span class="also">also at ${also.map((p) => `${esc(p.store)} ${money(p.sale)}`).join(', ')}</span>`
    : '';
  return `<article class="row" data-id="${esc(d.id)}">
    <div class="rank">${String(rank).padStart(2, '0')}</div>
    <div class="product">
      <div class="pname">${esc(d.name)}</div>
      <div class="pmeta"><span class="store">${esc(d.store)}</span><span class="cat">${esc(d.cat)}</span>${alsoHtml}<span class="checked">checked ${esc(timeLabel(d.checked))}</span><span class="checked">source ${esc(srcShort(d.srcName))}</span></div>
      <div class="verdict">${badge(d)}<span class="why">${esc(d.why)}</span></div>
    </div>
    <div class="numbers">
      <div class="sale">${money(d.sale)}</div>
      <div class="was">was ${money(d.usual)}</div>
      <div class="off">-${off}% <span class="save">save ${money(saving)}</span></div>
    </div>
    <div class="act">
      <a class="gostore" href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">View at ${esc(d.store)} &rarr;</a>
      <button class="detail" data-id="${esc(d.id)}" type="button">How checked</button>
    </div>
  </article>`;
}

export function board(rows, count, stores, checked, query) {
  const q = query ? ` for "${esc(query)}"` : '';
  return `<div class="board">
    <div class="thead"><span>#</span><span>Product / store / proof</span><span>Sale / usual / off</span><span>Action</span></div>
    <div class="rows">${rows || '<p class="empty">No deals match those filters. Try clearing one.</p>'}</div>
    <div class="boardfoot">${rows ? `${count} quote${count === 1 ? '' : 's'}` : '0 quotes'}${q} &middot; ${stores} stores &middot; last checked ${esc(timeLabel(checked))}</div>
  </div>`;
}

export function detail(d, all) {
  const peers = all.filter((x) => x.name === d.name && x.id !== d.id);
  const peerHtml = peers.length
    ? `<div class="peers"><h3>Same product, other stores</h3>${peers.map((p) => `<p><b>${esc(p.store)}</b> ${money(p.sale)} &middot; ${pct(p)}% off &middot; <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">open</a></p>`).join('')}</div>`
    : '<div class="peers"><h3>Same product, other stores</h3><p>No other quoted store for this exact model — compare the category above instead.</p></div>';
  return `<div class="sheet">
    <a class="back" href="#/">&larr; Back to the board</a>
    <div class="sheethead"><div><div class="eyebrow">${esc(d.brand)} &middot; ${esc(d.cat)}</div><h1>${esc(d.name)}</h1><div class="storeline">Sold by <b>${esc(d.store)}</b></div></div>${badge(d)}</div>
    <div class="pricecards">
      <div><span>SALE PRICE</span><strong>${money(d.sale)}</strong></div>
      <div><span>USUAL PRICE</span><strong class="muted">${money(d.usual)}</strong></div>
      <div><span>DISCOUNT</span><strong class="down">${pct(d)}%</strong></div>
      <div><span>YOU SAVE</span><strong class="down">${money(d.usual - d.sale)}</strong></div>
    </div>
    <p class="arith">Arithmetic: (${money(d.usual)} - ${money(d.sale)}) / ${money(d.usual)} = ${pct(d)}%</p>
    <div class="evidence"><h3>Is it really a deal?</h3><p>${esc(d.verdict)} — ${esc(d.why)}</p>${d.note ? `<p><b>Condition:</b> ${esc(d.note)}</p>` : ''}</div>
    <div class="evidence"><h3>Price provenance</h3><p><b>Checked:</b> ${esc(timeLabel(d.checked))}</p><p><b>Where the price was read:</b> ${esc(d.srcName)}</p><p><a href="${esc(d.src)}" target="_blank" rel="noopener noreferrer">Open the cited source &rarr;</a></p></div>
    ${peerHtml}
    <a class="bigcta" href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">Go to the product at ${esc(d.store)} &rarr;</a>
    <p class="minitext">Deal score ${Math.round(score(d))} &middot; prices are US dollars &middot; stock and price can change after the check time.</p>
  </div>`;
}
