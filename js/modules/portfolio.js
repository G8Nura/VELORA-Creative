export function initPortfolio() {
  const buttons = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.portfolio__item');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      items.forEach((item, i) => {
        const match = filter === 'all' || item.dataset.category === filter;
        setTimeout(() => item.classList.toggle('hidden', !match), i * 50);
      });
    });
  });
}
