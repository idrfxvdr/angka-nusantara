// Regions: a province picker with a detail view per province, each figure compared with the national value.

import { pageHead, esc, nf } from '../ui.js';
import { provinces, national, groupOrder, provinceNote } from '../data/regions.js';

const density = (p) => (p.pop * 1e6) / p.area;

function cmpRow(label, provVal, natVal, fmt) {
  const max = Math.max(provVal, natVal) * 1.08 || 1;
  const pw = Math.max(2, (provVal / max) * 100);
  const nw = Math.max(2, (natVal / max) * 100);
  return `<div class="cmp">
    <div class="row"><span class="lab">${esc(label)} · province</span><span class="track"><span class="fill" style="display:block;width:${pw.toFixed(1)}%"></span></span><span class="num">${esc(fmt(provVal))}</span></div>
    <div class="row"><span class="lab">${esc(label)} · national</span><span class="track"><span class="fill nat" style="display:block;width:${nw.toFixed(1)}%"></span></span><span class="num">${esc(fmt(natVal))}</span></div>
  </div>`;
}

function picker(selected) {
  const items = groupOrder
    .map((g) => {
      const rows = provinces
        .filter((p) => p.group === g)
        .map((p) => `<a href="#/regions/${encodeURIComponent(p.name)}"${p.name === selected ? ' aria-current="true"' : ''}>${esc(p.name)}</a>`)
        .join('');
      return `<div class="picker-group"><div class="picker-label">${esc(g)}</div>${rows}</div>`;
    })
    .join('');
  return `<nav class="picker-list" aria-label="Provinces">${items}</nav>`;
}

function detail(p) {
  const share = (p.pop / national.pop) * 100;
  const areaShare = (p.area / national.area) * 100;
  return `<div class="detail">
    <span class="eyebrow">${esc(p.group)}</span>
    <h2>${esc(p.name)}</h2>
    <p class="cap">Capital: ${esc(p.capital)} · ${share.toFixed(1)}% of the national population</p>
    <div class="facts">
      <div class="fact"><div class="k">Population</div><div class="v">${p.pop.toFixed(2)}<span class="u"> M</span></div><div class="u">2023 · BPS</div></div>
      <div class="fact"><div class="k">Area</div><div class="v">${nf(p.area)}<span class="u"> km²</span></div><div class="u">${areaShare.toFixed(1)}% of Indonesia</div></div>
      <div class="fact"><div class="k">Density</div><div class="v">${density(p).toFixed(0)}<span class="u"> /km²</span></div><div class="u">people per km²</div></div>
    </div>
    <h3 style="margin-bottom:8px">Compared with the national value</h3>
    ${cmpRow('Density (/km²)', density(p), national.density, (v) => v.toFixed(0))}
    ${cmpRow('Population (M)', p.pop, national.pop, (v) => v.toFixed(2))}
    ${cmpRow('Area (km²)', p.area, national.area, (v) => nf(v))}
  </div>`;
}

export function render(param) {
  const found = provinces.find((p) => p.name === param) || provinces.find((p) => p.name === 'West Java');
  return `
  ${pageHead('Regions', 'One country, 38 very different provinces', 'Pick a province to see its population, area and density beside the national figure. Java holds most of the people; Papua holds some of the least densely settled land.')}
  <div class="picker">
    ${picker(found.name)}
    ${detail(found)}
  </div>
  <p class="note">${esc(provinceNote)}</p>
  `;
}