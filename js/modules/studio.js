import { SELECTORS } from '../config/constants.js';

export function initStudio() {
  const viewport = document.querySelector('.studio__viewport');
  const track = document.querySelector(SELECTORS.studioTrack);
  const progress = document.querySelector(SELECTORS.studioProgress);
  const info = document.querySelector(SELECTORS.studioInfo);
  const hotspots = document.querySelectorAll('.studio__hotspot');

  if (!viewport || !track) return;

  let position = 0;
  let targetPosition = 0;
  let isDragging = false;
  let startX = 0;
  let startPos = 0;
  let velocity = 0;
  let lastX = 0;
  let lastTime = 0;

  const trackWidth = () => track.offsetWidth - viewport.offsetWidth;

  function clampPosition() {
    const max = trackWidth();
    targetPosition = Math.max(0, Math.min(max, targetPosition));
  }

  function applyParallaxLayers() {
    const max = trackWidth();
    const ratio = max > 0 ? targetPosition / max : 0;

    track.querySelectorAll('.studio__layer').forEach((layer, i) => {
      layer.style.transform = `translateX(${-ratio * 80 * (i + 1)}px)`;
    });

    const bg = track.querySelector('.studio__panorama-bg img');
    if (bg) bg.style.transform = `translateX(${-ratio * 40}px) scale(1.05)`;
  }

  function render() {
    if (!isDragging) {
      targetPosition += velocity;
      velocity *= 0.92;
      if (Math.abs(velocity) < 0.5) velocity = 0;
    }

    clampPosition();
    position += (targetPosition - position) * 0.12;
    track.style.transform = `translateX(${-position}px)`;
    applyParallaxLayers();

    if (progress) {
      const max = trackWidth();
      progress.style.width = max > 0 ? `${(position / max) * 100}%` : '0%';
    }

    requestAnimationFrame(render);
  }
  render();

  function onDragStart(clientX) {
    isDragging = true;
    startX = clientX;
    startPos = targetPosition;
    lastX = clientX;
    lastTime = Date.now();
    velocity = 0;
    viewport.classList.add('dragging', 'explored');
  }

  function onDragMove(clientX) {
    if (!isDragging) return;
    const dx = startX - clientX;
    const now = Date.now();
    const dt = now - lastTime;
    if (dt > 0) velocity = -(clientX - lastX) / dt * 16;
    lastX = clientX;
    lastTime = now;
    targetPosition = startPos + dx;
    clampPosition();
  }

  function onDragEnd() {
    isDragging = false;
    viewport.classList.remove('dragging');
  }

  viewport.addEventListener('mousedown', (e) => onDragStart(e.clientX));
  window.addEventListener('mousemove', (e) => onDragMove(e.clientX));
  window.addEventListener('mouseup', onDragEnd);

  viewport.addEventListener('touchstart', (e) => onDragStart(e.touches[0].clientX), { passive: true });
  viewport.addEventListener('touchmove', (e) => onDragMove(e.touches[0].clientX), { passive: true });
  viewport.addEventListener('touchend', onDragEnd);

  hotspots.forEach((spot) => {
    spot.addEventListener('mouseenter', () => {
      if (!info) return;
      info.textContent = spot.dataset.info;
      info.classList.add('active');
    });
    spot.addEventListener('mouseleave', () => {
      if (!info) return;
      info.textContent = 'Hover hotspots to discover studio features';
      info.classList.remove('active');
    });
  });

  window.addEventListener('resize', () => {
    targetPosition = Math.min(targetPosition, trackWidth());
    clampPosition();
  });
}
