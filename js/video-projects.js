/* ==========================================================================
   MAD VISUALS — add new films here
   --------------------------------------------------------------------------
   One object per film. Keep ids unique (lowercase, hyphens). Full steps are
   in VIDEO-UPLOAD-GUIDE.md.

   Categories: automotive, commercial, events, films, photography, graphic-design
   (older names still work: brand-promotions, delivery, event-edits)

   Each film needs ONE of:
     video:     'assets/videos/<folder>/<file>.mp4'   (compressed 1080p, under ~25 MB)
     youtube:   'VIDEO_ID'                             (best for long / large files)
     instagram: 'https://www.instagram.com/reel/XXXX/'

   Optional: cover (16:9 or 4:5 JPG/WebP), preview (short muted loop .mp4,
   plays on hover), featured: true (shows on the home page), also: ['films'].
   ========================================================================== */
window.MV_VIDEO_PROJECTS = [
  // EXAMPLE — copy, remove the leading // and edit:
  // {
  //   id: 'yamaha-r15-night-ride',
  //   title: 'Yamaha R15 — Night Ride',
  //   category: 'automotive',
  //   year: 2026,
  //   role: 'Cinematography & Editing',
  //   description: 'A cinematic night ride film.',
  //   cover: 'assets/images/video-covers/automotive/yamaha-r15-night-ride.jpg',
  //   video: 'assets/videos/automotive/yamaha-r15-night-ride.mp4'
  // }
];
