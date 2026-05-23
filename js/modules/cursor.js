import { SELECTORS, BREAKPOINTS } from '../config/constants.js';

const HOVER_TARGETS =
  'a, button, .portfolio__card, .carousel__item, .service-card, .testimonial, .studio__hotspot, input, select, textarea';

export function initCursor() {
  if (window.matchMedia(`(max-width: ${BREAKPOINTS.mobile}px)`).matches) return;

  const cursor = document.querySelector(SELECTORS.cursor);
  const ring = document.querySelector(SELECTORS.cursorRing);
  if (!cursor || !ring) return;

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  bindHoverTargets(ring);
}

function bindHoverTargets(ring) {
  document.querySelectorAll(HOVER_TARGETS).forEach((el) => {
    if (el.dataset.cursorBound) return;
    el.dataset.cursorBound = 'true';
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
}
