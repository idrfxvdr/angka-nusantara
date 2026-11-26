// Overview: the headline figures at a glance, with the two trends that frame the decade.

import { statCard } from '../ui.js';
import { lineChart, barChart } from '../charts.js';
import { headline as pop, trend as popTrend } from '../data/population.js';
import { headline as econ, gdpTrend, inflation } from '../data/economy.js';
import { headline as lab } from '../data/labour.js';
import { headline as soc } from '../data/society.js';

export function render() {
  const cards = [
    statCard({
      label: 'Population', value: pop.total.toFixed(1), unit: 'million', year: pop.year,
      source: pop.source, means: 'The fourth most populous country, growing about 1 per cent a year.',
    }),
    statCard({
      label: 'GDP', value: econ.gdpUsd.toFixed(1), unit: 'US$ trillion', year: 2024,
      source: 'World Bank · Bank Indonesia', means: 'Southeast Asia’s largest economy, roughly Rp 22,139 trillion.',
    }),
    statCard({
      label: 'GDP growth', value: econ.growth.toFixed(2), unit: '%', year: 2024, accent: true,
      source: econ.source, means: 'Real growth held near 5 per cent, among the steadiest in the region.',
    }),
    statCard({
      label: 'Inflation', value: inflation[inflation.length - 1].value.toFixed(2), unit: '%', year: 2024,
      source: econ.source, means: 'Consumer prices rose slowly in 2024, inside Bank Indonesia’s 2–4 per cent target.',
    }),
    statCard({
      label: 'Unemployment', value: lab.unemployment.toFixed(2), unit: '%', year: 2024,
      source: lab.source, means: 'The open unemployment rate is low, though many workers are underemployed.',
    }),
    statCard({
      label: 'Poverty', value: lab.poverty.toFixed(2), unit: '%', year: 2024,
      source: lab.source, means: 'About one in twelve people lives below the national poverty line.',
    }),
    statCard({
      label: 'Human Development Index', value: soc.hdi.toFixed(3), unit: '', year: 2023,
      source: 'UNDP', means: 'High human development, just past the 0.700 threshold.',
    }),
    statCard({
      label: 'Life expectancy', value: soc.life.toFixed(1), unit: 'years', year: 2023,
      source: 'BPS-Statistics Indonesia', means: 'Recovered after the pandemic dip, still short of the pre-2020 trend.',
    }),
  ].join('');

  const popChart = lineChart({
    series: [{ values: popTrend.map((d) => d.value), color: 'var(--teal)' }],
    labels: popTrend.map((d) => d.year),
    fmt: (v) => v.toFixed(0),
    title: 'Population of Indonesia, 2020 to 2024, in millions',
    yMin: 260,
    yMax: 290,
    height: 220,
  });

  const growthChart = barChart({
    data: gdpTrend.map((d) => d.growth),
    labels: gdpTrend.map((d) => String(d.year).slice(2)),
    fmt: (v) => v.toFixed(0),
    title: 'Real GDP growth, per cent per year, 2019 to 2024',
    highlight: 1, // 2020 contraction
    yMin: -3,
    yMax: 6,
    height: 220,
  });

  return `
  <section class="hero">
    <span class="eyebrow">National statistics · Indonesia</span>
    <h1>Indonesia in numbers, with the source on every figure.</h1>
    <p class="lede">Angka Nusantara gathers the official statistics of the Republic of Indonesia — population, economy, work, welfare and the 38 provinces — and shows where each number comes from and which year it describes.</p>
    <div class="hero-stats">
      <div class="hero-stat"><b>${pop.total.toFixed(1)} M</b><span>people · ${pop.year}</span></div>
      <div class="hero-stat"><b>US$${econ.gdpUsd.toFixed(1)} T</b><span>GDP · 2024</span></div>
      <div class="hero-stat"><b>${econ.growth.toFixed(1)}%</b><span>real growth · 2024</span></div>
      <div class="hero-stat"><b>38</b><span>provinces</span></div>
    </div>
  </section>

  <section class="section">
    <div class="section-head"><div><h2>The headline figures</h2></div><p>Each card names its publisher and year.</p></div>
    <div class="grid grid-4">${cards}</div>
  </section>

  <section class="section">
    <div class="section-head"><div><h2>Two trends that frame the decade</h2></div><p>Population keeps rising; growth has been steady near 5 per cent.</p></div>
    <div class="grid grid-2">
      <div class="chart-card">
        <h3>Population</h3>
        <p class="sub">Millions of people, 2020–2024 · BPS</p>
        ${popChart}
      </div>
      <div class="chart-card">
        <h3>Real GDP growth</h3>
        <p class="sub">Per cent per year, 2019–2024 · BPS (2020 in terracotta)</p>
        ${growthChart}
      </div>
    </div>
  </section>

  <p class="note">Every figure on this site carries its publisher and year. Where a series is short or uncertain — the six Papua provinces created in 2022, for instance — the site says so rather than inventing precision. Use the <a href="#/sources">Sources &amp; methods</a> page to read definitions or download any dataset as CSV.</p>
  `;
}