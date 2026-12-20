# MAD VISUALS — Adding films and photos

You don't need to touch any design code. Everything you add is described in one of two files:

| You are adding… | Edit this file |
|---|---|
| A **film** (MP4, YouTube or Instagram Reel) | `js/video-projects.js` |
| A **photo or poster** | `js/projects.js` (use `tools/optimize-images.py`) |

## A. Adding a film

### Option 1 — MP4 hosted in this repo (short films, under ~25 MB)
1. **Compress it** (recommended): `tools/optimize-video.sh my-edit.mov yamaha-night-ride automotive`
   This writes a web-ready 1080p MP4 and a cover frame to the right folders.
   *No ffmpeg?* Export from DaVinci Resolve as **H.264, 1080p, ~8 Mbps, AAC audio**, then upload by hand:
   - MP4 → `assets/videos/<category>/`
   - Cover (JPG/WebP, 16:9, under 500 KB) → `assets/images/video-covers/<category>/`
2. **Register it** — open `js/video-projects.js` and add:
   ```js
   {
     id: 'yamaha-night-ride',                  // unique, lowercase-with-hyphens
     title: 'Yamaha R15 — Night Ride',
     category: 'automotive',
     year: 2026,
     role: 'Cinematography & Editing',
     description: 'A cinematic night ride film.',
     cover: 'assets/images/video-covers/automotive/yamaha-night-ride.jpg',
     video: 'assets/videos/automotive/yamaha-night-ride.mp4'
   },
   ```
3. Commit to `main`. The site redeploys automatically in about a minute.

### Option 2 — YouTube (best for long or large films)
Upload to YouTube, then register with the video ID instead of `video`:
```js
{ id: 'brand-film', title: 'Brand Film', category: 'commercial', year: 2026,
  cover: 'assets/images/video-covers/commercial/brand-film.jpg', youtube: 'dQw4w9WgXcQ' },
```
### Option 3 — Instagram Reel
```js
{ id: 'my-reel', title: 'My Reel', category: 'automotive', year: 2026,
  instagram: 'https://www.instagram.com/reel/XXXXXXXXXXX/' },
```
**Tip:** add a `cover` (a screenshot frame from the reel). Without one, the card shows a clearly-labelled
placeholder.

### Optional fields
- `featured: true` — shows the project in the home page "Selected work" grid (max 6 are shown).
- `also: ['films']` — list the project under a second category too.
- `preview: 'assets/videos/automotive/name-preview.mp4'` — a 3–4 s muted loop that plays when someone hovers the card.
- `ratio: '4 / 5'` — set when the cover is not 16:9, so the grid reserves the right space.

### Categories
`automotive`, `commercial`, `events`, `films`, `photography`, `graphic-design`
(old names `brand-promotions`, `delivery`, `event-edits` are mapped automatically).

## B. Adding a photo or poster
```bash
pip install pillow
python3 tools/optimize-images.py "path/to/photo.jpg" night-ride
```
It writes the responsive WebP files into `assets/img/` and prints a ready-made entry. Paste that entry into
the `CURATED` list in `js/projects.js`, then fill in the title and description. Order in that list = order on the site.

## C. Hero background video (optional)
Upload a short (5–10 s), muted, compressed loop to `assets/videos/hero-reel.mp4` (aim for under 8 MB), then set
`heroVideo: 'assets/videos/hero-reel.mp4'` in `js/projects.js`. Until then the hero shows its photo.
It is skipped automatically for visitors who prefer reduced motion or use Data Saver.

## Troubleshooting
- Paths are **case-sensitive** on GitHub Pages: `Night-Ride.mp4` ≠ `night-ride.mp4`.
- A missing comma between `{ … }` entries breaks the list — keep a comma after each `}` except (optionally) the last.
- Nothing showing? Open the browser console (F12) for a red error with a line number.
