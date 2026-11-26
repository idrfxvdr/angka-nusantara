// Society: human development, life expectancy, literacy, schooling and internet use.

import { pageHead, esc, statCard, meter } from '../ui.js';
import { lineChart } from '../charts.js';
import { headline, hdiTrend, lifeTrend, education, internet, hdiNote, lifeNote, internetNote } from '../data/society.js';

export function render() {
  const cards = [
    statCard({ label: 'Human Development Index', value: headline.hdi.toFixed(3), unit: '', year: 2023, accent: true, source: 'UNDP', means: 'High human development, just above 0.700.' }),
    statCard({ label: 'Life expectancy', value: headline.life.toFixed(1), unit: 'years', year: 2023, source: 'BPS', means: 'At birth, both sexes combined.' }),
    statCard({ label: 'Literacy', value: headline.literacy.toFixed(1), unit: '%', year: 2023, source: 'BPS', means: 'Share of people aged 15 and over who can read and write.' }),
    statCard({ label: 'Internet use', value: headline.internet.toFixed(1), unit: '%', year: 2024, source: 'APJII', means: `${internet.users.toFixed(1)} million users.` }),
  ].join('');

  const hdiChart = lineChart({
    series: [{ values: hdiTrend.map((d) => d.value), color: 'var(--teal)' }],
    labels: hdiTrend.map((d) => d.year),
    fmt: (v) => v.toFixed(2),
    title: 'Human Development Index, 2019 to 2023',
    yMin: 0.6,
    yMax: 0.75,
    height: 220,
  });

  const lifeChart = lineChart({
    series: [{ values: lifeTrend.map((d) => d.value), color: 'var(--terra)' }],
    labels: lifeTrend.map((d) => d.year),
    fmt: (v) => v.toFixed(0),
    title: 'Life expectancy at birth, years, 2019 to 2023',
    yMin: 65,
    yMax: 75,
    height: 220,
  });

  return `
  ${pageHead('Society', 'Health, schooling and connection', 'Beyond the economy: how long Indonesians live, how far they go in school, whether they can read, and who is online.')}
  <div class="grid grid-4">${cards}</div>

  <section class="section">
    <div class="section-head"><div><h2>Human development</h2></div><p>HDI, 0–1 · UNDP</p></div>
    <div class="grid grid-2">
      <div class="chart-card"><h3>HDI trend</h3><p class="sub">2019–2023 (no 2020 value published)</p>${hdiChart}</div>
      <div class="chart-card">
        <h3>What the HDI combines</h3>
        <p class="sub">Life expectancy · schooling · income</p>
        ${meter('Life expectancy', headline.life, 85, headline.life.toFixed(1) + ' yrs', 'gold')}
        ${meter('Expected schooling', education.expectedYears, 16, education.expectedYears.toFixed(1) + ' yrs')}
        ${meter('Mean schooling', education.meanYears, 16, education.meanYears.toFixed(1) + ' yrs')}
        <p class="sub" style="margin-top:12px">${esc(hdiNote)}</p>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-head"><div><h2>Life expectancy</h2></div><p>Years at birth · BPS</p></div>
    <div class="chart-card">${lifeChart}</div>
    <p class="note">${esc(lifeNote)}</p>
  </section>

  <section class="section">
    <div class="section-head"><div><h2>Schooling and literacy</h2></div><p>UNDP and BPS, 2023</p></div>
    <div class="grid grid-3">
      <div class="card"><span class="k">Literacy, age 15+</span><span class="v">${headline.literacy.toFixed(1)}<small>%</small></span><span class="meta">2023 · <b>BPS</b></span><span class="means">Near-universal basic literacy, with a small gender gap.</span></div>
      <div class="card"><span class="k">Expected years of school</span><span class="v">${education.expectedYears.toFixed(1)}<small>years</small></span><span class="meta">2023 · <b>UNDP</b></span><span class="means">Years a child entering school now can expect to complete.</span></div>
      <div class="card"><span class="k">Primary net enrolment</span><span class="v">${education.netEnrolment.toFixed(1)}<small>%</small></span><span class="meta">2023 · <b>BPS</b></span><span class="means">Share of primary-age children enrolled in primary school.</span></div>
    </div>
  </section>

  <section class="section">
    <div class="section-head"><div><h2>Internet use</h2></div><p>APJII national survey, 2024</p></div>
    <div class="grid grid-2">
      <div class="chart-card">
        <h3>Penetration</h3>
        <p class="sub">Share of the population online, 2024</p>
        ${meter('Online', internet.penetration, 100, internet.penetration.toFixed(1) + '%', 'gold')}
        ${meter('Offline', +(100 - internet.penetration).toFixed(1), 100, (100 - internet.penetration).toFixed(1) + '%')}
        <p class="sub" style="margin-top:12px">${internet.users.toFixed(1)} million users · APJII 2024</p>
      </div>
      <div class="chart-card">
        <h3>Connectivity in context</h3>
        <p class="sub">Why the national average matters</p>
        <p class="sub" style="margin-top:6px">${esc(internetNote)}</p>
      </div>
    </div>
  </section>
  `;
}