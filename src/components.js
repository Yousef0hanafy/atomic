// ============================================================
// EAEA Website — Shared Navigation & UI Components
// ============================================================
import { t, getCurrentLang, setLang, applyTranslations } from './i18n.js';

// ────────────────────────────────────────────────────────────
// NAVIGATION
// ────────────────────────────────────────────────────────────
export function buildNav(activePage = 'home') {
  const nav = document.createElement('nav');
  nav.className = 'nav';
  nav.setAttribute('role', 'navigation');
  nav.setAttribute('aria-label', 'Main navigation');

  const pages = [
    { key: 'home',     href: '/index.html',    i18n: 'nav.home' },
    { key: 'about',    href: '/about.html',    i18n: 'nav.about' },
    { key: 'centers',  href: '/centers.html',  i18n: 'nav.centers' },
    { key: 'services', href: '/services.html', i18n: 'nav.services' },
    { key: 'research', href: '/research.html', i18n: 'nav.research' },
    { key: 'training', href: '/training.html', i18n: 'nav.training' },
    { key: 'contact',  href: '/contact.html',  i18n: 'nav.contact' },
  ];

  nav.innerHTML = `
    <div class="container" style="height: 100%;">
      <div class="nav__inner">
        <a href="/index.html" class="nav__brand" aria-label="EAEA — Egyptian Atomic Energy Authority">
          <img src="/EAEA_Logo.png" alt="EAEA Logo" class="nav__logo" width="44" height="44" />
          <div class="nav__brand-text">
            <span class="nav__brand-ar" data-i18n="hero.eyebrow-short">هيئة الطاقة الذرية</span>
            <span class="nav__brand-en">EAEA</span>
          </div>
        </a>

        <ul class="nav__links" role="list" id="nav-links">
          ${pages.map(p => `
            <li>
              <a href="${p.href}"
                 class="nav__link${p.key === activePage ? ' active' : ''}"
                 data-i18n="${p.i18n}"
                 ${p.key === activePage ? 'aria-current="page"' : ''}>
                ${t(p.i18n)}
              </a>
            </li>
          `).join('')}
        </ul>

        <div class="nav__actions">
          <button
            class="nav__lang-toggle"
            id="lang-toggle"
            aria-label="Switch language">
            ${getCurrentLang() === 'ar' ? 'EN' : 'AR'}
          </button>

          <button
            class="nav__menu-toggle"
            id="menu-toggle"
            aria-label="Toggle menu"
            aria-expanded="false"
            aria-controls="nav-links">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </div>
  `;

  return nav;
}

export function initNav(activePage = 'home') {
  const navEl = buildNav(activePage);
  document.body.prepend(navEl);

  // Scroll behavior
  window.addEventListener('scroll', () => {
    navEl.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Mobile menu toggle
  const menuBtn = navEl.querySelector('#menu-toggle');
  const navLinks = navEl.querySelector('#nav-links');

  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuBtn.classList.toggle('open', isOpen);
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu on link click
  navLinks.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuBtn.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Language toggle
  const langBtn = navEl.querySelector('#lang-toggle');
  langBtn.addEventListener('click', () => {
    const newLang = getCurrentLang() === 'ar' ? 'en' : 'ar';
    setLang(newLang);
    langBtn.textContent = newLang === 'ar' ? 'EN' : 'AR';
  });

  // Close mobile menu on outside click
  document.addEventListener('click', (e) => {
    if (!navEl.contains(e.target) && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      menuBtn.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

// ────────────────────────────────────────────────────────────
// FOOTER
// ────────────────────────────────────────────────────────────
export function buildFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer__grid">
          <div class="footer__brand">
            <img src="/EAEA_Logo.png" alt="EAEA Logo" class="footer__logo" width="64" height="64" style="margin-bottom: var(--space-3);" />
            <div>
              <div class="footer__brand-name" data-i18n="hero.eyebrow-short">هيئة الطاقة الذرية</div>
              <div class="footer__brand-name-en">Egyptian Atomic Energy Authority</div>
            </div>
            <p class="footer__tagline" data-i18n="footer.mandate">
              ${t('footer.mandate')}
            </p>
            <p style="font-size: var(--text-xs); color: rgba(255,255,255,0.35);" data-i18n="footer.ministry">
              ${t('footer.ministry')}
            </p>
          </div>

          <div>
            <h3 class="footer__col-title" data-i18n="footer.links.title">${t('footer.links.title')}</h3>
            <ul class="footer__links">
              <li><a href="/index.html" class="footer__link" data-i18n="nav.home">${t('nav.home')}</a></li>
              <li><a href="/about.html" class="footer__link" data-i18n="nav.about">${t('nav.about')}</a></li>
              <li><a href="/centers.html" class="footer__link" data-i18n="nav.centers">${t('nav.centers')}</a></li>
              <li><a href="/research.html" class="footer__link" data-i18n="nav.research">${t('nav.research')}</a></li>
              <li><a href="/training.html" class="footer__link" data-i18n="nav.training">${t('nav.training')}</a></li>
            </ul>
          </div>

          <div>
            <h3 class="footer__col-title" data-i18n="footer.services.title">${t('footer.services.title')}</h3>
            <ul class="footer__links">
              <li><a href="/services.html#isotopes" class="footer__link" data-i18n="service.a.title">${t('service.a.title')}</a></li>
              <li><a href="/services.html#customs" class="footer__link" data-i18n="service.b.title">${t('service.b.title')}</a></li>
              <li><a href="/services.html#irradiation" class="footer__link" data-i18n="service.c.title">${t('service.c.title')}</a></li>
              <li><a href="/services.html#waste" class="footer__link" data-i18n="service.d.title">${t('service.d.title')}</a></li>
              <li><a href="/services.html" class="footer__link" data-i18n="services.all">${t('services.all')}</a></li>
            </ul>
          </div>

          <div>
            <h3 class="footer__col-title" data-i18n="footer.contact.title">${t('footer.contact.title')}</h3>
            <div class="footer__links" style="gap: var(--space-4);">
              <p class="footer__link" style="line-height: 1.6;" data-i18n="footer.address">${t('footer.address')}</p>
              <a href="mailto:info@eaea.org.eg" class="footer__link" data-i18n="footer.email.general">${t('footer.email.general')}</a>
              <a href="mailto:info@eaea.sci.eg" class="footer__link" data-i18n="footer.email.science">${t('footer.email.science')}</a>
              <a href="https://ajnsa.journals.ekb.eg" class="footer__link" target="_blank" rel="noopener">AJNSA Journal ↗</a>
            </div>
          </div>
        </div>

        <div class="footer__bottom">
          <p class="footer__copyright" data-i18n="footer.copyright">${t('footer.copyright')}</p>
          <p class="footer__ministry" data-i18n="footer.ministry">${t('footer.ministry')}</p>
        </div>
      </div>
    </footer>
  `;
}

export function initFooter() {
  const footerContainer = document.createElement('div');
  footerContainer.innerHTML = buildFooter();
  document.body.appendChild(footerContainer.firstElementChild);
}

// ────────────────────────────────────────────────────────────
// SCROLL ANIMATIONS
// ────────────────────────────────────────────────────────────
export function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });
}

// ────────────────────────────────────────────────────────────
// SKIP LINK (Accessibility)
// ────────────────────────────────────────────────────────────
export function initSkipLink() {
  const skip = document.createElement('a');
  skip.href = '#main-content';
  skip.className = 'skip-link';
  skip.textContent = getCurrentLang() === 'ar' ? 'تخطى إلى المحتوى الرئيسي' : 'Skip to main content';
  document.body.prepend(skip);
}
