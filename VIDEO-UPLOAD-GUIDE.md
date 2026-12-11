# MAD VISUALS — Manual Video Upload

Upload videos manually through GitHub. No Cloudinary account is required.

## 1. Upload the MP4
Choose one of:
- `assets/videos/automotive/`
- `assets/videos/brand-promotions/`
- `assets/videos/delivery/`
- `assets/videos/event-edits/`

Open the folder → **Add file → Upload files**. Use lowercase filenames with hyphens, e.g. `yamaha-r15-night-ride.mp4`.

Recommended: MP4 / H.264 video with AAC audio, compressed 1080p. GitHub browser uploads are limited to 25 MiB per file. GitHub Pages sites are subject to a 1 GB published-site limit and usage policies. Keep files optimized; do not upload camera masters or large 4K exports. Larger videos should be hosted separately.

## 2. Upload a thumbnail
Upload JPG or WebP to:
`assets/images/video-covers/<category>/<same-filename>.jpg`

Example: `assets/images/video-covers/automotive/yamaha-r15-night-ride.jpg`
Use a consistent 16:9 or 4:5 crop and compress images to under 500 KB where possible.

## 3. Register the video
Edit `js/video-projects.js` and add an object inside `window.MV_VIDEO_PROJECTS`:
```js
{
  id: "yamaha-r15-night-ride",
  title: "Yamaha R15 — Night Ride",
  category: "automotive",
  year: "2026",
  role: "Cinematography & Editing",
  description: "A cinematic night ride film.",
  cover: "assets/images/video-covers/automotive/yamaha-r15-night-ride.jpg",
  video: "assets/videos/automotive/yamaha-r15-night-ride.mp4",
  size: "tall"
},
```
Use a unique ID and exact case-sensitive paths. Remove the final comma if the object is last.

Categories: `automotive`, `brand-promotions`, `delivery`, `event-edits`.
Card sizes: `tall`, `wide`, `normal`.

## 4. Publish
Commit MP4, thumbnail and metadata to `main`. GitHub Pages redeploys automatically. The project card appears in its category and opens an individual page with native video controls.

Your existing photography and graphic-design entries are retained.
