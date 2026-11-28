// Page renderers for NusaStats. Each returns a DOM element for its route.

import {
  COUNTRY, YEAR, SOURCE_NOTE, POPULATION_HISTORY, GDP_HISTORY, GDP_GROWTH,
  INFLATION, UNEMPLOYMENT, POVERTY, SECTORS, AGE_GROUPS, TRADE, PROVINCES, INDICATORS,
} from './data.js';
import { fmtNum, fmtInt, fmtMoneyB, fmtPct, fmtRp, fmtDensity, esc } from './format.js';
import { lineChart, barChart, hbarChart, donutChart } from './charts.js';

function el(tag, cls, html) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html !== undefined) n.innerHTML = html;
  return n;
}

function statCard(label, value, sub) {
  return `<div class="stat"><div class="stat-label">${label}</div><div class="stat-value">${value}</div><div class="stat-sub">${sub}</div></div>`;
}

function mount(parent, selector, svg) {
  const host = parent.querySelector(selector);
  if (host) host.appendChild(svg);
}

function pageTitle(title, intro) {
  return el('div', 'page-head', `<h1>${title}</h1><p>${intro}</p>`);
}

const TOP_PROVINCES = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);

export function renderOverview() {
  const root = el('div', 'page');
  root.appendChild(pageTitle(
    `${COUNTRY} in Numbers`,
    `The essential statistics of ${COUNTRY} for ${YEAR} — population, economy, regions and trade, all on one page. Figures are 2024 estimates.`,
  ));
  const ind = INDICATORS;
  const stats = el('div', 'stats', [
    statCard('Population', fmtNum(ind.population, 1) + 'M', `+${fmtNum(ind.populationGrowth10y, 1)}% over 10 years`),
    statCard('GDP', fmtMoneyB(ind.gdp), `Growth ${fmtPct(ind.gdpGrowth, 2)} in ${YEAR}`),
    statCard('GDP per capita', '$' + fmtInt(ind.gdpPerCapita), `Trade surplus $${fmtNum(ind.tradeSurplus, 1)}B`),
    statCard('Life expectancy', fmtNum(ind.lifeExpectancy, 1) + ' yrs', `HDI ${fmtNum(ind.hdi, 3)} · Literacy ${fmtPct(ind.literacy, 1)}`),
  ].join(''));
  root.appendChild(stats);

  const grid = el('div', 'grid-2');
  const popPanel = el('section', 'panel', `<h2>Population, 2015–${YEAR}</h2><p class="panel-note">Millions of people. The 2020 census counted 270.2 million.</p><div class="chart-host" data-chart="pop"></div>`);
  const gdpPanel = el('section', 'panel', `<h2>GDP, 2015–${YEAR}</h2><p class="panel-note">Nominal GDP in USD billions. 2024: $${fmtInt(ind.gdp)}B, up $${fmtInt(ind.gdpChange)}B on 2023.</p><div class="chart-host" data-chart="gdp"></div>`);
  grid.append(popPanel, gdpPanel);
  root.appendChild(grid);

  const lower = el('div', 'grid-2');
  const topPanel = el('section', 'panel', `<h2>Largest provinces</h2><p class="panel-note">Share of the national population, ${YEAR}.</p><div class="chart-host" data-chart="top"></div><p class="panel-link"><a href="#/regions">See all ${ind.provinceCount} provinces →</a></p>`);
  const keyPanel = el('section', 'panel', `<h2>Key indicators, ${YEAR}</h2><dl class="kv">
    <div><dt>Unemployment</dt><dd>${fmtPct(ind.unemployment, 2)} (August)</dd></div>
    <div><dt>Inflation</dt><dd>${fmtPct(ind.inflation, 2)} (December, year on year)</dd></div>
    <div><dt>Poverty rate</dt><dd>${fmtPct(ind.poverty, 2)}</dd></div>
    <div><dt>Median age</dt><dd>${fmtNum(ind.medianAge, 1)} years</dd></div>
    <div><dt>Urban population</dt><dd>${fmtPct(ind.urbanShare, 1)}</dd></div>
    <div><dt>Densest province</dt><dd>${esc(ind.densestProvince.name)} — ${fmtDensity(ind.densestProvince.density)}</dd></div>
    <div><dt>Highest GRDP per capita</dt><dd>${esc(ind.richestProvince.name)} — ${fmtRp(ind.richestProvince.grdpPc)}</dd></div>
  </dl><p class="panel-link"><a href="#/economy">Explore the economy →</a></p>`);
  lower.append(topPanel, keyPanel);
  root.appendChild(lower);
  root.appendChild(el('p', 'source', SOURCE_NOTE));

  mount(root, '[data-chart="pop"]', lineChart({ points: POPULATION_HISTORY.map((d) => ({ year: d.year, v: d.pop })), unit: 'M', decimals: 1 }));
  mount(root, '[data-chart="gdp"]', barChart({ items: GDP_HISTORY.map((d) => ({ label: String(d.year), v: d.gdp })), valueFmt: (v) => '$' + fmtInt(v) + 'B' }));
  mount(root, '[data-chart="top"]', hbarChart({ items: TOP_PROVINCES.map((p) => ({ label: p.name, v: p.pop })), valueFmt: (v) => fmtNum(v, 1) + 'M' }));
  return root;
}

export function renderPopulation() {
  const root = el('div', 'page');
  root.appendChild(pageTitle(
    'Population',
    `Who lives in ${COUNTRY}? ${fmtNum(INDICATORS.population, 1)} million people across ${INDICATORS.provinceCount} provinces, ${fmtPct(INDICATORS.urbanShare, 1)} of them in urban areas.`,
  ));
  const grid = el('div', 'grid-2');
  const agePanel = el('section', 'panel', `<h2>Age structure, ${YEAR}</h2><p class="panel-note">A young country: more than two in three people are of working age.</p><div class="chart-host" data-chart="age"></div>`);
  const urbanPanel = el('section', 'panel', `<h2>Urban &amp; rural</h2><p class="panel-note">Share of the population living in urban areas, ${YEAR}.</p><div class="chart-host" data-chart="urban"></div><div class="legend"><span><i class="sw" style="background:#0f766e"></i>Urban ${fmtPct(INDICATORS.urbanShare, 1)}</span><span><i class="sw" style="background:#d9a441"></i>Rural ${fmtPct(100 - INDICATORS.urbanShare, 1)}</span></div>`);
  grid.append(agePanel, urbanPanel);
  root.appendChild(grid);

  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const table = el('section', 'panel', `<h2>Ten most populous provinces</h2>
    <table class="data"><thead><tr><th>#</th><th>Province</th><th>Population</th><th>Share</th><th>Density</th></tr></thead>
    <tbody>${top10.map((p, i) => `<tr><td>${i + 1}</td><td>${esc(p.name)}</td><td>${fmtNum(p.pop, 1)}M</td><td>${fmtPct((p.pop / INDICATORS.population) * 100, 1)}</td><td>${fmtDensity(p.density)}</td></tr>`).join('')}</tbody></table>
    <p class="panel-link"><a href="#/regions">Search and sort all ${INDICATORS.provinceCount} provinces →</a></p>`);
  root.appendChild(table);
  root.appendChild(el('p', 'source', SOURCE_NOTE));

  mount(root, '[data-chart="age"]', hbarChart({ items: AGE_GROUPS.map((g) => ({ label: g.name, v: g.share })), valueFmt: (v) => fmtPct(v, 1) }));
  mount(root, '[data-chart="urban"]', donutChart({
    items: [
      { v: INDICATORS.urbanShare, color: '#0f766e' },
      { v: 100 - INDICATORS.urbanShare, color: '#d9a441' },
    ],
    centerTop: fmtPct(INDICATORS.urbanShare, 1), centerBottom: 'urban',
  }));
  return root;
}

export function renderEconomy() {
  const root = el('div', 'page');
  root.appendChild(pageTitle(
    'Economy',
    `A $1.4 trillion economy growing at ${fmtPct(INDICATORS.gdpGrowth, 2)} a year — driven by manufacturing, trade and agriculture.`,
  ));
  const grid = el('div', 'grid-2');
  const sectorPanel = el('section', 'panel', `<h2>GDP by sector, ${YEAR}</h2><p class="panel-note">Share of GDP. Manufacturing is the largest single sector at ${fmtPct(18.9, 1)}.</p><div class="chart-host" data-chart="sectors"></div>`);
  const growthPanel = el('section', 'panel', `<h2>GDP growth, 2015–${YEAR}</h2><p class="panel-note">Annual real growth, percent. The 2020 contraction was the pandemic year.</p><div class="chart-host" data-chart="growth"></div>`);
  grid.append(sectorPanel, growthPanel);
  root.appendChild(grid);

  const grid2 = el('div', 'grid-2');
  const pricePanel = el('section', 'panel', `<h2>Prices &amp; jobs</h2><dl class="kv">
    <div><dt>Inflation, Dec ${YEAR}</dt><dd>${fmtPct(INDICATORS.inflation, 2)} year on year</dd></div>
    <div><dt>Unemployment, Aug ${YEAR}</dt><dd>${fmtPct(INDICATORS.unemployment, 2)}</dd></div>
    <div><dt>Poverty rate, ${YEAR}</dt><dd>${fmtPct(INDICATORS.poverty, 2)}</dd></div>
    <div><dt>GDP per capita</dt><dd>$${fmtInt(INDICATORS.gdpPerCapita)}</dd></div>
  </dl><div class="chart-host" data-chart="inflation"></div>`);
  const tradePanel = el('section', 'panel', `<h2>Trade, ${YEAR}</h2><p class="panel-note">Exports $${fmtNum(TRADE.exports, 1)}B against imports $${fmtNum(TRADE.imports, 1)}B — a surplus of $${fmtNum(INDICATORS.tradeSurplus, 1)}B.</p>
    <table class="data"><thead><tr><th>Top exports</th><th>Value</th></tr></thead><tbody>
    ${TRADE.topExports.map((t) => `<tr><td>${esc(t.name)}</td><td>$${fmtNum(t.value, 1)}B</td></tr>`).join('')}
    </tbody></table>`);
  grid2.append(pricePanel, tradePanel);
  root.appendChild(grid2);
  root.appendChild(el('p', 'source', SOURCE_NOTE));

  mount(root, '[data-chart="sectors"]', hbarChart({ items: SECTORS.map((s) => ({ label: s.name, v: s.share })), valueFmt: (v) => fmtPct(v, 1) }));
  mount(root, '[data-chart="growth"]', lineChart({ points: GDP_GROWTH.map((d) => ({ year: d.year, v: d.v })), unit: '%', decimals: 1 }));
  mount(root, '[data-chart="inflation"]', barChart({ items: INFLATION.map((d) => ({ label: String(d.year), v: d.v })), valueFmt: (v) => fmtPct(v, 2), color: '#d9a441' }));
  return root;
}

let regionQuery = '';
let regionSort = 'pop';

export function renderRegions() {
  const root = el('div', 'page');
  root.appendChild(pageTitle(
    'Provinces',
    `All ${INDICATORS.provinceCount} provinces of ${COUNTRY}, ${YEAR} estimates. Search by name or sort by any column. Click a row for the detail.`,
  ));
  const controls = el('div', 'controls',
    `<label>Search <input id="region-search" type="search" placeholder="Type a province name…" value="${esc(regionQuery)}"></label>
     <label>Sort by <select id="region-sort">
       <option value="pop" ${regionSort === 'pop' ? 'selected' : ''}>Population (largest first)</option>
       <option value="density" ${regionSort === 'density' ? 'selected' : ''}>Density (highest first)</option>
       <option value="grdpPc" ${regionSort === 'grdpPc' ? 'selected' : ''}>GRDP per capita (highest first)</option>
       <option value="area" ${regionSort === 'area' ? 'selected' : ''}>Area (largest first)</option>
       <option value="name" ${regionSort === 'name' ? 'selected' : ''}>Name (A–Z)</option>
     </select></label>`);
  root.appendChild(controls);
  const tableWrap = el('div', 'table-wrap', '<table class="data" id="region-table"></table><p class="empty" id="region-empty" hidden>No province matches that search.</p>');
  root.appendChild(tableWrap);
  const detail = el('section', 'panel', '<h2>Province detail</h2><p class="panel-note" id="region-detail">Click a row in the table to see a province in detail.</p>');
  root.appendChild(detail);
  root.appendChild(el('p', 'source', SOURCE_NOTE));
  return root;
}

export function drawRegionTable() {
  const table = document.getElementById('region-table');
  const empty = document.getElementById('region-empty');
  if (!table) return;
  const q = regionQuery.trim().toLowerCase();
  let rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const sorts = {
    pop: (a, b) => b.pop - a.pop,
    density: (a, b) => b.density - a.density,
    grdpPc: (a, b) => b.grdpPc - a.grdpPc,
    area: (a, b) => b.area - a.area,
    name: (a, b) => a.name.localeCompare(b.name),
  };
  rows = rows.sort(sorts[regionSort] || sorts.pop);
  empty.hidden = rows.length > 0;
  table.innerHTML = `<thead><tr><th>Province</th><th>Population</th><th>Area</th><th>Density</th><th>GRDP / capita</th><th>Urban</th></tr></thead>
  <tbody>${rows.map((p) => `<tr data-province="${esc(p.name)}" tabindex="0"><td>${esc(p.name)}</td><td>${fmtNum(p.pop, 1)}M</td><td>${fmtInt(p.area)} km²</td><td>${fmtDensity(p.density)}</td><td>${fmtRp(p.grdpPc)}</td><td>${fmtPct(p.urban, 0)}</td></tr>`).join('')}</tbody>`;
}

export function showProvinceDetail(name) {
  const p = PROVINCES.find((x) => x.name === name);
  const host = document.getElementById('region-detail');
  if (!p || !host) return;
  host.innerHTML = `<strong>${esc(p.name)}</strong> — ${fmtNum(p.pop, 1)} million people on ${fmtInt(p.area)} km²
    (${fmtDensity(p.density)}), GRDP per capita ${fmtRp(p.grdpPc)}, ${fmtPct(p.urban, 0)} urban.
    It holds ${fmtPct((p.pop / INDICATORS.population) * 100, 2)} of the national population.`;
}

export function setRegionQuery(v) { regionQuery = v; }
export function setRegionSort(v) { regionSort = v; }

let compareA = 'West Java';
let compareB = 'Jakarta';

export function renderCompare() {
  const root = el('div', 'page');
  root.appendChild(pageTitle(
    'Compare provinces',
    'Pick any two provinces and compare them head to head on the figures that matter.',
  ));
  const options = PROVINCES.map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('');
  const controls = el('div', 'controls',
    `<label>Province A <select id="compare-a">${options}</select></label>
     <label>Province B <select id="compare-b">${options}</select></label>`);
  root.appendChild(controls);
  const result = el('div', 'compare-result', '<div class="grid-2" id="compare-cards"></div><div class="chart-host" data-chart="compare"></div>');
  root.appendChild(result);
  root.appendChild(el('p', 'source', SOURCE_NOTE));
  return root;
}

export function drawCompare() {
  const aSel = document.getElementById('compare-a');
  const bSel = document.getElementById('compare-b');
  if (aSel) compareA = aSel.value;
  if (bSel) compareB = bSel.value;
  const a = PROVINCES.find((p) => p.name === compareA);
  const b = PROVINCES.find((p) => p.name === compareB);
  const host = document.getElementById('compare-cards');
  const chartHost = document.querySelector('[data-chart="compare"]');
  if (!a || !b || !host) return;
  const card = (p, tag) => `<section class="panel"><h2>${tag}: ${esc(p.name)}</h2><dl class="kv">
    <div><dt>Population</dt><dd>${fmtNum(p.pop, 1)}M (${fmtPct((p.pop / INDICATORS.population) * 100, 2)} of Indonesia)</dd></div>
    <div><dt>Area</dt><dd>${fmtInt(p.area)} km²</dd></div>
    <div><dt>Density</dt><dd>${fmtDensity(p.density)}</dd></div>
    <div><dt>GRDP per capita</dt><dd>${fmtRp(p.grdpPc)}</dd></div>
    <div><dt>Urban share</dt><dd>${fmtPct(p.urban, 0)}</dd></div></dl></section>`;
  host.innerHTML = card(a, 'A') + card(b, 'B');
  if (chartHost) {
    chartHost.innerHTML = '';
    chartHost.appendChild(hbarChart({
      items: [
        { label: `${a.name} — population`, v: a.pop, color: '#0f766e' },
        { label: `${b.name} — population`, v: b.pop, color: '#d9a441' },
        { label: `${a.name} — GRDP/capita`, v: a.grdpPc, color: '#0f766e' },
        { label: `${b.name} — GRDP/capita`, v: b.grdpPc, color: '#d9a441' },
      ],
      valueFmt: (v) => fmtNum(v, 1),
    }));
  }
}

export function setCompareDefaults() {
  const aSel = document.getElementById('compare-a');
  const bSel = document.getElementById('compare-b');
  if (aSel) aSel.value = compareA;
  if (bSel) bSel.value = compareB;
}
