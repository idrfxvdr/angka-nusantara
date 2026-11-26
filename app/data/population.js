// Population of Indonesia. Publisher: BPS-Statistics Indonesia (2020 census and annual estimates).
// Figures are rounded; the age structure is the 2023 estimate, shares normalised to 100 per cent.

export const headline = {
  total: 281.6,          // million, 2024
  year: 2024,
  area: 1904569,         // km2
  density: 148,          // people per km2, 2024
  urbanShare: 58.2,      // per cent, 2023
  source: 'BPS-Statistics Indonesia',
};

export const trend = [
  { year: 2020, value: 270.2 }, // census
  { year: 2021, value: 272.7 },
  { year: 2022, value: 275.1 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

export const ageLabels = ['0–4', '5–9', '10–14', '15–19', '20–24', '25–29', '30–34', '35–39', '40–44', '45–49', '50–54', '55–59', '60–64', '65–69', '70–74', '75+'];

const rawMale = [4.1, 4.2, 4.1, 4.2, 4.4, 4.3, 4.0, 3.7, 3.4, 3.1, 2.8, 2.5, 2.0, 1.5, 1.0, 1.2];
const rawFemale = [3.9, 4.0, 3.9, 4.0, 4.2, 4.1, 3.8, 3.5, 3.2, 2.9, 2.6, 2.3, 1.9, 1.4, 1.0, 1.1];

export const ageStructure = (() => {
  const total = [...rawMale, ...rawFemale].reduce((a, b) => a + b, 0);
  const scale = 100 / total;
  return {
    male: rawMale.map((v) => +(v * scale).toFixed(1)),
    female: rawFemale.map((v) => +(v * scale).toFixed(1)),
  };
})();

export const urban = {
  urban: 58.2,
  rural: 41.8,
  year: 2023,
  source: 'BPS-Statistics Indonesia',
};

// A short explainer used under the pyramid.
export const ageNote =
  'Indonesia is a young country: about one in four people is under 15, while the 65-and-over share is still under 8 per cent. The bulge at ages 20–34 is the working-age generation.';