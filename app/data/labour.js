// Labour and welfare. Publisher: BPS-Statistics Indonesia (annual averages and March/September surveys).
// Unemployment is the open unemployment rate (TPT); poverty is the share below the poverty line; Gini is 0–1.

export const headline = {
  unemployment: 2.79,    // per cent, 2024
  poverty: 8.57,         // per cent, 2024
  gini: 0.379,           // 2024
  source: 'BPS-Statistics Indonesia',
};

export const unemployment = [
  { year: 2019, value: 5.28 },
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 3.41 },
  { year: 2024, value: 2.79 },
];

export const poverty = [
  { year: 2019, value: 9.22 },
  { year: 2020, value: 10.19 },
  { year: 2021, value: 10.14 },
  { year: 2022, value: 9.54 },
  { year: 2023, value: 9.03 },
  { year: 2024, value: 8.57 },
];

// Poverty, urban vs rural, per cent, 2024 (BPS, March 2024).
export const povertySplit = {
  urban: 7.02,
  rural: 11.22,
  year: 2024,
};

export const gini = [
  { year: 2019, value: 0.382 },
  { year: 2020, value: 0.394 },
  { year: 2021, value: 0.393 },
  { year: 2022, value: 0.388 },
  { year: 2023, value: 0.388 },
  { year: 2024, value: 0.379 },
];

export const labourForce = {
  size: 161.3,           // million, 2024
  participation: 69.2,   // per cent, 2024
  year: 2024,
};

export const povertyNote =
  'Rural poverty is consistently higher than urban poverty. The pandemic pushed the national rate above 10 per cent in 2020–2021 before it fell again.';

export const giniNote =
  'The Gini coefficient measures inequality from 0 (perfect equality) to 1. Indonesia sits near 0.38, a level it has held for several years.';