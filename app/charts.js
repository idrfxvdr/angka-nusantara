// Small dependency-free SVG charts: line, bar, stacked bar and population pyramid.
// Every chart is a self-contained <svg> with a role, an accessible title and visible axis labels.

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function niceMax(v) {
  if (v <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / pow;
  const steps = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
  const step = steps.find((s) => s >= n) ?? 10;
  return step * pow;
}

const defaultFmt = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(1));

function svgOpen(width, height, title) {
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}" preserveAspectRatio="xMidYMid meet"><title>${esc(title)}</title>`;
}

// ---- line chart -------------------------------------------------------------
export function lineChart({
  series,
  labels,
  width = 640,
  height = 230,
  fmt = defaultFmt,
  title = 'Line chart',
  yMin = 0,
  yMax,
  area = true,
}) {
  const pad = { l: 48, r: 14, t: 16, b: 30 };
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const all = series.flatMap((s) => s.values);
  const hi = yMax ?? niceMax(Math.max(...all) * 1.08);
  const lo = yMin;
  const x = (i) => pad.l + (labels.length === 1 ? iw / 2 : (i / (labels.length - 1)) * iw);
  const y = (v) => pad.t + ih - ((v - lo) / (hi - lo || 1)) * ih;

  let out = svgOpen(width, height, title);
  const ticks = 4;
  for (let t = 0; t <= ticks; t++) {
    const val = lo + ((hi - lo) * t) / ticks;
    const yy = y(val);
    out += `<line class="grid" x1="${pad.l}" y1="${yy.toFixed(1)}" x2="${width - pad.r}" y2="${yy.toFixed(1)}"/>`;
    out += `<text x="${pad.l - 7}" y="${(yy + 3.5).toFixed(1)}" text-anchor="end">${esc(fmt(val))}</text>`;
  }
  out += `<line class="axis" x1="${pad.l}" y1="${pad.t + ih}" x2="${width - pad.r}" y2="${pad.t + ih}"/>`;

  const every = labels.length > 9 ? Math.ceil(labels.length / 8) : 1;
  labels.forEach((lab, i) => {
    if (i % every !== 0 && i !== labels.length - 1) return;
    out += `<text x="${x(i).toFixed(1)}" y="${height - 9}" text-anchor="middle">${esc(lab)}</text>`;
  });

  series.forEach((s, si) => {
    const color = s.color || 'var(--teal)';
    const pts = s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
    if (area && series.length === 1) {
      out += `<path d="M${x(0).toFixed(1)},${(pad.t + ih).toFixed(1)} L${pts.join(' L')} L${x(s.values.length - 1).toFixed(1)},${(pad.t + ih).toFixed(1)} Z" fill="${color}" opacity="0.12"/>`;
    }
    out += `<polyline class="series-line" points="${pts.join(' ')}" stroke="${color}"/>`;
    s.values.forEach((v, i) => {
      out += `<circle class="dot" cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.4" fill="${color}"/>`;
      if (labels.length <= 8) {
        out += `<text class="val" x="${x(i).toFixed(1)}" y="${(y(v) - 8).toFixed(1)}" text-anchor="middle">${esc(fmt(v))}</text>`;
      }
    });
  });
  out += '</svg>';
  return out;
}

// ---- vertical bar chart -----------------------------------------------------
export function barChart({
  data,
  labels,
  width = 640,
  height = 230,
  fmt = defaultFmt,
  title = 'Bar chart',
  color = 'var(--teal)',
  highlight = -1,
  yMin,
  yMax,
}) {
  const pad = { l: 48, r: 14, t: 20, b: 30 };
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const lo = yMin ?? Math.min(0, ...data);
  const hi = yMax ?? niceMax(Math.max(...data) * 1.1);
  const n = data.length;
  const slot = iw / n;
  const bw = Math.min(54, slot * 0.62);
  const y = (v) => pad.t + ih - ((v - lo) / (hi - lo || 1)) * ih;
  const y0 = y(0);

  let out = svgOpen(width, height, title);
  for (let t = 0; t <= 4; t++) {
    const val = lo + ((hi - lo) * t) / 4;
    const yy = y(val);
    out += `<line class="grid" x1="${pad.l}" y1="${yy.toFixed(1)}" x2="${width - pad.r}" y2="${yy.toFixed(1)}"/>`;
    out += `<text x="${pad.l - 7}" y="${(yy + 3.5).toFixed(1)}" text-anchor="end">${esc(fmt(val))}</text>`;
  }
  out += `<line class="axis" x1="${pad.l}" y1="${(pad.t + ih).toFixed(1)}" x2="${width - pad.r}" y2="${(pad.t + ih).toFixed(1)}"/>`;
  if (lo < 0) {
    out += `<line x1="${pad.l}" y1="${y0.toFixed(1)}" x2="${width - pad.r}" y2="${y0.toFixed(1)}" stroke="#c9bda6" stroke-width="1"/>`;
  }

  data.forEach((v, i) => {
    const cx = pad.l + slot * i + slot / 2;
    const yy = y(v);
    const top = Math.min(y0, yy);
    const h = Math.abs(y0 - yy);
    const fill = i === highlight ? 'var(--terra)' : color;
    out += `<rect class="bar" x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, h).toFixed(1)}" rx="3" fill="${fill}"/>`;
    const labelY = v < 0 ? yy + 13 : yy - 6;
    out += `<text class="val" x="${cx.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle">${esc(fmt(v))}</text>`;
    out += `<text x="${cx.toFixed(1)}" y="${height - 9}" text-anchor="middle">${esc(labels[i])}</text>`;
  });
  out += '</svg>';
  return out;
}

// ---- 100% stacked horizontal bar -------------------------------------------
export function stackedBar({
  parts,
  width = 640,
  height = 96,
  title = 'Stacked bar',
  fmt = defaultFmt,
}) {
  const pad = { l: 10, r: 10, t: 26, b: 26 };
  const iw = width - pad.l - pad.r;
  const total = parts.reduce((a, p) => a + p.value, 0) || 1;
  let x = pad.l;
  let out = svgOpen(width, height, title);
  parts.forEach((p) => {
    const w = (p.value / total) * iw;
    out += `<rect class="bar" x="${x.toFixed(1)}" y="${pad.t}" width="${Math.max(0, w - 1.5).toFixed(1)}" height="${height - pad.t - pad.b}" fill="${p.color || 'var(--teal)'}"/>`;
    if (w > 34) {
      out += `<text x="${(x + w / 2).toFixed(1)}" y="${pad.t - 8}" text-anchor="middle" class="val">${esc(fmt(p.value))}${p.suffix || ''}</text>`;
      out += `<text x="${(x + w / 2).toFixed(1)}" y="${height - 9}" text-anchor="middle">${esc(p.label)}</text>`;
    }
    x += w;
  });
  out += '</svg>';
  return out;
}

// ---- population pyramid -----------------------------------------------------
export function pyramid({
  groups,
  male,
  female,
  width = 640,
  height = 360,
  title = 'Population pyramid',
  fmt = defaultFmt,
}) {
  const pad = { l: 46, r: 46, t: 22, b: 24 };
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const max = Math.max(...male, ...female) * 1.05;
  const mid = pad.l + iw / 2;
  const half = iw / 2;
  const rowH = ih / groups.length;

  let out = svgOpen(width, height, title);
  out += `<text x="${pad.l}" y="${pad.t - 6}" text-anchor="start" class="val">◀ male</text>`;
  out += `<text x="${width - pad.r}" y="${pad.t - 6}" text-anchor="end" class="val">female ▶</text>`;
  out += `<text x="${mid}" y="${pad.t - 6}" text-anchor="middle">${esc(fmt(max))}% max</text>`;
  out += `<line class="axis" x1="${mid}" y1="${pad.t}" x2="${mid}" y2="${height - pad.b}"/>`;

  groups.forEach((g, i) => {
    const cy = pad.t + rowH * i + rowH / 2;
    const mw = (male[i] / max) * half;
    const fw = (female[i] / max) * half;
    out += `<rect class="bar" x="${(mid - mw).toFixed(1)}" y="${(cy - rowH * 0.38).toFixed(1)}" width="${mw.toFixed(1)}" height="${(rowH * 0.76).toFixed(1)}" rx="2" fill="var(--teal)"/>`;
    out += `<rect class="bar" x="${mid.toFixed(1)}" y="${(cy - rowH * 0.38).toFixed(1)}" width="${fw.toFixed(1)}" height="${(rowH * 0.76).toFixed(1)}" rx="2" fill="var(--gold)"/>`;
    out += `<text x="${mid}" y="${(cy + 3.5).toFixed(1)}" text-anchor="middle" style="font-size:9.5px">${esc(g)}</text>`;
  });
  out += '</svg>';
  return out;
}

export const chartLegend = (items) =>
  `<div class="legend">${items.map((i) => `<span><i style="background:${i.color}"></i>${esc(i.label)}</span>`).join('')}</div>`;