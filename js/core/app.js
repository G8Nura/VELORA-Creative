/**
 * Application orchestrator — wires modules after DOM is ready
 */

import { loadLayout } from './loader.js';
import { initCarousel } from '../modules/carousel.js';
import { initCursor } from '../modules/cursor.js';
import { initNavigation } from '../modules/navigation.js';
import { initReveal } from '../modules/reveal.js';
import { initPortfolio } from '../modules/portfolio.js';
import { initStudio } from '../modules/studio.js';
import { initParallax } from '../modules/parallax.js';
import { initCounters } from '../modules/counters.js';
import { initBooking } from '../modules/booking.js';
import { initTestimonials } from '../modules/testimonials.js';
import { initEffects } from '../modules/effects.js';

export const App = {
  async bootstrap() {
    await loadLayout();
    this.initModules();
  },

  initModules() {
    initCarousel();
    initCursor();
    initNavigation();
    initReveal();
    initPortfolio();
    initStudio();
    initParallax();
    initCounters();
    initBooking();
    initTestimonials();
    initEffects();
  },
};
