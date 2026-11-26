// The router. index.html, style.css and this file are the whole first load; each page's module
// (and its data) is fetched with import() only when its route is visited.

const loaders = {
  overview: () => import('./pages/overview.js'),
  population: () => import('./pages/population.js'),
  economy: () => import('./pages/economy.js'),
  labour: () => import('./pages/labour.js'),
  society: () => import('./pages/society.js'),
  regions: () => import('./pages/regions.js'),
  sources: () => import('./pages/sources.js'),
};

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.nav a')];

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [route, ...rest] = raw.split('/');
  return { route: route || 'overview', param: rest.length ? decodeURIComponent(rest.join('/')) : '' };
}

function setActive(route) {
  navLinks.forEach((a) => {
    if (a.dataset.nav === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

let token = 0;

async function render() {
  const my = ++token;
  window.__shotReady = false;
  const { route, param } = parseHash();
  const loader = loaders[route] || loaders.overview;
  let html = '<p class="loading">Loading…</p>';
  let mod = null;
  try {
    mod = await loader();
    html = mod.render(param);
  } catch (err) {
    html = `<div class="page-head"><span class="eyebrow">Not found</span><h1>This page does not exist</h1><p class="lede">The address <code>${route}</code> is not one of the sections. <a href="#/overview">Back to the overview</a>.</p></div>`;
    console.error(err);
  }
  if (my !== token) return; // a newer navigation won
  app.innerHTML = html;
  setActive(loaders[route] ? route : 'overview');
  const titles = {
    overview: 'Angka Nusantara — Indonesia in numbers',
    population: 'Population · Angka Nusantara',
    economy: 'Economy · Angka Nusantara',
    labour: 'Labour & welfare · Angka Nusantara',
    society: 'Society · Angka Nusantara',
    regions: 'Regions · Angka Nusantara',
    sources: 'Sources & methods · Angka Nusantara',
  };
  document.title = titles[route] || titles.overview;
  window.scrollTo(0, 0);
  if (mod && typeof mod.mount === 'function') mod.mount(app);
  // Let fonts/layout settle before a screenshot script captures.
  requestAnimationFrame(() => requestAnimationFrame(() => { window.__shotReady = true; }));
}

window.addEventListener('hashchange', render);
render();