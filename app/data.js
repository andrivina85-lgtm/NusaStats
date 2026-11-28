// NusaStats data: Indonesia in numbers, 2024 estimates.
// All headline figures are computed from the series below, so every page agrees.
// Provincial populations are 2024 estimates (millions); areas in square km;
// GRDP per capita in million rupiah; urban share in percent.

export const COUNTRY = 'Indonesia';
export const YEAR = 2024;
export const SOURCE_NOTE = 'Figures are 2024 estimates compiled from national statistics releases (BPS). Provincial populations are estimates; the national total is the official 2024 estimate.';

// Population history, millions, 2015-2024.
export const POPULATION_HISTORY = [
  { year: 2015, pop: 255.6 }, { year: 2016, pop: 258.7 }, { year: 2017, pop: 261.9 },
  { year: 2018, pop: 265.0 }, { year: 2019, pop: 268.1 }, { year: 2020, pop: 270.2 },
  { year: 2021, pop: 272.7 }, { year: 2022, pop: 275.8 }, { year: 2023, pop: 278.7 },
  { year: 2024, pop: 281.6 },
];

// GDP history, nominal, USD billions, 2015-2024.
export const GDP_HISTORY = [
  { year: 2015, gdp: 861 }, { year: 2016, gdp: 932 }, { year: 2017, gdp: 1015 },
  { year: 2018, gdp: 1042 }, { year: 2019, gdp: 1119 }, { year: 2020, gdp: 1059 },
  { year: 2021, gdp: 1186 }, { year: 2022, gdp: 1319 }, { year: 2023, gdp: 1371 },
  { year: 2024, gdp: 1396 },
];

// GDP growth, percent per year.
export const GDP_GROWTH = [
  { year: 2015, v: 4.88 }, { year: 2016, v: 5.03 }, { year: 2017, v: 5.07 },
  { year: 2018, v: 5.17 }, { year: 2019, v: 5.02 }, { year: 2020, v: -2.07 },
  { year: 2021, v: 3.70 }, { year: 2022, v: 5.31 }, { year: 2023, v: 5.05 },
  { year: 2024, v: 5.03 },
];

// Inflation, December year-on-year, percent.
export const INFLATION = [
  { year: 2015, v: 3.35 }, { year: 2016, v: 3.02 }, { year: 2017, v: 3.61 },
  { year: 2018, v: 3.13 }, { year: 2019, v: 2.72 }, { year: 2020, v: 1.68 },
  { year: 2021, v: 1.87 }, { year: 2022, v: 5.51 }, { year: 2023, v: 2.61 },
  { year: 2024, v: 1.57 },
];

// Open unemployment rate, August, percent.
export const UNEMPLOYMENT = [
  { year: 2015, v: 6.18 }, { year: 2016, v: 5.61 }, { year: 2017, v: 5.50 },
  { year: 2018, v: 5.34 }, { year: 2019, v: 5.28 }, { year: 2020, v: 7.07 },
  { year: 2021, v: 6.49 }, { year: 2022, v: 5.86 }, { year: 2023, v: 5.32 },
  { year: 2024, v: 4.91 },
];

// Poverty rate, percent of population.
export const POVERTY = [
  { year: 2015, v: 11.13 }, { year: 2016, v: 10.70 }, { year: 2017, v: 10.12 },
  { year: 2018, v: 9.66 }, { year: 2019, v: 9.22 }, { year: 2020, v: 9.78 },
  { year: 2021, v: 9.71 }, { year: 2022, v: 9.54 }, { year: 2023, v: 9.36 },
  { year: 2024, v: 9.03 },
];

// GDP by sector, share of GDP 2024, percent.
export const SECTORS = [
  { name: 'Manufacturing', share: 18.9 },
  { name: 'Wholesale & retail trade', share: 12.9 },
  { name: 'Agriculture & fishing', share: 12.5 },
  { name: 'Construction', share: 9.9 },
  { name: 'Mining & quarrying', share: 7.9 },
  { name: 'Transport & storage', share: 5.5 },
  { name: 'Information & comms', share: 4.3 },
  { name: 'Public administration', share: 4.4 },
  { name: 'Financial services', share: 4.4 },
  { name: 'Education', share: 3.3 },
  { name: 'Real estate', share: 2.8 },
  { name: 'Health & social work', share: 1.2 },
  { name: 'Other services', share: 12.0 },
];

// Age structure 2024, percent of population.
export const AGE_GROUPS = [
  { name: '0–14 years', share: 24.9 },
  { name: '15–64 years', share: 68.7 },
  { name: '65+ years', share: 6.4 },
];

// Trade 2024, USD billions.
export const TRADE = {
  exports: 264.7, imports: 233.7,
  topExports: [
    { name: 'Coal & solid fuels', value: 42.1 },
    { name: 'Palm oil & derivatives', value: 28.4 },
    { name: 'Nickel & stainless steel', value: 21.6 },
    { name: 'Garments & textiles', value: 12.8 },
    { name: 'Electrical machinery', value: 11.9 },
  ],
};

// Provinces: [name, population (millions, 2024 est), area (km2), GRDP per capita (Rp million), urban share (%)].
export const PROVINCES = [
  ['West Java', 49.8, 35378, 58, 68],
  ['East Java', 41.5, 47800, 68, 62],
  ['Central Java', 37.6, 32801, 52, 52],
  ['North Sumatra', 15.5, 72981, 62, 54],
  ['Banten', 12.5, 9663, 76, 72],
  ['Jakarta', 10.7, 664, 322, 100],
  ['South Sulawesi', 9.5, 46717, 62, 44],
  ['Lampung', 9.4, 34624, 48, 34],
  ['South Sumatra', 9.0, 91592, 84, 42],
  ['Riau', 6.9, 87024, 168, 48],
  ['West Kalimantan', 5.8, 147307, 56, 36],
  ['West Sumatra', 5.8, 42013, 58, 46],
  ['East Nusa Tenggara', 5.7, 47932, 28, 26],
  ['Aceh', 5.6, 57956, 52, 32],
  ['West Nusa Tenggara', 5.6, 18572, 42, 44],
  ['Bali', 4.4, 5780, 62, 64],
  ['South Kalimantan', 4.2, 38744, 78, 48],
  ['East Kalimantan', 4.0, 127347, 268, 68],
  ['Yogyakarta', 3.8, 3133, 48, 72],
  ['Jambi', 3.7, 50058, 88, 38],
  ['Central Sulawesi', 3.1, 61841, 58, 32],
  ['Southeast Sulawesi', 2.8, 38068, 58, 34],
  ['Central Kalimantan', 2.8, 153564, 82, 34],
  ['North Sulawesi', 2.7, 13852, 64, 48],
  ['Riau Islands', 2.2, 8201, 165, 78],
  ['Bengkulu', 2.1, 19919, 52, 36],
  ['Maluku', 2.0, 46914, 42, 38],
  ['West Sulawesi', 1.6, 16787, 46, 28],
  ['Bangka Belitung', 1.5, 16424, 92, 58],
  ['North Maluku', 1.4, 31983, 52, 32],
  ['Central Papua', 1.4, 61073, 68, 24],
  ['Highland Papua', 1.5, 51213, 38, 12],
  ['West Papua', 1.3, 64134, 108, 42],
  ['Gorontalo', 1.3, 11257, 44, 38],
  ['Papua', 1.1, 81049, 78, 28],
  ['North Kalimantan', 0.7, 75467, 158, 52],
  ['Southwest Papua', 0.6, 39167, 118, 48],
  ['South Papua', 0.5, 127280, 62, 22],
].map(([name, pop, area, grdpPc, urban]) => ({
  name, pop, area, grdpPc, urban,
  density: (pop * 1e6) / area,
}));

// Headline indicators, computed so every page agrees.
export const INDICATORS = (() => {
  const pop2024 = POPULATION_HISTORY.find((d) => d.year === 2024).pop;
  const pop2015 = POPULATION_HISTORY.find((d) => d.year === 2015).pop;
  const gdp2024 = GDP_HISTORY.find((d) => d.year === 2024).gdp;
  const gdp2023 = GDP_HISTORY.find((d) => d.year === 2023).gdp;
  const provincePop = PROVINCES.reduce((s, p) => s + p.pop, 0);
  return {
    population: pop2024,
    populationGrowth10y: ((pop2024 / pop2015 - 1) * 100),
    gdp: gdp2024,
    gdpGrowth: GDP_GROWTH.find((d) => d.year === 2024).v,
    gdpPerCapita: Math.round((gdp2024 * 1e9) / (pop2024 * 1e6)),
    gdpChange: gdp2024 - gdp2023,
    inflation: INFLATION.find((d) => d.year === 2024).v,
    unemployment: UNEMPLOYMENT.find((d) => d.year === 2024).v,
    poverty: POVERTY.find((d) => d.year === 2024).v,
    lifeExpectancy: 73.9,
    literacy: 96.9,
    hdi: 0.728,
    medianAge: 30.1,
    urbanShare: 58.6,
    tradeSurplus: TRADE.exports - TRADE.imports,
    provincePop,
    provinceCount: PROVINCES.length,
    largestProvince: [...PROVINCES].sort((a, b) => b.pop - a.pop)[0],
    densestProvince: [...PROVINCES].sort((a, b) => b.density - a.density)[0],
    richestProvince: [...PROVINCES].sort((a, b) => b.grdpPc - a.grdpPc)[0],
  };
})();
