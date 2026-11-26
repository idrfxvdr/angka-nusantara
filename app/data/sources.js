// The dataset register behind "Sources & methods": every dataset with its publisher, year,
// a one-line definition, and a CSV built in the browser from the same data the pages show.

import { headline as popH, trend as popTrend, ageLabels, ageStructure } from './population.js';
import { provinces } from './regions.js';
import { gdpTrend, sectors, inflation, trade } from './economy.js';
import { unemployment, poverty, povertySplit, gini } from './labour.js';
import { hdiTrend, lifeTrend, education, internet } from './society.js';

const csv = (header, rows) => [header, ...rows].map((r) => r.join(',')).join('\n');

const f = (v, d = 2) => String(Number(v).toFixed(d));

export const datasets = [
  {
    id: 'population-total',
    title: 'Total population',
    publisher: 'BPS-Statistics Indonesia',
    year: 2024,
    definition: 'Mid-year population of Indonesia, in millions.',
    build: () => csv(['year', 'population_million'], [[popH.year, f(popH.total, 1)]]),
  },
  {
    id: 'population-trend',
    title: 'Population trend',
    publisher: 'BPS-Statistics Indonesia',
    year: '2020–2024',
    definition: 'Annual population, in millions (2020 is the census count).',
    build: () => csv(['year', 'population_million'], popTrend.map((d) => [d.year, f(d.value, 1)])),
  },
  {
    id: 'age-structure',
    title: 'Age structure',
    publisher: 'BPS-Statistics Indonesia',
    year: 2023,
    definition: 'Share of the population in each five-year age group, per cent, male and female.',
    build: () =>
      csv(
        ['age_group', 'male_percent', 'female_percent'],
        ageLabels.map((g, i) => [g, f(ageStructure.male[i], 1), f(ageStructure.female[i], 1)]),
      ),
  },
  {
    id: 'provinces',
    title: 'Provinces',
    publisher: 'BPS-Statistics Indonesia',
    year: 2023,
    definition: 'Population (millions) and land area (km2) of the 38 provinces.',
    build: () =>
      csv(
        ['province', 'capital', 'group', 'population_million', 'area_km2'],
        provinces.map((p) => [p.name, p.capital, p.group, f(p.pop, 2), p.area]),
      ),
  },
  {
    id: 'gdp-trend',
    title: 'GDP and growth',
    publisher: 'BPS-Statistics Indonesia',
    year: '2019–2024',
    definition: 'Nominal GDP in trillions of rupiah and real annual growth in per cent.',
    build: () => csv(['year', 'gdp_rp_trillion', 'growth_percent'], gdpTrend.map((d) => [d.year, d.gdp, f(d.growth)])),
  },
  {
    id: 'sectors',
    title: 'GDP by sector',
    publisher: 'BPS-Statistics Indonesia',
    year: 2023,
    definition: 'Share of GDP by broad sector, per cent.',
    build: () => csv(['sector', 'share_percent'], sectors.map((s) => [s.name, f(s.share, 1)])),
  },
  {
    id: 'inflation',
    title: 'Inflation',
    publisher: 'BPS-Statistics Indonesia',
    year: '2019–2024',
    definition: 'Annual average consumer price inflation, per cent.',
    build: () => csv(['year', 'inflation_percent'], inflation.map((d) => [d.year, f(d.value)])),
  },
  {
    id: 'trade',
    title: 'Merchandise trade',
    publisher: 'BPS-Statistics Indonesia',
    year: 2024,
    definition: 'Goods exports, imports and balance, US$ billion.',
    build: () =>
      csv(
        ['year', 'exports_usd_billion', 'imports_usd_billion', 'balance_usd_billion'],
        [[trade.year, f(trade.exports, 1), f(trade.imports, 1), f(trade.balance, 1)]],
      ),
  },
  {
    id: 'unemployment',
    title: 'Open unemployment',
    publisher: 'BPS-Statistics Indonesia',
    year: '2019–2024',
    definition: 'Open unemployment rate (TPT), per cent of the labour force.',
    build: () => csv(['year', 'unemployment_percent'], unemployment.map((d) => [d.year, f(d.value)])),
  },
  {
    id: 'poverty',
    title: 'Poverty',
    publisher: 'BPS-Statistics Indonesia',
    year: '2019–2024',
    definition: 'Share of the population below the poverty line, per cent; urban and rural split for 2024.',
    build: () =>
      csv(
        ['year', 'poverty_percent'],
        poverty.map((d) => [d.year, f(d.value)]),
      ) +
      '\n' +
      csv(['area', 'poverty_percent'], [
        ['urban', f(povertySplit.urban)],
        ['rural', f(povertySplit.rural)],
      ]),
  },
  {
    id: 'gini',
    title: 'Gini coefficient',
    publisher: 'BPS-Statistics Indonesia',
    year: '2019–2024',
    definition: 'Gini coefficient of consumption inequality, 0 (equal) to 1.',
    build: () => csv(['year', 'gini'], gini.map((d) => [d.year, f(d.value, 3)])),
  },
  {
    id: 'hdi',
    title: 'Human Development Index',
    publisher: 'UNDP',
    year: '2019–2023',
    definition: 'Human Development Index, 0 to 1 (2021 is the pandemic dip).',
    build: () => csv(['year', 'hdi'], hdiTrend.map((d) => [d.year, f(d.value, 3)])),
  },
  {
    id: 'life-expectancy',
    title: 'Life expectancy',
    publisher: 'BPS-Statistics Indonesia',
    year: '2019–2023',
    definition: 'Life expectancy at birth, in years.',
    build: () => csv(['year', 'life_expectancy_years'], lifeTrend.map((d) => [d.year, f(d.value, 1)])),
  },
  {
    id: 'education',
    title: 'Education',
    publisher: 'UNDP · BPS-Statistics Indonesia',
    year: 2023,
    definition: 'Expected and mean years of schooling, and primary net enrolment (per cent).',
    build: () =>
      csv(
        ['indicator', 'value'],
        [
          ['expected_years_schooling', f(education.expectedYears, 1)],
          ['mean_years_schooling', f(education.meanYears, 1)],
          ['primary_net_enrolment_percent', f(education.netEnrolment, 1)],
        ],
      ),
  },
  {
    id: 'internet',
    title: 'Internet use',
    publisher: 'APJII',
    year: 2024,
    definition: 'Internet penetration (per cent) and number of users (millions).',
    build: () =>
      csv(
        ['year', 'penetration_percent', 'users_million'],
        [[2024, f(internet.penetration, 1), f(internet.users, 1)]],
      ),
  },
];

export const publishers = [
  'BPS-Statistics Indonesia',
  'Bank Indonesia',
  'World Bank',
  'UNDP',
  'APJII',
];