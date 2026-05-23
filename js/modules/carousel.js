import { CAROUSEL, SELECTORS } from '../config/constants.js';

let angle = 0;
let paused = false;

export function initCarousel() {
  buildRing();
  startAnimation();
  initTilt();
}

function buildRing() {
  const ring = document.querySelector(SELECTORS.carouselRing);
  if (!ring) return;

  const count = CAROUSEL.images.length;

  CAROUSEL.images.forEach((src, i) => {
    const item = document.createElement('div');
    item.className = 'carousel__item';
    const rotation = (360 / count) * i;
    item.innerHTML = `<img src="${src}" alt="Portfolio preview ${i + 1}" loading="lazy" />`;
    item.style.transform = `rotateY(${rotation}deg) translateZ(${CAROUSEL.radius}px)`;
    item.addEventListener('mouseenter', () => { paused = true; });
    item.addEventListener('mouseleave', () => { paused = false; });
    ring.appendChild(item);
  });
}

function startAnimation() {
  const ring = document.querySelector(SELECTORS.carouselRing);

  function tick() {
    if (!paused) angle += CAROUSEL.speed;
    if (ring) ring.style.transform = `rotateY(${angle}deg)`;
    requestAnimationFrame(tick);
  }
  tick();
}

function initTilt() {
  const scene = document.querySelector(SELECTORS.carouselScene);
  if (!scene) return;

  scene.addEventListener('mousemove', (e) => {
    const rect = scene.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    scene.style.transform = `rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
  });

  scene.addEventListener('mouseleave', () => {
    scene.style.transform = 'rotateX(0) rotateY(0)';
    scene.style.transition = 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    setTimeout(() => { scene.style.transition = ''; }, 800);
  });
}
