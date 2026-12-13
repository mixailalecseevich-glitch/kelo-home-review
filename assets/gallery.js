document.addEventListener('DOMContentLoaded', () => {
  const links = [...document.querySelectorAll('.concept-gallery .concept-grid a[href], [data-plan-zoom]')];
  if (!links.length || !('showModal' in HTMLDialogElement.prototype)) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'project-lightbox';
  dialog.setAttribute('aria-label', 'Просмотр изображений проекта');
  dialog.innerHTML = `<div class="project-lightbox-inner"><button type="button" class="project-lightbox-close" aria-label="Закрыть просмотр">×</button><button type="button" class="project-lightbox-prev" aria-label="Предыдущее изображение">‹</button><figure><img alt="" hidden><figcaption></figcaption></figure><button type="button" class="project-lightbox-next" aria-label="Следующее изображение">›</button><span class="project-lightbox-count"></span></div>`;
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  const count = dialog.querySelector('.project-lightbox-count');
  let current = 0;
  let returnFocus = null;
  function show(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    image.src = link.href;
    image.hidden = false;
    image.alt = link.querySelector('img')?.alt || 'Архитектурная визуализация';
    caption.textContent = link.closest('figure')?.querySelector('figcaption')?.textContent || link.getAttribute('aria-label') || '';
    count.textContent = `${current + 1} / ${links.length}`;
  }
  links.forEach((link, index) => link.addEventListener('click', event => {
    event.preventDefault();
    returnFocus = link;
    show(index);
    dialog.showModal();
    dialog.querySelector('.project-lightbox-close').focus();
  }));
  dialog.querySelector('.project-lightbox-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.project-lightbox-prev').addEventListener('click', () => show(current - 1));
  dialog.querySelector('.project-lightbox-next').addEventListener('click', () => show(current + 1));
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { image.removeAttribute('src'); image.hidden = true; returnFocus?.focus(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
  });
  let startX = null;
  dialog.addEventListener('touchstart', event => { startX = event.changedTouches[0]?.clientX ?? null; }, {passive: true});
  dialog.addEventListener('touchend', event => {
    if (startX === null) return;
    const delta = (event.changedTouches[0]?.clientX ?? startX) - startX;
    if (Math.abs(delta) > 50) show(current + (delta < 0 ? 1 : -1));
    startX = null;
  }, {passive: true});
});
