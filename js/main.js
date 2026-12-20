/* MAD VISUALS — shared behaviour: navigation, header, scroll reveals */
(() => {
  const MV = (window.MV = window.MV || {});
  const doc = document.documentElement;
  const body = document.body;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 900px)');

  /* ---- Mobile navigation ---- */
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');
  const label = toggle && toggle.querySelector('.menu-label');
  let lastFocus = null;

  const syncInert = () => {
    if (!nav) return;
    const closed = mobile.matches && !body.classList.contains('nav-open');
    nav.inert = closed;
    if (closed) nav.setAttribute('aria-hidden', 'true'); else nav.removeAttribute('aria-hidden');
  };
  const setNav = open => {
    if (!toggle || !nav) return;
    body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = open ? 'Close' : 'Menu';
    syncInert();
    if (open) { lastFocus = document.activeElement; const first = nav.querySelector('a'); first && first.focus({ preventScroll: true }); }
    else if (lastFocus) { toggle.focus({ preventScroll: true }); lastFocus = null; }
  };
  if (toggle && nav) {
    toggle.addEventListener('click', () => setNav(!body.classList.contains('nav-open')));
    nav.addEventListener('click', e => { if (e.target.closest('a')) setNav(false); });
    document.addEventListener('keydown', e => {
      if (!body.classList.contains('nav-open')) return;
      if (e.key === 'Escape') setNav(false);
      if (e.key === 'Tab') { // keep focus inside the open overlay
        const f = [toggle, ...nav.querySelectorAll('a[href]')];
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    const onBp = () => { if (!mobile.matches) body.classList.remove('nav-open'), toggle.setAttribute('aria-expanded', 'false'); syncInert(); };
    mobile.addEventListener ? mobile.addEventListener('change', onBp) : mobile.addListener(onBp);
    syncInert();
  }

  /* ---- Header: solid after scroll, hides on scroll-down, returns on scroll-up ---- */
  const header = document.querySelector('.site-header');
  if (header) {
    let lastY = window.scrollY, ticking = false;
    const update = () => {
      const y = window.scrollY;
      header.classList.toggle('is-solid', y > 24);
      if (!body.classList.contains('nav-open')) {
        const goingDown = y > lastY + 6, goingUp = y < lastY - 6;
        if (goingDown && y > 360) header.classList.add('is-hidden');
        else if (goingUp || y < 120) header.classList.remove('is-hidden');
      }
      lastY = y; ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
    update();
  }

  /* ---- Scroll reveals ---- */
  const SEL = '.rv, .rv-img, .rv-lines';
  let io = null;
  if ('IntersectionObserver' in window && !reduce.matches) {
    io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
  }
  MV.observe = (root = document) => {
    const els = root.querySelectorAll(SEL);
    els.forEach(el => { if (io) io.observe(el); else el.classList.add('in'); });
  };
  MV.observe();

  /* ---- Footer year ---- */
  document.querySelectorAll('[data-year]').forEach(el => (el.textContent = new Date().getFullYear()));
})();
