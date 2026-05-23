/**
 * Global configuration & shared constants
 */

export const CAROUSEL = {
  images: [
    'https://images.unsplash.com/photo-1524502397800-2eeaad7d3c85?w=400&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80',
    'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&q=80',
    'https://images.unsplash.com/photo-1539571696357-5a49c00f503d?w=400&q=80',
    'https://images.unsplash.com/photo-1502823403499-6ccfcf43fb53?w=400&q=80',
    'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&q=80',
  ],
  radius: 280,
  speed: 0.15,
};

export const SELECTORS = {
  cursor: '#cursor',
  cursorRing: '#cursorRing',
  header: '#header',
  nav: '#nav',
  menuToggle: '#menuToggle',
  carouselRing: '#carouselRing',
  carouselScene: '#carouselScene',
  studioTrack: '#studioTrack',
  studioProgress: '#studioProgress',
  studioInfo: '#studioInfo',
  bookingForm: '#bookingForm',
  bookingConfirmation: '#bookingConfirmation',
  testimonialsTrack: '#testimonialsTrack',
};

export const BREAKPOINTS = {
  mobile: 768,
  tablet: 900,
};

export const PARTIALS = {
  header: 'html/partials/header.html',
  sections: [
    'html/sections/hero.html',
    'html/sections/portfolio.html',
    'html/sections/about.html',
    'html/sections/studio.html',
    'html/sections/services.html',
    'html/sections/testimonials.html',
    'html/sections/booking.html',
  ],
  footer: 'html/partials/footer.html',
};
