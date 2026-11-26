// Economy of Indonesia. Publishers: BPS-Statistics Indonesia (GDP, inflation, trade) and Bank Indonesia.
// GDP is nominal at current prices, in trillions of rupiah; growth is year-on-year real change.

export const headline = {
  gdp: 22139,            // Rp trillion, 2024
  gdpUsd: 1.4,           // US$ trillion, 2024 (World Bank / BI)
  growth: 5.03,          // per cent, 2024
  perCapita: 5100,       // US$, 2024
  source: 'BPS-Statistics Indonesia',
};

export const gdpTrend = [
  { year: 2019, gdp: 15833, growth: 5.02 },
  { year: 2020, gdp: 15700, growth: -2.07 },
  { year: 2021, gdp: 16970, growth: 3.69 },
  { year: 2022, gdp: 19588, growth: 5.31 },
  { year: 2023, gdp: 21268, growth: 5.05 },
  { year: 2024, gdp: 22139, growth: 5.03 },
];

// Share of GDP by sector, per cent, 2023 (BPS).
export const sectors = [
  { name: 'Manufacturing', share: 18.5, color: '#0e5a63' },
  { name: 'Trade & hospitality', share: 13.5, color: '#1c7a80' },
  { name: 'Agriculture', share: 12.7, color: '#d9a441' },
  { name: 'Construction', share: 10.0, color: '#b8462c' },
  { name: 'Mining', share: 7.5, color: '#6b7f86' },
  { name: 'Other services', share: 37.8, color: '#c9bda6' },
];

export const inflation = [
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 3.67 },
  { year: 2024, value: 1.57 },
];

// Merchandise trade, US$ billion, 2024 (BPS).
export const trade = {
  exports: 262.0,
  imports: 239.3,
  balance: 22.7,
  year: 2024,
  source: 'BPS-Statistics Indonesia',
};

export const tradeNote =
  'Indonesia runs a goods trade surplus, driven by coal, palm oil, nickel and other minerals. The surplus narrowed in 2024 as commodity prices eased.';

export const gdpNote =
  'Growth has stayed near 5 per cent for most of the last decade. The 2020 contraction was the first since the Asian financial crisis.';