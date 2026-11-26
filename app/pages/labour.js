// Labour & welfare: unemployment, poverty (national and urban vs rural), and inequality.

import { pageHead, esc, statCard, meter } from '../ui.js';
import { lineChart, barChart } from '../charts.js';
import { headline, unemployment, poverty, povertySplit, gini, labourForce, povertyNote, giniNote } from '../data/labour.js';

export function render() {
  const cards = [
    statCard({ label: 'Unemployment', value: headline.unemployment.toFixed(2), unit: '%', year: 2024, source: 'BPS', means: 'Open unemployment rate, share of the labour force.' }),
    statCard({ label: 'Poverty', value: headline.poverty.toFixed(2), unit: '%', year: 2024, accent: true, source: 'BPS', means: 'Share of people below the national poverty line.' }),
    statCard({ label: 'Gini coefficient', value: headline.gini.toFixed(3), unit: '', year: 2024, source: 'BPS', means: 'Consumption inequality, 0 (equal) to 1.' }),
    statCard({ label: 'Labour force', value: labourForce.size.toFixed(1), unit: 'million', year: 2024, source: 'BPS', means: `${labourForce.participation}% participation rate.` }),
  ].join('');

  const unempChart = lineChart({
    series: [{ values: unemployment.map((d) => d.value), color: 'var(--terra)' }],
    labels: unemployment.map((d) => d.year),
    fmt: (v) => v.toFixed(1),
    title: 'Open unemployment rate, per cent, 2019 to 2024',
    yMax: 8,
    height: 230,
  });

  const povChart = lineChart({
    series: [{ values: poverty.map((d) => d.value), color: 'var(--teal)' }],
    labels: poverty.map((d) => d.year),
    fmt: (v) => v.toFixed(1),
    title: 'Poverty rate, per cent, 2019 to 2024',
    yMax: 12,
    height: 230,
  });

  const splitChart = barChart({
    data: [povertySplit.urban, povertySplit.rural],
    labels: ['Urban', 'Rural'],
    fmt: (v) => v.toFixed(1),
    title: 'Poverty rate, urban vs rural, per cent, 2024',
    yMax: 14,
    height: 220,
  });

  const giniChart = lineChart({
    series: [{ values: gini.map((d) => d.value), color: 'var(--gold)' }],
    labels: gini.map((d) => d.year),
    fmt: (v) => v.toFixed(2),
    title: 'Gini coefficient, 2019 to 2024',
    yMin: 0.35,
    yMax: 0.42,
    height: 220,
  });

  return `
  ${pageHead('Labour & welfare', 'Work, poverty and inequality', 'Most Indonesians work, unemployment is low, and poverty has fallen for two years — yet rural poverty and inequality remain the unfinished agenda.')}
  <div class="grid grid-4">${cards}</div>

  <section class="section">
    <div class="section-head"><div><h2>Unemployment</h2></div><p>Open unemployment rate (TPT), per cent · BPS</p></div>
    <div class="chart-card">${unempChart}</div>
    <p class="sub" style="margin-top:8px">The rate jumped in 2020 as the pandemic hit, then fell steadily. A low headline rate coexists with widespread underemployment and informal work.</p>
  </section>

  <section class="section">
    <div class="section-head"><div><h2>Poverty</h2></div><p>Share below the poverty line, per cent · BPS</p></div>
    <div class="grid grid-2">
      <div class="chart-card"><h3>National poverty rate</h3><p class="sub">Per cent, 2019–2024</p>${povChart}</div>
      <div class="chart-card">
        <h3>Urban vs rural, 2024</h3>
        <p class="sub">Per cent · BPS March 2024</p>
        ${splitChart}
        ${meter('Urban', povertySplit.urban, 15, povertySplit.urban.toFixed(1) + '%', 'gold')}
        ${meter('Rural', povertySplit.rural, 15, povertySplit.rural.toFixed(1) + '%', 'terra')}
      </div>
    </div>
    <p class="note">${esc(povertyNote)}</p>
  </section>

  <section class="section">
    <div class="section-head"><div><h2>Inequality</h2></div><p>Gini coefficient, 0–1 · BPS</p></div>
    <div class="grid grid-2">
      <div class="chart-card"><h3>Gini coefficient</h3><p class="sub">Consumption inequality, 2019–2024</p>${giniChart}</div>
      <div class="chart-card">
        <h3>Reading the Gini</h3>
        <p class="sub">0 = perfect equality · 1 = one household has everything</p>
        <div class="meter"><div class="row"><span>Indonesia 2024</span><span>${headline.gini.toFixed(3)}</span></div><div class="track"><div class="fill gold" style="width:${(headline.gini * 100).toFixed(0)}%"></div></div></div>
        <p class="sub" style="margin-top:12px">${esc(giniNote)}</p>
      </div>
    </div>
  </section>
  `;
}