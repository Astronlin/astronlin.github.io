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
// Viewer controls and CLI steps can be reached directly without adding a second page.
for (const id of ['viewer', 'viewer-controls', 'cli', 'cube']) {
  const section = document.getElementById(id);
  const parentLink = links.find(link => link.getAttribute('href') === '#' + id);
  if (!section || !parentLink || !section.matches('section')) continue;
  const list = document.createElement('ul'); list.className = 'section-subnav'; list.hidden = true;
  section.querySelectorAll('h3[id]').forEach(heading => {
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

const viewerImages = document.body.dataset.guide === 'detailed' ? {
  tsys: {src:'viewer-tsys.png', alt:'Actual FISH Qt Tsys calibration page for Sun17_A_01 M01 extract row 0 (original row 1040), with ON-OFF and Tpsr smoothing controls.', caption:'Tsys calibration: compare raw and filtered Tpsr, then adjust the two smoothing controls. Click the screenshot to enlarge it.', description:'The upper-right panel compares raw and smoothed Tpsr. The lower-right panel shows the smoothed curve separately. Both summarize the temperature reference used for the selected spectrum.'},
  apply: {src:'viewer-apply.png', alt:'Actual FISH Qt Apply calibration page for Sun17_A_01 M01 extract row 0 (original row 1040), with raw SCI counts above calibrated AA temperature.', caption:'Apply calibration: raw counts above and calibrated temperature below, for the same selected timestamp and polarization. Click the screenshot to enlarge it.', description:'The upper spectrum is SCI backend counts; the lower spectrum is calibrated temperature in K. These are the same selected observation in different units, not two independent observations. The gray band marks protected H I; Detected RFI (0) reports the current search result, not proof that all channels are clean. The viewer uses the LSRK velocity axis from the bundled pointings and Doppler factors.'},
  baseline: {src:'viewer-baseline.png',alt:'FISH Baseline page with ordered sin/cos and polynomial components, protected H I, fit boundary warning and residual spectrum.',caption:'Baseline: edit functions and ranges, inspect AA and BB, then update the preview. Click to enlarge.',description:'The upper panel shows the observed spectrum and fitted components; the lower panel shows their subtraction. The example reports a period at the search limit: inspect residuals and fit details. Detected RFI (0) is a search result, not proof of no interference.'}
} : {
  tsys: {src:'viewer-tsys.png', alt:'FISH Tsys calibration page for the real Sun17 example.', caption:'Tsys calibration. Click the image to enlarge.', description:'Compare the reference curves and set the ON−OFF and Tpsr smoothing windows.'},
  apply: {src:'viewer-apply.png', alt:'FISH Apply calibration page for the real Sun17 example.', caption:'Apply calibration. Click the image to enlarge.', description:'Compare raw counts above with calibrated temperature below. Inspect AA/BB and detected RFI.'},
  baseline: {src:'viewer-baseline.png', alt:'FISH Baseline page with sin/cos and polynomial components.', caption:'Baseline. Click the image to enlarge.', description:'Edit the component list, click Update preview and inspect the residual in AA and BB.'}
};
document.querySelectorAll('.viewer-choice').forEach(button => {
  button.addEventListener('click', () => {
    const view = viewerImages[button.dataset.viewer];
    document.querySelector('#viewer-image').src = view.src;
    document.querySelector('#viewer-image').alt = view.alt;
    document.querySelector('#viewer-image-link').href = view.src;
    document.querySelector('#viewer-caption').textContent = view.caption;
    document.querySelector('#viewer-description').textContent = view.description;
    document.querySelectorAll('.viewer-choice').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
  });
});
