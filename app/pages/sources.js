// Sources & methods: every dataset with its publisher, year and definition, plus a CSV download
// built in the browser from the data itself (no network).

import { pageHead, esc } from '../ui.js';
import { datasets, publishers } from '../data/sources.js';

export function render() {
  const items = datasets
    .map(
      (d) => `<article class="src">
      <div>
        <h3>${esc(d.title)}</h3>
        <p class="def">${esc(d.definition)}</p>
        <p class="who">${esc(d.publisher)} · ${esc(d.year)}</p>
      </div>
      <button class="btn" type="button" data-download="${esc(d.id)}" aria-label="Download ${esc(d.title)} as CSV">Download CSV</button>
    </article>`,
    )
    .join('');

  return `
  ${pageHead('Sources & methods', 'Where every number comes from', 'Each dataset below names its publisher, the year it describes and a one-line definition. Download any of them as a CSV file generated in your browser from the same data the site shows.')}
  <div class="note">
    <strong>Publishers:</strong> ${publishers.map((p) => esc(p)).join(' · ')}.
    Figures are rounded for display; the CSV keeps two or three decimals where the source does.
  </div>
  <section class="section" style="margin-top:16px">
    <div class="src-list">${items}</div>
  </section>
  <section class="section">
    <div class="section-head"><div><h2>How to read this site</h2></div></div>
    <div class="grid grid-3">
      <div class="card"><span class="k">Rounding</span><span class="means" style="border:none;padding:0;margin:0">Values are rounded sensibly — one decimal for shares, whole numbers for money in trillions. The CSV keeps more precision.</span></div>
      <div class="card"><span class="k">Short series</span><span class="means" style="border:none;padding:0;margin:0">Where a series is short or uncertain, fewer years are shown rather than invented detail.</span></div>
      <div class="card"><span class="k">No network</span><span class="means" style="border:none;padding:0;margin:0">Every file ships with the site. Charts are drawn as inline SVG and CSVs are built locally.</span></div>
    </div>
  </section>
  `;
}

export function mount(root) {
  root.querySelectorAll('[data-download]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ds = datasets.find((d) => d.id === btn.dataset.download);
      if (!ds) return;
      const csv = ds.build();
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `angka-nusantara-${ds.id}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      const old = btn.textContent;
      btn.textContent = 'Downloaded ✓';
      setTimeout(() => { btn.textContent = old; }, 1600);
    });
  });
}