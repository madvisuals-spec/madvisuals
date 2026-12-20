# MAD VISUALS — Portfolio

Static, dependency-free portfolio for **MAD VISUALS** (Madan C.) — HTML, one CSS file and vanilla JavaScript.
No build step. Hosted on GitHub Pages: <https://madvisuals-spec.github.io/madvisuals/>

## Structure
```
index.html  work.html  project.html  about.html  services.html  contact.html  404.html
robots.txt  sitemap.xml  .nojekyll
css/style.css            design system + all page styles (tokens at the top)
js/projects.js           site config + curated projects (photos, posters, reels)
js/video-projects.js     ← add new films here
js/main.js               navigation, header, scroll reveals
js/work.js               project cards, home grid, masonry + filters, service examples
js/project.js            project detail page (hero, gallery, embeds, prev/next, lightbox)
js/contact.js            enquiry form → composes an email
js/hero.js               optional hero background video
assets/fonts/            Space Grotesk + Inter (self-hosted, latin subset)
assets/img/              optimised responsive WebP (480/960/1600 px)
assets/og/               social-share image
assets/videos/<cat>/     MP4 uploads          assets/images/video-covers/<cat>/   film covers
assets/images/…          your ORIGINAL photos/posters (kept untouched; not used by the site)
tools/                   optional helpers: optimize-images.py, optimize-video.sh
```

## Run locally
Any static server works (the site uses relative paths, so it also runs from a sub-folder):
```bash
python3 -m http.server 8000      # then open http://localhost:8000
```
Opening the HTML files directly via `file://` also works, except page transitions.

## Deploy (GitHub Pages)
1. Merge/push to `main` — `.github/workflows/static.yml` publishes the repository root automatically.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions** (already configured if the site is live).
3. All paths are relative, and `404.html` detects the `/madvisuals/` sub-path itself, so no base-path edits are needed.
4. **If you ever add a custom domain or rename the repository**, update `BASE`-style absolute URLs in the
   `<head>` of each page (`canonical`, `og:url`, `og:image`), in `sitemap.xml` and `robots.txt`.

## Updating content
See **VIDEO-UPLOAD-GUIDE.md** (films, photos, posters, hero video). Text for About / Services lives directly in
`about.html` and `services.html`.

## Contact form
GitHub Pages cannot run server code, so the form composes an email to `madvisuals.productions@gmail.com` in the
visitor's mail app. To receive submissions without that step, create a free [Formspree](https://formspree.io) form and
point the `<form>` `action` at it (and remove the submit handler in `js/contact.js`).

## Notes
- Fonts and scripts are self-hosted: no third-party requests on load. Instagram/YouTube embeds only load when a visitor presses play.
- Respects `prefers-reduced-motion`. Page transitions use the View Transitions API where supported and degrade silently.
- Project pages (`project.html?id=…`) are generated in the browser, so each project is not an individually indexed page.
