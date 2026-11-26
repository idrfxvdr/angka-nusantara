// Shared view helpers: escaping, number formatting and small HTML builders.

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const nf = (v, digits = 0) =>
  Number(v).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });

// A headline statistic card: label, value, unit, year, source and a plain-language meaning.
export function statCard({ label, value, unit = '', year, source, means, accent = false, tag = '' }) {
  return `<article class="card${accent ? ' accent' : ''}">
    ${tag ? `<span class="tag">${esc(tag)}</span>` : ''}
    <span class="k">${esc(label)}</span>
    <span class="v">${esc(value)}${unit ? `<small>${esc(unit)}</small>` : ''}</span>
    <span class="meta">${esc(year)} · <b>${esc(source)}</b></span>
    ${means ? `<span class="means">${esc(means)}</span>` : ''}
  </article>`;
}

export function sectionHead(title, sub = '') {
  return `<div class="section-head"><div><h2>${esc(title)}</h2></div>${sub ? `<p>${esc(sub)}</p>` : ''}</div>`;
}

export function pageHead(eyebrow, title, lede) {
  return `<div class="page-head">
    <span class="eyebrow">${esc(eyebrow)}</span>
    <h1>${esc(title)}</h1>
    <p class="lede">${esc(lede)}</p>
  </div>`;
}

// A horizontal comparison meter (value vs a reference), used on region pages.
export function meter(label, value, max, display, tone = '') {
  const pct = Math.max(2, Math.min(100, (value / max) * 100));
  return `<div class="meter">
    <div class="row"><span>${esc(label)}</span><span>${esc(display)}</span></div>
    <div class="track"><div class="fill ${tone}" style="width:${pct.toFixed(1)}%"></div></div>
  </div>`;
}