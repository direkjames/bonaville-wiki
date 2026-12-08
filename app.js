const $ = (s) => document.querySelector(s);
const main = $('#content');
const search = $('.search');
const menu = $('.menu');
const side = $('aside');

const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const icon = (id) => `<img class="px" src="assets/icons/${id}.png" alt="">`;

function link(name, url = '') {
  if (!url) return [`https://www.curseforge.com/minecraft/search?search=${encodeURIComponent(name)}`, 'Find it on CurseForge'];
  const full = url.replace(/^cf:/, 'https://www.curseforge.com/minecraft/mc-mods/').replace(/^mr:/, 'https://modrinth.com/mod/');
  return [full, 'Official page'];
}

const modSection = ([name, , what, start, url]) => {
  const [href, label] = link(name, url);
  return `<section class="mod" id="mod-${slug(name)}"><h2>${name}</h2><p>${what}</p>
    ${start ? `<p class="start"><b>How to start:</b> ${start}</p>` : ''}
    <p><a href="${href}">${label}<span class="sr"> for ${name}</span></a></p></section>`;
};

const pages = {
  home: ['Home', () => `
    <h1>Welcome to Bonaville</h1>
    <p>Everything in our modpack, in one place. New here? Start with <a href="#install">Install and join</a>.</p>
    <ul class="inventory">${CATEGORIES.map((c) => `<li><a href="#${c.id}"><span class="slot">${icon(c.id)}</span><span><b>${c.name}</b><small>${c.intro}</small></span></a></li>`).join('')}</ul>`],
};
GUIDES.forEach((g) => { pages[g.id] = [g.name, () => `<h1>${g.name}</h1>${g.html}`]; });
CATEGORIES.forEach((c) => {
  pages[c.id] = [c.name, () => `<h1>${c.name}</h1><p>${c.intro}</p>${c.mods.map(modSection).join('')}
    ${c.also.length ? `<section class="mod"><h2>Also in the pack</h2><ul class="cols">${c.also.map((a) => `<li>${a}</li>`).join('')}</ul></section>` : ''}`];
});

function setMenu(open) {
  side.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}

function show() {
  const [id, anchor] = location.hash.slice(1).split('/');
  const page = pages[id] ? id : 'home';
  const [title, render] = pages[page];
  main.innerHTML = render();
  document.title = page === 'home' ? 'Bonaville Wiki' : `${title} | Bonaville Wiki`;
  document.querySelectorAll('aside a').forEach((a) => a.toggleAttribute('aria-current', a.hash === `#${page}`));
  search.value = '';
  setMenu(false);
  const target = anchor && document.getElementById(`mod-${anchor}`);
  if (target) target.scrollIntoView(); else scrollTo(0, 0);
}

function results(query) {
  const q = query.trim().toLowerCase().replace(/’/g, "'");
  if (!q) return show();
  const has = (text) => text.toLowerCase().replace(/’/g, "'").includes(q);
  const hits = CATEGORIES.flatMap((c) => [
    ...c.mods.filter(([n, , what]) => has(`${n} ${what} ${c.name}`)).map(([n, , what]) => [`#${c.id}/${slug(n)}`, n, what, c]),
    ...c.also.filter(has).map((n) => [`#${c.id}`, n, `Listed under ${c.name}`, c]),
  ]);
  const guides = GUIDES.filter((g) => has(`${g.name} ${g.html.replace(/<[^>]+>/g, ' ')}`));
  const rows = [
    ...guides.map((g) => `<li><a href="#${g.id}"><span><b>${g.name}</b><small>Guide</small></span></a></li>`),
    ...hits.map(([href, name, what, c]) => `<li><a href="${href}"><span class="slot">${icon(c.id)}</span><span><b>${name}</b><small>${what}</small></span></a></li>`),
  ];
  main.innerHTML = `<h1>Search results</h1>${rows.length ? `<ul class="inventory">${rows.join('')}</ul>` : '<p>Nothing matches that. Try a shorter word.</p>'}`;
}

$('.guides').innerHTML = GUIDES.map((g) => `<li><a href="#${g.id}">${g.name}</a></li>`).join('');
$('.mods').innerHTML = CATEGORIES.map((c) => `<li><a href="#${c.id}">${icon(c.id)}${c.name}</a></li>`).join('');

search.addEventListener('input', () => { results(search.value); });
search.addEventListener('keydown', (e) => { if (e.key === 'Enter') setMenu(false); });
menu.addEventListener('click', () => setMenu(!side.classList.contains('open')));
// A link to the page you are already on fires no hashchange, so redraw by hand.
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (a && a.hash === location.hash) { e.preventDefault(); show(); }
});
addEventListener('hashchange', show);

const root = document.documentElement;
const select = $('.theme');
const dark = matchMedia('(prefers-color-scheme: dark)');
const applyTheme = () => { root.dataset.theme = select.value === 'system' ? (dark.matches ? 'dark' : 'light') : select.value; };
// Storage throws when the browser blocks it; the page must still render.
try { select.value = localStorage.getItem('theme') || 'light'; } catch {}
select.addEventListener('change', () => { applyTheme(); try { localStorage.setItem('theme', select.value); } catch {} });
dark.addEventListener('change', applyTheme);

applyTheme();
show();
