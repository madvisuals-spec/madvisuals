# MAD VISUALS — Manual Video Upload

Upload videos through GitHub's web interface. No Cloudinary account is required.

## 1. Upload the MP4
Choose one of these folders:
- `assets/videos/automotive/`
- `assets/videos/brand-promotions/`
- `assets/videos/delivery/`
- `assets/videos/event-edits/`

Open the folder → **Add file → Upload files**. Use lowercase filenames with hyphens, e.g. `yamaha-r15-night-ride.mp4`.

Use MP4 / H.264 video with AAC audio, preferably compressed 1080p. GitHub's browser upload limit is 25 MiB per file. The published GitHub Pages site is subject to a 1 GB size limit, and Pages has usage policies; do not upload large master files. For larger files use a separate video host instead of trying to bypass GitHub's limit.

## 2. Upload a thumbnail
Upload a JPG or WebP to:
`assets/images/video-covers/<category>/<same-filename>.jpg`

Example:
`assets/images/video-covers/automotive/yamaha-r15-night-ride.jpg`

Use a consistent 16:9 or 4:5 crop and compressed image (ideally under 500 KB).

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

Keep each ID unique and ensure the case-sensitive paths match the uploaded filenames. Remove the final comma if this becomes the last object.

Allowed categories: `automotive`, `brand-promotions`, `delivery`, `event-edits`.
Allowed sizes: `tall`, `wide`, `normal`.

## 4. Publish
Commit the upload and metadata to the `main` branch. GitHub Pages will deploy automatically. The gallery will show a card under its category filter; clicking it opens a page with a native video player.

Your existing photography and graphic-design projects are retained.
