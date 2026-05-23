import { BREAKPOINTS } from '../config/constants.js';

export function initEffects() {
  initFloatingOrbs();
}

export function initMagnetic() {
  if (window.matchMedia(`(max-width: ${BREAKPOINTS.mobile}px)`).matches) return;

  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    if (el.dataset.magneticBound) return;
    el.dataset.magneticBound = 'true';

    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
      el.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      setTimeout(() => { el.style.transition = ''; }, 500);
    });
  });
}

function initFloatingOrbs() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  for (let i = 0; i < 5; i++) {
    const orb = document.createElement('div');
    const size = 2 + Math.random() * 4;
    orb.style.cssText = `
      position:absolute;width:${size}px;height:${size}px;
      background:rgba(232,93,44,0.4);border-radius:50%;
      left:${10 + Math.random() * 80}%;top:${10 + Math.random() * 80}%;
      pointer-events:none;z-index:1;filter:blur(1px);
    `;
    hero.appendChild(orb);

    orb.animate(
      [
        { transform: 'translate(0,0)', opacity: 0.3 },
        {
          transform: `translate(${(Math.random() - 0.5) * 60}px, ${(Math.random() - 0.5) * 80}px)`,
          opacity: 0.7,
        },
        { transform: 'translate(0,0)', opacity: 0.3 },
      ],
      { duration: 8000 + Math.random() * 8000, iterations: Infinity, easing: 'ease-in-out' }
    );
  }
}
