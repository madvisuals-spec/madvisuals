# MAD VISUALS — Personal Portfolio

Responsive personal portfolio for MAD VISUALS. Static HTML, CSS and vanilla JavaScript; no build step is required.

## Files
- `index.html` — home, selected work, about, services and contact
- `project.html` — individual project detail page
- `css/style.css` — responsive styling
- `js/main.js` — navigation, filters and interactions
- `js/projects.js` — project content and media paths
- `js/project-detail.js` — project-detail rendering and image lightbox
- `assets/` — favicon, hero poster and social preview artwork

## Update portfolio projects
Edit `js/projects.js`. Each project has an `id`, `title`, `category`, `categoryLabel`, `year`, `role`, `description`, `cover`, and `media` array. Supported categories currently in use are `photography` and `graphic`; other categories are ready to be added after the matching media is uploaded.

Use `{type:"image",src:"path/to/file.jpg",alt:"Description"}` or `{type:"video",src:"path/to/file.mp4"}` for media entries. Project links and detail pages are generated automatically.

## Hero video
The hero supports `assets/videos/hero-reel.mp4`. Until you upload that file, the included hero poster is displayed. Keep any hero video muted, short and compressed for loading performance.

## Contact
- Email: madvisuals.productions@gmail.com
- Instagram: https://instagram.com/mad.visuals_
- YouTube: https://youtube.com/@madvisualsofficial

## Publish with GitHub Pages
The `.github/workflows/static.yml` workflow deploys the repository root on every push to `main`. Keep `index.html` at the repository root.

Live URL: https://madvisuals-spec.github.io/madvisuals/

Do not set a custom domain unless you own it and have correctly configured its DNS records.


## Add Instagram Reels to project pages

Instagram Reel URLs can be displayed inside an individual portfolio project page. In `js/projects.js`, add a media item to that project's `media` array:

```js
{type:"instagram", url:"https://www.instagram.com/reel/REEL_SHORTCODE/"}
```

Keep the project's cover image in `cover`; it is still used for the masonry card on the homepage. A project can contain a mix of image items and Instagram Reel items. The project detail page loads Instagram's official embed script and keeps a direct "Watch on Instagram" link as a fallback.

Requirements:
- The Reel must be public and embedding must be allowed by the Instagram account.
- Stories and private posts are not supported as public embeds.
- The Reel remains hosted by Instagram; the site does not download or re-host it.
