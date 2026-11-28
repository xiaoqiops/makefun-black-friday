// FridayProof views: HTML for the home list and the deal detail page.
// Every price shown is computed from the deal's sale and usual price;
// every statistic on the home page is computed from the deal data.

export const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const money = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
export const pctOf = (d) => Math.round((1 - d.price / d.was) * 100);
export const savedOf = (d) => Math.round((d.was - d.price) * 100) / 100;

export function verdictOf(d) {
  const pct = pctOf(d);
  if (pct >= 40 || /all-time low/i.test(d.evidence)) return 'NEW LOW';
  if (pct >= 30) return 'STRONG';
  if (pct >= 20) return 'SOLID';
  return 'ROUTINE';
}

const VERDICT_CLASS = { 'NEW LOW': 'badge-newlow', STRONG: 'badge-strong', SOLID: 'badge-solid', ROUTINE: 'badge-routine' };
const VERDICT_MEANING = {
  'NEW LOW': 'Lowest price ever tracked, or 40%+ off the usual price.',
  STRONG: '30%+ off the usual price — a genuinely good price.',
  SOLID: '20%+ off the usual price — worth it if you wanted it anyway.',
  ROUTINE: 'Under 20% off — a routine sale, not a standout.',
};

export function verdictBadge(d) {
  const v = verdictOf(d);
  return `<span class="badge ${VERDICT_CLASS[v]}">${v}</span>`;
}

/** Ranking score for "Best deal first": discount, capped savings, new-low bonus. */
export function scoreOf(d) {
  const v = verdictOf(d);
  return pctOf(d) + Math.min(15, savedOf(d) / 40) + (v === 'NEW LOW' ? 6 : v === 'STRONG' ? 2 : 0);
}

export function statsOf(deals) {
  const total = deals.length;
  const stores = new Set(deals.map((d) => d.store)).size;
  const categories = new Set(deals.map((d) => d.category)).size;
  const newLows = deals.filter((d) => verdictOf(d) === 'NEW LOW').length;
  const avgCut = total ? Math.round(deals.reduce((s, d) => s + pctOf(d), 0) / total) : 0;
  const biggest = total ? Math.max(...deals.map(pctOf)) : 0;
  const totalSaved = deals.reduce((s, d) => s + savedOf(d), 0);
  return { total, stores, categories, newLows, avgCut, biggest, totalSaved };
}

/** Cross-store groups: same product at more than one store, from the data. */
export function crossStoreGroups(deals) {
  const byTitle = new Map();
  for (const d of deals) {
    if (!byTitle.has(d.title)) byTitle.set(d.title, []);
    byTitle.get(d.title).push(d);
  }
  const groups = [];
  for (const [title, rows] of byTitle) {
    if (rows.length < 2) continue;
    const sorted = [...rows].sort((a, b) => a.price - b.price);
    const cheapest = sorted[0].price;
    groups.push({ title, rows: sorted, cheapest, spread: sorted[sorted.length - 1].price - cheapest });
  }
  groups.sort((a, b) => b.spread - a.spread);
  return groups;
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === 'pct') list.sort((a, b) => pctOf(b) - pctOf(a) || savedOf(b) - savedOf(a));
  else if (sort === 'saved') list.sort((a, b) => savedOf(b) - savedOf(a) || pctOf(b) - pctOf(a));
  else if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else list.sort((a, b) => scoreOf(b) - scoreOf(a));
  return list;
}

export function applyFilters(deals, state) {
  const q = (state.q || '').trim().toLowerCase();
  const min = Number(state.min || 0);
  return deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.cat && d.category !== state.cat) return false;
    if (state.store && d.store !== state.store) return false;
    if (min && pctOf(d) < min) return false;
    return true;
  });
}

function options(values, current, allLabel) {
  const opts = [`<option value="">${escape(allLabel)}</option>`];
  for (const v of values) opts.push(`<option value="${escape(v)}"${v === current ? ' selected' : ''}>${escape(v)}</option>`);
  return opts.join('');
}

function dealCard(d) {
  return `<li class="card">
  <div class="topline"><span class="badge badge-store">${escape(d.store)}</span><span class="badge badge-cat">${escape(d.category)}</span>${verdictBadge(d)}</div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <div class="pricerow"><span class="price">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="off">-${pctOf(d)}%</span></div>
  <p class="save">You save ${money(savedOf(d))}</p>
  <p class="evidence">${escape(d.evidence)}</p>
  <p class="meta">Checked 29 Nov 2026, 00:30 UTC &middot; Read in ${escape(d.source)}</p>
  <div class="actions"><a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &nearr;</a><a class="details-link" href="#/deal/${encodeURIComponent(d.id)}">Details</a></div>
</li>`;
}

export function dealCards(deals) {
  if (deals.length === 0) return '<div class="empty">No deal matches these filters. Try clearing the search or a filter.</div>';
  return `<ul class="grid">${deals.map(dealCard).join('')}</ul>`;
}

export const REJECTED = [
  {
    name: 'Dyson Supersonic Origin hair dryer',
    why: 'Two prices one day apart: CNN\u2019s 28 Nov page listed $280, its 27 Nov price list said $299.99 (was $399.99). Left out until one price holds.',
  },
  {
    name: 'LEGO Speed Champions Ferrari SF-24',
    why: 'CNN gave $19 and \u201c30% off\u201d but no usual price, so the discount could not be checked against a list price.',
  },
  {
    name: 'PlayStation 5 / Xbox Series X|S consoles (new)',
    why: 'No official price cut on new consoles for Black Friday 2026 \u2014 only refurbished units and accessories. So no new-console deal is listed.',
  },
  {
    name: 'Samsung The Frame TV at Costco',
    why: 'Costco listed only a price range ($999.99\u2013$2,999.99 by size), no single price for a single model.',
  },
];

export function homeHTML(deals, state, shown) {
  const s = statsOf(deals);
  const cats = [...new Set(deals.map((d) => d.category))].sort();
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  const allGroups = crossStoreGroups(deals);
  const groups = allGroups.slice(0, 4);
  const compareItems = groups.map((g) => {
    const cheapestStores = g.rows.filter((r) => r.price === g.cheapest).map((r) => r.store).join(' &amp; ');
    const dearest = g.rows[g.rows.length - 1];
    return `<li><b>${escape(g.title)}</b> &mdash; ${money(g.cheapest)} at ${cheapestStores}${g.spread > 0 ? `, ${money(dearest.price)} at ${escape(dearest.store)} (${money(g.spread)} apart)` : ' everywhere we tracked it'}</li>`;
  }).join('');
  const min = Number(state.min || 0);
  return `<section class="hero">
  <h1>Real Black Friday deals, <span class="gold">checked tonight.</span></h1>
  <p class="lede">Every price below was read from the store or the deals source named on its card on 29 Nov 2026, 00:30 UTC. Discounts are computed from the two prices &mdash; never typed in. Deals run through Cyber Monday, 30 Nov.</p>
  <ul class="stats">
    <li><b>${s.total}</b><span>Deals checked</span></li>
    <li><b>${s.stores}</b><span>Stores</span></li>
    <li><b>${s.categories}</b><span>Categories</span></li>
    <li><b>${s.newLows}</b><span>New lows</span></li>
    <li><b>${s.avgCut}%</b><span>Average cut</span></li>
    <li><b>${s.biggest}%</b><span>Biggest cut</span></li>
    <li><b>${money(Math.round(s.totalSaved))}</b><span>Total saved</span></li>
  </ul>
  <p class="proof">Verdict: NEW LOW means the lowest price ever tracked, or 40%+ off. STRONG is 30%+, SOLID 20%+, ROUTINE under 20%.</p>
</section>
<section class="banner banner-compare"><b>Same product, different store &mdash; check before you pay.</b>
<ul>${compareItems}</ul></section>
<section class="banner banner-check"><b>Re-checked tonight &mdash; ${s.total} prices read 29 Nov 2026, 00:30 UTC.</b> ${allGroups.length} products are tracked at more than one store; the cheapest store is named on each card. Four candidates we checked did not make the list &mdash; see Checked &amp; rejected below.</section>
<div class="toolbar">
  <input type="search" id="q" placeholder='Try "airpods", "oled", "vacuum"&hellip;' value="${escape(state.q || '')}" aria-label="Search deals">
  <select id="cat" aria-label="Category">${options(cats, state.cat || '', 'All categories')}</select>
  <select id="store" aria-label="Store">${options(stores, state.store || '', 'All stores')}</select>
  <select id="min" aria-label="Discount">
    <option value="0"${min === 0 ? ' selected' : ''}>Any discount</option>
    <option value="50"${min === 50 ? ' selected' : ''}>50% off or more</option>
    <option value="40"${min === 40 ? ' selected' : ''}>40% off or more</option>
    <option value="30"${min === 30 ? ' selected' : ''}>30% off or more</option>
    <option value="20"${min === 20 ? ' selected' : ''}>20% off or more</option>
  </select>
  <select id="sort" aria-label="Sort by">
    <option value="best"${state.sort === 'best' ? ' selected' : ''}>Best deal first</option>
    <option value="pct"${state.sort === 'pct' ? ' selected' : ''}>Biggest % off</option>
    <option value="saved"${state.sort === 'saved' ? ' selected' : ''}>Most saved</option>
    <option value="price-asc"${state.sort === 'price-asc' ? ' selected' : ''}>Price: low to high</option>
    <option value="price-desc"${state.sort === 'price-desc' ? ' selected' : ''}>Price: high to low</option>
  </select>
</div>
<p class="countline" id="countline"><b>${shown.length} of ${deals.length} deals</b>${min ? ` &middot; ${min}% off or more` : ''}${state.cat ? ` &middot; ${escape(state.cat)}` : ''}${state.store ? ` &middot; ${escape(state.store)}` : ''}${state.q ? ` &middot; matching \u201c${escape(state.q)}\u201d` : ''}</p>
<div id="results">${dealCards(shown)}</div>
<section class="rejected">
  <h2>Checked &amp; rejected</h2>
  <p>Candidates we looked at and left out, with the reason. A deal only lists when its price checks out.</p>
  <ul>${REJECTED.map((r) => `<li><b>${escape(r.name)}</b> &mdash; ${escape(r.why)}</li>`).join('')}</ul>
</section>`;
}

export function countLine(deals, state, shown) {
  const min = Number(state.min || 0);
  return `<b>${shown.length} of ${deals.length} deals</b>${min ? ` &middot; ${min}% off or more` : ''}${state.cat ? ` &middot; ${escape(state.cat)}` : ''}${state.store ? ` &middot; ${escape(state.store)}` : ''}${state.q ? ` &middot; matching \u201c${escape(state.q)}\u201d` : ''}`;
}

export function dealHTML(d, deals) {
  const v = verdictOf(d);
  const rows = [{ store: d.store, price: d.price, url: d.url, here: true }];
  // Same product at other stores: found from the deal list itself, by exact
  // title, so the data file never has to repeat the comparison.
  for (const x of deals) {
    if (x.title === d.title && x.id !== d.id) rows.push({ store: x.store, price: x.price, url: x.url, here: false });
  }
  rows.sort((a, b) => a.price - b.price);
  const cheapest = rows[0].price;
  const compare = rows.length > 1
    ? `<table class="compare"><thead><tr><th>Store</th><th>Price</th><th>Off</th><th>vs cheapest</th><th></th></tr></thead><tbody>${rows.map((r) => {
      const off = Math.round((1 - r.price / d.was) * 100);
      const diff = r.price - cheapest;
      return `<tr><td>${escape(r.store)}${r.here ? ' (this deal)' : ''}</td><td class="${r.price === cheapest ? 'best' : ''}">${money(r.price)}${r.price === cheapest ? ' &mdash; Best price' : ''}</td><td>-${off}%</td><td>${diff === 0 ? '&mdash;' : `+${money(diff)}`}</td><td><a href="${escape(r.url)}" target="_blank" rel="noopener">Shop &nearr;</a></td></tr>`;
    }).join('')}</tbody></table><p class="note">Same product, every store we tracked. Prices read 29 Nov 2026, 00:30 UTC.</p>`
    : `<p class="note">No other store price tracked for this product.</p>`;
  const more = sortDeals(deals.filter((x) => x.category === d.category && x.id !== d.id), 'best').slice(0, 3);
  return `<p><a class="backlink" href="#/">&larr; Back to all deals</a></p>
<article class="detail">
  <div class="topline"><span class="badge badge-store">${escape(d.store)}</span><span class="badge badge-cat">${escape(d.category)}</span>${verdictBadge(d)}</div>
  <h1>${escape(d.title)}</h1>
  <div class="bigprice"><span class="price">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="off">-${pctOf(d)}%</span><span class="save">You save ${money(savedOf(d))}</span></div>
  <p class="evidence">${escape(d.evidence)}</p>
  <p class="verdict-note">Verdict: <b>${v}</b>. ${VERDICT_MEANING[v]}</p>
  <table class="facts"><tbody>
    <tr><th>Store</th><td>${escape(d.store)}</td></tr>
    <tr><th>Category</th><td>${escape(d.category)}</td></tr>
    <tr><th>Sale price</th><td>${money(d.price)}</td></tr>
    <tr><th>Usual price</th><td>${money(d.was)}</td></tr>
    <tr><th>Discount</th><td>${pctOf(d)}% off &mdash; ${money(savedOf(d))} saved</td></tr>
    <tr><th>Price checked</th><td>29 Nov 2026, 00:30 UTC</td></tr>
    <tr><th>Read in</th><td>${escape(d.source)}</td></tr>
  </tbody></table>
  <p class="storebtn"><a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">View this deal at ${escape(d.store)} &nearr;</a></p>
  <h2>Same product, every store we tracked</h2>
  ${compare}
  <p class="note">Prices read 29 Nov 2026, 00:30 UTC. Live prices move &mdash; open the store link to confirm before you buy.</p>
</article>
<section class="more"><h2>More ${escape(d.category)} deals</h2>${dealCards(more)}</section>`;
}

export function missingHTML() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
