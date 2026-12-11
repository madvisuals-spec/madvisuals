(() => {
  const params = new URLSearchParams(location.search);
  const project = (window.MV_PROJECTS || []).find(p => p.id === params.get('id'));
  const root = document.getElementById('projectDetail');
  if (!root) return;

  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[ch]));

  const instagramUrl = value => {
    try {
      const parsed = new URL(value);
      const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
      if (host !== 'instagram.com') return null;
      if (!/^\/(reel|p|tv)\/[A-Za-z0-9_-]+\/?$/.test(parsed.pathname)) return null;
      return 'https://www.instagram.com' + parsed.pathname.replace(/\/$/, '') + '/';
    } catch {
      return null;
    }
  };

  if (!project) {
    root.innerHTML = '<section class="project-not-found"><span class="section-kicker">PROJECT / NOT FOUND</span><h1>THIS FRAME<br>IS MISSING.</h1><a class="text-link" href="index.html#work">← BACK TO WORK</a></section>';
    return;
  }

  const media = (project.media || []).map((m, i) => {
    if (m.type === 'video') {
      const src = escapeHtml(m.src);
      return `<div class="detail-media video-player-shell"><video controls playsinline preload="metadata" poster="${escapeHtml(project.cover)}"><source src="${src}"></video><span class="media-caption">MAD VISUALS / ORIGINAL FILM</span></div>`;
    }

    if (m.type === 'instagram') {
      const url = instagramUrl(m.url);
      if (!url) {
        return `<div class="detail-media instagram-fallback"><p>Instagram Reel link not recognised.</p><a href="https://instagram.com/" target="_blank" rel="noopener">Open Instagram ↗</a></div>`;
      }
      return `<div class="detail-media instagram-embed-shell">
        <blockquote class="instagram-media" data-instgrm-permalink="${escapeHtml(url)}" data-instgrm-version="14">
          <a href="${escapeHtml(url)}" target="_blank" rel="noopener">Watch this Reel on Instagram ↗</a>
        </blockquote>
        <noscript><a href="${escapeHtml(url)}" target="_blank" rel="noopener">Watch this Reel on Instagram ↗</a></noscript>
      </div>`;
    }

    const src = escapeHtml(m.src);
    return `<button class="detail-media image-open" data-src="${src}" aria-label="Open image ${i+1}"><img src="${src}" alt="${escapeHtml(m.alt || project.title)}" loading="lazy"><span>EXPAND ↗</span></button>`;
  }).join('');

  root.innerHTML = `
    <section class="project-hero">
      <div class="project-hero-image"><img src="${escapeHtml(project.cover)}" alt="${escapeHtml(project.title)}"></div>
      <div class="project-hero-copy"><span class="section-kicker">${escapeHtml(project.categoryLabel)} / ${escapeHtml(project.year)}</span><h1>${escapeHtml(project.title)}<span class="red-period">.</span></h1><p>${escapeHtml(project.description)}</p></div>
    </section>
    <section class="project-info section-pad"><div><span class="overline">MY ROLE</span><p>${escapeHtml(project.role)}</p></div><div><span class="overline">CATEGORY</span><p>${escapeHtml(project.categoryLabel)}</p></div><div><span class="overline">YEAR</span><p>${escapeHtml(project.year)}</p></div></section>
    <section class="project-gallery section-pad"><div class="section-kicker">PROJECT GALLERY / SELECTED FRAMES</div>${media || '<p class="empty-category">Project media will be added here.</p>'}</section>
    <section class="next-project section-pad"><span class="section-kicker">KEEP EXPLORING</span><a href="index.html#work">BACK TO SELECTED WORK <span>↗</span></a></section>
    <div class="lightbox" id="lightbox" aria-hidden="true"><button class="lightbox-close" aria-label="Close image">×</button><img src="" alt=""></div>`;

  const lightbox = document.getElementById('lightbox');
  root.querySelectorAll('.image-open').forEach(btn => btn.addEventListener('click', () => {
    lightbox.querySelector('img').src = btn.dataset.src;
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
  }));
  const close = () => {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
  };
  lightbox.querySelector('.lightbox-close').addEventListener('click', close);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  // Process Instagram embeds after the project media has been inserted into the page.
  if (root.querySelector('.instagram-media')) {
    const processEmbeds = () => window.instgrm?.Embeds?.process?.();
    const existingScript = document.querySelector('script[data-mv-instagram-embed]');
    if (window.instgrm?.Embeds?.process) {
      processEmbeds();
    } else if (existingScript) {
      existingScript.addEventListener('load', processEmbeds, { once: true });
    } else {
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.instagram.com/embed.js';
      script.dataset.mvInstagramEmbed = 'true';
      script.onload = processEmbeds;
      script.onerror = () => root.querySelectorAll('.instagram-embed-shell').forEach(el => el.classList.add('embed-unavailable'));
      document.body.appendChild(script);
    }
  }
})();