import { SELECTORS } from '../config/constants.js';

export function initTestimonials() {
  const track = document.querySelector(SELECTORS.testimonialsTrack);
  if (!track) return;

  const cards = track.querySelectorAll('.testimonial');

  track.addEventListener(
    'scroll',
    () => {
      const { scrollLeft } = track;
      cards.forEach((card, i) => {
        const offset = (scrollLeft - i * (card.offsetWidth + 32)) * 0.05;
        card.style.transform = `translateY(${Math.sin(offset * 0.02) * 8}px)`;
      });
    },
    { passive: true }
  );
}
