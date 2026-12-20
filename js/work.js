/* MAD VISUALS — project cards, home "selected work" grid, work-page masonry + filters */
(() => {
  const MV = window.MV;
  if (!MV || !MV.projects) return;
  const esc = MV.esc;
  const SIZES = '(max-width: 640px) 92vw, (max-width: 1100px) 46vw, 33vw';

  const ratioOf = p => {
    if (p.cover && typeof p.cover === 'object') return p.cover.w / p.cover.h;
    if (p.cover) { const m = String(p.ratio).split('/').map(Number); return m[0] / (m[1] || 1); }
    return 4 / 5;
  };
  const ratioCss = p => {
    if (p.cover && typeof p.cover === 'object') return p.cover.w + ' / ' + p.cover.h;
    return p.cover ? p.ratio : '4 / 5';
  };

  MV.cardHTML = (p, i = 0) => {
    let media;
    if (p.cover && typeof p.cover === 'object') {
      const c = p.cover;
      media = `<img src="${MV.imgSrc(c, c.widths[1] || c.widths[0])}" srcset="${MV.imgSrcset(c)}" sizes="${SIZES}" width="${c.w}" height="${c.h}" alt="${esc(p.title)} — ${esc(p.categoryLabel)} by MAD VISUALS" loading="lazy" decoding="async">`;
    } else if (p.cover) {
      media = `<img src="${esc(p.cover)}" alt="${esc(p.title)} — ${esc(p.categoryLabel)} by MAD VISUALS" loading="lazy" decoding="async">`;
    } else {
      media = `<div class="ph" role="img" aria-label="Cover image for ${esc(p.title)} is to be added"><div><div class="ph-ring"></div><span class="label">${esc(p.categoryLabel)} film</span><b>Placeholder · cover to be added</b></div></div>`;
    }
    const bg = p.cover && p.cover.color ? `;background:${p.cover.color}` : '';
    return `<a class="card rv-img" style="--i:${i % 3}" href="project.html?id=${encodeURIComponent(p.id)}" data-id="${esc(p.id)}"${p.preview ? ` data-preview="${esc(p.preview)}"` : ''}>
      <div class="card-media" style="aspect-ratio:${ratioCss(p)}${bg}">${media}${p.isFilm ? '<span class="card-tag">Film</span>' : ''}</div>
      <div class="card-meta"><div><span class="label card-cat">${esc(p.categoryLabel)}</span><h3 class="card-title">${esc(p.title)}<span aria-hidden="true">↗</span></h3></div>${p.year ? `<span class="card-year">${esc(p.year)}</span>` : ''}</div>
    </a>`;
  };

  /* Muted hover preview for projects that ship a short preview clip (fine pointers only) */
  const bindPreviews = root => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    root.querySelectorAll('.card[data-preview]').forEach(card => {
      let v = null;
      card.addEventListener('pointerenter', () => {
        if (!v) {
          v = document.createElement('video');
          v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none'; v.src = card.dataset.preview;
          card.querySelector('.card-media').appendChild(v);
        }
        v.play().then(() => v.classList.add('is-playing')).catch(() => {});
      });
      card.addEventListener('pointerleave', () => { if (v) { v.pause(); v.classList.remove('is-playing'); } });
    });
  };

  /* ---------- Home: featured, asymmetric grid ---------- */
  const home = document.getElementById('featured');
  if (home) {
    const list = MV.projects.filter(p => p.featured).slice(0, 6);
    home.innerHTML = list.map((p, i) => MV.cardHTML(p, i)).join('');
    MV.observe && MV.observe(home);
    bindPreviews(home);
  }

  /* ---------- Home: category index counts ---------- */
  document.querySelectorAll('[data-count-for]').forEach(el => {
    el.textContent = String(MV.inCategory(el.dataset.countFor).length).padStart(2, '0');
  });

  /* ---------- Services page: relevant portfolio examples ---------- */
  document.querySelectorAll('[data-examples]').forEach(el => {
    const seen = new Set(), out = [];
    el.dataset.examples.split(',').forEach(c => MV.inCategory(c).forEach(p => { if (!seen.has(p.id) && out.length < 3) { seen.add(p.id); out.push(p); } }));
    el.innerHTML = out.length
      ? out.map(p => `<a href="project.html?id=${encodeURIComponent(p.id)}">${esc(p.title)}</a>`).join('')
      : '<span class="muted">Examples coming soon — see the full portfolio.</span>';
  });

  /* ---------- Work page: masonry + filters ---------- */
  const mount = document.getElementById('masonry');
  if (!mount) return;
  const filtersEl = document.getElementById('filters');
  const status = document.getElementById('filter-status');
  let current = 'all';
  let colCount = 0;
  let items = [];

  const cols = () => (window.innerWidth > 1100 ? 3 : window.innerWidth > 640 ? 2 : 1);

  const layout = () => {
    colCount = cols();
    const heights = new Array(colCount).fill(0);
    const colEls = heights.map(() => { const d = document.createElement('div'); d.className = 'masonry-col'; return d; });
    const colW = 1 / colCount;
    items.forEach((p, i) => {
      let k = 0; for (let j = 1; j < colCount; j++) if (heights[j] < heights[k] - 0.0001) k = j;
      colEls[k].insertAdjacentHTML('beforeend', MV.cardHTML(p, i));
      heights[k] += colW / ratioOf(p) + 0.17 * colW; // image + approximate meta block
    });
    mount.replaceChildren(...colEls);
    MV.observe && MV.observe(mount);
    bindPreviews(mount);
  };

  const render = () => {
    items = current === 'all' ? MV.projects.slice() : MV.inCategory(current);
    if (!items.length) {
      const cat = MV.categories.find(c => c.id === current);
      mount.innerHTML = `<div class="empty"><strong>${esc(cat ? cat.label : 'Work')} — coming soon</strong>New ${esc((cat ? cat.label : 'work').toLowerCase())} projects are being added. In the meantime, browse everything or <a class="link" href="contact.html">get in touch</a>.</div>`;
    } else layout();
    if (status) status.textContent = `${items.length} project${items.length === 1 ? '' : 's'} shown`;
  };

  const setFilter = (id, pushUrl) => {
    current = id;
    filtersEl.querySelectorAll('.filter').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === id)));
    if (pushUrl) {
      const u = new URL(location.href);
      if (id === 'all') u.searchParams.delete('c'); else u.searchParams.set('c', id);
      history.replaceState(null, '', u.pathname + u.search);
    }
  };

  const swap = id => {
    if (id === current) return;
    setFilter(id, true);
    mount.classList.add('is-swapping');
    setTimeout(() => { render(); mount.classList.remove('is-swapping'); }, 260);
  };

  // Buttons with live counts
  const all = [{ id: 'all', label: 'All', n: MV.projects.length }].concat(MV.categories.map(c => ({ id: c.id, label: c.label, n: MV.inCategory(c.id).length })));
  filtersEl.innerHTML = all.map(c => `<button type="button" class="filter" data-filter="${c.id}" aria-pressed="false">${esc(c.label)}<sup>${c.n}</sup></button>`).join('');
  filtersEl.addEventListener('click', e => { const b = e.target.closest('.filter'); if (b) swap(b.dataset.filter); });

  const wanted = new URLSearchParams(location.search).get('c');
  const valid = all.some(c => c.id === wanted) ? wanted : 'all';
  setFilter(valid, false);
  render();

  let rt;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { if (items.length && cols() !== colCount) layout(); }, 180);
  });
})();
