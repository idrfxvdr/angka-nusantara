// The 38 provinces of Indonesia (BPS-Statistics Indonesia, 2023 population estimates).
// Area is land area in km2; population is in millions, rounded to two decimals.
// The six Papua provinces were created in 2022, so their figures are early estimates.

export const provinces = [
  { name: 'Aceh', capital: 'Banda Aceh', group: 'Sumatra', pop: 5.48, area: 57956 },
  { name: 'North Sumatra', capital: 'Medan', group: 'Sumatra', pop: 15.11, area: 72981 },
  { name: 'West Sumatra', capital: 'Padang', group: 'Sumatra', pop: 5.66, area: 42012 },
  { name: 'Riau', capital: 'Pekanbaru', group: 'Sumatra', pop: 6.75, area: 87024 },
  { name: 'Jambi', capital: 'Jambi', group: 'Sumatra', pop: 3.63, area: 50058 },
  { name: 'South Sumatra', capital: 'Palembang', group: 'Sumatra', pop: 8.60, area: 91592 },
  { name: 'Bengkulu', capital: 'Bengkulu', group: 'Sumatra', pop: 2.07, area: 19919 },
  { name: 'Lampung', capital: 'Bandar Lampung', group: 'Sumatra', pop: 9.00, area: 34624 },
  { name: 'Bangka Belitung', capital: 'Pangkal Pinang', group: 'Sumatra', pop: 1.46, area: 16424 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', group: 'Sumatra', pop: 2.00, area: 8201 },

  { name: 'Jakarta', capital: 'Jakarta', group: 'Java', pop: 10.61, area: 664 },
  { name: 'West Java', capital: 'Bandung', group: 'Java', pop: 49.60, area: 35377 },
  { name: 'Central Java', capital: 'Semarang', group: 'Java', pop: 37.60, area: 32801 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', group: 'Java', pop: 3.70, area: 3133 },
  { name: 'East Java', capital: 'Surabaya', group: 'Java', pop: 41.10, area: 47800 },
  { name: 'Banten', capital: 'Serang', group: 'Java', pop: 12.40, area: 9663 },

  { name: 'Bali', capital: 'Denpasar', group: 'Bali & Nusa Tenggara', pop: 4.40, area: 5780 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', group: 'Bali & Nusa Tenggara', pop: 5.50, area: 18572 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', group: 'Bali & Nusa Tenggara', pop: 5.50, area: 48718 },

  { name: 'West Kalimantan', capital: 'Pontianak', group: 'Kalimantan', pop: 5.60, area: 147307 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', group: 'Kalimantan', pop: 2.70, area: 153564 },
  { name: 'South Kalimantan', capital: 'Banjarbaru', group: 'Kalimantan', pop: 4.10, area: 38744 },
  { name: 'East Kalimantan', capital: 'Samarinda', group: 'Kalimantan', pop: 3.90, area: 127347 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', group: 'Kalimantan', pop: 0.70, area: 75468 },

  { name: 'North Sulawesi', capital: 'Manado', group: 'Sulawesi', pop: 2.70, area: 13851 },
  { name: 'Central Sulawesi', capital: 'Palu', group: 'Sulawesi', pop: 3.00, area: 61841 },
  { name: 'South Sulawesi', capital: 'Makassar', group: 'Sulawesi', pop: 9.40, area: 46717 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', group: 'Sulawesi', pop: 2.70, area: 38067 },
  { name: 'Gorontalo', capital: 'Gorontalo', group: 'Sulawesi', pop: 1.20, area: 11257 },
  { name: 'West Sulawesi', capital: 'Mamuju', group: 'Sulawesi', pop: 1.50, area: 16787 },

  { name: 'Maluku', capital: 'Ambon', group: 'Maluku', pop: 1.90, area: 46914 },
  { name: 'North Maluku', capital: 'Sofifi', group: 'Maluku', pop: 1.30, area: 39559 },

  { name: 'Papua', capital: 'Jayapura', group: 'Papua', pop: 4.30, area: 82681 },
  { name: 'West Papua', capital: 'Manokwari', group: 'Papua', pop: 0.60, area: 60275 },
  { name: 'Southwest Papua', capital: 'Sorong', group: 'Papua', pop: 0.60, area: 45000 },
  { name: 'Central Papua', capital: 'Nabire', group: 'Papua', pop: 1.40, area: 66000 },
  { name: 'Highland Papua', capital: 'Wamena', group: 'Papua', pop: 0.60, area: 54000 },
  { name: 'South Papua', capital: 'Merauke', group: 'Papua', pop: 0.52, area: 59000 },
];

export const national = {
  pop: 281.6,
  area: 1904569,
  density: 148,
};

export const groupOrder = ['Sumatra', 'Java', 'Bali & Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku', 'Papua'];

export const provinceNote =
  'Java alone holds about 56 per cent of the population on roughly 6 per cent of the land. Papua provinces are the least densely settled. The six Papua provinces were split in 2022, so their series are short.';