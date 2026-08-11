// ============================================================
// EAEA Website — Main Entry Point
// ============================================================
import './style.css';
import { initI18n } from './i18n.js';
import { initNav, initFooter, initScrollAnimations, initSkipLink } from './components.js';

// Determine active page from URL
function getActivePage() {
  const path = window.location.pathname;
  if (path.includes('about')) return 'about';
  if (path.includes('centers')) return 'centers';
  if (path.includes('services')) return 'services';
  if (path.includes('research')) return 'research';
  if (path.includes('training')) return 'training';
  if (path.includes('contact')) return 'contact';
  return 'home';
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initSkipLink();
  initNav(getActivePage());
  initFooter();
  initScrollAnimations();
});
