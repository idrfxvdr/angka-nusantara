// Society: human development, health, education and connectivity.
// Publishers: UNDP (Human Development Report), BPS-Statistics Indonesia, APJII.

export const headline = {
  hdi: 0.713,            // 2023, UNDP
  life: 71.9,            // years at birth, 2023, BPS
  literacy: 96.0,        // per cent, age 15+, 2023, BPS
  internet: 79.5,        // per cent, 2024, APJII
  source: 'UNDP · BPS · APJII',
};

export const hdiTrend = [
  { year: 2019, value: 0.706 },
  { year: 2021, value: 0.705 },
  { year: 2022, value: 0.712 },
  { year: 2023, value: 0.713 },
];

export const lifeTrend = [
  { year: 2019, value: 71.5 },
  { year: 2020, value: 70.4 },
  { year: 2021, value: 69.5 },
  { year: 2022, value: 70.9 },
  { year: 2023, value: 71.9 },
];

export const education = {
  expectedYears: 13.0,   // UNDP 2023
  meanYears: 8.6,        // UNDP 2023
  netEnrolment: 96.4,    // per cent, primary, 2023, BPS
};

export const internet = {
  penetration: 79.5,     // per cent, 2024, APJII
  users: 221.6,          // million, 2024, APJII
};

export const hdiNote =
  'The Human Development Index combines life expectancy, schooling and income. Indonesia is in the "high human development" group, just above the 0.700 threshold.';

export const lifeNote =
  'Life expectancy dipped during the COVID-19 pandemic and has since recovered to about 72 years, still below the pre-pandemic trend.';

export const internetNote =
  'Internet use is measured by APJII’s national survey. Java has the highest penetration; eastern Indonesia trails, which is why the national average hides wide regional gaps.';