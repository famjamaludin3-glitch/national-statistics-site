// NusaData: the figures behind Indonesia, checked 28 November 2026.
// Every number carries its source and its year in the site; this file
// is the single place the figures live, so a correction lands once.
//
// Sources used, all public:
// - BPS, Statistics Indonesia (population, growth, unemployment, poverty)
// - World Bank, World Development Indicators (population, GDP, inflation)
// - World Bank, Macro Poverty Outlook, April 2026 (GDP series, life expectancy)
// - IMF, World Economic Outlook, October 2025 (2025 GDP and growth)
// - UNDP, Human Development Report 2023-24 (HDI)
// - CIA World Factbook (exports, imports, sector shares, 2024)

export const SOURCES = 'BPS (Statistics Indonesia) · World Bank WDI & Macro Poverty Outlook · IMF World Economic Outlook · UNDP · CIA World Factbook';

/** The headline numbers on the overview page. */
export const HEADLINES = [
  { label: 'Population', value: '283.5M', note: '2024 · World Bank', detail: 'The world’s 4th most populous country; 285.1M in 2025.' },
  { label: 'GDP', value: '$1.40T', note: '2024 · World Bank', detail: '16th largest economy in the world, nominal.' },
  { label: 'GDP per capita', value: '$4,925', note: '2024 · World Bank', detail: 'Upper-middle-income since 2023.' },
  { label: 'GDP growth', value: '5.03%', note: '2024 · BPS', detail: '5.11% in 2025, per the IMF.' },
  { label: 'Unemployment', value: '4.76%', note: 'Aug 2024 · BPS', detail: 'Down from 5.32% a year earlier.' },
  { label: 'Inflation', value: '2.18%', note: '2024 · World Bank', detail: 'Inside Bank Indonesia’s 1.5–3.5% target.' },
];

/** Real GDP growth, % a year. */
export const GDP_GROWTH = [
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.69 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
  { year: 2025, value: 5.11 },
];

/** GDP per capita, nominal US$. */
export const GDP_PER_CAPITA = [
  { year: 2020, value: 3872 },
  { year: 2021, value: 4293 },
  { year: 2022, value: 4726 },
  { year: 2023, value: 4860 },
  { year: 2024, value: 4925 },
  { year: 2025, value: 5074 },
];

/** GDP, nominal, $ billion. */
export const GDP_TOTAL = [
  { year: 2020, value: 1059 },
  { year: 2021, value: 1187 },
  { year: 2022, value: 1319 },
  { year: 2023, value: 1371 },
  { year: 2024, value: 1396 },
  { year: 2025, value: 1446 },
];

/** Shares of GDP by sector, 2024, %. */
export const SECTORS = [
  { name: 'Services', value: 43.8, note: 'Trade, transport, finance, government' },
  { name: 'Industry', value: 39.3, note: 'Manufacturing 19.1%, mining, construction' },
  { name: 'Agriculture', value: 12.6, note: 'Crops, livestock, forestry, fishing' },
];

/** GDP by end use, 2024, % of GDP. */
export const END_USE = [
  { name: 'Household consumption', value: 55.4 },
  { name: 'Exports of goods & services', value: 22.2 },
  { name: 'Government consumption', value: 7.7 },
  { name: 'Investment', value: 29.3 },
  { name: 'Imports of goods & services', value: -20.4 },
];

/** Trade, 2024, $ billion. */
export const TRADE = [
  { label: 'Exports, goods & services', value: '$300.9B', note: '2024 · CIA World Factbook' },
  { label: 'Imports, goods & services', value: '$279.4B', note: '2024 · CIA World Factbook' },
  { label: 'Exports, goods only', value: '$266.3B', note: '2024 · Destatis' },
  { label: 'Imports, goods only', value: '$235.2B', note: '2024 · Destatis' },
  { label: 'Top exports', value: 'Coal, palm oil, iron & steel, natural gas', note: '2024 · BPS' },
  { label: 'GDP (PPP)', value: '$4.10T', note: '2024 · CIA World Factbook' },
];

/** Population, millions. */
export const POPULATION = [
  { year: 2015, value: 258.4 },
  { year: 2016, value: 261.6 },
  { year: 2017, value: 264.7 },
  { year: 2018, value: 267.7 },
  { year: 2019, value: 270.6 },
  { year: 2020, value: 273.5 },
  { year: 2021, value: 276.4 },
  { year: 2022, value: 279.1 },
  { year: 2023, value: 282.1 },
  { year: 2024, value: 283.5 },
  { year: 2025, value: 285.1 },
];

/** The eight largest provinces, mid-2024, millions. */
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', population: 50.35, share: 17.6 },
  { name: 'East Java', capital: 'Surabaya', population: 41.81, share: 14.6 },
  { name: 'Central Java', capital: 'Semarang', population: 37.89, share: 13.3 },
  { name: 'North Sumatra', capital: 'Medan', population: 15.59, share: 5.5 },
  { name: 'Banten', capital: 'Serang', population: 12.60, share: 4.4 },
  { name: 'Jakarta', capital: 'Jakarta', population: 10.68, share: 3.7 },
  { name: 'South Sulawesi', capital: 'Makassar', population: 9.60, share: 3.4 },
  { name: 'Lampung', capital: 'Bandar Lampung', population: 9.61, share: 3.4 },
];

/** People: the facts a visitor looks up. */
export const PEOPLE_FACTS = [
  { label: 'Population growth', value: '0.81%', note: '2024 · World Bank' },
  { label: 'Life expectancy', value: '71.1 years', note: '2023 · World Bank' },
  { label: 'Life expectancy, women', value: '73.4 years', note: '2024 · World Bank' },
  { label: 'Life expectancy, men', value: '69.2 years', note: '2024 · World Bank' },
  { label: 'Urban population', value: '58.8%', note: '2024 · World Bank' },
  { label: 'Median age', value: '30.5 years', note: '2024 · UN World Population Prospects' },
  { label: 'Human Development Index', value: '0.728', note: '2023 · UNDP, rank 113 of 193' },
  { label: 'Internet users', value: '72.8%', note: '2024 · World Bank' },
];

/** Unemployment, % of labour force. */
export const UNEMPLOYMENT = [
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.76 },
  { year: 2025, value: 4.74 },
];

/** Work: the facts a jobseeker or employer looks up. */
export const WORK_FACTS = [
  { label: 'Labour force', value: '147.8M', note: '2023 · World Bank' },
  { label: 'Youth unemployment', value: '13.0%', note: '2025 · World Bank' },
  { label: 'Employment, agriculture', value: '27.3%', note: '2025 · World Bank' },
  { label: 'Employment, industry', value: '22.5%', note: '2025 · World Bank' },
  { label: 'Employment, services', value: '~50%', note: '2025 · World Bank' },
  { label: 'Labour force participation', value: '68%', note: '2025 · World Bank' },
];

/** Inflation (CPI), % a year. */
export const INFLATION = [
  { year: 2021, value: 1.6 },
  { year: 2022, value: 4.2 },
  { year: 2023, value: 3.7 },
  { year: 2024, value: 2.2 },
  { year: 2025, value: 1.9 },
];

/** Prices and living: the facts a household looks up. */
export const LIVING_FACTS = [
  { label: 'Poverty rate', value: '8.57%', note: 'Mar 2024 · BPS' },
  { label: 'Poverty, Sep 2025', value: '8.25%', note: 'Sep 2025 · BPS' },
  { label: 'Gini index', value: '34.4', note: '2025 · World Bank' },
  { label: 'Extreme poverty ($2.15/day)', value: '3.7%', note: '2025 · World Bank' },
  { label: 'Government debt', value: '40.8% of GDP', note: '2025 · IMF' },
  { label: 'Exchange rate', value: 'Rp 15,855 / $', note: '2024 avg · World Bank' },
];
