// NusaData's pages: each route is a real page of the site, built from
// the figures in data.js and the charts in charts.js. The router in
// main.js swaps these in; the nav in index.html links to each one.

import {
  HEADLINES, GDP_GROWTH, GDP_PER_CAPITA, GDP_TOTAL, SECTORS, END_USE,
  TRADE, POPULATION, PROVINCES, PEOPLE_FACTS, UNEMPLOYMENT, WORK_FACTS,
  INFLATION, LIVING_FACTS, SOURCES,
} from './data.js';
import { barChart, lineChart, hbarChart } from './charts.js';

function cards(list) {
  return `<div class="cards">${list
    .map((c) => `<article class="card"><p class="card-label">${c.label}</p><p class="card-value">${c.value}</p><p class="card-note">${c.note}</p>${c.detail ? `<p class="card-detail">${c.detail}</p>` : ''}</article>`)
    .join('')}</div>`;
}

function figure(title, chart, source) {
  return `<section class="figure"><h2>${title}</h2><div class="chart">${chart}</div><p class="source">Source: ${source}</p></section>`;
}

function sectionHead(kicker, title, intro) {
  return `<p class="kicker">${kicker}</p><h1>${title}</h1><p class="intro">${intro}</p>`;
}

function footer() {
  return `<footer><p><strong>Sources.</strong> ${SOURCES} Figures checked 28 November 2026; where sources disagree by a little, the newer release is used and the year is shown with the figure.</p><p>NusaData is an independent site. It is not affiliated with Statistics Indonesia (BPS) or any government body.</p></footer>`;
}

export function overview() {
  return (
    sectionHead(
      'Indonesia · 38 provinces · 17,500 islands',
      'Indonesia in numbers',
      'The numbers behind the world’s fourth-largest country: how many people live here, how big the economy is, who works where, and what life costs — each figure with its source and its year.',
    ) +
    cards(HEADLINES) +
    figure('Real GDP growth, % a year', barChart(GDP_GROWTH, '%'), 'BPS, Statistics Indonesia (2020–2024); IMF World Economic Outlook, October 2025 (2025).') +
    `<section class="figure"><h2>At a glance</h2><dl class="facts">
      <div><dt>Capital</dt><dd>Jakarta (Nusantara is being built as the new capital)</dd></div>
      <div><dt>Land area</dt><dd>1.9 million km² — the world’s largest archipelago</dd></div>
      <div><dt>Provinces</dt><dd>38, from Aceh in the west to Papua in the east</dd></div>
      <div><dt>Currency</dt><dd>Rupiah (IDR), about Rp 15,855 to the dollar in 2024</dd></div>
      <div><dt>Human Development Index</dt><dd>0.728 in 2023 — high human development (UNDP)</dd></div>
      <div><dt>Life expectancy</dt><dd>71.1 years in 2023 (World Bank)</dd></div>
    </dl></section>` +
    `<section class="figure"><h2>Explore the numbers</h2><nav class="tiles">
      <a href="#/economy"><strong>Economy</strong><span>GDP, sectors, trade — $1.40T in 2024</span></a>
      <a href="#/people"><strong>People</strong><span>283.5 million people, province by province</span></a>
      <a href="#/work"><strong>Work</strong><span>147.8 million in the labour force</span></a>
      <a href="#/prices"><strong>Prices &amp; living</strong><span>Inflation, poverty, what life costs</span></a>
    </nav></section>` +
    footer()
  );
}

export function economy() {
  return (
    sectionHead(
      'Economy',
      'A $1.40 trillion economy, growing about 5% a year',
      'Indonesia is Southeast Asia’s largest economy and the world’s 16th largest. Growth has run at about 5% a year since the pandemic, carried by household spending, investment and commodity exports.',
    ) +
    cards([
      { label: 'GDP, nominal', value: '$1.40T', note: '2024 · World Bank', detail: '$4.10T at purchasing-power parity.' },
      { label: 'GDP per capita', value: '$4,925', note: '2024 · World Bank', detail: '$5,074 in 2025 (IMF).' },
      { label: 'GDP growth', value: '5.03%', note: '2024 · BPS', detail: '2020 was the only contraction in 20 years.' },
      { label: 'Exports', value: '$300.9B', note: '2024 · CIA World Factbook', detail: 'Goods and services; imports were $279.4B.' },
    ]) +
    figure('GDP per capita, nominal US$', lineChart(GDP_PER_CAPITA, '$'), 'World Bank, World Development Indicators (2020–2024); IMF (2025).') +
    figure('GDP, nominal, $ billion', barChart(GDP_TOTAL, ''), 'World Bank, World Development Indicators (2020–2024); IMF (2025).') +
    figure(
      'What the economy makes — share of GDP, 2024',
      hbarChart(SECTORS.map((s) => ({ name: s.name, value: s.value, suffix: '%' })), '%'),
      'World Bank, World Development Indicators. Manufacturing is 19.1% of GDP within industry.',
    ) +
    `<section class="figure"><h2>Where the money goes — GDP by end use, 2024</h2>
      ${hbarChart(END_USE.filter((e) => e.value > 0).map((e) => ({ name: e.name, value: e.value, suffix: '%' })), '%')}
      <p class="source">Source: CIA World Factbook. Household spending is more than half of GDP; imports enter the accounts as a negative.</p></section>` +
    cards(TRADE.map((t) => ({ label: t.label, value: t.value, note: t.note }))) +
    footer()
  );
}

export function people() {
  const rows = PROVINCES.map(
    (p) =>
      `<tr><td>${p.name}</td><td>${p.capital}</td><td data-sort-value="${p.population}">${p.population.toFixed(2)}M</td><td data-sort-value="${p.share}">${p.share}%</td></tr>`,
  ).join('');
  return (
    sectionHead(
      'People',
      '283.5 million people, most of them on Java',
      'Indonesia is the world’s fourth most populous country. More than half the population — 55.5% — lives on Java, an island smaller than the UK, while the east of the country is among the least densely settled land on earth.',
    ) +
    cards(PEOPLE_FACTS.slice(0, 4)) +
    figure('Population, millions', lineChart(POPULATION, ''), 'World Bank, World Development Indicators (2015–2024); World Bank Macro Poverty Outlook (2025).') +
    figure(
      'The eight largest provinces, millions of people, mid-2024',
      hbarChart(PROVINCES.map((p) => ({ name: p.name, value: p.population, suffix: 'M' })), 'M'),
      'BPS, Statistics Indonesia, mid-2024 estimates.',
    ) +
    `<section class="figure"><h2>Provinces by population</h2>
      <p class="hint">Type to filter the table, or tap a column heading to sort it.</p>
      <input id="province-search" type="search" placeholder="Search a province or capital…" aria-label="Search provinces">
      <table id="province-table"><thead><tr>
        <th data-sort="0">Province</th><th data-sort="1">Capital</th><th data-sort="2">Population</th><th data-sort="3">Share of Indonesia</th>
      </tr></thead><tbody>${rows}</tbody></table>
      <p class="source">Source: BPS, Statistics Indonesia, mid-2024. West Java alone has more people than Spain.</p></section>` +
    cards(PEOPLE_FACTS.slice(4)) +
    footer()
  );
}

export function work() {
  return (
    sectionHead(
      'Work',
      '147.8 million people in the labour force',
      'Unemployment has fallen every year since 2021, to 4.76% in August 2024. Most Indonesians still work in services, but more than a quarter still work the land.',
    ) +
    cards(WORK_FACTS.slice(0, 4)) +
    figure('Unemployment, % of the labour force', lineChart(UNEMPLOYMENT, '%'), 'BPS, Statistics Indonesia (2021–2024); World Bank (2025).') +
    `<section class="figure"><h2>Who works where, 2025</h2>
      ${hbarChart(
        [
          { name: 'Services', value: 50, suffix: '%' },
          { name: 'Agriculture', value: 27.3, suffix: '%' },
          { name: 'Industry', value: 22.5, suffix: '%' },
        ],
        '%',
      )}
      <p class="source">Source: World Bank. Services is approximate; the three shares sum to 100%.</p></section>` +
    cards(WORK_FACTS.slice(4)) +
    `<section class="figure"><h2>What the numbers mean</h2><p class="prose">The fall in unemployment since 2021 is real, but the headline rate hides a large informal sector: about six in ten workers have no formal contract, no pension and no paid leave, most of them in farming, street trade and domestic work. Youth unemployment, at 13.0%, is nearly three times the headline rate — the number a graduate actually faces.</p></section>` +
    footer()
  );
}

export function prices() {
  return (
    sectionHead(
      'Prices & living',
      'Inflation back inside target, poverty still falling',
      'Prices rose 2.18% in 2024, after 4.2% in 2022 — inside Bank Indonesia’s 1.5–3.5% target band. Poverty fell to 8.57% in March 2024, the lowest on record, and kept falling to 8.25% by September 2025.',
    ) +
    cards(LIVING_FACTS.slice(0, 4)) +
    figure('Inflation (consumer prices), % a year', barChart(INFLATION, '%'), 'World Bank, World Development Indicators (2021–2024); IMF (2025).') +
    cards(LIVING_FACTS.slice(4)) +
    `<section class="figure"><h2>What the numbers mean</h2><p class="prose">The poverty line is a national one: in March 2024 it was about Rp 582,000 a month per person. By the World Bank’s $6.85-a-day line for upper-middle-income countries, about 65% of Indonesians still live in poverty — a reminder that “middle income” describes the average, not the typical household.</p></section>` +
    footer()
  );
}

export function missing() {
  return `<p class="kicker">NusaData</p><h1>Page not found</h1><p class="intro">That page isn’t in the atlas. <a href="#/">Back to the overview</a>.</p>`;
}
