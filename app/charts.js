// Charts for NusaData: small SVG bar, line and horizontal-bar charts,
// drawn from the numbers in data.js. No library, no network: the
// browser only ever draws what this file computes.

const W = 640;
const H = 300;
const PAD = { top: 24, right: 16, bottom: 34, left: 52 };

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function niceMax(max) {
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 1.5 ? 1.5 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 3 ? 3 : n <= 4 ? 4 : n <= 5 ? 5 : n <= 6 ? 6 : n <= 8 ? 8 : 10;
  return step * pow;
}

function gridLines(min, max, height) {
  const top = PAD.top;
  const bottom = H - PAD.bottom;
  const lines = [];
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const v = min + ((max - min) * i) / steps;
    const y = bottom - ((v - min) / (max - min)) * height;
    lines.push(
      `<line x1="${PAD.left}" y1="${y.toFixed(1)}" x2="${W - PAD.right}" y2="${y.toFixed(1)}" class="grid"/>` +
        `<text x="${PAD.left - 8}" y="${(y + 4).toFixed(1)}" class="axis" text-anchor="end">${fmtAxis(v)}</text>`,
    );
  }
  return lines.join('');
}

function fmtAxis(v) {
  if (Math.abs(v) >= 1000) return (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + 'k';
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

/** A vertical bar chart. series: [{year, value}], unit: '%', '$' or ''. */
export function barChart(series, unit) {
  const min = Math.min(0, ...series.map((d) => d.value));
  const max = niceMax(Math.max(...series.map((d) => d.value)));
  const height = H - PAD.top - PAD.bottom;
  const width = W - PAD.left - PAD.right;
  const slot = width / series.length;
  const barW = Math.min(52, slot * 0.6);
  const zeroY = PAD.top + ((max - 0) / (max - min)) * height;
  const bars = series
    .map((d) => {
      const x = PAD.left + slot * series.indexOf(d) + (slot - barW) / 2;
      const y = d.value >= 0 ? PAD.top + ((max - d.value) / (max - min)) * height : zeroY;
      const h = Math.abs(d.value) / (max - min) * height;
      const label = unit === '$' ? '$' + d.value.toLocaleString('en-US') : d.value + unit;
      return (
        `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 2).toFixed(1)}" rx="3" class="${d.value < 0 ? 'bar neg' : 'bar'}"/>` +
        `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" class="bar-label" text-anchor="middle">${label}</text>` +
        `<text x="${(x + barW / 2).toFixed(1)}" y="${H - 12}" class="axis" text-anchor="middle">${d.year}</text>`
      );
    })
    .join('');
  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart">${gridLines(min, max, height)}` +
    `<line x1="${PAD.left}" y1="${zeroY.toFixed(1)}" x2="${W - PAD.right}" y2="${zeroY.toFixed(1)}" class="axis-line"/>${bars}</svg>`
  );
}

/** A line chart with dots. series: [{year, value}], unit: '%', '$' or ''. */
export function lineChart(series, unit) {
  const min = Math.min(...series.map((d) => d.value)) * 0.92;
  const max = niceMax(Math.max(...series.map((d) => d.value)));
  const height = H - PAD.top - PAD.bottom;
  const width = W - PAD.left - PAD.right;
  const x = (i) => PAD.left + (width * i) / (series.length - 1);
  const y = (v) => PAD.top + ((max - v) / (max - min)) * height;
  const points = series.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  const dots = series
    .map((d, i) => {
      const label = unit === '$' ? '$' + d.value.toLocaleString('en-US') : d.value + unit;
      return (
        `<circle cx="${x(i).toFixed(1)}" cy="${y(d.value).toFixed(1)}" r="5" class="dot"/>` +
        `<text x="${x(i).toFixed(1)}" y="${(y(d.value) - 10).toFixed(1)}" class="bar-label" text-anchor="middle">${label}</text>` +
        `<text x="${x(i).toFixed(1)}" y="${H - 12}" class="axis" text-anchor="middle">${d.year}</text>`
      );
    })
    .join('');
  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart">${gridLines(min, max, height)}` +
    `<polyline points="${points}" class="line" fill="none"/>${dots}</svg>`
  );
}

/** Horizontal bars for a named list. rows: [{name, value, suffix}]. */
export function hbarChart(rows, suffix) {
  const max = niceMax(Math.max(...rows.map((r) => r.value)));
  const rowH = 44;
  const height = rows.length * rowH + 16;
  const labelW = 150;
  const trackW = W - labelW - 90;
  const bars = rows
    .map((r, i) => {
      const y = 8 + i * rowH;
      const w = (r.value / max) * trackW;
      return (
        `<text x="0" y="${y + 22}" class="hbar-label">${esc(r.name)}</text>` +
        `<rect x="${labelW}" y="${y + 6}" width="${Math.max(w, 2).toFixed(1)}" height="20" rx="3" class="bar"/>` +
        `<text x="${labelW + w + 8}" y="${y + 22}" class="bar-label">${r.value}${suffix}</text>`
      );
    })
    .join('');
  return `<svg viewBox="0 0 ${W} ${height}" role="img" aria-label="Bar chart">${bars}</svg>`;
}
