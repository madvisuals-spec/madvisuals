/* MAD VISUALS — project detail page */
(() => {
  const MV = window.MV;
  const root = document.getElementById('project');
  if (!MV || !root) return;
  const esc = MV.esc;
  const id = new URLSearchParams(location.search).get('id');
  const list = MV.projects;
  const idx = list.findIndex(p => p.id === id);
  const p = list[idx];

  const setMeta = (sel, attr, val) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, val); };

  if (!p) {
    document.title = 'Project not found — MAD VISUALS';
    setMeta('meta[name="robots"]', 'content', 'noindex');
    root.innerHTML = `<div class="wrap pj-missing"><span class="label">Project not found</span><h1 class="t-xl">This frame<br>is missing<span class="accent">.</span></h1><div><a class="btn btn--solid" href="work.html">Back to portfolio <span class="arr">→</span></a></div></div>`;
    return;
  }

  /* ---- Metadata ---- */
  const title = `${p.title} — MAD VISUALS`;
  document.title = title;
  setMeta('meta[name="description"]', 'content', `${p.title} — ${p.categoryLabel} project by MAD VISUALS. ${p.description}`);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', p.description);
  setMeta('meta[name="twitter:title"]', 'content', title);

  /* ---- Building blocks ---- */
  const cover = p.cover;
  const coverImg = (sizes, eager) => {
    if (cover && typeof cover === 'object') {
      return `<img src="${MV.imgSrc(cover, cover.widths[cover.widths.length - 1])}" srcset="${MV.imgSrcset(cover)}" sizes="${sizes}" width="${cover.w}" height="${cover.h}" alt="${esc(p.title)} — ${esc(p.categoryLabel)} by MAD VISUALS" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
    }
    if (cover) return `<img src="${esc(cover)}" alt="${esc(p.title)} — ${esc(p.categoryLabel)} by MAD VISUALS" decoding="async">`;
    return '';
  };
  const zoomSrc = () => (cover && typeof cover === 'object') ? MV.imgSrc(cover, cover.widths[cover.widths.length - 1]) : (cover || '');
  const placeholder = label => `<div class="ph" role="img" aria-label="Cover image to be added"><div><div class="ph-ring"></div><span class="label">${esc(label)}</span><b>Placeholder · cover to be added</b></div></div>`;

  const igCode = url => {
    try {
      const u = new URL(url);
      if (u.hostname.replace(/^www\./, '') !== 'instagram.com') return null;
      const m = u.pathname.match(/^\/(reel|p|tv)\/([A-Za-z0-9_-]+)\/?$/);
      return m ? { kind: m[1], code: m[2] } : null;
    } catch (e) { return null; }
  };

  const mediaHTML = (m, k) => {
    if (m.type === 'instagram') {
      const ig = igCode(m.url);
      if (!ig) return `<div class="pj-embed"><p class="label">Instagram link not recognised</p></div>`;
      const link = `https://www.instagram.com/${ig.kind}/${ig.code}/`;
      return `<div class="pj-embed pj-embed--ig" data-embed="ig">
        <button type="button" class="facade" data-load="ig" data-src="${link}embed/" aria-label="Load the Instagram Reel for ${esc(p.title)}">
          ${cover ? coverImg('560px', false) : placeholder(p.categoryLabel + ' film')}
          <span class="facade-ui"><span class="ph-ring"></span><span class="label">Play reel here</span></span>
        </button>
        <div class="embed-note"><span class="label">Hosted on Instagram</span><a class="label" href="${link}" target="_blank" rel="noopener">Watch on Instagram ↗</a></div></div>`;
    }
    if (m.type === 'youtube') {
      return `<div class="pj-embed" data-embed="yt">
        <button type="button" class="facade facade--wide" data-load="yt" data-src="https://www.youtube-nocookie.com/embed/${esc(m.id)}?autoplay=1&rel=0" aria-label="Load the video for ${esc(p.title)}">
          ${cover ? coverImg('1100px', false) : placeholder(p.categoryLabel + ' film')}
          <span class="facade-ui"><span class="ph-ring"></span><span class="label">Play film</span></span>
        </button>
        <div class="embed-note"><span class="label">Hosted on YouTube</span><a class="label" href="https://www.youtube.com/watch?v=${esc(m.id)}" target="_blank" rel="noopener">Watch on YouTube ↗</a></div></div>`;
    }
    if (m.type === 'video') {
      const poster = (m.poster && typeof m.poster === 'string') ? ` poster="${esc(m.poster)}"` : '';
      return `<div class="pj-media"><video controls playsinline preload="${poster ? 'none' : 'metadata'}"${poster}><source src="${esc(m.src)}" type="video/mp4">Your browser can’t play this video. <a href="${esc(m.src)}">Download it</a>.</video></div>`;
    }
    // image
    const src = esc(m.src || '');
    return `<button type="button" class="pj-media pj-media--zoom" data-zoom="${src}" aria-label="Expand image ${k + 1}"><img src="${src}" alt="${esc(m.alt || p.title)}" loading="lazy" decoding="async"><span class="zoom-tag label">Expand</span></button>`;
  };

  /* ---- Layout decision ---- */
  const media = p.media || [];
  const hasCoverImage = !!cover;
  const heroMedia = hasCoverImage ? null : media[0];
  const gallery = hasCoverImage ? media : media.slice(1);
  const wideHero = hasCoverImage
    ? (cover.w ? cover.w / cover.h >= 1.2 : true)
    : heroMedia && (heroMedia.type === 'video' || heroMedia.type === 'youtube');

  const facts = `<dl class="pj-facts">
      <div><dt class="label">Category</dt><dd>${esc(p.categoryLabel)}</dd></div>
      ${p.year ? `<div><dt class="label">Year</dt><dd>${esc(p.year)}</dd></div>` : ''}
      ${p.role ? `<div><dt class="label">Role</dt><dd>${esc(p.role)}</dd></div>` : ''}
    </dl>`;

  let heroVisual;
  if (hasCoverImage) {
    heroVisual = `<button type="button" class="pj-media pj-media--zoom" data-zoom="${esc(zoomSrc())}" aria-label="Expand image: ${esc(p.title)}" style="aspect-ratio:${cover.w ? cover.w + '/' + cover.h : '16/9'};${cover.color ? 'background:' + cover.color : ''}">${coverImg(wideHero ? '100vw' : '(max-width: 900px) 92vw, 50vw', true)}<span class="zoom-tag label">Expand</span></button>`;
  } else if (heroMedia) {
    heroVisual = mediaHTML(heroMedia, 0);
  } else {
    heroVisual = `<div class="pj-media" style="aspect-ratio:4/5;position:relative">${placeholder(p.categoryLabel)}</div>`;
  }

  const head = `<div class="wrap pj-head"><a class="crumb label label--fg" href="work.html${p.category ? '?c=' + encodeURIComponent(p.category) : ''}">← Back to portfolio</a></div>`;

  const body = wideHero
    ? `<div class="wrap pj-full">
         <div class="pj-intro"><div><span class="label"><span class="dot"></span>${esc(p.categoryLabel)}</span><h1>${esc(p.title)}</h1></div>
           <div class="pj-side"><p class="body-lg">${esc(p.description)}</p>${facts}</div></div>
         <div class="rv">${heroVisual}</div></div>`
    : `<div class="wrap pj-split">
         <div class="pj-text"><span class="label"><span class="dot"></span>${esc(p.categoryLabel)}</span><h1>${esc(p.title)}</h1><p class="body-lg">${esc(p.description)}</p>${facts}</div>
         <div class="pj-visual rv">${heroVisual}</div></div>`;

  const galleryHTML = gallery.length
    ? `<section class="wrap pj-gallery" aria-label="Project gallery">${gallery.map((m, k) => `<div class="rv">${mediaHTML(m, k + 1)}</div>`).join('')}</section>` : '';

  const prev = list[(idx - 1 + list.length) % list.length];
  const next = list[(idx + 1) % list.length];
  const nav = list.length > 1 ? `<nav class="pj-nav" aria-label="More projects">
      <a href="project.html?id=${encodeURIComponent(prev.id)}" rel="prev"><span class="label">← Previous project</span><strong>${esc(prev.title)}</strong></a>
      <a href="project.html?id=${encodeURIComponent(next.id)}" rel="next"><span class="label">Next project →</span><strong>${esc(next.title)}</strong></a></nav>` : '';

  root.innerHTML = head + body + galleryHTML + nav +
    `<div class="pj-back"><a class="link" href="work.html">Back to portfolio <span class="arr">→</span></a></div>
     <dialog class="lightbox" aria-label="Expanded image"><div class="lightbox-inner"><button type="button" class="lightbox-close" aria-label="Close expanded image">Close ×</button><img alt="${esc(p.title)}"></div></dialog>`;

  MV.observe && MV.observe(root);

  /* ---- Lightbox ---- */
  const dlg = root.querySelector('dialog.lightbox');
  const lbImg = dlg.querySelector('img');
  root.addEventListener('click', e => {
    const z = e.target.closest('[data-zoom]');
    if (z) {
      lbImg.src = z.dataset.zoom;
      if (typeof dlg.showModal === 'function') dlg.showModal(); else window.open(z.dataset.zoom, '_blank');
      return;
    }
    const f = e.target.closest('[data-load]');
    if (f) { // swap the facade for the real embed only when asked
      const frame = document.createElement('iframe');
      frame.className = 'embed-frame embed-frame--' + f.dataset.load;
      frame.src = f.dataset.src;
      frame.title = p.title;
      frame.loading = 'lazy';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      f.replaceWith(frame);
      frame.focus();
    }
  });
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.lightbox-close') || e.target.classList.contains('lightbox-inner')) dlg.close(); });
  dlg.addEventListener('close', () => { lbImg.removeAttribute('src'); });
})();
