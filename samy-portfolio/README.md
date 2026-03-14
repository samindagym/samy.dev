# Samy's Premium Web Agency

A high-performance, conversion-focused digital portfolio and strategy booking engine engineered for maximum brand authority. This project represents a $100K agency standard, combining minimalist aesthetics with zero-latency technical architecture.

## 🚀 Tech Stack

- **Core**: HTML5 (Semantic Structure)
- **Styling**: Vanilla Fluid CSS using `clamp()` for truly responsive typography and spacing.
- **Interactivity**: Vanilla JavaScript (ES6+).
- **Icons**: [Lucide Icons](https://lucide.dev/) for clean, vector-based visual markers.
- **Animations**: CSS-only infinite tickers and IntersectionObserver-powered reveals.
- **Backend**: [Formspree](https://formspree.io/) for serverless form handling.

## 🏛️ Architecture Notes

### Ghost Cursor Hardening
To ensure a flawless experience across all devices, the custom "Magnetic Cursor" utilizes a dual-layer guarding system:
- **CSS Guarding**: All cursor styles are wrapped in `@media (pointer: fine)` to prevent "ghost" elements on touch devices.
- **JS Dynamic Initialization**: The script uses `window.matchMedia('(pointer: fine)')` to initialize the cursor engine. It includes a `cleanupCursor` function that detaches listeners and stops the `requestAnimationFrame` loop instantly if the environment switches to a non-fine pointer (e.g., toggling DevTools).

### Infinite Tech Ticker
Implemented using pure CSS animations for zero main-thread impact. The ticker uses a duplicate-content strategy and a `linear` keyframe translation. A linear-gradient mask is applied to the container's `mask-image` property to create a premium "fade in/out" effect at the screen edges.

### Discovery Session Booking Engine
Replaced standard contact forms with a "Digital Strategy Session" intake. 
- **Selection Architecture**: Uses premium radio-tile groups for project categorization (UI/UX, E-commerce, Performance).
- **Audit-Ready**: Includes a Company Website URL field to streamline the pre-consultation audit process.
- **Formspree Integration**: Wired to handle complex fields including radio selections and URL inputs without a custom backend.

## ⚡ Performance Goals

- **Lighthouse 100/100**: Engineered for a perfect score across Performance, Accessibility, and SEO.
- **Critical Path Optimization**: Uses `<link rel="preload">` for the 'Outfit' primary font and main stylesheets to eliminate FOUT (Flash of Unstyled Text).
- **Non-Blocking Assets**: All scripts use the `defer` attribute to ensure the DOM is ready before execution without blocking the initial render.
- **Zero Latency**: Heavy rely on CSS-only solutions for layout transitions and scrolling effects to minimize JavaScript execution time.

---
*Engineered by Samy. Merging Logic with Aesthetic.*
