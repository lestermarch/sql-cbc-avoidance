import { chapters, sources, reviewed } from './content.js';
import { flattenScenes, resolvePosition, movePosition, firstInChapter } from './navigation.js';
import { icon, renderDiagram } from './diagrams.js';

const $ = id => document.getElementById(id);
const items = flattenScenes(chapters);
const preferences = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* Preferences are optional. */ } }
};
const themeQuery = new URLSearchParams(location.search).get('clawpilotTheme');
const colorPreference = matchMedia('(prefers-color-scheme: dark)');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let reducedMotion = preferences.get('sql-cbc-motion') === null
  ? motionPreference.matches : preferences.get('sql-cbc-motion') === 'reduce';
let position = resolvePosition(items, location.hash);
let lastChapter = -1;

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function syncTheme(theme) {
  document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light';
  const dark = document.documentElement.dataset.theme === 'dark';
  $('theme-button').innerHTML = icon(dark ? 'sun' : 'moon');
  $('theme-button').setAttribute('aria-label', dark ? 'Use light mode' : 'Use dark mode');
  $('theme-button').title = dark ? 'Use light mode' : 'Use dark mode';
}

function syncMotion() {
  document.documentElement.dataset.motion = reducedMotion ? 'reduce' : 'full';
  $('motion-button').innerHTML = icon(reducedMotion ? 'pause' : 'motion');
  $('motion-button').setAttribute('aria-pressed', String(reducedMotion));
  $('motion-button').setAttribute('aria-label', reducedMotion ? 'Motion reduced; enable animation' : 'Reduce motion');
  $('motion-button').title = reducedMotion ? 'Motion reduced; enable animation' : 'Reduce motion';
}

function render() {
  const { chapter, scene, chapterIndex, sceneIndex } = items[position];
  const switchedChapter = lastChapter !== chapterIndex;
  $('chapter-nav').innerHTML = chapters.map(item =>
    `<button data-chapter="${item.id}" ${item.id === chapter.id ? 'aria-current="page"' : ''}>${item.label}</button>`
  ).join('');
  $('chapter-eyebrow').textContent = chapter.eyebrow;
  $('chapter-title').innerHTML = `${escapeHtml(chapter.lead)}<br><span>${escapeHtml(chapter.accent)}</span>`;
  $('chapter-strapline').innerHTML = `${escapeHtml(chapter.strapline[0])}<strong>${escapeHtml(chapter.strapline[1])}</strong>`;
  $('steps-heading').textContent = chapter.heading;
  $('chapter-count').textContent = `${String(sceneIndex + 1).padStart(2, '0')} / ${String(chapter.scenes.length).padStart(2, '0')}`;
  $('step-list').innerHTML = chapter.scenes.map((item, index) =>
    `<button class="step-card ${index === sceneIndex ? 'is-active' : ''}" data-scene="${item.id}" aria-expanded="${index === sceneIndex}">
      <span class="step-icon">${icon(item.icon)}</span>
      <span class="step-copy"><span class="step-title">${escapeHtml(item.title)}</span>
      <span class="step-summary">${escapeHtml(item.summary)}</span>
      <span class="step-expanded" ${index === sceneIndex ? '' : 'hidden'}><span class="step-kicker">${escapeHtml(item.kicker)}</span><span class="step-detail">${escapeHtml(item.detail)}</span></span></span>
      <span class="step-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
    </button>`
  ).join('');
  $('diagram').innerHTML = renderDiagram(chapter.diagram, sceneIndex);
  $('visual-caption').textContent = scene.caption;
  $('takeaway').innerHTML = `<span aria-hidden="true">&#8594;</span> ${escapeHtml(scene.takeaway)}`;
  $('footer-chapter').textContent = chapter.label;
  $('local-position').textContent = `${String(sceneIndex + 1).padStart(2, '0')} / ${String(chapter.scenes.length).padStart(2, '0')}`;
  $('footer-title').textContent = scene.title;
  $('total-position').innerHTML = `<strong>${String(position + 1).padStart(2, '0')}</strong><span> / ${items.length}</span>`;
  $('previous-button').disabled = position === 0;
  const final = position === items.length - 1;
  $('next-button').innerHTML = `<span>${final ? 'Read the guide' : 'Next'}</span><span aria-hidden="true">${final ? '&#8599;' : '&#8594;'}</span>`;
  $('next-button').setAttribute('aria-label', final ? 'Read the complete guidance' : `Next: ${items[position + 1].scene.title}`);
  $('progress').setAttribute('aria-valuenow', String(position + 1));
  $('progress').setAttribute('aria-valuemax', String(items.length));
  $('progress').setAttribute('aria-valuetext', `${chapter.label}: ${scene.title}. Step ${position + 1} of ${items.length}`);
  $('progress').style.setProperty('--progress', (position + 1) / items.length);
  $('announcement').textContent = `${chapter.label}. ${scene.title}. Step ${position + 1} of ${items.length}.`;
  document.title = `${chapter.label}: ${scene.title} | SQL & CBC`;
  if (switchedChapter) {
    $('main').scrollTop = 0;
    $('main').classList.remove('chapter-enter');
    requestAnimationFrame(() => $('main').classList.add('chapter-enter'));
  }
  lastChapter = chapterIndex;
}

function navigate(nextPosition, { replace = false, focus = null } = {}) {
  position = movePosition(nextPosition, 0, items.length);
  history[replace ? 'replaceState' : 'pushState'](null, '', items[position].hash);
  render();
  if (focus === 'scene') {
    $('step-list').querySelector('[aria-expanded="true"]').focus({ preventScroll: true });
  } else if (focus === 'chapter') {
    $('chapter-nav').querySelector('[aria-current="page"]').focus({ preventScroll: true });
  }
}

function sourceList(ids) {
  return `<ol class="source-list">${ids.map(id => {
    const source = sources[id];
    return `<li><span class="source-publisher">${escapeHtml(source.publisher)}</span><a href="${source.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.title)} <span aria-hidden="true">&#8599;</span><span class="sr-only"> (opens in a new tab)</span></a><p>${escapeHtml(source.note)}</p></li>`;
  }).join('')}</ol>`;
}

function guideMarkup() {
  return `<p class="dialog-lead">CBC presence alone does not establish a vulnerability. Modernise transport, retain TDE and assess the construction and threat.</p>
      <div class="reading-actions"><button class="tool" id="print-guide">Print / save PDF</button><a class="text-button" href="https://github.com/lestermarch/sql-cbc-avoidance" target="_blank" rel="noopener noreferrer">View repository &#8599;</a></div>
      ${chapters.map(item => `<section class="reading-chapter"><p class="eyebrow">${escapeHtml(item.eyebrow)}</p><h3>${escapeHtml(item.label)}</h3>${item.scenes.map(step => `<article><h4>${escapeHtml(step.title)}</h4><p><strong>${escapeHtml(step.summary)}</strong></p><p>${escapeHtml(step.detail)}</p><p class="reading-takeaway">${escapeHtml(step.takeaway)}</p><p class="inline-sources">Sources: ${step.sources.map(id => `<a href="${sources[id].url}" target="_blank" rel="noopener noreferrer">${escapeHtml(sources[id].title)}</a>`).join(' &middot; ')}</p></article>`).join('')}</section>`).join('')}
      <section class="reading-chapter"><h3>Primary-source library</h3>${sourceList(Object.keys(sources))}</section>
      <p class="dialog-note">Independent educational guidance, not an official Microsoft or NCSC publication, a compliance certification, or legal advice. Checked ${reviewed}; verify current product capabilities and the exact policy applicable to your organisation. No claim is made that any SQL deployment has been tested for exploitable vulnerabilities.</p>`;
}

function openDialog(kind) {
  const { chapter, scene } = items[position];
  if (kind === 'sources') {
    $('dialog-title').textContent = 'Sources for this step';
    $('dialog-content').innerHTML = `<p class="dialog-lead">${escapeHtml(chapter.label)} / ${escapeHtml(scene.title)}</p>${sourceList(scene.sources)}<p class="dialog-note">Public sources checked ${reviewed}. These links support the explanation; they do not certify a particular deployment or replace a product-specific security assessment.</p>`;
  } else {
    $('dialog-title').textContent = 'The complete guidance';
    $('dialog-content').innerHTML = guideMarkup();
  }
  $('reading-dialog').showModal();
  $('dialog-content').scrollTop = 0;
}

$('chapter-nav').addEventListener('click', event => {
  const button = event.target.closest('[data-chapter]');
  if (button) navigate(firstInChapter(items, button.dataset.chapter), { focus: 'chapter' });
});
$('step-list').addEventListener('click', event => {
  const button = event.target.closest('[data-scene]');
  if (button) {
    const chapter = items[position].chapter;
    navigate(items.findIndex(item => item.chapter.id === chapter.id && item.scene.id === button.dataset.scene), { focus: 'scene' });
  }
});
$('previous-button').addEventListener('click', () => navigate(movePosition(position, -1, items.length)));
$('next-button').addEventListener('click', () => {
  if (position === items.length - 1) openDialog('guide');
  else navigate(position + 1);
});
$('sources-button').addEventListener('click', () => openDialog('sources'));
$('guide-button').addEventListener('click', () => openDialog('guide'));
$('close-dialog').addEventListener('click', () => $('reading-dialog').close());
$('reading-dialog').addEventListener('click', event => {
  if (event.target.id === 'print-guide') window.print();
  if (event.target === $('reading-dialog')) {
    const bounds = $('reading-dialog').getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) $('reading-dialog').close();
  }
});
$('theme-button').addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  preferences.set('sql-cbc-theme', theme);
  syncTheme(theme);
});
$('motion-button').addEventListener('click', () => {
  reducedMotion = !reducedMotion;
  preferences.set('sql-cbc-motion', reducedMotion ? 'reduce' : 'full');
  syncMotion();
});
colorPreference.addEventListener('change', event => {
  if (!themeQuery && !preferences.get('sql-cbc-theme')) syncTheme(event.matches ? 'dark' : 'light');
});
motionPreference.addEventListener('change', event => {
  if (preferences.get('sql-cbc-motion') === null) {
    reducedMotion = event.matches;
    syncMotion();
  }
});

async function fullscreen() {
  if (!document.fullscreenEnabled) return;
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    $('announcement').textContent = 'Fullscreen is unavailable in this browser.';
  }
}
$('fullscreen-button').innerHTML = icon('fullscreen');
$('fullscreen-button').hidden = !document.fullscreenEnabled;
$('fullscreen-button').addEventListener('click', fullscreen);
document.addEventListener('fullscreenchange', () => {
  $('fullscreen-button').setAttribute('aria-label', document.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen');
});
document.addEventListener('keydown', event => {
  if ($('reading-dialog').open || event.altKey || event.ctrlKey || event.metaKey ||
      event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
  if ((event.key === ' ' || event.key === 'Enter') && event.target.closest('button, a')) return;
  if (['ArrowRight', 'PageDown', ' '].includes(event.key)) {
    event.preventDefault();
    navigate(movePosition(position, 1, items.length));
  } else if (['ArrowLeft', 'PageUp'].includes(event.key)) {
    event.preventDefault();
    navigate(movePosition(position, -1, items.length));
  } else if (event.key === 'Home') {
    event.preventDefault();
    navigate(0);
  } else if (event.key === 'End') {
    event.preventDefault();
    navigate(items.length - 1);
  } else if (event.key.toLowerCase() === 'f') {
    event.preventDefault();
    fullscreen();
  }
});
window.addEventListener('hashchange', () => {
  position = resolvePosition(items, location.hash);
  if (location.hash !== items[position].hash) history.replaceState(null, '', items[position].hash);
  render();
});
window.addEventListener('popstate', () => {
  position = resolvePosition(items, location.hash);
  render();
});
window.addEventListener('beforeprint', () => {
  $('print-view').innerHTML = `<h1>SQL &amp; CBC</h1><p>Context before conclusions. Guidance checked ${reviewed}.</p>${guideMarkup()}`;
});
window.addEventListener('afterprint', () => $('print-view').replaceChildren());

syncTheme(themeQuery || preferences.get('sql-cbc-theme') || (colorPreference.matches ? 'dark' : 'light'));
syncMotion();
navigate(position, { replace: true });
