(() => {
  'use strict';
  const shots = [
    { src: 'assets/images/oak-full.webp', title: 'The complete tree', caption: 'LOD0 · rendered in Unity URP', alt: 'Full Summer Oak Tree in neutral presentation lighting in Unity URP' },
    { src: 'assets/images/oak-bark.webp', title: 'Photographic bark', caption: 'Surface detail · triplanar PBR material', alt: 'Close view of the oak trunk showing bark colour, roughness and normal detail' },
    { src: 'assets/images/oak-foliage.webp', title: 'Foliage & branch detail', caption: 'Photographic atlas · cutout foliage', alt: 'Close view of photographed oak foliage cards and supporting branches' },
    { src: 'assets/images/oak-lods.webp', title: 'Five levels of detail', caption: 'Four mesh LODs · one distant impostor', alt: 'Unity comparison scene displaying LOD0 through LOD4 with their triangle counts' }
  ];
  const nav = document.getElementById('main-nav');
  const toggle = document.querySelector('.menu-toggle');
  const closeMenu = () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); };
  toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') !== 'true'; toggle.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open); });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('click', event => { if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  const galleryImage = document.getElementById('gallery-image');
  const galleryOpen = document.getElementById('gallery-open');
  const dialog = document.getElementById('image-dialog');
  const dialogImage = document.getElementById('dialog-image');
  const thumbnails = [...document.querySelectorAll('[data-shot]')];
  let selected = 0;
  function selectShot(index) {
    selected = (index + shots.length) % shots.length;
    const shot = shots[selected];
    galleryImage.src = shot.src; galleryImage.alt = shot.alt;
    galleryOpen.href = shot.src; galleryOpen.setAttribute('aria-label', `Enlarge: ${shot.title}`);
    document.getElementById('gallery-title').textContent = shot.title;
    document.getElementById('gallery-caption').textContent = shot.caption;
    thumbnails.forEach((button, i) => { button.classList.toggle('is-selected', i === selected); button.setAttribute('aria-pressed', String(i === selected)); });
    dialogImage.src = shot.src; dialogImage.alt = shot.alt;
    document.getElementById('dialog-title').textContent = shot.title;
    document.getElementById('dialog-counter').textContent = `${selected + 1} / ${shots.length}`;
  }
  thumbnails.forEach(button => button.addEventListener('click', () => selectShot(Number(button.dataset.shot))));
  galleryOpen.addEventListener('click', event => { if (typeof dialog.showModal !== 'function') return; event.preventDefault(); selectShot(selected); dialog.showModal(); document.body.classList.add('no-scroll'); });
  const closeDialog = () => dialog.close();
  document.getElementById('close-dialog').addEventListener('click', closeDialog);
  document.getElementById('previous-image').addEventListener('click', () => selectShot(selected - 1));
  document.getElementById('next-image').addEventListener('click', () => selectShot(selected + 1));
  dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDialog(); } });
  dialog.addEventListener('keydown', event => { if (event.key === 'ArrowRight') { event.preventDefault(); selectShot(selected + 1); } if (event.key === 'ArrowLeft') { event.preventDefault(); selectShot(selected - 1); } });
  dialog.addEventListener('close', () => document.body.classList.remove('no-scroll'));
  const email = 'dmutidze1@gmail.com';
  document.getElementById('copy-email').addEventListener('click', async () => {
    const status = document.getElementById('copy-status');
    try { await navigator.clipboard.writeText(email); status.textContent = 'Email address copied.'; }
    catch { const range = document.createRange(); range.selectNodeContents(document.getElementById('contact-email')); const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range); status.textContent = 'Email selected. Use your device’s Copy command.'; }
  });
  document.getElementById('year').textContent = new Date().getFullYear();
})();
