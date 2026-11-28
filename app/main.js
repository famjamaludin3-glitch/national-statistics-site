// NusaData's router: hash routes for the five pages, and the
// province table's sort and search. The site needs no network: every
// figure lives in data.js and every chart is drawn by charts.js.
//
//   #/           overview
//   #/economy    economy
//   #/people     people
//   #/work       work
//   #/prices     prices & living
//
// window.__shotReady is false while a page renders and true once it
// is on screen, so a screenshot script knows when to capture.

import { overview, economy, people, work, prices, missing } from './views.js';

const app = document.getElementById('app');
const nav = document.querySelectorAll('header nav a');

const ROUTES = {
  '': overview,
  economy,
  people,
  work,
  prices,
};

function wireTable() {
  const table = document.getElementById('province-table');
  if (!table) return;
  const search = document.getElementById('province-search');
  const body = table.querySelector('tbody');
  let direction = 1;
  let sortedBy = -1;

  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    for (const row of body.rows) {
      row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
    }
  });

  for (const th of table.querySelectorAll('th[data-sort]')) {
    th.addEventListener('click', () => {
      const col = Number(th.dataset.sort);
      direction = col === sortedBy ? -direction : 1;
      sortedBy = col;
      const rows = [...body.rows];
      rows.sort((a, b) => {
        const av = a.cells[col].dataset.sortValue ?? a.cells[col].textContent;
        const bv = b.cells[col].dataset.sortValue ?? b.cells[col].textContent;
        const an = Number(av);
        const bn = Number(bv);
        const cmp = Number.isFinite(an) && Number.isFinite(bn) ? an - bn : String(av).localeCompare(String(bv));
        return cmp * direction;
      });
      for (const row of rows) body.appendChild(row);
      for (const h of table.querySelectorAll('th')) h.removeAttribute('aria-sort');
      th.setAttribute('aria-sort', direction === 1 ? 'ascending' : 'descending');
    });
  }
}

function render() {
  window.__shotReady = false;
  const route = location.hash.replace(/^#\/?/, '').split('/')[0];
  const view = ROUTES[route] ?? missing;
  document.title = `${route ? route[0].toUpperCase() + route.slice(1) : 'Overview'} | NusaData — Indonesia in numbers`;
  app.innerHTML = view();
  for (const a of nav) a.setAttribute('aria-current', a.dataset.route === route ? 'page' : 'false');
  wireTable();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
