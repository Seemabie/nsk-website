/* ============================================================
   NSK PETROLEUM — INVESTOR-GRADE INTERACTIONS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initNavigation();
  initRevealAnimations();
  initCounters();
  initCoverageBars();
  initHeroBackgrounds();
  initMobileNav();
});

/* ----------------------------------------
   Scroll progress bar at top of viewport
---------------------------------------- */
function initScrollProgress() {
  const bar = document.querySelector('.scroll-progress');
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = pct + '%';
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ----------------------------------------
   Sticky nav state on scroll
---------------------------------------- */
function initNavigation() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const update = () => {
    if (window.scrollY > 24) {
      nav.classList.add('is-scrolled');
    } else {
      nav.classList.remove('is-scrolled');
    }
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ----------------------------------------
   Mobile navigation toggle
---------------------------------------- */
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('is-open');
    const isOpen = menu.classList.contains('is-open');
    toggle.setAttribute('aria-expanded', isOpen);
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => menu.classList.remove('is-open'));
  });
}

/* ----------------------------------------
   IntersectionObserver-based reveal animations
---------------------------------------- */
function initRevealAnimations() {
  const targets = document.querySelectorAll('.reveal, .reveal-stagger, .reveal-mask');
  if (!targets.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  targets.forEach((el) => io.observe(el));
}

/* ----------------------------------------
   Count-up animation for [data-count]
---------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseFloat(el.dataset.count);
    const duration = parseInt(el.dataset.duration || '1800', 10);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = current.toFixed(decimals);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target.toFixed(decimals);
    };

    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animate(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((el) => io.observe(el));
}

/* ----------------------------------------
   Coverage bar fill animation
---------------------------------------- */
function initCoverageBars() {
  const bars = document.querySelectorAll('.coverage-bar-fill');
  if (!bars.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const fill = entry.target.dataset.fill || '0';
        entry.target.style.width = fill + '%';
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach((el) => io.observe(el));
}

/* ----------------------------------------
   Hero background image rotation
---------------------------------------- */
function initHeroBackgrounds() {
  const images = document.querySelectorAll('.hero-bg-img');
  if (images.length < 2) {
    if (images[0]) images[0].classList.add('is-active');
    return;
  }

  let index = 0;
  images[index].classList.add('is-active');

  setInterval(() => {
    images[index].classList.remove('is-active');
    index = (index + 1) % images.length;
    images[index].classList.add('is-active');
  }, 6500);
}
