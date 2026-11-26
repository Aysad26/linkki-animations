import {mountHeroParcel} from './hero-parcel.js';

const hero = document.querySelector('.hero');
const art = hero.querySelector('.hero-options-art');
const globe = hero.querySelector('.home-globe');
const choices = [...document.querySelectorAll('[data-hero-choice]')];
const label = document.querySelector('.option-name');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let generation = 0;
let stopParcel;
new ResizeObserver(([entry]) => {
  hero.style.setProperty('--tracking-height', entry.target.offsetHeight + 'px');
}).observe(hero.querySelector('.tracking-panel'));

async function showArtwork(key, title) {
  const current = ++generation;
  stopParcel?.();
  stopParcel = undefined;
  art.classList.remove('is-ready');
  art.replaceChildren();
  if (key === 'original') return;
  const scene = document.getElementById('hero-art-' + key).content.cloneNode(true);
  art.setAttribute('aria-label', scene.querySelector('svg > title')?.textContent || title);
  // Start the sequence together even when the first visit uses a cold image cache.
  await Promise.all([...scene.querySelectorAll('image')].map(node => {
    const photo = new Image();
    photo.src = node.getAttribute('href');
    return photo.decode().catch(() => {});
  }));
  if (current !== generation) return;
  art.replaceChildren(scene);
  if (key === '05' && !reducedMotion.matches) {
    for (const panel of art.querySelectorAll('[data-loop-src]')) {
      const bounds = panel.querySelector('clipPath rect');
      const loop = document.createElementNS('http://www.w3.org/2000/svg', 'image');
      for (const attr of ['x', 'y', 'width', 'height']) {
        loop.setAttribute(attr, bounds.getAttribute(attr));
      }
      loop.setAttribute('preserveAspectRatio', 'none');
      loop.setAttribute('href', panel.dataset.loopSrc);
      panel.append(loop);
    }
  }
  if (key === '07') stopParcel = mountHeroParcel(art.querySelector('[data-hero-parcel]'));
  art.classList.add('is-ready');
}

function choose(id, updateUrl = true) {
  const current = choices.find(button => button.dataset.heroChoice === id) || choices[0];
  const key = current.dataset.heroChoice;
  if (hero.dataset.heroVariant !== key) {
    hero.dataset.heroVariant = key;
    art.hidden = key === 'original';
    globe.hidden = !art.hidden;
    showArtwork(key, current.title);
  }
  choices.forEach(button => button.setAttribute('aria-pressed', String(button === current)));
  label.textContent = key === 'original' ? '' : current.title;
  if (updateUrl && /^https?:$/.test(location.protocol)) {
    const url = new URL(location.href);
    url.searchParams.set('hero', key);
    try { history.replaceState(null, '', url); } catch { /* Embedded previews may disable history. */ }
  }
}
choices.forEach((button, index) => {
  button.addEventListener('click', () => choose(button.dataset.heroChoice));
  button.addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const next = choices[(index + choices.length + (e.key === 'ArrowLeft' ? -1 : 1)) % choices.length];
    next.focus(); choose(next.dataset.heroChoice);
  });
});
const readLocation = () => choose(new URL(location.href).searchParams.get('hero') || 'original', false);
reducedMotion.addEventListener('change', () => {
  if (hero.dataset.heroVariant === '05') showArtwork('05', label.textContent);
});
window.addEventListener('popstate', readLocation);
readLocation();
