/* MAD VISUALS — optional hero background video.
   Set MV.site.heroVideo in js/projects.js to enable. Skipped for reduced-motion and Save-Data users. */
(() => {
  const MV = window.MV, media = document.querySelector('.hero-media');
  if (!MV || !MV.site.heroVideo || !media) return;
  const conn = navigator.connection || {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '')) return;
  const v = document.createElement('video');
  v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true; v.preload = 'metadata';
  v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
  v.addEventListener('canplay', () => v.classList.add('is-ready'), { once: true });
  v.addEventListener('error', () => v.remove(), { once: true });
  v.src = MV.site.heroVideo;
  media.appendChild(v);
  const p = v.play(); if (p && p.catch) p.catch(() => {});
})();
