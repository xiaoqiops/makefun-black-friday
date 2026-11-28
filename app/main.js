// FridayProof router and filters. Hash routes:
//
//   #/                     the deal list, with search and filters
//   #/?q=&cat=&store=&min=&sort=   the list, opened with filters applied
//   #/deal/<id>           one deal, with its fact table and cross-store prices
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from './data.js';
import { applyFilters, countLine, dealCards, dealHTML, homeHTML, missingHTML, sortDeals } from './views.js';

const app = document.getElementById('app');

function readState() {
  const hash = location.hash || '#/';
  const query = hash.includes('?') ? hash.slice(hash.indexOf('?') + 1) : '';
  const params = new URLSearchParams(query);
  return {
    q: params.get('q') || '',
    cat: params.get('cat') || '',
    store: params.get('store') || '',
    min: params.get('min') || '',
    sort: params.get('sort') || 'best',
  };
}

function writeState(state) {
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.cat) params.set('cat', state.cat);
  if (state.store) params.set('store', state.store);
  if (state.min) params.set('min', state.min);
  if (state.sort && state.sort !== 'best') params.set('sort', state.sort);
  const query = params.toString();
  history.replaceState(null, '', query ? `#/?${query}` : '#/');
}

function currentShown(state) {
  return sortDeals(applyFilters(deals, state), state.sort || 'best');
}

function renderHome(state) {
  app.innerHTML = homeHTML(deals, state, currentShown(state));
  const q = app.querySelector('#q');
  const cat = app.querySelector('#cat');
  const store = app.querySelector('#store');
  const min = app.querySelector('#min');
  const sort = app.querySelector('#sort');
  const update = () => {
    state.q = q.value;
    state.cat = cat.value;
    state.store = store.value;
    state.min = min.value;
    state.sort = sort.value;
    writeState(state);
    const shown = currentShown(state);
    const count = app.querySelector('#countline');
    if (count) count.innerHTML = countLine(deals, state, shown);
    const results = app.querySelector('#results');
    if (results) results.innerHTML = dealCards(shown);
  };
  q.addEventListener('input', update);
  for (const el of [cat, store, min, sort]) el.addEventListener('change', update);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | FridayProof`;
    app.innerHTML = found ? dealHTML(found, deals) : missingHTML();
  } else {
    const state = readState();
    document.title = 'FridayProof — Real Black Friday deals, checked tonight';
    renderHome(state);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
