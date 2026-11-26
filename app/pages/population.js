// Population: total and trend, age structure, urban share, and the sortable, searchable province table.

import { pageHead, esc, nf, statCard, meter } from '../ui.js';
import { lineChart, pyramid } from '../charts.js';
import { headline, trend, ageLabels, ageStructure, urban, ageNote } from '../data/population.js';
import { provinces } from '../data/regions.js';

const density = (p) => (p.pop * 1e6) / p.area;

export function render() {
  const cards = [
    statCard({ label: 'Total population', value: headline.total.toFixed(1), unit: 'million', year: headline.year, source: headline.source, means: 'Mid-year estimate; the 2020 census counted 270.2 million.' }),
    statCard({ label: 'Land area', value: nf(headline.area), unit: 'km²', year: '—', source: 'BPS · BIG', means: 'An archipelago of about 17,000 islands.' }),
    statCard({ label: 'Density', value: nf(headline.density), unit: '/km²', year: headline.year, source: headline.source, means: 'Java is far denser than the national average.' }),
    statCard({ label: 'Urban share', value: urban.urban.toFixed(1), unit: '%', year: urban.year, source: urban.source, means: 'More than half of Indonesians live in towns and cities.' }),
  ].join('');

  const trendChart = lineChart({
    series: [{ values: trend.map((d) => d.value), color: 'var(--teal)' }],
    labels: trend.map((d) => d.year),
    fmt: (v) => v.toFixed(0),
    title: 'Population of Indonesia in millions, 2020 to 2024',
    yMin: 260,
    yMax: 290,
    height: 230,
  });

  const pyr = pyramid({
    groups: ageLabels,
    male: ageStructure.male,
    female: ageStructure.female,
    fmt: (v) => v.toFixed(0),
    title: 'Population pyramid of Indonesia, 2023, share of population by age and sex',
    height: 380,
  });

  return `
  ${pageHead('Population', 'A young, urbanising nation of 281.6 million', 'Indonesia is the fourth most populous country. This page shows how many people there are, how the population is distributed by age and where they live, down to all 38 provinces.')}
  <div class="grid grid-4">${cards}</div>

  <section class="section">
    <div class="section-head"><div><h2>Population trend</h2></div><p>Millions · BPS, 2020 census and annual estimates</p></div>
    <div class="chart-card">${trendChart}</div>
  </section>

  <section class="section">
    <div class="section-head"><div><h2>Age structure</h2></div><p>Share of population by five-year group and sex, 2023</p></div>
    <div class="grid grid-2">
      <div class="chart-card">${pyr}</div>
      <div class="chart-card">
        <h3>Where people live</h3>
        <p class="sub">Urban vs rural share of the population, 2023 · BPS</p>
        ${meter('Urban', urban.urban, 100, urban.urban.toFixed(1) + '%', 'gold')}
        ${meter('Rural', urban.rural, 100, urban.rural.toFixed(1) + '%')}
        <p class="sub" style="margin-top:14px">${esc(ageNote)}</p>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-head"><div><h2>The 38 provinces</h2></div><p>Click a column heading to sort · type to filter</p></div>
    <div class="table-wrap">
      <div class="toolbar">
        <input type="search" id="prov-search" placeholder="Search province or capital…" aria-label="Search provinces">
        <span class="count" id="prov-count"></span>
      </div>
      <table>
        <thead>
          <tr>
            <th data-key="name">Province <span class="arrow"></span></th>
            <th data-key="capital" class="hide-sm">Capital <span class="arrow"></span></th>
            <th data-key="group" class="hide-sm">Island group <span class="arrow"></span></th>
            <th data-key="pop" class="num">Population (M) <span class="arrow"></span></th>
            <th data-key="area" class="num">Area (km²) <span class="arrow"></span></th>
            <th data-key="density" class="num hide-sm">Density <span class="arrow"></span></th>
          </tr>
        </thead>
        <tbody id="prov-body"></tbody>
      </table>
      <div class="table-foot" id="prov-foot"></div>
    </div>
  </section>

  <p class="note">Population figures are 2023 BPS estimates rounded to two decimals; the six Papua provinces were created in 2022, so their figures are early estimates. Density is population divided by land area, calculated here.</p>
  `;
}

export function mount(root) {
  const input = root.querySelector('#prov-search');
  const body = root.querySelector('#prov-body');
  const count = root.querySelector('#prov-count');
  const foot = root.querySelector('#prov-foot');
  const headers = [...root.querySelectorAll('th[data-key]')];

  let sortKey = 'pop';
  let dir = -1;
  let q = '';

  const collator = new Intl.Collator('en');

  function rows() {
    const needle = q.trim().toLowerCase();
    let list = provinces.filter(
      (p) => !needle || p.name.toLowerCase().includes(needle) || p.capital.toLowerCase().includes(needle) || p.group.toLowerCase().includes(needle),
    );
    list = list.slice().sort((a, b) => {
      let av = sortKey === 'density' ? density(a) : a[sortKey];
      let bv = sortKey === 'density' ? density(b) : b[sortKey];
      if (typeof av === 'string') return dir * collator.compare(av, bv);
      return dir * (av - bv);
    });
    return list;
  }

  function draw() {
    const list = rows();
    body.innerHTML = list
      .map(
        (p) => `<tr>
      <td><a href="#/regions/${encodeURIComponent(p.name)}">${esc(p.name)}</a></td>
      <td class="hide-sm">${esc(p.capital)}</td>
      <td class="hide-sm">${esc(p.group)}</td>
      <td class="num">${p.pop.toFixed(2)}</td>
      <td class="num">${nf(p.area)}</td>
      <td class="num hide-sm">${density(p).toFixed(0)}</td>
    </tr>`,
      )
      .join('');
    count.textContent = `${list.length} of ${provinces.length} provinces`;
    foot.textContent = `Showing ${list.length} of ${provinces.length} provinces · population in millions, area in km² · source: BPS 2023`;
    headers.forEach((th) => {
      const arrow = th.querySelector('.arrow');
      if (th.dataset.key === sortKey) {
        arrow.textContent = dir === 1 ? '▲' : '▼';
        th.setAttribute('aria-sort', dir === 1 ? 'ascending' : 'descending');
      } else {
        arrow.textContent = '';
        th.removeAttribute('aria-sort');
      }
    });
  }

  input.addEventListener('input', (e) => { q = e.target.value; draw(); });
  headers.forEach((th) => th.addEventListener('click', () => {
    const key = th.dataset.key;
    if (sortKey === key) dir = -dir;
    else { sortKey = key; dir = key === 'name' || key === 'capital' || key === 'group' ? 1 : -1; }
    draw();
  }));
  draw();
}