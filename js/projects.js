/* ==========================================================================
   MAD VISUALS — site data
   --------------------------------------------------------------------------
   This file holds the curated project list. To add NEW VIDEOS, edit
   js/video-projects.js instead (see VIDEO-UPLOAD-GUIDE.md).

   Image helper:  I(baseName, widths[], originalWidth, originalHeight, colour)
   Optimised files live in assets/img/<baseName>-<width>.webp
   ========================================================================== */
(() => {
  const MV = (window.MV = window.MV || {});

  MV.site = {
    name: 'MAD VISUALS',
    email: 'madvisuals.productions@gmail.com',
    instagram: 'https://instagram.com/mad.visuals_',
    instagramHandle: '@mad.visuals_',
    youtube: 'https://youtube.com/@madvisualsofficial',
    // Set to e.g. 'assets/videos/hero-reel.mp4' once a short, compressed hero loop is uploaded.
    heroVideo: null
  };

  MV.categories = [
    { id: 'automotive',      label: 'Automotive' },
    { id: 'commercial',      label: 'Commercial' },
    { id: 'events',          label: 'Events' },
    { id: 'photography',     label: 'Photography' },
    { id: 'films',           label: 'Films' },
    { id: 'graphic-design',  label: 'Graphic Design' }
  ];

  // Old category names (from the previous site / upload guide) still work.
  MV.categoryAlias = {
    'brand-promotions': 'commercial',
    'delivery': 'automotive',
    'event-edits': 'events',
    'graphic': 'graphic-design',
    'political': 'events'
  };

  const I = (base, widths, w, h, color) => ({ base, widths, w, h, color });

  MV.services = [
    { id: 'automotive-cinematography', name: 'Automotive Cinematography',      cats: ['automotive', 'films'] },
    { id: 'photography',               name: 'Photography',                    cats: ['photography'] },
    { id: 'videography-filmmaking',    name: 'Videography & Filmmaking',       cats: ['films', 'commercial', 'automotive'] },
    { id: 'editing-colour-grading',    name: 'Video Editing & Colour Grading', cats: ['automotive', 'commercial', 'events', 'films'] },
    { id: 'brand-promotions',          name: 'Brand Promotions',               cats: ['commercial'] },
    { id: 'event-coverage',            name: 'Event Coverage',                 cats: ['events'] },
    { id: 'graphic-design',            name: 'Graphic Design',                 cats: ['graphic-design'] }
  ];

  /* ---- Curated projects (display order = order here) -------------------- */
  const CURATED = [
    { id: 'red-on-the-road', title: 'Red on the Road', category: 'photography', year: '2025', role: 'Photography',
      description: 'A red sportbike parked on a tree-lined road in warm, low light.',
      cover: I('photo-red-sportbike-road',[480,960,1536],1536,2048,'#504b30'), featured: true },

    { id: 'r15-v4-poster', title: 'Yamaha R15 V4 — Poster', category: 'graphic-design', year: '2026', role: 'Graphic Design',
      description: 'A bold poster design built around the Yamaha R15 V4.',
      cover: I('design-r15-v4',[480,960,1080],1080,1350,'#3e2a1d'), featured: true },

    { id: 'forest-line-up', title: 'Forest Line-up', category: 'photography', year: '2026', role: 'Photography',
      description: 'Three motorcycles lined up on a wet forest road in soft, misty light.',
      cover: I('photo-forest-lineup',[480,960,1600],3024,4032,'#283027'), featured: true },

    { id: 'yamaha-r15-cinematic', title: 'Yamaha R15 — Cinematic Edit', category: 'automotive', also: ['films'], year: '2026',
      description: 'A cinematic automotive edit featuring the Yamaha R15. Watch the original Instagram Reel below.',
      cover: null, media: [{ type: 'instagram', url: 'https://www.instagram.com/reel/DavNLRSSTZz/' }] },

    { id: 'mad-shifter-r15', title: 'Mad Shifter — R15', category: 'graphic-design', year: '2025', role: 'Graphic Design',
      description: 'A layered poster composition for the Yamaha R15, mixing portraits, type and machine.',
      cover: I('design-mad-shifter-r15',[480,960,1600],3240,4050,'#1d1311'), featured: true },

    { id: 'roadside-rider', title: 'Roadside Rider', category: 'photography', year: '2025', role: 'Photography',
      description: 'A rider and a red motorcycle on a quiet, tree-lined road.',
      cover: I('photo-rider-roadside',[480,960,1536],1536,2048,'#3a3c2f'), featured: true },

    { id: 'car-delivery-01', title: 'Car Delivery Shoot 01', category: 'automotive', year: '2026', role: 'Videography & Editing',
      description: 'A cinematic short-form film from a car delivery shoot. Watch the original Instagram Reel below.',
      cover: null, media: [{ type: 'instagram', url: 'https://www.instagram.com/reel/DdwJ2KIOm7q/' }] },

    { id: 'xuv-3xo-poster', title: 'Mahindra XUV 3XO — Poster', category: 'graphic-design', year: '2026', role: 'Graphic Design',
      description: 'A poster design presenting the Mahindra XUV 3XO.',
      cover: I('design-xuv-3xo',[480,960,1600],2160,2700,'#2a1316') },

    { id: 'kerbside-red', title: 'Kerbside Red', category: 'photography', year: '2026', role: 'Photography',
      description: 'A red motorcycle beside a striped kerb, with trees and a water tower behind.',
      cover: I('photo-red-bike-water-tower',[480,960,1366],1366,2048,'#45443d'), featured: true },

    { id: 'product-promotion', title: 'Product Promotion', category: 'commercial', year: '2026',
      description: 'A product video created for brand promotion. Watch the original Instagram Reel below.',
      cover: null, media: [{ type: 'instagram', url: 'https://www.instagram.com/reel/DeBiDRtzu8y/' }] },

    { id: 'yamaha-yzf-r15-poster', title: 'Yamaha YZF-R15 — Poster', category: 'graphic-design', year: '2025', role: 'Graphic Design',
      description: 'A poster design built around the Yamaha YZF-R15.',
      cover: I('design-yamaha-yzf-r15',[480,960,1600],1788,2232,'#261007') },

    { id: 'car-delivery-02', title: 'Car Delivery Shoot 02', category: 'automotive', year: '2026', role: 'Videography & Editing',
      description: 'A cinematic short-form film from a car delivery shoot. Watch the original Instagram Reel below.',
      cover: null, media: [{ type: 'instagram', url: 'https://www.instagram.com/reel/DeJcnbUBF3C/' }] },

    { id: 'political-highlights', title: 'Political Highlights', category: 'events', year: '2026',
      description: 'Event highlights presented as a short-form video. Watch the original Instagram Reel below.',
      cover: null, media: [{ type: 'instagram', url: 'https://www.instagram.com/reel/DeYjeUmsjEW/' }] },

    { id: 'r15-sketch', title: 'R15 — Sketch Illustration', category: 'graphic-design', role: 'Graphic Design',
      description: 'A black-and-white, ink-style illustration of a rider on the Yamaha R15.',
      cover: I('design-r15-sketch',[480,960,1254],1254,1254,'#57534c') },

    { id: 'car-delivery-03', title: 'Car Delivery Shoot 03', category: 'automotive', year: '2026', role: 'Videography & Editing',
      description: 'A cinematic short-form film from a car delivery shoot. Watch the original Instagram Reel below.',
      cover: null, media: [{ type: 'instagram', url: 'https://www.instagram.com/reel/DcIWROthzc2/' }] },

    { id: 'car-delivery-04', title: 'Car Delivery Shoot 04', category: 'automotive', year: '2026', role: 'Videography & Editing',
      description: 'A cinematic short-form film from a car delivery shoot. Watch the original Instagram Reel below.',
      cover: null, media: [{ type: 'instagram', url: 'https://www.instagram.com/reel/DcjTmmVA1VZ/' }] }
  ];

  /* ---- Normalise everything into one list ------------------------------- */
  const cat = c => MV.categoryAlias[c] || c;
  const labelOf = id => (MV.categories.find(c => c.id === id) || { label: id }).label;

  const fromRegistry = p => {
    const media = [];
    if (p.video)     media.push({ type: 'video', src: p.video, poster: p.cover || null });
    if (p.youtube)   media.push({ type: 'youtube', id: p.youtube });
    if (p.instagram) media.push({ type: 'instagram', url: p.instagram });
    return {
      id: p.id, title: p.title, category: p.category, also: p.also || [],
      year: p.year ? String(p.year) : '', role: p.role || 'Videography & Editing',
      description: p.description || 'A selected MAD VISUALS film.',
      cover: p.cover || null, ratio: p.ratio || '16 / 9', preview: p.preview || null, media, featured: !!p.featured
    };
  };

  const all = CURATED.concat((window.MV_VIDEO_PROJECTS || []).map(fromRegistry));

  MV.projects = all.map(p => {
    const category = cat(p.category);
    const media = p.media || [];
    const isFilm = media.some(m => m.type !== 'image');
    return Object.assign({}, p, {
      category,
      categories: [category].concat((p.also || []).map(cat)),
      categoryLabel: labelOf(category),
      isFilm,
      media
    });
  });

  /* ---- Helpers ---------------------------------------------------------- */
  MV.esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  MV.imgSrc = (img, w) => 'assets/img/' + img.base + '-' + (w || img.widths[img.widths.length - 1]) + '.webp';
  MV.imgSrcset = img => img.widths.map(w => MV.imgSrc(img, w) + ' ' + w + 'w').join(', ');
  MV.byId = id => MV.projects.find(p => p.id === id);
  MV.inCategory = id => MV.projects.filter(p => p.categories.includes(id));
})();
