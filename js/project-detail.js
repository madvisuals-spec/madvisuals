(() => {
  const params = new URLSearchParams(location.search);
  const project = (window.MV_PROJECTS || []).find(p => p.id === params.get('id'));
  const root = document.getElementById('projectDetail');
  if (!root) return;
  if (!project) {
    root.innerHTML = '<section class="project-not-found"><span class="section-kicker">PROJECT / NOT FOUND</span><h1>THIS FRAME<br>IS MISSING.</h1><a class="text-link" href="index.html#work">← BACK TO WORK</a></section>';
    return;
  }
  const media = (project.media || []).map((m, i) => m.type === 'video'
    ? `<div class="detail-media"><video controls playsinline preload="metadata" poster="${project.cover}"><source src="${m.src}"></video></div>`
    : `<button class="detail-media image-open" data-src="${m.src}" aria-label="Open image ${i+1}"><img src="${m.src}" alt="${m.alt || project.title}" loading="lazy"><span>EXPAND ↗</span></button>`).join('');
  root.innerHTML = `
    <section class="project-hero">
      <div class="project-hero-image"><img src="${project.cover}" alt="${project.title}"></div>
      <div class="project-hero-copy"><span class="section-kicker">${project.categoryLabel} / ${project.year}</span><h1>${project.title}<span class="red-period">.</span></h1><p>${project.description}</p></div>
    </section>
    <section class="project-info section-pad"><div><span class="overline">MY ROLE</span><p>${project.role}</p></div><div><span class="overline">CATEGORY</span><p>${project.categoryLabel}</p></div><div><span class="overline">YEAR</span><p>${project.year}</p></div></section>
    <section class="project-gallery section-pad"><div class="section-kicker">PROJECT GALLERY / SELECTED FRAMES</div>${media}</section>
    <section class="next-project section-pad"><span class="section-kicker">KEEP EXPLORING</span><a href="index.html#work">BACK TO SELECTED WORK <span>↗</span></a></section>
    <div class="lightbox" id="lightbox" aria-hidden="true"><button class="lightbox-close" aria-label="Close image">×</button><img src="" alt=""></div>`;
  const lightbox = document.getElementById('lightbox');
  root.querySelectorAll('.image-open').forEach(btn => btn.addEventListener('click', () => {
    lightbox.querySelector('img').src = btn.dataset.src;
    lightbox.classList.add('active'); lightbox.setAttribute('aria-hidden', 'false');
  }));
  const close = () => { lightbox.classList.remove('active'); lightbox.setAttribute('aria-hidden', 'true'); };
  lightbox.querySelector('.lightbox-close').addEventListener('click', close);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();