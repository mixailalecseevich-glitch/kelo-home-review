document.addEventListener('DOMContentLoaded', () => {
  const cards = [...document.querySelectorAll('.catalog-project[data-kind]')];
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const area = document.querySelector('[data-area-filter]');
  const status = document.getElementById('catalog-filter-result');
  if (!cards.length || !buttons.length || !area) return;
  let category = 'all';
  function update() {
    const [low, high] = area.value === 'all' ? [0, Infinity] : area.value.split('-').map(Number);
    let count = 0;
    for (const card of cards) {
      const matches = (category === 'all' || card.dataset.kind === category) && Number(card.dataset.area) >= low && Number(card.dataset.area) <= high;
      card.hidden = !matches;
      if (matches) count++;
    }
    for (const button of buttons) {
      const active = button.dataset.filter === category;
      button.className = active ? 'gold' : 'outline';
      button.setAttribute('aria-pressed', String(active));
    }
    status.textContent = count ? `Показано проектов: ${count}` : 'По выбранным условиям проектов нет. Измените фильтр.';
  }
  for (const button of buttons) button.addEventListener('click', () => { category = button.dataset.filter; update(); });
  area.addEventListener('change', update);
  update();
});
