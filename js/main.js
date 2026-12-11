(() => {
  const toggle = document.getElementById('menuToggle');
  const close = document.getElementById('menuClose');
  const menu = document.getElementById('siteMenu');
  const setMenu = (open) => {
    if (!menu || !toggle) return;
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  };
  toggle?.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  close?.addEventListener('click', () => setMenu(false));
  menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  const grid = document.getElementById('projectGrid');
  if (grid && window.MV_PROJECTS) {
    const render = (filter = 'all') => {
      const items = window.MV_PROJECTS.filter(p => filter === 'all' || p.category === filter);
      const count = document.getElementById('allProjectCount');
      if (count) count.textContent = window.MV_PROJECTS.length;
      const footerCount = document.querySelector('.work-footer span:last-child');
      if (footerCount) footerCount.textContent = `${window.MV_PROJECTS.length} PROJECTS`;
      grid.innerHTML = items.length ? items.map((p, i) => `
        <a class="project-card ${p.size || ''} ${p.media?.some(m => m.type === 'video') ? 'has-video' : ''}" href="project.html?id=${encodeURIComponent(p.id)}" style="--card-order:${i}">
          <div class="project-image"><img src="${p.cover}" alt="${p.title}" loading="lazy"><span class="project-open">VIEW PROJECT ↗</span>${p.media?.some(m => m.type === 'video') ? '<span class="project-play" aria-hidden="true">▶ FILM</span>' : ''}</div>
          <div class="project-meta"><div><span>${p.categoryLabel}</span><h3>${p.title}</h3></div><span class="project-year">${p.year}</span></div>
        </a>`).join('') : '<p class="empty-category">More work in this category is being added. Check back soon.</p>';
    };
    render();
    document.getElementById('filters')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b === btn));
      render(btn.dataset.filter);
    });
  }

  const revealTargets = document.querySelectorAll('.section-pad, .section-heading, .service-row, .hero-content');
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); reveal.unobserve(entry.target); }
      });
    }, {threshold: 0.12});
    revealTargets.forEach(el => reveal.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('in-view'));
  }

  const heroVideo = document.querySelector('.hero-video');
  heroVideo?.addEventListener('error', () => heroVideo.classList.add('video-unavailable'));
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();