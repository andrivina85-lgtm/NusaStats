// NusaStats router and interactions. Hash routes, no framework.

import {
  renderOverview, renderPopulation, renderEconomy, renderRegions,
  renderCompare, drawRegionTable, showProvinceDetail, setRegionQuery,
  setRegionSort, drawCompare, setCompareDefaults,
} from './views.js';

const routes = {
  '': renderOverview,
  '/': renderOverview,
  '/population': renderPopulation,
  '/economy': renderEconomy,
  '/regions': renderRegions,
  '/compare': renderCompare,
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  return routes[hash] ? hash : '';
}

function render() {
  const route = currentRoute();
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(routes[route]());
  document.querySelectorAll('nav a').forEach((a) => {
    const target = a.getAttribute('href').replace(/^#/, '');
    a.classList.toggle('active', target === route || (target === '/' && route === ''));
  });
  if (route === '/regions') {
    drawRegionTable();
    const search = document.getElementById('region-search');
    const sort = document.getElementById('region-sort');
    const table = document.getElementById('region-table');
    if (search) {
      search.addEventListener('input', () => { setRegionQuery(search.value); drawRegionTable(); });
    }
    if (sort) {
      sort.addEventListener('change', () => { setRegionSort(sort.value); drawRegionTable(); });
    }
    if (table) {
      table.addEventListener('click', (e) => {
        const row = e.target.closest('tr[data-province]');
        if (row) showProvinceDetail(row.dataset.province);
      });
      table.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter') return;
        const row = e.target.closest('tr[data-province]');
        if (row) showProvinceDetail(row.dataset.province);
      });
    }
  }
  if (route === '/compare') {
    setCompareDefaults();
    drawCompare();
    const aSel = document.getElementById('compare-a');
    const bSel = document.getElementById('compare-b');
    if (aSel) aSel.addEventListener('change', drawCompare);
    if (bSel) bSel.addEventListener('change', drawCompare);
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
