'use strict';
// Keep the command text intact: labels and copy controls live outside <pre>.
const copyStatus = document.querySelector('#copy-status');
const fishCommands = new Set([
  'example', 'restore', 'set', 'get', 'project', 'file', 'list', 'go', 'guide',
  'settings', 'status', 'wait', 'exit', 'tsyscal', 'applycal', 'baseline',
  'table', 'save', 'catalog', 'xy_map'
]);
document.querySelectorAll('pre').forEach((pre, index) => {
  const code = pre.querySelector('code');
  if (!code) return;
  const text = code.textContent;
  const first = text.split('\n').map(line => line.trim()).find(line => line && !line.startsWith('#')) || '';
  const command = first.split(/\s+/, 1)[0];
  const label = pre.dataset.context || (/^(from |import )/.test(first) ? 'Python'
    : fishCommands.has(command) ? 'FISH prompt' : 'System terminal');
  const wrapper = document.createElement('div'); wrapper.className = 'code-example';
  wrapper.dataset.context = label;
  const caption = document.createElement('div'); caption.className = 'code-caption';
  const title = document.createElement('span'); title.textContent = label;
  const button = document.createElement('button'); button.type = 'button'; button.className = 'copy-code'; button.textContent = 'Copy';
  button.setAttribute('aria-label', `Copy ${label} code block ${index + 1}`);
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = 'Copied';
      copyStatus.textContent = 'Code copied to clipboard.';
      setTimeout(() => { button.textContent = 'Copy'; }, 1600);
    } catch (_) {
      button.textContent = 'Select code';
      const selection = window.getSelection(), range = document.createRange();
      range.selectNodeContents(code); selection.removeAllRanges(); selection.addRange(range);
      copyStatus.textContent = 'Code selected. Use your copy shortcut.';
    }
  });
  caption.append(title, button); pre.before(wrapper); wrapper.append(caption, pre);
  // Minimal highlighting via text nodes, never HTML evaluation.
  const tokenPattern = /#[^\n]*|"[^"\n]*"|'[^'\n]*'|--[a-z][a-z-]*/g;
  let position = 0;
  code.textContent = '';
  for (const match of text.matchAll(tokenPattern)) {
    code.append(document.createTextNode(text.slice(position, match.index)));
    const span = document.createElement('span');
    span.className = match[0].startsWith('#') ? 'code-comment' : match[0].startsWith('--') ? 'code-option' : 'code-string';
    span.textContent = match[0]; code.append(span); position = match.index + match[0].length;
  }
  code.append(document.createTextNode(text.slice(position)));
});

const sidebar = document.querySelector('#docs-sidebar');
const menu = document.querySelector('.menu-toggle');
function closeMenu() { sidebar.classList.remove('is-open'); menu.setAttribute('aria-expanded', 'false'); }
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open)); sidebar.classList.toggle('is-open', open);
});
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
sidebar.addEventListener('click', event => { if (event.target.closest('a[href^="#"]')) closeMenu(); });
document.addEventListener('click', event => {
  if (!sidebar.contains(event.target) && !menu.contains(event.target)) closeMenu();
});
const desktop = window.matchMedia('(min-width:721px)');
desktop.addEventListener('change', event => { if (event.matches) closeMenu(); });

const sections = Array.from(document.querySelectorAll('.lesson-section'));
const links = Array.from(document.querySelectorAll('.contents > a'));
const subnavs = new Map();
// Add links to step headings in longer sections.
for (const id of ['your-scans', 'viewer', 'viewer-controls', 'cli', 'cube', 'session-reference']) {
  const section = document.getElementById(id);
  const parentLink = links.find(link => link.getAttribute('href') === '#' + id);
  if (!section || !parentLink || !section.matches('section')) continue;
  const headings = section.querySelectorAll('h3[id]');
  if (!headings.length) continue;
  const list = document.createElement('ul'); list.className = 'section-subnav'; list.hidden = true;
  headings.forEach(heading => {
    const item = document.createElement('li'), link = document.createElement('a');
    link.href = '#' + heading.id;
    link.textContent = heading.childNodes[0].textContent;
    item.append(link); list.append(item);
  });
  parentLink.after(list); subnavs.set(id, list);
}
let queued = false;
function updateSection() {
  let current = null;
  for (const section of sections) { if (section.getBoundingClientRect().top <= 130) current = section.id; }
  for (const link of links) {
    if (link.getAttribute('href') === '#' + current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  subnavs.forEach((list, id) => { list.hidden = id !== current; });
  queued = false;
}
window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(updateSection); } }, {passive:true});
updateSection();

const search = document.querySelector('.guide-search');
const results = search.querySelector('.search-results');
const searchStatus = document.getElementById('search-status');
function headingTitle(heading) {
  const label = heading.cloneNode(true);
  label.querySelectorAll('.heading-anchor').forEach(anchor => anchor.remove());
  return label.textContent.trim();
}
function sectionExcerpt(section, from, until) {
  const range = document.createRange();
  range.selectNodeContents(section);
  if (from) range.setStartAfter(from);
  if (until) range.setEndBefore(until);
  return range.toString().toLowerCase();
}
const searchable = sections.flatMap(section => {
  const headings = Array.from(section.querySelectorAll('h3[id]'));
  const title = headingTitle(section.querySelector('h2'));
  const intro = {target:section.id, title, text:title.toLowerCase() + ' ' + sectionExcerpt(section, null, headings[0])};
  return [intro, ...headings.map((heading, index) => ({
    target:heading.id,
    title:headingTitle(heading),
    text:heading.textContent.toLowerCase() + ' ' + sectionExcerpt(section, heading, headings[index + 1])
  }))];
});
search.addEventListener('submit', event => {
  event.preventDefault(); results.replaceChildren();
  const query = document.getElementById('guide-query').value.trim().toLowerCase();
  if (!query) { searchStatus.textContent = ''; return; }
  const matches = searchable.filter(item => item.text.includes(query)).slice(0, 10);
  searchStatus.textContent = matches.length ? `${matches.length} matching sections` : 'No matches. Try another word.';
  for (const match of matches) {
    const item = document.createElement('li'), link = document.createElement('a'); link.href = '#' + match.target; link.textContent = match.title;
    item.append(link); results.append(item);
  }
});

const viewerImages = {
  tsys: {
    alt: 'Tsys calibration with the selected SCI midpoint marked on both time plots.',
    caption: 'Tsys calibration. The orange line marks the selected SCI integration.',
    description: 'Click a position in the footprint to move the time marker. Adjust smoothing in Processing workflow.'
  },
  apply: {
    alt: 'Apply calibration with raw SCI counts above calibrated AA temperature.',
    caption: 'Apply calibration. Compare counts and calibrated temperature for the same integration.',
    description: 'Select AA or BB in the spectrum window. The shaded band marks the protected H I interval.'
  },
  baseline: {
    alt: 'Baseline plot with fitted components above and the residual spectrum below.',
    caption: 'Baseline. Inspect the fitted components and the residual.',
    description: 'Use the fit details to check a period at its search limit. Edit functions and ranges in Processing workflow.'
  },
  workflow: {
    alt: 'Separate Processing workflow window with ordered baseline components, fit ranges and equivalent FISH commands.',
    caption: 'Processing workflow. Set the ordered baseline components and inspect the equivalent commands.',
    description: 'Apply settings refreshes the spectrum preview. Run baseline processes the loaded selection.'
  },
  table: {
    alt: 'Table view with a footprint and one resampled (AA + BB) / 2 spectrum.',
    caption: 'Table. The resampled (AA + BB) / 2 appears with its channel count and velocity spacing.',
    description: 'Set the resampling method and velocity range in Processing workflow, then save the spectral table.'
  },
  cube: {
    alt: 'Cube page with Build cube, passing validation and a saved channel map.',
    caption: 'Cube. Inspect an output channel after gridding and validation.',
    description: 'After Build cube completes, choose a channel and click Show channel from saved cube.'
  }
};
document.querySelectorAll('.viewer-choice').forEach(button => {
  button.addEventListener('click', () => {
    const key = button.dataset.viewer;
    const view = viewerImages[key];
    const version = key === 'table' ? '20261203-mean' : '20261203-qt';
    const src = `viewer-${key}.png?v=${version}`;
    document.querySelector('#viewer-image').src = src;
    document.querySelector('#viewer-image').alt = view.alt;
    document.querySelector('#viewer-image-link').href = src;
    document.querySelector('#viewer-caption').textContent = view.caption;
    document.querySelector('#viewer-description').textContent = view.description;
    document.querySelectorAll('.viewer-choice').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
  });
});
