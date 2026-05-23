import { SELECTORS } from '../config/constants.js';

export function initBooking() {
  const form = document.querySelector(SELECTORS.bookingForm);
  const sessionOptions = document.querySelectorAll('.session-option');
  const sessionInput = document.getElementById('sessionInput');
  const submitBtn = document.getElementById('submitBtn');
  const confirmation = document.querySelector(SELECTORS.bookingConfirmation);
  const closeBtn = document.getElementById('confirmationClose');
  const dateInput = document.getElementById('bookingDate');

  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.min = tomorrow.toISOString().split('T')[0];
  }

  sessionOptions.forEach((opt) => {
    opt.addEventListener('click', () => {
      sessionOptions.forEach((o) => o.classList.remove('active'));
      opt.classList.add('active');
      if (sessionInput) sessionInput.value = opt.dataset.session;
    });
  });

  if (!form || !submitBtn) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.classList.add('success');

      setTimeout(() => {
        if (!confirmation) return;
        confirmation.classList.add('active');
        confirmation.setAttribute('aria-hidden', 'false');
        spawnParticles(confirmation);
      }, 400);
    }, 1500);
  });

  closeBtn?.addEventListener('click', () => {
    confirmation?.classList.remove('active');
    confirmation?.setAttribute('aria-hidden', 'true');
    submitBtn.classList.remove('success');
    submitBtn.disabled = false;
    form.reset();
    sessionOptions.forEach((o) => o.classList.remove('active'));
    sessionOptions[0]?.classList.add('active');
    if (sessionInput) sessionInput.value = 'portrait';
  });
}

function spawnParticles(container) {
  const content = container.querySelector('.booking-confirmation__content');
  if (!content) return;

  for (let i = 0; i < 24; i++) {
    const p = document.createElement('div');
    const size = 4 + Math.random() * 6;
    p.style.cssText = `
      position:absolute;width:${size}px;height:${size}px;
      background:#e85d2c;border-radius:50%;left:50%;top:50%;
      pointer-events:none;opacity:0.8;
    `;
    content.appendChild(p);

    const angle = (Math.PI * 2 * i) / 24;
    const dist = 80 + Math.random() * 120;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist;

    p.animate(
      [
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 0.9 },
        { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0)`, opacity: 0 },
      ],
      { duration: 1200 + Math.random() * 400, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
    ).onfinish = () => p.remove();
  }
}
