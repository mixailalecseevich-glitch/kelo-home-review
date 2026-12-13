document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('featured-projects');
  if (!list) return;
  const cards = [...list.querySelectorAll('.featured-card')];
  const previous = document.querySelector('[data-featured-prev]');
  const next = document.querySelector('[data-featured-next]');
  const status = document.querySelector('[data-featured-status]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const visibleCount = () => Math.max(1, Math.round(list.clientWidth / (cards[0].getBoundingClientRect().width + 19)));
  const currentIndex = () => {
    const step = cards[0].getBoundingClientRect().width + 19;
    return Math.min(cards.length - visibleCount(), Math.max(0, Math.round(list.scrollLeft / step)));
  };
  function update() {
    const first = currentIndex();
    const last = Math.min(cards.length, first + visibleCount());
    status.textContent = `${first + 1}–${last} из ${cards.length}`;
    previous.disabled = first === 0;
    next.disabled = last === cards.length;
  }
  function move(direction) {
    const first = Math.min(cards.length - visibleCount(), Math.max(0, currentIndex() + direction * visibleCount()));
    list.scrollTo({left: cards[first].offsetLeft - cards[0].offsetLeft, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
    setTimeout(update, reducedMotion.matches ? 0 : 350);
  }
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  list.addEventListener('scroll', update, {passive: true});
  window.addEventListener('resize', update);
  update();
});
