// Economy: GDP and growth, sector composition, inflation, and merchandise trade.

import { pageHead, esc, nf, statCard } from '../ui.js';
import { lineChart, barChart, stackedBar, chartLegend } from '../charts.js';
import { headline, gdpTrend, sectors, inflation, trade, gdpNote, tradeNote } from '../data/economy.js';

export function render() {
  const cards = [
    statCard({ label: 'GDP', value: nf(headline.gdp), unit: 'Rp trillion', year: 2024, source: 'BPS', means: `About US$${headline.gdpUsd.toFixed(1)} trillion at current prices.` }),
    statCard({ label: 'GDP per person', value: '$' + nf(headline.perCapita), unit: '', year: 2024, source: 'World Bank · BI', means: 'Output per head, in current US dollars.' }),
    statCard({ label: 'Real growth', value: headline.growth.toFixed(2), unit: '%', year: 2024, accent: true, source: 'BPS', means: 'Steady near 5 per cent for most of the decade.' }),
    statCard({ label: 'Trade balance', value: '+' + trade.balance.toFixed(1), unit: 'US$ bn', year: 2024, source: 'BPS', means: 'Goods exports exceeded imports in 2024.' }),
  ].join('');

  const gdpChart = lineChart({
    series: [{ values: gdpTrend.map((d) => d.gdp), color: 'var(--teal)' }],
    labels: gdpTrend.map((d) => d.year),
    fmt: (v) => (v / 1000).toFixed(1) + 'T',
    title: 'Nominal GDP in trillions of rupiah, 2019 to 2024',
    yMin: 14000,
    yMax: 24000,
    height: 230,
  });

  const growthChart = barChart({
    data: gdpTrend.map((d) => d.growth),
    labels: gdpTrend.map((d) => String(d.year).slice(2)),
    fmt: (v) => v.toFixed(0),
    title: 'Real GDP growth, per cent per year, 2019 to 2024',
    highlight: 1,
    yMin: -3,
    yMax: 6,
    height: 230,
  });

  const inflChart = lineChart({
    series: [{ values: inflation.map((d) => d.value), color: 'var(--terra)' }],
    labels: inflation.map((d) => d.year),
    fmt: (v) => v.toFixed(1),
    title: 'Annual average inflation, per cent, 2019 to 2024',
    yMin: 1,
    yMax: 6,
    height: 220,
  });

  const tradeChart = barChart({
    data: [trade.exports, trade.imports],
    labels: ['Exports', 'Imports'],
    fmt: (v) => v.toFixed(0),
    title: 'Merchandise exports and imports, US$ billion, 2024',
    color: 'var(--gold)',
    yMax: 300,
    height: 220,
  });

  const stack = stackedBar({
    parts: sectors.map((s) => ({ label: s.name.split(' ')[0], value: s.share, color: s.color, suffix: '' })),
    fmt: (v) => v.toFixed(0),
    title: 'Share of GDP by sector, per cent, 2023',
    height: 100,
  });

  return `
  ${pageHead('Economy', 'Southeast Asia’s largest economy', 'Indonesia’s GDP is about US$1.4 trillion and has grown around 5 per cent a year. This page follows output, its sector mix, prices and trade.')}
  <div class="grid grid-4">${cards}</div>

  <section class="section">
    <div class="section-head"><div><h2>GDP and growth</h2></div><p>Nominal GDP in Rp trillion (left) and real growth in per cent (right)</p></div>
    <div class="grid grid-2">
      <div class="chart-card"><h3>Nominal GDP</h3><p class="sub">Rp trillion, current prices · BPS</p>${gdpChart}</div>
      <div class="chart-card"><h3>Real growth</h3><p class="sub">Per cent per year · BPS (2020 contraction highlighted)</p>${growthChart}</div>
    </div>
    <p class="note">${esc(gdpNote)}</p>
  </section>

  <section class="section">
    <div class="section-head"><div><h2>GDP by sector</h2></div><p>Share of GDP, per cent · BPS 2023</p></div>
    <div class="chart-card">
      ${stack}
      ${chartLegend(sectors.map((s) => ({ label: `${s.name} ${s.share.toFixed(1)}%`, color: s.color })))}
      <p class="sub" style="margin-top:8px">Manufacturing and trade lead; agriculture still employs far more people than its 12.7 per cent share of output suggests.</p>
    </div>
  </section>

  <section class="section">
    <div class="section-head"><div><h2>Inflation</h2></div><p>Annual average consumer price change, per cent · BPS</p></div>
    <div class="chart-card">${inflChart}</div>
  </section>

  <section class="section">
    <div class="section-head"><div><h2>Exports and imports</h2></div><p>Merchandise trade, US$ billion · BPS 2024</p></div>
    <div class="grid grid-2">
      <div class="chart-card"><h3>Exports vs imports</h3><p class="sub">US$ billion, 2024</p>${tradeChart}</div>
      <div class="chart-card">
        <h3>Trade in brief</h3>
        <p class="sub">2024 · BPS</p>
        <p style="margin:4px 0 10px">Exports <b>US$${trade.exports.toFixed(1)} bn</b> · Imports <b>US$${trade.imports.toFixed(1)} bn</b> · Balance <b>+US$${trade.balance.toFixed(1)} bn</b>.</p>
        <p class="sub">${esc(tradeNote)}</p>
      </div>
    </div>
  </section>
  `;
}