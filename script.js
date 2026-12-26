'use strict';

// Keep the server details in the HTML. The buttons copy exactly what players see.
const statusMessage = document.querySelector('#copy-status');

function selectText(element) {
  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(element);
  selection.removeAllRanges();
  selection.addRange(range);
}

async function copyValue(element) {
  try {
    await navigator.clipboard.writeText(element.textContent.trim());
    return true;
  } catch {
    // Offline files and some in-app browsers don't expose the Clipboard API.
    selectText(element);
    try {
      if (document.execCommand('copy')) {
        window.getSelection().removeAllRanges();
        return true;
      }
    } catch { /* The text stays selected for manual copying. */ }
    return false;
  }
}

for (const button of document.querySelectorAll('[data-copy]')) {
  const value = document.getElementById(button.dataset.copy);
  const label = button.querySelector('span');
  const icon = button.querySelector('use');
  let reset;
  button.hidden = false;

  button.addEventListener('click', async () => {
    const row = button.closest('.connection');
    row.parentElement.querySelector('.manual-copy')?.remove();
    statusMessage.textContent = '';
    clearTimeout(reset);
    const copied = await copyValue(value);
    button.classList.toggle('success', copied);
    label.textContent = copied ? 'Copied!' : 'Copy';
    icon.setAttribute('href', copied ? '#check' : '#copy');

    if (!copied) {
      const hint = document.createElement('p');
      hint.className = 'manual-copy';
      hint.setAttribute('role', 'alert');
      hint.textContent = 'Copy is blocked here. Use your device’s Copy command on the selected text.';
      row.after(hint);
      return;
    }

    statusMessage.textContent = button.dataset.copy === 'address' ? 'Server address copied!' : 'Gamertag copied!';
    reset = setTimeout(() => {
      button.classList.remove('success');
      icon.setAttribute('href', '#copy');
      label.textContent = 'Copy';
    }, 2000);
  });
}

// A pack only becomes a download when its data-file is filled in.
for (const link of document.querySelectorAll('.download')) {
  const file = link.dataset.file.trim();
  if (!file) continue;
  link.href = file;
  link.setAttribute('download', '');
  link.removeAttribute('aria-disabled');
  link.querySelector('span').textContent = 'Download';
  link.setAttribute('aria-label', 'Download ' + link.closest('.pack').querySelector('h3').textContent);
}

const root = document.documentElement;
const theme = document.querySelector('#theme');
const themeColor = document.querySelector('meta[name="theme-color"]');

function showTheme() {
  const light = root.dataset.theme === 'light';
  theme.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
  themeColor.content = light ? '#f7faf4' : '#0d1b18';
}
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  showTheme();
  try { localStorage.setItem('overworld-theme', root.dataset.theme); } catch {}
});
showTheme();

// Small-screen navigation. The links are always visible if JavaScript is off.
const header = document.querySelector('.site-header');
const toggle = document.querySelector('#menu-toggle');
const nav = document.querySelector('#navigation');
const links = Array.from(nav.querySelectorAll('a'));
const sections = links.map(link => document.querySelector(link.hash));

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  toggle.querySelector('use').setAttribute('href', open ? '#close' : '#menu');
}

toggle.addEventListener('click', event => {
  const opening = !nav.classList.contains('is-open');
  setMenu(opening);
  // Keyboard users should land on the first link when the menu opens.
  if (opening && event.detail === 0) links[0].focus();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target) && nav.classList.contains('is-open')) setMenu(false);
});
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
});
header.querySelector('.header-actions').hidden = false;
header.classList.add('menu-ready');

function highlightSection() {
  const marker = header.offsetHeight + window.innerHeight * 0.22;
  const atEnd = window.innerHeight + window.scrollY >= root.scrollHeight - 2;
  let current = 0;
  sections.forEach((section, i) => {
    if (atEnd || section.getBoundingClientRect().top <= marker) current = i;
  });
  if (links[current].hasAttribute('aria-current')) return;
  for (const link of links) link.removeAttribute('aria-current');
  links[current].setAttribute('aria-current', 'location');
}

window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
document.addEventListener('toggle', highlightSection, true);
highlightSection();
